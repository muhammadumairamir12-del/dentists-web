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
  loadBookingDraft,
  saveBookingDraft,
} from "@/lib/booking-store";

export default function BookStep3Page() {
  const router = useRouter();
  const [draft, setDraft] = useState(DEFAULT_BOOKING_DRAFT);
  const [patientType, setPatientType] = useState<"new" | "returning">("new");
  const [patientName, setPatientName] = useState("");
  const [dob, setDob] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [note, setNote] = useState("");
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const loaded = loadBookingDraft();
    setDraft(loaded);
    setPatientType(loaded.patientType);
    setPatientName(loaded.patientName);
    setDob(loaded.dob);
    setPhone(loaded.phone);
    setEmail(loaded.email);
    setNote(loaded.note);
    setConsent(loaded.consent);
  }, []);

  const service = getServiceById(draft.serviceId);
  const doctorName = getDoctorNameById(draft.doctorId);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (!patientName.trim() || !dob.trim() || !phone.trim() || !email.trim()) {
      setError("Please fill in all required fields marked with *.");
      return;
    }
    if (!consent) {
      setError("Please agree to the 24-hour cancellation policy to continue.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/bookings/request-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          serviceId: draft.serviceId,
          doctorId: draft.doctorId,
          date: draft.date,
          time: draft.time,
          patientType,
          patientName: patientName.trim(),
          dob: dob.trim(),
          phone: phone.trim(),
          email: email.trim(),
          note: note.trim(),
        }),
      });

      const data = (await res.json()) as {
        otpId?: string;
        devPreviewCode?: string;
        error?: string;
      };

      if (!res.ok || !data.otpId) {
        setError(data.error || "Unable to send verification code.");
        return;
      }

      saveBookingDraft({
        patientType,
        patientName: patientName.trim(),
        dob: dob.trim(),
        phone: phone.trim(),
        email: email.trim(),
        note: note.trim(),
        consent: true,
        otpId: data.otpId,
        devPreviewCode: data.devPreviewCode,
      });

      router.push("/book/review");
    } catch {
      setError("Network error while sending verification code.");
    } finally {
      setSubmitting(false);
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
                Your contact details
              </h1>
            </div>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Almost done — just let us know who we&apos;re welcoming.
            </p>
          </div>

          <BookingStepper currentStep={3} />

          <form
            onSubmit={handleSubmit}
            className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start"
          >
            <div className="lg:col-span-8 rounded-xl bg-light-surface border border-light-outline-variant p-gutter-lg lg:p-gutter-xl shadow-sm flex flex-col gap-gutter-lg">
              <div className="pb-3 border-b border-light-outline-variant/60">
                <h2 className="font-headline text-title-lg text-navy-text">
                  Patient information
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Fields marked with * are required to reserve your appointment.
                </p>
              </div>

              {error && (
                <div
                  role="alert"
                  className="rounded-md bg-light-error/10 border border-light-error/30 px-4 py-3 font-body text-body-md text-light-error"
                >
                  {error}
                </div>
              )}

              {/* Patient Type */}
              <div className="flex flex-col gap-2">
                <span className="font-label text-label-md text-navy-text">
                  Have you visited BrightNest Dental before? *
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                  {(
                    [
                      {
                        id: "new",
                        title: "New Patient",
                        subtitle: "First time at our studio",
                        icon: "person_add",
                      },
                      {
                        id: "returning",
                        title: "Returning Patient",
                        subtitle: "We'll match your chart",
                        icon: "how_to_reg",
                      },
                    ] as const
                  ).map((opt) => {
                    const isSelected = patientType === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setPatientType(opt.id)}
                        className={`text-left rounded-lg border p-gutter-md flex items-center justify-between gap-3 cursor-pointer ${
                          isSelected
                            ? "border-2 border-button-blue bg-soft-blue/40"
                            : "border-light-outline-variant bg-light-surface"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <span
                            className="material-symbols-outlined text-xl text-button-blue"
                            aria-hidden="true"
                          >
                            {opt.icon}
                          </span>
                          <div>
                            <p className="font-headline text-title-md text-navy-text">
                              {opt.title}
                            </p>
                            <p className="font-label text-label-sm text-light-on-surface-variant">
                              {opt.subtitle}
                            </p>
                          </div>
                        </div>
                        <span
                          className={`w-5 h-5 rounded-full flex items-center justify-center border shrink-0 ${
                            isSelected
                              ? "bg-button-blue border-button-blue text-light-on-primary"
                              : "border-light-outline-variant"
                          }`}
                        >
                          {isSelected && (
                            <span
                              className="material-symbols-outlined text-xs"
                              aria-hidden="true"
                            >
                              check
                            </span>
                          )}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="patientName"
                    className="font-label text-label-md text-navy-text"
                  >
                    Full Name *
                  </label>
                  <input
                    id="patientName"
                    type="text"
                    required
                    value={patientName}
                    onChange={(e) => setPatientName(e.target.value)}
                    placeholder="Jordan Taylor"
                    className="rounded-md border border-light-outline-variant bg-light-surface px-3.5 py-2.5 font-body text-body-md text-navy-text focus:border-button-blue focus:outline-none"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="dob"
                    className="font-label text-label-md text-navy-text"
                  >
                    Date of Birth *
                  </label>
                  <input
                    id="dob"
                    type="date"
                    required
                    value={dob}
                    onChange={(e) => setDob(e.target.value)}
                    className="rounded-md border border-light-outline-variant bg-light-surface px-3.5 py-2.5 font-body text-body-md text-navy-text focus:border-button-blue focus:outline-none"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="phone"
                    className="font-label text-label-md text-navy-text"
                  >
                    Mobile Phone *
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="(555) 019-2834"
                    className="rounded-md border border-light-outline-variant bg-light-surface px-3.5 py-2.5 font-body text-body-md text-navy-text focus:border-button-blue focus:outline-none"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="email"
                    className="font-label text-label-md text-navy-text"
                  >
                    Email Address *
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="jordan@example.com"
                    className="rounded-md border border-light-outline-variant bg-light-surface px-3.5 py-2.5 font-body text-body-md text-navy-text focus:border-button-blue focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="note"
                  className="font-label text-label-md text-navy-text"
                >
                  Optional Note for Your Dentist
                </label>
                <textarea
                  id="note"
                  rows={3}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Share sensitive teeth, dental anxiety, insurance carrier, or anything else helpful..."
                  className="rounded-md border border-light-outline-variant bg-light-surface px-3.5 py-2.5 font-body text-body-md text-navy-text focus:border-button-blue focus:outline-none"
                />
              </div>

              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  className="mt-1 h-4 w-4 rounded border-light-outline-variant text-button-blue focus:ring-button-blue"
                />
                <span className="font-body text-body-md text-light-on-surface-variant">
                  I agree to BrightNest Dental&apos;s{" "}
                  <strong className="text-navy-text">
                    24-hour cancellation policy
                  </strong>{" "}
                  and consent to receiving email or SMS appointment reminders. *
                </span>
              </label>
            </div>

            {/* Sticky Summary */}
            <aside className="lg:col-span-4 lg:sticky lg:top-24">
              <div className="rounded-xl bg-light-surface border border-light-outline-variant p-gutter-lg shadow-xl shadow-navy-text/10 flex flex-col gap-gutter-md">
                <div className="flex items-center justify-between pb-3 border-b border-light-outline-variant/60">
                  <h2 className="font-headline text-title-lg text-navy-text">
                    Visit summary
                  </h2>
                  <span className="px-2.5 py-0.5 rounded-full bg-soft-blue border border-light-outline-variant font-label text-label-sm text-button-blue">
                    Step 3 of 4
                  </span>
                </div>

                <dl className="flex flex-col gap-3 font-body text-body-md">
                  <div className="flex items-center justify-between gap-2">
                    <dt className="text-light-on-surface-variant">Service</dt>
                    <dd className="font-headline text-navy-text text-right">
                      {service.title}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <dt className="text-light-on-surface-variant">Duration</dt>
                    <dd className="font-label text-navy-text">
                      {service.duration}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <dt className="text-light-on-surface-variant">
                      Estimated Price
                    </dt>
                    <dd className="font-label text-navy-text">
                      {service.priceLabel}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <dt className="text-light-on-surface-variant">Doctor</dt>
                    <dd className="font-label text-navy-text text-right">
                      {doctorName}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <dt className="text-light-on-surface-variant">Date</dt>
                    <dd className="font-label text-button-blue">{draft.date}</dd>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <dt className="text-light-on-surface-variant">Time</dt>
                    <dd className="font-label text-button-blue">{draft.time}</dd>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <dt className="text-light-on-surface-variant">
                      Patient Type
                    </dt>
                    <dd className="font-label text-navy-text">
                      {patientType === "returning"
                        ? "Returning Patient"
                        : "New Patient"}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <dt className="text-light-on-surface-variant">Location</dt>
                    <dd className="font-label text-navy-text text-right">
                      {CLINIC_INFO.addressLine1}
                    </dd>
                  </div>
                </dl>

                <div className="grid grid-cols-2 gap-gutter-sm pt-2">
                  <Link
                    href="/book/step-2"
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-md border border-light-outline-variant bg-light-surface text-navy-text font-label text-label-md hover:border-button-blue transition-colors"
                  >
                    <span
                      className="material-symbols-outlined text-base"
                      aria-hidden="true"
                    >
                      arrow_back
                    </span>
                    <span>Back</span>
                  </Link>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-md bg-button-blue text-light-on-primary font-label text-label-md hover:bg-light-on-primary-container disabled:opacity-60 transition-colors cursor-pointer"
                  >
                    <span>{submitting ? "Sending..." : "Continue"}</span>
                    <span
                      className="material-symbols-outlined text-base"
                      aria-hidden="true"
                    >
                      arrow_forward
                    </span>
                  </button>
                </div>
              </div>
            </aside>
          </form>
        </div>
      </section>
    </PublicShell>
  );
}
