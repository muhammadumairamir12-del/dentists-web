"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { PublicShell } from "@/components/PublicShell";
import { BookingStepper } from "@/components/BookingStepper";
import { getDoctorNameById, getServiceById } from "@/lib/booking-catalog";
import { CLINIC_INFO } from "@/data/demoData";
import {
  DEFAULT_BOOKING_DRAFT,
  clearBookingDraft,
  loadBookingDraft,
  saveBookingDraft,
  saveVerifiedBookingSession,
  type VerifiedBookingRecord,
} from "@/lib/booking-store";

export default function BookReviewPage() {
  const router = useRouter();
  const [draft, setDraft] = useState(DEFAULT_BOOKING_DRAFT);
  const [digits, setDigits] = useState<string[]>(["", "", "", "", "", ""]);
  const [error, setError] = useState<string | null>(null);
  const [confirming, setConfirming] = useState(false);
  const [resending, setResending] = useState(false);

  useEffect(() => {
    const loaded = loadBookingDraft();
    setDraft(loaded);
    if (!loaded.otpId) {
      router.replace("/book/step-3");
    }
  }, [router]);

  const service = getServiceById(draft.serviceId);
  const doctorName = getDoctorNameById(draft.doctorId);

  function handleDigitChange(index: number, value: string) {
    const clean = value.replace(/\D/g, "");
    if (!clean) {
      const next = [...digits];
      next[index] = "";
      setDigits(next);
      return;
    }

    if (clean.length > 1) {
      const pasted = clean.slice(0, 6).split("");
      const next = ["", "", "", "", "", ""];
      pasted.forEach((char, i) => {
        next[i] = char;
      });
      setDigits(next);
      return;
    }

    const next = [...digits];
    next[index] = clean;
    setDigits(next);

    if (index < 5) {
      const nextInput = document.getElementById(`otp-digit-${index + 1}`);
      nextInput?.focus();
    }
  }

  async function handleResend() {
    setError(null);
    setResending(true);
    try {
      const res = await fetch("/api/bookings/request-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          serviceId: draft.serviceId,
          doctorId: draft.doctorId,
          date: draft.date,
          time: draft.time,
          patientType: draft.patientType,
          patientName: draft.patientName,
          dob: draft.dob,
          phone: draft.phone,
          email: draft.email,
          note: draft.note,
        }),
      });
      const data = (await res.json()) as {
        otpId?: string;
        devPreviewCode?: string;
        error?: string;
      };
      if (!res.ok || !data.otpId) {
        setError(data.error || "Unable to resend verification code.");
        return;
      }
      const updated = saveBookingDraft({
        otpId: data.otpId,
        devPreviewCode: data.devPreviewCode,
      });
      setDraft(updated);
      setDigits(["", "", "", "", "", ""]);
    } catch {
      setError("Unable to resend code.");
    } finally {
      setResending(false);
    }
  }

  async function handleConfirm() {
    const code = digits.join("");
    if (code.length !== 6) {
      setError("Please enter all 6 digits of your verification code.");
      return;
    }
    if (!draft.otpId) {
      setError("Verification session expired. Please go back and resend.");
      return;
    }

    setError(null);
    setConfirming(true);
    try {
      const res = await fetch("/api/bookings/confirm", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ otpId: draft.otpId, code }),
      });
      const data = (await res.json()) as {
        booking?: VerifiedBookingRecord;
        accessToken?: string;
        error?: string;
      };

      if (!res.ok || !data.booking || !data.accessToken) {
        setError(data.error || "Unable to verify code.");
        return;
      }

      saveVerifiedBookingSession({
        booking: data.booking,
        accessToken: data.accessToken,
      });
      clearBookingDraft();
      router.push("/book/confirmed");
    } catch {
      setError("Network error while confirming your booking.");
    } finally {
      setConfirming(false);
    }
  }

  return (
    <PublicShell>
      <section className="bg-light-surface py-gutter-xl lg:py-gutter-2xl">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl flex flex-col gap-gutter-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
            <div>
              <span className="font-label text-label-md uppercase tracking-wider text-button-blue">
                Online Scheduling
              </span>
              <h1 className="font-display text-display-lg-mobile lg:text-headline-lg text-navy-text mt-1">
                Review &amp; confirm
              </h1>
            </div>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Double-check your visit details and enter your 6-digit code.
            </p>
          </div>

          <BookingStepper currentStep={4} />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
            {/* Left 7 Cols: Summary + Patient Details + Policy */}
            <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
              <div className="rounded-xl bg-light-surface border border-light-outline-variant p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span
                      className="material-symbols-outlined text-xl text-button-blue"
                      aria-hidden="true"
                    >
                      event_note
                    </span>
                    <h2 className="font-headline text-title-lg text-navy-text">
                      Appointment summary
                    </h2>
                  </div>
                </div>

                <div className="rounded-lg bg-soft-blue/50 border border-light-outline-variant p-gutter-md flex items-center justify-between gap-4">
                  <div>
                    <p className="font-label text-label-sm text-light-on-surface-variant">
                      Service &amp; Provider
                    </p>
                    <p className="font-headline text-title-md text-navy-text">
                      {service.title}
                    </p>
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      {service.duration} • {service.priceLabel} • {doctorName}
                    </p>
                  </div>
                  <Link
                    href="/book"
                    className="font-label text-label-md text-button-blue hover:underline shrink-0"
                  >
                    Edit
                  </Link>
                </div>

                <div className="rounded-lg bg-soft-blue/50 border border-light-outline-variant p-gutter-md flex items-center justify-between gap-4">
                  <div>
                    <p className="font-label text-label-sm text-light-on-surface-variant">
                      Date, Time &amp; Studio
                    </p>
                    <p className="font-headline text-title-md text-navy-text">
                      {draft.date} at {draft.time}
                    </p>
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      {CLINIC_INFO.addressLine1}
                    </p>
                  </div>
                  <Link
                    href="/book/step-2"
                    className="font-label text-label-md text-button-blue hover:underline shrink-0"
                  >
                    Edit
                  </Link>
                </div>
              </div>

              <div className="rounded-xl bg-light-surface border border-light-outline-variant p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span
                      className="material-symbols-outlined text-xl text-button-blue"
                      aria-hidden="true"
                    >
                      person
                    </span>
                    <h2 className="font-headline text-title-lg text-navy-text">
                      Patient details
                    </h2>
                  </div>
                  <Link
                    href="/book/step-3"
                    className="font-label text-label-md text-button-blue hover:underline"
                  >
                    Edit
                  </Link>
                </div>

                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                  <div>
                    <dt className="font-label text-label-sm text-light-on-surface-variant">
                      Full Name
                    </dt>
                    <dd className="font-headline text-title-md text-navy-text">
                      {draft.patientName}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-label text-label-sm text-light-on-surface-variant">
                      Patient Status
                    </dt>
                    <dd className="font-headline text-title-md text-navy-text">
                      {draft.patientType === "returning"
                        ? "Returning Patient"
                        : "New Patient"}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-label text-label-sm text-light-on-surface-variant">
                      Mobile Phone
                    </dt>
                    <dd className="font-body text-body-md text-navy-text">
                      {draft.phone}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-label text-label-sm text-light-on-surface-variant">
                      Email Address
                    </dt>
                    <dd className="font-body text-body-md text-navy-text">
                      {draft.email}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-label text-label-sm text-light-on-surface-variant">
                      Date of Birth
                    </dt>
                    <dd className="font-body text-body-md text-navy-text">
                      {draft.dob}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-label text-label-sm text-light-on-surface-variant">
                      Note for Dentist
                    </dt>
                    <dd className="font-body text-body-md text-navy-text">
                      {draft.note || "None"}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="rounded-xl bg-soft-blue/50 border border-light-outline-variant p-gutter-md flex items-start gap-3">
                <span
                  className="material-symbols-outlined text-xl text-button-blue mt-0.5"
                  aria-hidden="true"
                >
                  info
                </span>
                <div>
                  <h3 className="font-headline text-title-md text-navy-text">
                    24-hour cancellation policy
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    Reschedule or cancel free of charge up to 24 hours before
                    your visit. Changes within 24 hours or missed visits may
                    incur a $50 studio fee.
                  </p>
                </div>
              </div>
            </div>

            {/* Right 5 Cols: 6-digit OTP Verification */}
            <aside className="lg:col-span-5 lg:sticky lg:top-24">
              <div className="rounded-xl bg-light-surface border border-light-outline-variant p-gutter-lg shadow-xl shadow-navy-text/10 flex flex-col gap-gutter-md">
                <div className="flex items-center justify-between pb-3 border-b border-light-outline-variant/60">
                  <h2 className="font-headline text-title-lg text-navy-text">
                    Verify &amp; confirm
                  </h2>
                  <span className="px-2.5 py-0.5 rounded-full bg-soft-blue border border-light-outline-variant font-label text-label-sm text-button-blue">
                    Step 4 of 4
                  </span>
                </div>

                <p className="font-body text-body-md text-light-on-surface-variant">
                  We emailed a 6-digit verification code to{" "}
                  <strong className="text-navy-text">{draft.email}</strong> to
                  hold your slot.
                </p>

                {draft.devPreviewCode && (
                  <div className="rounded-md bg-soft-blue border border-button-blue/40 px-3.5 py-2.5 font-label text-label-sm text-navy-text">
                    Local Dev Preview Code:{" "}
                    <strong className="text-button-blue tracking-widest">
                      {draft.devPreviewCode}
                    </strong>
                  </div>
                )}

                {error && (
                  <div
                    role="alert"
                    className="rounded-md bg-light-error/10 border border-light-error/30 px-3.5 py-2.5 font-body text-body-md text-light-error"
                  >
                    {error}
                  </div>
                )}

                <div className="flex items-center justify-between text-label-sm font-label">
                  <button
                    type="button"
                    disabled={resending}
                    onClick={handleResend}
                    className="text-button-blue hover:underline cursor-pointer disabled:opacity-50"
                  >
                    {resending ? "Sending..." : "Resend code"}
                  </button>
                  <span className="text-light-on-surface-variant">
                    Expires in 10 min
                  </span>
                </div>

                <div className="flex flex-col gap-2">
                  <span className="font-label text-label-sm text-navy-text">
                    Enter 6-digit code
                  </span>
                  <div className="grid grid-cols-6 gap-2">
                    {digits.map((digit, idx) => (
                      <input
                        key={idx}
                        id={`otp-digit-${idx}`}
                        type="text"
                        inputMode="numeric"
                        maxLength={6}
                        value={digit}
                        onChange={(e) => handleDigitChange(idx, e.target.value)}
                        className="h-12 rounded-md border border-light-outline-variant bg-light-surface text-center font-headline text-title-lg text-navy-text focus:border-button-blue focus:outline-none"
                      />
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  disabled={confirming}
                  onClick={handleConfirm}
                  className="w-full inline-flex items-center justify-center gap-2 px-gutter-lg py-3.5 rounded-md bg-button-blue text-light-on-primary font-label text-label-lg hover:bg-light-on-primary-container disabled:opacity-60 transition-colors cursor-pointer"
                >
                  <span
                    className="material-symbols-outlined text-lg"
                    aria-hidden="true"
                  >
                    check_circle
                  </span>
                  <span>
                    {confirming ? "Confirming..." : "Confirm Booking"}
                  </span>
                </button>

                <Link
                  href="/book/step-3"
                  className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-md border border-light-outline-variant bg-light-surface text-navy-text font-label text-label-md hover:border-button-blue transition-colors"
                >
                  <span
                    className="material-symbols-outlined text-base"
                    aria-hidden="true"
                  >
                    arrow_back
                  </span>
                  <span>Back to Patient Details</span>
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
