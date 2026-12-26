import { NextRequest, NextResponse } from "next/server";
import { getAdminFirestore } from "@/lib/firebase-admin";
import { sendBrevoEmail } from "@/lib/brevo";

function getTomorrowIsoDate(): string {
  const now = new Date();
  const tomorrow = new Date(now.getTime() + 24 * 60 * 60 * 1000);
  return tomorrow.toISOString().slice(0, 10);
}

export async function GET(request: NextRequest) {
  const cronSecret = process.env.CRON_SECRET;
  const authHeader = request.headers.get("authorization");

  if (!cronSecret || authHeader !== `Bearer ${cronSecret}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const targetDate = getTomorrowIsoDate();

  try {
    const db = getAdminFirestore();
    const snap = await db
      .collection("bookings")
      .where("date", "==", targetDate)
      .where("status", "==", "confirmed")
      .get();

    let sentCount = 0;
    for (const doc of snap.docs) {
      const b = doc.data();
      if (!b.email) continue;
      const res = await sendBrevoEmail({
        toEmail: b.email,
        toName: b.patientName,
        subject: `Reminder: Your BrightNest Dental visit tomorrow (${b.time})`,
        htmlContent: `
          <div style="font-family: Arial, sans-serif; color: #0F2744; max-width: 520px; margin: 0 auto;">
            <h2 style="color: #1668C7;">Appointment Reminder</h2>
            <p>Hi ${b.patientName},</p>
            <p>This is a friendly reminder of your <strong>${b.serviceTitle}</strong> tomorrow, <strong>${b.date} at ${b.time}</strong> with <strong>${b.doctorName}</strong>.</p>
            <p>Location: 420 Willowbrook Ave, Suite 200. Please arrive 10 minutes early.</p>
          </div>
        `,
        textContent: `Reminder: ${b.serviceTitle} tomorrow (${b.date}) at ${b.time} with ${b.doctorName}.`,
      });
      if (res.sent || res.devMode) sentCount += 1;
    }

    await db.collection("activityLog").add({
      actor: "system",
      role: "cron",
      action: "daily_reminders",
      summary: `Processed ${snap.size} confirmed visits for ${targetDate}; sent ${sentCount} reminders.`,
      createdAt: Date.now(),
    });

    return NextResponse.json({
      ok: true,
      targetDate,
      matchedBookings: snap.size,
      remindersProcessed: sentCount,
    });
  } catch (error) {
    console.error("[cron/reminders] Error:", error);
    return NextResponse.json(
      { error: "Failed to process next-day reminders." },
      { status: 500 }
    );
  }
}
