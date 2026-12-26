import { NextRequest, NextResponse } from "next/server";
import { getAdminFirestore } from "@/lib/firebase-admin";
import { BOOKING_DOCTORS, FLAT_TIME_SLOTS } from "@/lib/booking-catalog";
import { buildSlotKey } from "@/lib/booking-security";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const date = searchParams.get("date");
  const doctorId = searchParams.get("doctorId") || "any";

  if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return NextResponse.json(
      { error: "Valid date (YYYY-MM-DD) is required." },
      { status: 400 }
    );
  }

  try {
    const db = getAdminFirestore();
    const bookedSlots: string[] = [];

    if (doctorId === "any") {
      // A slot is booked for "any" only if ALL doctors are booked for that time
      const checks = await Promise.all(
        FLAT_TIME_SLOTS.map(async (time) => {
          const refs = BOOKING_DOCTORS.map((doc) =>
            db.collection("slots").doc(buildSlotKey(doc.id, date, time))
          );
          const snaps = await db.getAll(...refs);
          const allTaken = snaps.every(
            (s) => s.exists && s.data()?.status === "booked"
          );
          return allTaken ? time : null;
        })
      );
      for (const t of checks) {
        if (t) bookedSlots.push(t);
      }
    } else {
      const refs = FLAT_TIME_SLOTS.map((time) =>
        db.collection("slots").doc(buildSlotKey(doctorId, date, time))
      );
      const snaps = await db.getAll(...refs);
      snaps.forEach((snap, idx) => {
        if (snap.exists && snap.data()?.status === "booked") {
          bookedSlots.push(FLAT_TIME_SLOTS[idx]);
        }
      });
    }

    return NextResponse.json({ date, doctorId, bookedSlots });
  } catch (error) {
    console.error("[slots] Error fetching availability:", error);
    return NextResponse.json(
      {
        date,
        doctorId,
        bookedSlots: [],
        fallback: true,
      },
      { status: 200 }
    );
  }
}
