import crypto from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { getAdminFirestore } from "@/lib/firebase-admin";
import {
  OTP_EXPIRY_MS,
  OTP_MAX_ATTEMPTS,
  generateOtpCode,
  hashOtpCode,
  normalizePhone,
} from "@/lib/booking-security";
import { sendBrevoEmail } from "@/lib/brevo";

export async function POST(request: NextRequest) {
  try {
    const { bookingId, phone } = (await request.json()) as {
      bookingId?: string;
      phone?: string;
    };

    const cleanId = (bookingId || "").trim().toUpperCase();
    const cleanPhone = normalizePhone(phone || "");

    if (!cleanId || cleanPhone.length < 7) {
      return NextResponse.json(
        { error: "Please enter a valid Booking ID and phone number." },
        { status: 400 }
      );
    }

    const db = getAdminFirestore();
    const bookingSnap = await db.collection("bookings").doc(cleanId).get();

    if (!bookingSnap.exists) {
      return NextResponse.json(
        { error: "No booking matched that Booking ID and phone number." },
        { status: 404 }
      );
    }

    const booking = bookingSnap.data()!;
    if (booking.normalizedPhone !== cleanPhone) {
      return NextResponse.json(
        { error: "No booking matched that Booking ID and phone number." },
        { status: 404 }
      );
    }

    const otpCode = generateOtpCode();
    const { hash, salt } = hashOtpCode(otpCode);
    const otpId = crypto.randomUUID();
    const expiresAt = Date.now() + OTP_EXPIRY_MS;

    await db.collection("bookingOtps").doc(otpId).set({
      purpose: "lookup_booking",
      bookingId: cleanId,
      normalizedPhone: cleanPhone,
      codeHash: hash,
      codeSalt: salt,
      attempts: 0,
      maxAttempts: OTP_MAX_ATTEMPTS,
      expiresAt,
      createdAt: Date.now(),
      used: false,
    });

    const emailRes = await sendBrevoEmail({
      toEmail: booking.email,
      toName: booking.patientName,
      subject: `Verification code for Booking #${cleanId}: ${otpCode}`,
      htmlContent: `
        <div style="font-family: Arial, sans-serif; color: #0F2744; max-width: 520px; margin: 0 auto;">
          <h2 style="color: #1668C7;">Manage your BrightNest Dental booking</h2>
          <p>Use this 6-digit code to view or update Booking <strong>#${cleanId}</strong>:</p>
          <div style="font-size: 28px; font-weight: bold; letter-spacing: 6px; padding: 14px 20px; background: #F3F9FF; border: 1px solid #D4E3FF; border-radius: 12px; display: inline-block; margin: 12px 0;">
            ${otpCode}
          </div>
          <p style="font-size: 13px; color: #324866;">Expires in 10 minutes.</p>
        </div>
      `,
      textContent: `Your verification code for Booking #${cleanId} is ${otpCode}.`,
    });

    const maskedEmail = booking.email.replace(
      /^(.)(.*)(@.*)$/,
      (_m: string, a: string, b: string, c: string) =>
        `${a}${"*".repeat(Math.min(4, b.length))}${c}`
    );

    return NextResponse.json({
      otpId,
      expiresAt,
      maskedEmail,
      emailSent: emailRes.sent,
      ...(process.env.NODE_ENV !== "production" && !emailRes.sent
        ? { devPreviewCode: otpCode }
        : {}),
    });
  } catch (error) {
    console.error("[lookup] Error:", error);
    return NextResponse.json(
      { error: "Unable to look up booking right now." },
      { status: 500 }
    );
  }
}
