import { NextRequest, NextResponse } from "next/server";
import { getAdminFirestore } from "@/lib/firebase-admin";
import {
  buildSlotKey,
  verifyBookingAccessToken,
} from "@/lib/booking-security";
import { sendBrevoEmail } from "@/lib/brevo";
import { notifyStaffViaPush } from "@/lib/staff-push";

interface ManageBookingBody {
  bookingId: string;
  accessToken: string;
  action: "reschedule" | "cancel";
  newDate?: string;
  newTime?: string;
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as ManageBookingBody;
    const { bookingId, accessToken, action, newDate, newTime } = body;

    if (!bookingId || !accessToken || !action) {
      return NextResponse.json(
        { error: "Missing required booking management parameters." },
        { status: 400 }
      );
    }

    const tokenCheck = verifyBookingAccessToken(accessToken, bookingId);
    if (!tokenCheck.valid) {
      return NextResponse.json(
        { error: "Your verification session expired. Please verify your booking again." },
        { status: 401 }
      );
    }

    const db = getAdminFirestore();
    const bookingRef = db.collection("bookings").doc(bookingId);

    const updatedBooking = await db.runTransaction(async (tx) => {
      const bookingSnap = await tx.get(bookingRef);
      if (!bookingSnap.exists) {
        throw new Error("NOT_FOUND");
      }

      const booking = bookingSnap.data() as {
        bookingId: string;
        doctorId: string;
        doctorName: string;
        date: string;
        time: string;
        slotKey?: string;
        patientName: string;
        normalizedPhone: string;
        email: string;
        status: string;
        [key: string]: unknown;
      };
      if (booking.normalizedPhone !== tokenCheck.phone) {
        throw new Error("UNAUTHORIZED");
      }

      const now = Date.now();

      if (action === "cancel") {
        if (booking.slotKey) {
          tx.delete(db.collection("slots").doc(booking.slotKey));
        }
        tx.update(bookingRef, {
          status: "cancelled",
          cancelledAt: now,
          updatedAt: now,
        });
        tx.set(db.collection("notifications").doc(), {
          type: "booking_cancelled",
          title: "Appointment Cancelled",
          message: `${booking.patientName} cancelled Booking #${bookingId} (${booking.date} at ${booking.time}).`,
          bookingId,
          read: false,
          createdAt: now,
        });
        return { ...booking, status: "cancelled", updatedAt: now };
      }

      if (action === "reschedule") {
        if (!newDate || !newTime) {
          throw new Error("MISSING_SLOT");
        }
        const newSlotKey = buildSlotKey(booking.doctorId, newDate, newTime);
        const newSlotRef = db.collection("slots").doc(newSlotKey);
        const newSlotSnap = await tx.get(newSlotRef);

        if (
          newSlotSnap.exists &&
          newSlotSnap.data()?.status === "booked" &&
          newSlotSnap.data()?.bookingId !== bookingId
        ) {
          throw new Error("SLOT_TAKEN");
        }

        if (booking.slotKey && booking.slotKey !== newSlotKey) {
          tx.delete(db.collection("slots").doc(booking.slotKey));
        }

        tx.set(newSlotRef, {
          status: "booked",
          bookingId,
          doctorId: booking.doctorId,
          date: newDate,
          time: newTime,
          updatedAt: now,
        });

        tx.update(bookingRef, {
          date: newDate,
          time: newTime,
          slotKey: newSlotKey,
          status: "confirmed",
          updatedAt: now,
        });

        tx.set(db.collection("notifications").doc(), {
          type: "booking_rescheduled",
          title: "Appointment Rescheduled",
          message: `${booking.patientName} rescheduled #${bookingId} to ${newDate} at ${newTime}.`,
          bookingId,
          read: false,
          createdAt: now,
        });

        return {
          ...booking,
          date: newDate,
          time: newTime,
          slotKey: newSlotKey,
          status: "confirmed",
          updatedAt: now,
        };
      }

      throw new Error("INVALID_ACTION");
    });

    await sendBrevoEmail({
      toEmail: updatedBooking.email,
      toName: updatedBooking.patientName,
      subject:
        action === "cancel"
          ? `Cancelled: Booking #${bookingId}`
          : `Rescheduled: Booking #${bookingId}`,
      htmlContent:
        action === "cancel"
          ? `<p>Your BrightNest Dental Booking <strong>#${bookingId}</strong> has been cancelled.</p>`
          : `<p>Your BrightNest Dental Booking <strong>#${bookingId}</strong> has been rescheduled to <strong>${updatedBooking.date} at ${updatedBooking.time}</strong> with ${updatedBooking.doctorName}.</p>`,
    });

    await notifyStaffViaPush({
      title:
        action === "cancel"
          ? "Appointment Cancelled"
          : "Appointment Rescheduled",
      body: `${updatedBooking.patientName} (#${bookingId}) ${
        action === "cancel"
          ? "cancelled their visit."
          : `moved to ${updatedBooking.date} at ${updatedBooking.time}.`
      }`,
      url: "/admin/notifications",
    });

    return NextResponse.json({ booking: updatedBooking });
  } catch (error) {
    if (error instanceof Error) {
      if (error.message === "SLOT_TAKEN") {
        return NextResponse.json(
          { error: "That new time slot is already booked. Please choose another." },
          { status: 409 }
        );
      }
      if (error.message === "NOT_FOUND") {
        return NextResponse.json({ error: "Booking not found." }, { status: 404 });
      }
      if (error.message === "MISSING_SLOT") {
        return NextResponse.json(
          { error: "Please select a new date and time." },
          { status: 400 }
        );
      }
    }
    console.error("[manage] Error:", error);
    return NextResponse.json(
      { error: "Unable to update booking." },
      { status: 500 }
    );
  }
}
