import crypto from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { getAdminFirestore } from "@/lib/firebase-admin";
import { BOOKING_DOCTORS } from "@/lib/booking-catalog";
import {
  buildSlotKey,
  createBookingAccessToken,
  verifyOtpHash,
} from "@/lib/booking-security";
import { sendBrevoEmail } from "@/lib/brevo";
import { notifyStaffViaPush } from "@/lib/staff-push";

interface ConfirmBookingBody {
  otpId: string;
  code: string;
}

function generateBookingId(): string {
  const year = new Date().getFullYear();
  const num = crypto.randomInt(1000, 9999);
  return `BN-${year}-${num}`;
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as ConfirmBookingBody;
    const { otpId, code } = body;

    if (!otpId || !code || !/^\d{6}$/.test(code.trim())) {
      return NextResponse.json(
        { error: "Please enter a valid 6-digit verification code." },
        { status: 400 }
      );
    }

    const db = getAdminFirestore();
    const otpRef = db.collection("bookingOtps").doc(otpId);
    const otpSnap = await otpRef.get();

    if (!otpSnap.exists) {
      return NextResponse.json(
        { error: "Verification session not found. Please request a new code." },
        { status: 404 }
      );
    }

    const otpData = otpSnap.data()!;
    if (otpData.used) {
      return NextResponse.json(
        { error: "This verification code has already been used." },
        { status: 400 }
      );
    }

    if (Date.now() > otpData.expiresAt) {
      return NextResponse.json(
        { error: "Verification code expired. Please request a new code." },
        { status: 400 }
      );
    }

    if (otpData.attempts >= otpData.maxAttempts) {
      return NextResponse.json(
        { error: "Too many incorrect attempts. Please request a new verification code." },
        { status: 429 }
      );
    }

    const isValid = verifyOtpHash(code, otpData.codeHash, otpData.codeSalt);
    if (!isValid) {
      const nextAttempts = (otpData.attempts || 0) + 1;
      await otpRef.update({ attempts: nextAttempts });
      const remaining = Math.max(0, otpData.maxAttempts - nextAttempts);
      return NextResponse.json(
        {
          error:
            remaining > 0
              ? `Incorrect code. ${remaining} attempt${remaining === 1 ? "" : "s"} remaining.`
              : "Too many incorrect attempts. Please request a new code.",
        },
        { status: 400 }
      );
    }

    const payload = otpData.payload as {
      serviceId: string;
      serviceTitle: string;
      duration: string;
      priceLabel: string;
      doctorId: string;
      doctorName: string;
      date: string;
      time: string;
      patientType: "new" | "returning";
      patientName: string;
      dob: string;
      phone: string;
      normalizedPhone: string;
      email: string;
      note: string;
    };

    const bookingId = generateBookingId();

    const confirmedBooking = await db.runTransaction(async (tx) => {
      // Re-verify OTP inside transaction to prevent replay
      const freshOtp = await tx.get(otpRef);
      if (!freshOtp.exists || freshOtp.data()?.used) {
        throw new Error("OTP_ALREADY_USED");
      }

      let assignedDoctorId = payload.doctorId;
      let assignedDoctorName = payload.doctorName;
      let slotRef = db
        .collection("slots")
        .doc(buildSlotKey(assignedDoctorId, payload.date, payload.time));

      if (payload.doctorId === "any") {
        let foundDoctor: (typeof BOOKING_DOCTORS)[number] | null = null;
        for (const doc of BOOKING_DOCTORS) {
          const candidateRef = db
            .collection("slots")
            .doc(buildSlotKey(doc.id, payload.date, payload.time));
          const candidateSnap = await tx.get(candidateRef);
          if (!candidateSnap.exists || candidateSnap.data()?.status !== "booked") {
            foundDoctor = doc;
            slotRef = candidateRef;
            break;
          }
        }
        if (!foundDoctor) {
          throw new Error("SLOT_TAKEN");
        }
        assignedDoctorId = foundDoctor.id;
        assignedDoctorName = foundDoctor.name;
      } else {
        const slotSnap = await tx.get(slotRef);
        if (slotSnap.exists && slotSnap.data()?.status === "booked") {
          throw new Error("SLOT_TAKEN");
        }
      }

      const now = Date.now();
      const bookingRecord = {
        bookingId,
        serviceId: payload.serviceId,
        serviceTitle: payload.serviceTitle,
        duration: payload.duration,
        priceLabel: payload.priceLabel,
        doctorId: assignedDoctorId,
        doctorName: assignedDoctorName,
        date: payload.date,
        time: payload.time,
        patientType: payload.patientType,
        patientName: payload.patientName,
        dob: payload.dob,
        phone: payload.phone,
        normalizedPhone: payload.normalizedPhone,
        email: payload.email,
        note: payload.note,
        status: "confirmed",
        slotKey: slotRef.id,
        createdAt: now,
        updatedAt: now,
      };

      tx.set(slotRef, {
        status: "booked",
        bookingId,
        doctorId: assignedDoctorId,
        date: payload.date,
        time: payload.time,
        updatedAt: now,
      });

      tx.set(db.collection("bookings").doc(bookingId), bookingRecord);

      tx.update(otpRef, {
        used: true,
        verifiedAt: now,
        bookingId,
      });

      // Create staff in-app notification
      const notifRef = db.collection("notifications").doc();
      tx.set(notifRef, {
        type: "new_booking",
        title: "New Online Booking",
        message: `${payload.patientName} booked ${payload.serviceTitle} on ${payload.date} at ${payload.time} (${assignedDoctorName}).`,
        bookingId,
        read: false,
        createdAt: now,
      });

      return bookingRecord;
    });

    const accessToken = createBookingAccessToken(
      confirmedBooking.bookingId,
      confirmedBooking.normalizedPhone
    );

    await sendBrevoEmail({
      toEmail: confirmedBooking.email,
      toName: confirmedBooking.patientName,
      subject: `Confirmed: ${confirmedBooking.serviceTitle} (#${confirmedBooking.bookingId})`,
      htmlContent: `
        <div style="font-family: Arial, sans-serif; color: #0F2744; max-width: 560px; margin: 0 auto;">
          <h2 style="color: #1668C7;">Your BrightNest Dental visit is confirmed</h2>
          <p>Hi ${confirmedBooking.patientName},</p>
          <p>Your appointment pass is ready. Here are your visit details:</p>
          <div style="background: #F3F9FF; border: 1px solid #D4E3FF; border-radius: 12px; padding: 16px; margin: 16px 0;">
            <p style="margin: 4px 0;"><strong>Booking ID:</strong> ${confirmedBooking.bookingId}</p>
            <p style="margin: 4px 0;"><strong>Service:</strong> ${confirmedBooking.serviceTitle} (${confirmedBooking.duration})</p>
            <p style="margin: 4px 0;"><strong>Provider:</strong> ${confirmedBooking.doctorName}</p>
            <p style="margin: 4px 0;"><strong>Date &amp; Time:</strong> ${confirmedBooking.date} at ${confirmedBooking.time}</p>
            <p style="margin: 4px 0;"><strong>Location:</strong> 420 Willowbrook Ave, Suite 200</p>
          </div>
          <p style="font-size: 13px; color: #324866;">Need to reschedule or cancel? Visit My Booking with your Booking ID and phone number.</p>
        </div>
      `,
      textContent: `Confirmed ${confirmedBooking.bookingId}: ${confirmedBooking.serviceTitle} with ${confirmedBooking.doctorName} on ${confirmedBooking.date} at ${confirmedBooking.time}.`,
    });

    await notifyStaffViaPush({
      title: "New Online Booking",
      body: `${confirmedBooking.patientName} • ${confirmedBooking.serviceTitle} (${confirmedBooking.date} ${confirmedBooking.time})`,
      url: "/admin/notifications",
    });

    return NextResponse.json({
      booking: confirmedBooking,
      accessToken,
    });
  } catch (error) {
    if (error instanceof Error && error.message === "SLOT_TAKEN") {
      return NextResponse.json(
        { error: "That time slot was just reserved by another patient. Please pick a different time." },
        { status: 409 }
      );
    }
    if (error instanceof Error && error.message === "OTP_ALREADY_USED") {
      return NextResponse.json(
        { error: "This verification code was already used." },
        { status: 400 }
      );
    }
    console.error("[confirm] Error:", error);
    return NextResponse.json(
      { error: "Unable to confirm booking. Please try again." },
      { status: 500 }
    );
  }
}
