import crypto from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { getAdminFirestore } from "@/lib/firebase-admin";
import { getStaffSession } from "@/lib/staff-auth";
import { getDoctorNameById, getServiceById } from "@/lib/booking-catalog";
import { buildSlotKey, normalizePhone } from "@/lib/booking-security";

export async function GET(request: NextRequest) {
  const session = await getStaffSession(["admin", "receptionist", "dentist"]);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const date = searchParams.get("date");

  try {
    const db = getAdminFirestore();
    let query: FirebaseFirestore.Query = db
      .collection("bookings")
      .orderBy("createdAt", "desc")
      .limit(100);

    if (date) {
      query = db
        .collection("bookings")
        .where("date", "==", date)
        .limit(100);
    }

    const snap = await query.get();
    const bookings = snap.docs.map((d) => d.data());
    return NextResponse.json({ bookings });
  } catch (error) {
    console.error("[staff/bookings GET] Error:", error);
    return NextResponse.json({ bookings: [] });
  }
}

export async function POST(request: NextRequest) {
  const session = await getStaffSession(["admin", "receptionist"]);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await request.json()) as {
      serviceId: string;
      doctorId: string;
      date: string;
      time: string;
      patientName: string;
      phone: string;
      email: string;
      patientType?: "new" | "returning";
      note?: string;
    };

    const {
      serviceId,
      doctorId,
      date,
      time,
      patientName,
      phone,
      email,
      patientType,
      note,
    } = body;

    if (!serviceId || !doctorId || !date || !time || !patientName || !phone) {
      return NextResponse.json(
        { error: "Missing required appointment fields." },
        { status: 400 }
      );
    }

    const db = getAdminFirestore();
    const service = getServiceById(serviceId);
    const doctorName = getDoctorNameById(doctorId);
    const bookingId = `BN-${new Date().getFullYear()}-${crypto.randomInt(1000, 9999)}`;
    const slotKey = buildSlotKey(doctorId, date, time);

    const record = await db.runTransaction(async (tx) => {
      const slotRef = db.collection("slots").doc(slotKey);
      const slotSnap = await tx.get(slotRef);
      if (slotSnap.exists && slotSnap.data()?.status === "booked") {
        throw new Error("SLOT_TAKEN");
      }

      const now = Date.now();
      const docData = {
        bookingId,
        serviceId: service.id,
        serviceTitle: service.title,
        duration: service.duration,
        priceLabel: service.priceLabel,
        doctorId,
        doctorName,
        date,
        time,
        patientType: patientType === "returning" ? "returning" : "new",
        patientName: patientName.trim(),
        dob: "",
        phone: phone.trim(),
        normalizedPhone: normalizePhone(phone),
        email: (email || "").trim().toLowerCase(),
        note: (note || "").trim(),
        status: "confirmed",
        slotKey,
        createdByStaff: session.email,
        createdAt: now,
        updatedAt: now,
      };

      tx.set(slotRef, {
        status: "booked",
        bookingId,
        doctorId,
        date,
        time,
        updatedAt: now,
      });
      tx.set(db.collection("bookings").doc(bookingId), docData);
      tx.set(db.collection("activityLog").doc(), {
        actor: session.email,
        role: session.role,
        action: "create_booking",
        bookingId,
        summary: `Created ${bookingId} for ${patientName.trim()} (${date} ${time})`,
        createdAt: now,
      });

      return docData;
    });

    return NextResponse.json({ booking: record });
  } catch (error) {
    if (error instanceof Error && error.message === "SLOT_TAKEN") {
      return NextResponse.json(
        { error: "Slot is already booked for that provider and time." },
        { status: 409 }
      );
    }
    return NextResponse.json(
      { error: "Unable to create appointment." },
      { status: 500 }
    );
  }
}

export async function PATCH(request: NextRequest) {
  const session = await getStaffSession(["admin", "receptionist", "dentist"]);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { bookingId, status, note } = (await request.json()) as {
      bookingId?: string;
      status?: string;
      note?: string;
    };

    if (!bookingId) {
      return NextResponse.json(
        { error: "bookingId is required." },
        { status: 400 }
      );
    }

    const db = getAdminFirestore();
    const bookingRef = db.collection("bookings").doc(bookingId);

    await db.runTransaction(async (tx) => {
      const snap = await tx.get(bookingRef);
      if (!snap.exists) throw new Error("NOT_FOUND");
      const current = snap.data()!;
      const now = Date.now();
      const updates: Record<string, unknown> = { updatedAt: now };

      if (status) {
        updates.status = status;
        if (status === "cancelled" && current.slotKey) {
          tx.delete(db.collection("slots").doc(current.slotKey));
        }
      }
      if (typeof note === "string") {
        updates.note = note;
      }

      tx.update(bookingRef, updates);
      tx.set(db.collection("activityLog").doc(), {
        actor: session.email,
        role: session.role,
        action: "update_booking",
        bookingId,
        summary: `Updated #${bookingId}${status ? ` status -> ${status}` : ""}`,
        createdAt: now,
      });
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    if (error instanceof Error && error.message === "NOT_FOUND") {
      return NextResponse.json({ error: "Booking not found." }, { status: 404 });
    }
    return NextResponse.json(
      { error: "Unable to update booking." },
      { status: 500 }
    );
  }
}
