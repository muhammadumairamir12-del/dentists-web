import crypto from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { getAdminFirestore } from "@/lib/firebase-admin";
import {
  BOOKING_DOCTORS,
  getDoctorNameById,
  getServiceById,
} from "@/lib/booking-catalog";
import {
  OTP_EXPIRY_MS,
  OTP_MAX_ATTEMPTS,
  buildSlotKey,
  generateOtpCode,
  hashOtpCode,
  normalizePhone,
} from "@/lib/booking-security";
import { sendBrevoEmail } from "@/lib/brevo";

interface RequestOtpBody {
  serviceId: string;
  doctorId: string;
  date: string;
  time: string;
  patientType: "new" | "returning";
  patientName: string;
  dob: string;
  phone: string;
  email: string;
  note?: string;
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as RequestOtpBody;
    const {
      serviceId,
      doctorId,
      date,
      time,
      patientType,
      patientName,
      dob,
      phone,
      email,
      note,
    } = body;

    if (
      !serviceId ||
      !doctorId ||
      !date ||
      !time ||
      !patientName?.trim() ||
      !dob?.trim() ||
      !phone?.trim() ||
      !email?.trim()
    ) {
      return NextResponse.json(
        { error: "All required booking fields must be provided." },
        { status: 400 }
      );
    }

    const normalizedPhone = normalizePhone(phone);
    if (normalizedPhone.length < 7) {
      return NextResponse.json(
        { error: "Please enter a valid mobile phone number." },
        { status: 400 }
      );
    }

    const db = getAdminFirestore();

    // Verify slot is still open before issuing OTP
    if (doctorId === "any") {
      const refs = BOOKING_DOCTORS.map((d) =>
        db.collection("slots").doc(buildSlotKey(d.id, date, time))
      );
      const snaps = await db.getAll(...refs);
      const hasOpen = snaps.some(
        (s) => !s.exists || s.data()?.status !== "booked"
      );
      if (!hasOpen) {
        return NextResponse.json(
          { error: "This time slot is no longer available. Please choose another time." },
          { status: 409 }
        );
      }
    } else {
      const slotSnap = await db
        .collection("slots")
        .doc(buildSlotKey(doctorId, date, time))
        .get();
      if (slotSnap.exists && slotSnap.data()?.status === "booked") {
        return NextResponse.json(
          { error: "This time slot was just booked. Please select another time." },
          { status: 409 }
        );
      }
    }

    const service = getServiceById(serviceId);
    const doctorName = getDoctorNameById(doctorId);
    const otpCode = generateOtpCode();
    const { hash, salt } = hashOtpCode(otpCode);
    const otpId = crypto.randomUUID();
    const expiresAt = Date.now() + OTP_EXPIRY_MS;

    await db.collection("bookingOtps").doc(otpId).set({
      purpose: "create_booking",
      codeHash: hash,
      codeSalt: salt,
      attempts: 0,
      maxAttempts: OTP_MAX_ATTEMPTS,
      expiresAt,
      createdAt: Date.now(),
      used: false,
      payload: {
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
        dob: dob.trim(),
        phone: phone.trim(),
        normalizedPhone,
        email: email.trim().toLowerCase(),
        note: (note || "").trim().slice(0, 500),
      },
    });

    const emailRes = await sendBrevoEmail({
      toEmail: email.trim().toLowerCase(),
      toName: patientName.trim(),
      subject: `Your BrightNest Dental verification code: ${otpCode}`,
      htmlContent: `
        <div style="font-family: Arial, sans-serif; color: #0F2744; max-width: 520px; margin: 0 auto;">
          <h2 style="color: #1668C7;">Confirm your BrightNest Dental visit</h2>
          <p>Hi ${patientName.trim()},</p>
          <p>Use this 6-digit verification code to confirm your <strong>${service.title}</strong> on <strong>${date} at ${time}</strong>:</p>
          <div style="font-size: 28px; font-weight: bold; letter-spacing: 6px; padding: 14px 20px; background: #F3F9FF; border: 1px solid #D4E3FF; border-radius: 12px; display: inline-block; margin: 12px 0;">
            ${otpCode}
          </div>
          <p style="font-size: 13px; color: #324866;">This code expires in 10 minutes.</p>
        </div>
      `,
      textContent: `Your BrightNest Dental verification code is ${otpCode}. It expires in 10 minutes.`,
    });

    return NextResponse.json({
      otpId,
      expiresAt,
      emailSent: emailRes.sent,
      ...(process.env.NODE_ENV !== "production" && !emailRes.sent
        ? { devPreviewCode: otpCode }
        : {}),
    });
  } catch (error) {
    console.error("[request-otp] Error:", error);
    return NextResponse.json(
      { error: "Unable to send verification code. Please check Firebase configuration." },
      { status: 500 }
    );
  }
}
