import { NextRequest, NextResponse } from "next/server";
import { getAdminFirestore } from "@/lib/firebase-admin";
import { verifyBookingAccessToken } from "@/lib/booking-security";
import { generateBookingVoucherPdf } from "@/lib/voucher-pdf";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const bookingId = searchParams.get("bookingId");
  const token = searchParams.get("token");

  if (!bookingId || !token) {
    return NextResponse.json(
      { error: "Missing bookingId or verification token." },
      { status: 400 }
    );
  }

  const check = verifyBookingAccessToken(token, bookingId);
  if (!check.valid) {
    return NextResponse.json(
      { error: "Invalid or expired voucher token." },
      { status: 401 }
    );
  }

  try {
    const db = getAdminFirestore();
    const snap = await db.collection("bookings").doc(bookingId).get();
    if (!snap.exists) {
      return NextResponse.json({ error: "Booking not found." }, { status: 404 });
    }

    const booking = snap.data()!;
    const pdfBytes = await generateBookingVoucherPdf({
      bookingId: booking.bookingId,
      serviceTitle: booking.serviceTitle,
      duration: booking.duration,
      priceLabel: booking.priceLabel,
      doctorName: booking.doctorName,
      date: booking.date,
      time: booking.time,
      patientName: booking.patientName,
      patientPhone: booking.phone,
      patientEmail: booking.email,
      status: booking.status,
    });

    return new NextResponse(Buffer.from(pdfBytes), {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="BrightNest-Pass-${booking.bookingId}.pdf"`,
        "Cache-Control": "no-store",
      },
    });
  } catch (error) {
    console.error("[voucher] Error generating PDF:", error);
    return NextResponse.json(
      { error: "Unable to generate PDF voucher." },
      { status: 500 }
    );
  }
}
