"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { PublicShell } from "@/components/PublicShell";
import { CLINIC_INFO, DEMO_DOCTORS } from "@/data/demoData";
import { FLAT_TIME_SLOTS } from "@/lib/booking-catalog";
import {
  loadVerifiedBookingSession,
  saveVerifiedBookingSession,
  type VerifiedBookingRecord,
  type VerifiedBookingSession,
} from "@/lib/booking-store";

export default function ManageBookingPage() {
  const [session, setSession] = useState<VerifiedBookingSession | null>(null);
  const [checked, setChecked] = useState(false);
  const [rescheduleOpen, setRescheduleOpen] = useState(false);
  const [newDate, setNewDate] = useState("2027-01-13");
  const [newTime, setNewTime] = useState("10:00 AM");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loaded = loadVerifiedBookingSession();
    setSession(loaded);
    if (loaded) {
      setNewDate(loaded.booking.date);
      setNewTime(loaded.booking.time);
    }
    setChecked(true);
  }, []);

  async function handleAction(action: "reschedule" | "cancel") {
    if (!session) return;
    setError(null);
    setMessage(null);
    setBusy(true);
    try {
      const res = await fetch("/api/bookings/manage", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          bookingId: session.booking.bookingId,
          accessToken: session.accessToken,
          action,
          ...(action === "reschedule" ? { newDate, newTime } : {}),
        }),
      });
      const data = (await res.json()) as {
        booking?: VerifiedBookingRecord;
        error?: string;
      };
      if (!res.ok || !data.booking) {
        setError(data.error || "Unable to update booking.");
        return;
      }
      const nextSession = { ...session, booking: data.booking };
      saveVerifiedBookingSession(nextSession);
      setSession(nextSession);
      setRescheduleOpen(false);
      setMessage(
        action === "cancel"
          ? "Your appointment has been cancelled."
          : `Rescheduled to ${data.booking.date} at ${data.booking.time}.`
      );
    } catch {
      setError("Network error while updating your booking.");
    } finally {
      setBusy(false);
    }
  }

  if (!checked) {
    return (
      <PublicShell>
        <section className="py-section bg-light-surface">
          <div className="max-w-3xl mx-auto px-gutter-md text-center font-body text-body-md text-light-on-surface-variant">
            Loading booking details...
          </div>
        </section>
      </PublicShell>
    );
  }

  if (!session) {
    return (
      <PublicShell>
        <section className="py-section bg-light-surface">
          <div className="max-w-xl mx-auto px-gutter-md text-center flex flex-col items-center gap-gutter-md">
            <div className="w-14 h-14 rounded-full bg-soft-blue border border-light-outline-variant text-button-blue flex items-center justify-center">
              <span
                className="material-symbols-outlined text-2xl"
                aria-hidden="true"
              >
                lock
              </span>
            </div>
            <h1 className="font-display text-headline-lg-mobile lg:text-headline-lg text-navy-text">
              Verify your booking first
            </h1>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Enter your Booking ID, phone number, and one-time verification
              code to view or manage your appointment.
            </p>
            <Link
              href="/my-booking"
              className="px-gutter-lg py-3 rounded-md bg-button-blue text-light-on-primary font-label text-label-lg hover:bg-light-on-primary-container transition-colors"
            >
              Go to Booking Lookup
            </Link>
          </div>
        </section>
      </PublicShell>
    );
  }

  const { booking, accessToken } = session;
  const isCancelled = booking.status === "cancelled";
  const doctorObj = DEMO_DOCTORS.find((d) => d.id === booking.doctorId);
  const voucherUrl = `/api/bookings/voucher?bookingId=${encodeURIComponent(
    booking.bookingId
  )}&token=${encodeURIComponent(accessToken)}`;

  return (
    <PublicShell>
      <section className="bg-light-surface py-gutter-xl lg:py-gutter-2xl">
        <div className="max-w-4xl mx-auto px-gutter-md flex flex-col gap-gutter-lg">
          <Link
            href="/my-booking"
            className="inline-flex items-center gap-1.5 font-label text-label-md text-button-blue hover:underline w-fit"
          >
            <span
              className="material-symbols-outlined text-base"
              aria-hidden="true"
            >
              arrow_back
            </span>
            <span>Back to Booking Lookup</span>
          </Link>

          <h1 className="font-display text-display-lg-mobile lg:text-headline-lg text-navy-text">
            Manage your appointment
          </h1>

          {message && (
            <div className="rounded-md bg-soft-blue border border-button-blue/40 px-4 py-3 font-label text-label-md text-navy-text">
              {message}
            </div>
          )}
          {error && (
            <div
              role="alert"
              className="rounded-md bg-light-error/10 border border-light-error/30 px-4 py-3 font-body text-body-md text-light-error"
            >
              {error}
            </div>
          )}

          <div className="rounded-xl bg-light-surface border border-light-outline-variant shadow-xl shadow-navy-text/10 overflow-hidden">
            {/* Top Bar */}
            <div className="px-gutter-lg py-gutter-md border-b border-light-outline-variant/60 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="font-headline text-title-md text-navy-text">
                  Booking #{booking.bookingId}
                </span>
                <span
                  className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full font-label text-label-sm border ${
                    isCancelled
                      ? "bg-light-error/10 border-light-error/30 text-light-error"
                      : "bg-soft-blue border-light-outline-variant text-button-blue"
                  }`}
                >
                  {isCancelled ? "Cancelled" : "Confirmed"}
                </span>
              </div>
              <span className="font-label text-label-sm text-light-on-surface-variant">
                {booking.patientName} •{" "}
                {booking.patientType === "returning"
                  ? "Returning Patient"
                  : "New Patient"}
              </span>
            </div>

            {/* Progress Steps */}
            <div className="px-gutter-lg py-gutter-md bg-soft-blue/40 border-b border-light-outline-variant/60 grid grid-cols-2 sm:grid-cols-4 gap-3 font-label text-label-sm">
              <div className="flex items-center gap-2 text-navy-text">
                <span className="material-symbols-outlined text-base text-button-blue">
                  check_circle
                </span>
                <span>Booked</span>
              </div>
              <div className="flex items-center gap-2 text-navy-text">
                <span className="material-symbols-outlined text-base text-button-blue">
                  check_circle
                </span>
                <span>Confirmed</span>
              </div>
              <div className="flex items-center gap-2 text-button-blue">
                <span className="material-symbols-outlined text-base">
                  schedule
                </span>
                <span>{isCancelled ? "Cancelled" : "Upcoming Visit"}</span>
              </div>
              <div className="flex items-center gap-2 text-light-on-surface-variant">
                <span className="material-symbols-outlined text-base">
                  task_alt
                </span>
                <span>Completed</span>
              </div>
            </div>

            {/* Main Info */}
            <div className="p-gutter-lg grid grid-cols-1 md:grid-cols-12 gap-gutter-lg items-center">
              <div className="md:col-span-7 flex flex-col gap-gutter-md">
                <div>
                  <span className="font-label text-label-sm uppercase tracking-wider text-button-blue">
                    Treatment
                  </span>
                  <h2 className="font-headline text-title-lg text-navy-text mt-0.5">
                    {booking.serviceTitle}
                  </h2>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    {booking.duration} • {booking.priceLabel} estimated
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md pt-2 border-t border-light-outline-variant/60">
                  <div>
                    <span className="font-label text-label-sm text-light-on-surface-variant">
                      Date &amp; Time
                    </span>
                    <p className="font-headline text-title-md text-navy-text">
                      {booking.date} • {booking.time}
                    </p>
                  </div>
                  <div>
                    <span className="font-label text-label-sm text-light-on-surface-variant">
                      Studio
                    </span>
                    <p className="font-body text-body-md text-navy-text">
                      {CLINIC_INFO.addressLine1}
                    </p>
                  </div>
                </div>
              </div>

              <div className="md:col-span-5 rounded-lg bg-soft-blue/50 border border-light-outline-variant p-gutter-md flex items-center gap-3">
                <img
                  src={doctorObj?.imageUrl ?? "/images/team/elena-vance.jpg"}
                  alt={booking.doctorName}
                  className="w-12 h-12 rounded-full object-cover object-top border border-light-outline-variant shrink-0"
                />
                <div>
                  <span className="font-label text-label-sm text-light-on-surface-variant">
                    Your Dentist
                  </span>
                  <p className="font-headline text-title-md text-navy-text">
                    {booking.doctorName}
                  </p>
                  <p className="font-label text-label-sm text-button-blue">
                    {doctorObj?.role ?? "Dental Care Team"}
                  </p>
                </div>
              </div>
            </div>

            {/* Reschedule Drawer */}
            {rescheduleOpen && !isCancelled && (
              <div className="px-gutter-lg py-gutter-md bg-soft-blue/30 border-t border-light-outline-variant flex flex-col gap-gutter-md">
                <h3 className="font-headline text-title-md text-navy-text">
                  Select a new date &amp; time
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                  <div className="flex flex-col gap-1">
                    <label
                      htmlFor="newDate"
                      className="font-label text-label-sm text-navy-text"
                    >
                      New Date
                    </label>
                    <input
                      id="newDate"
                      type="date"
                      value={newDate}
                      onChange={(e) => setNewDate(e.target.value)}
                      className="rounded-md border border-light-outline-variant bg-light-surface px-3 py-2 font-body text-body-md text-navy-text"
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label
                      htmlFor="newTime"
                      className="font-label text-label-sm text-navy-text"
                    >
                      New Time
                    </label>
                    <select
                      id="newTime"
                      value={newTime}
                      onChange={(e) => setNewTime(e.target.value)}
                      className="rounded-md border border-light-outline-variant bg-light-surface px-3 py-2 font-body text-body-md text-navy-text"
                    >
                      {FLAT_TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="flex items-center gap-gutter-sm">
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => handleAction("reschedule")}
                    className="px-4 py-2 rounded-md bg-button-blue text-light-on-primary font-label text-label-md hover:bg-light-on-primary-container disabled:opacity-60 cursor-pointer"
                  >
                    {busy ? "Saving..." : "Confirm New Time"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setRescheduleOpen(false)}
                    className="px-4 py-2 rounded-md border border-light-outline-variant bg-light-surface text-navy-text font-label text-label-md cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}

            {/* Footer Actions */}
            <div className="px-gutter-lg py-gutter-md bg-soft-blue/20 border-t border-light-outline-variant flex flex-wrap items-center justify-between gap-gutter-sm">
              <a
                href={voucherUrl}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-md border border-light-outline-variant bg-light-surface text-navy-text font-label text-label-md hover:border-button-blue transition-colors"
              >
                <span
                  className="material-symbols-outlined text-base text-button-blue"
                  aria-hidden="true"
                >
                  picture_as_pdf
                </span>
                <span>Download Voucher</span>
              </a>

              {!isCancelled && (
                <div className="flex flex-wrap items-center gap-gutter-sm">
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => handleAction("cancel")}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-md border border-light-error/40 bg-light-surface text-light-error font-label text-label-md hover:bg-light-error/5 disabled:opacity-60 cursor-pointer"
                  >
                    <span
                      className="material-symbols-outlined text-base"
                      aria-hidden="true"
                    >
                      close
                    </span>
                    <span>Cancel Visit</span>
                  </button>
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => setRescheduleOpen((prev) => !prev)}
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-md bg-button-blue text-light-on-primary font-label text-label-md hover:bg-light-on-primary-container disabled:opacity-60 cursor-pointer"
                  >
                    <span
                      className="material-symbols-outlined text-base"
                      aria-hidden="true"
                    >
                      event_repeat
                    </span>
                    <span>Reschedule</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
