import { NextRequest, NextResponse } from "next/server";
import { getAdminFirestore } from "@/lib/firebase-admin";
import {
  createBookingAccessToken,
  verifyOtpHash,
} from "@/lib/booking-security";

export async function POST(request: NextRequest) {
  try {
    const { otpId, code } = (await request.json()) as {
      otpId?: string;
      code?: string;
    };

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
        { error: "Verification session not found." },
        { status: 404 }
      );
    }

    const otpData = otpSnap.data()!;
    if (otpData.purpose !== "lookup_booking" || otpData.used) {
      return NextResponse.json(
        { error: "Verification session is no longer valid." },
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
        { error: "Too many incorrect attempts. Please start lookup again." },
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
              : "Too many incorrect attempts. Please start lookup again.",
        },
        { status: 400 }
      );
    }

    const bookingSnap = await db
      .collection("bookings")
      .doc(otpData.bookingId)
      .get();

    if (!bookingSnap.exists) {
      return NextResponse.json(
        { error: "Booking record not found." },
        { status: 404 }
      );
    }

    await otpRef.update({ used: true, verifiedAt: Date.now() });

    const booking = bookingSnap.data()!;
    const accessToken = createBookingAccessToken(
      booking.bookingId,
      booking.normalizedPhone
    );

    return NextResponse.json({ booking, accessToken });
  } catch (error) {
    console.error("[verify-lookup] Error:", error);
    return NextResponse.json(
      { error: "Unable to verify code." },
      { status: 500 }
    );
  }
}
