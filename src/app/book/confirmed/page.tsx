"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { PublicShell } from "@/components/PublicShell";
import { CLINIC_INFO } from "@/data/demoData";
import {
  loadVerifiedBookingSession,
  type VerifiedBookingSession,
} from "@/lib/booking-store";

export default function BookingConfirmedPage() {
  const [session, setSession] = useState<VerifiedBookingSession | null>(null);
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    setSession(loadVerifiedBookingSession());
    setChecked(true);
  }, []);

  function handleAddToCalendar() {
    if (!session) return;
    const { booking } = session;
    const ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//BrightNest Dental Studio//Booking Pass//EN",
      "BEGIN:VEVENT",
      `UID:${booking.bookingId}@brightnestdental.com`,
      `SUMMARY:${booking.serviceTitle} - BrightNest Dental Studio`,
      `DESCRIPTION:Booking ID: ${booking.bookingId}\\nProvider: ${booking.doctorName}\\nPatient: ${booking.patientName}`,
      `LOCATION:${CLINIC_INFO.addressLine1}, ${CLINIC_INFO.addressLine2}`,
      `DTSTART:${booking.date.replace(/-/g, "")}T100000`,
      `DTEND:${booking.date.replace(/-/g, "")}T110000`,
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n");

    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `BrightNest-${booking.bookingId}.ics`;
    a.click();
    URL.revokeObjectURL(url);
  }

  if (!checked) {
    return (
      <PublicShell>
        <section className="py-section bg-light-surface">
          <div className="max-w-3xl mx-auto px-gutter-md text-center font-body text-body-md text-light-on-surface-variant">
            Loading your appointment pass...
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
              Verification required
            </h1>
            <p className="font-body text-body-md text-light-on-surface-variant">
              For your privacy, appointment passes are only displayed after
              verifying your Booking ID, phone number, and one-time code.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-gutter-sm">
              <Link
                href="/my-booking"
                className="px-gutter-lg py-3 rounded-md bg-button-blue text-light-on-primary font-label text-label-lg hover:bg-light-on-primary-container transition-colors"
              >
                Verify My Booking
              </Link>
              <Link
                href="/book"
                className="px-gutter-lg py-3 rounded-md border border-light-outline-variant bg-light-surface text-navy-text font-label text-label-lg hover:border-button-blue transition-colors"
              >
                Book New Visit
              </Link>
            </div>
          </div>
        </section>
      </PublicShell>
    );
  }

  const { booking, accessToken } = session;
  const voucherUrl = `/api/bookings/voucher?bookingId=${encodeURIComponent(
    booking.bookingId
  )}&token=${encodeURIComponent(accessToken)}`;

  return (
    <PublicShell>
      <section className="bg-light-surface py-gutter-2xl lg:py-section">
        <div className="max-w-3xl mx-auto px-gutter-md flex flex-col items-center gap-gutter-lg text-center">
          <div className="w-14 h-14 rounded-full bg-soft-blue border-2 border-button-blue text-button-blue flex items-center justify-center">
            <span
              className="material-symbols-outlined text-3xl"
              aria-hidden="true"
            >
              check_circle
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2">
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-soft-blue border border-light-outline-variant font-label text-label-sm text-button-blue">
              <span
                className="material-symbols-outlined text-sm"
                aria-hidden="true"
              >
                verified
              </span>
              Confirmed
            </span>
            <span className="px-3 py-1 rounded-full bg-light-surface border border-light-outline-variant font-label text-label-sm text-navy-text">
              Booking ID: <strong>{booking.bookingId}</strong>
            </span>
          </div>

          <div>
            <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-navy-text">
              Your visit is confirmed
            </h1>
            <p className="font-body text-body-md lg:text-body-lg text-light-on-surface-variant mt-2">
              We&apos;ve sent your appointment pass and arrival details to{" "}
              <strong className="text-navy-text">{booking.email}</strong>.
            </p>
          </div>

          {/* Appointment Pass Card */}
          <div className="w-full text-left rounded-xl bg-light-surface border border-light-outline-variant shadow-xl shadow-navy-text/10 overflow-hidden mt-2">
            <div className="px-gutter-lg py-gutter-md bg-soft-blue/70 border-b border-light-outline-variant flex items-center justify-between gap-4">
              <div className="flex items-center gap-2 font-headline text-title-md text-navy-text">
                <span
                  className="material-symbols-outlined text-xl text-button-blue"
                  aria-hidden="true"
                >
                  confirmation_number
                </span>
                <span>BrightNest Appointment Pass</span>
              </div>
              <span className="font-label text-label-sm text-light-on-surface-variant">
                Ref #{booking.bookingId}
              </span>
            </div>

            <div className="p-gutter-lg grid grid-cols-1 md:grid-cols-12 gap-gutter-lg items-center">
              <div className="md:col-span-8 flex flex-col gap-gutter-md">
                <div className="pb-gutter-sm border-b border-light-outline-variant/60">
                  <span className="font-label text-label-sm uppercase tracking-wider text-button-blue">
                    Scheduled Treatment
                  </span>
                  <h2 className="font-headline text-title-lg text-navy-text mt-1">
                    {booking.serviceTitle}
                  </h2>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    {booking.duration} • {booking.priceLabel} estimated •{" "}
                    {booking.doctorName}
                  </p>
                </div>

                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                  <div>
                    <dt className="font-label text-label-sm text-light-on-surface-variant">
                      Date &amp; Time
                    </dt>
                    <dd className="font-headline text-title-md text-navy-text">
                      {booking.date} • {booking.time}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-label text-label-sm text-light-on-surface-variant">
                      Patient
                    </dt>
                    <dd className="font-headline text-title-md text-navy-text">
                      {booking.patientName}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-label text-label-sm text-light-on-surface-variant">
                      Studio Location
                    </dt>
                    <dd className="font-body text-body-md text-navy-text">
                      {CLINIC_INFO.addressLine1}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-label text-label-sm text-light-on-surface-variant">
                      Front Desk Phone
                    </dt>
                    <dd className="font-body text-body-md text-navy-text tabular-nums">
                      {CLINIC_INFO.phoneDisplay}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="md:col-span-4 rounded-lg bg-soft-blue/70 border border-light-outline-variant p-gutter-md flex flex-col items-center justify-center gap-2 text-center">
                <div className="w-28 h-28 rounded-md bg-light-surface border border-light-outline-variant flex items-center justify-center text-navy-text">
                  <span
                    className="material-symbols-outlined text-6xl"
                    aria-hidden="true"
                  >
                    qr_code_2
                  </span>
                </div>
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  Scan at front desk check-in
                </span>
              </div>
            </div>

            <div className="px-gutter-lg py-gutter-md bg-soft-blue/30 border-t border-light-outline-variant flex flex-wrap items-center justify-between gap-gutter-sm">
              <div className="flex flex-wrap items-center gap-gutter-sm">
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
                  <span>Download PDF</span>
                </a>
                <button
                  type="button"
                  onClick={handleAddToCalendar}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-md border border-light-outline-variant bg-light-surface text-navy-text font-label text-label-md hover:border-button-blue transition-colors cursor-pointer"
                >
                  <span
                    className="material-symbols-outlined text-base text-button-blue"
                    aria-hidden="true"
                  >
                    calendar_add_on
                  </span>
                  <span>Add to Calendar</span>
                </button>
              </div>

              <Link
                href="/manage-booking"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-md bg-button-blue text-light-on-primary font-label text-label-md hover:bg-light-on-primary-container transition-colors"
              >
                <span>View My Booking</span>
                <span
                  className="material-symbols-outlined text-base"
                  aria-hidden="true"
                >
                  arrow_forward
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
