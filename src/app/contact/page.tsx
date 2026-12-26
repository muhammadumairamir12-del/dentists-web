"use client";

import React, { useState } from "react";
import Link from "next/link";
import { PublicShell } from "@/components/PublicShell";
import { CLINIC_INFO } from "@/data/demoData";

const TOPICS = [
  "General Question",
  "New Patient Visit",
  "Insurance & Billing",
  "Invisalign Consultation",
  "Emergency Care",
];

const OPENING_HOURS = [
  { days: "Monday – Thursday", hours: "8:00 AM – 6:00 PM" },
  { days: "Friday", hours: "8:00 AM – 4:00 PM" },
  { days: "Saturday", hours: "9:00 AM – 2:00 PM" },
  { days: "Sunday", hours: "Closed (Emergency line open)" },
];

const PARKING_ITEMS = [
  {
    icon: "local_parking",
    title: "Free dedicated lot",
    description:
      "Complimentary ground-level patient parking behind the building via Maple St, plus 2-hour street parking out front.",
  },
  {
    icon: "accessible",
    title: "Step-free studio access",
    description:
      "Wide ground-level entry and direct elevator access to Suite 200 for strollers and wheelchairs.",
  },
  {
    icon: "directions_transit",
    title: "Public transit",
    description:
      "3-minute walk from Willowbrook Station (Routes 14 & 22).",
  },
];

export default function ContactPage() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("General Question");
  const [message, setMessage] = useState("");
  const [submittedSummary, setSubmittedSummary] = useState<{
    name: string;
    email: string;
  } | null>(null);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmittedSummary({
      name: name.trim(),
      email: email.trim(),
    });
  }

  function handlePreviewSuccess() {
    setSubmittedSummary({
      name: "Jordan",
      email: "jordan@example.com",
    });
  }

  function handleReset() {
    setName("");
    setPhone("");
    setEmail("");
    setTopic("General Question");
    setMessage("");
    setSubmittedSummary(null);
  }

  return (
    <PublicShell>
      {/* 1. Page Header */}
      <section className="bg-gradient-to-b from-soft-blue via-soft-blue/70 to-light-surface border-b border-light-outline-variant/60 py-gutter-2xl">
        <div className="max-w-7xl mx-auto px-gutter-xl flex flex-col gap-gutter-md">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-gutter-sm font-label text-label-md text-light-on-surface-variant"
          >
            <Link
              href="/"
              className="hover:text-button-blue transition-colors duration-state-change"
            >
              Home
            </Link>
            <span
              className="material-symbols-outlined text-sm text-light-outline"
              aria-hidden="true"
            >
              chevron_right
            </span>
            <span className="text-button-blue font-semibold">Contact</span>
          </nav>

          <div className="flex flex-col gap-gutter-sm max-w-2xl">
            <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-navy-text text-balance">
              Get in touch with our studio
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              Questions about booking, insurance coverage, or parking? Send us a
              message below or call our front desk directly.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Contact Form + Direct Info & Hours */}
      <section className="py-section bg-light-surface">
        <div className="max-w-7xl mx-auto px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-2xl items-start">
          {/* Left Column: Contact Form & Success State */}
          <div className="lg:col-span-7 rounded-xl bg-light-surface border border-light-outline-variant shadow-xl shadow-navy-text/10 p-gutter-xl lg:p-gutter-2xl">
            {submittedSummary === null ? (
              <div className="flex flex-col gap-gutter-lg">
                <div className="flex items-start justify-between gap-gutter-md border-b border-light-outline-variant/60 pb-gutter-lg">
                  <div className="flex items-start gap-gutter-md">
                    <div className="w-11 h-11 rounded-md bg-soft-blue border border-light-outline-variant flex items-center justify-center text-button-blue shrink-0">
                      <span
                        className="material-symbols-outlined text-2xl"
                        aria-hidden="true"
                      >
                        mail
                      </span>
                    </div>
                    <div className="flex flex-col gap-gutter-xs">
                      <h2 className="font-headline text-title-lg text-navy-text">
                        Send us a message
                      </h2>
                      <p className="font-body text-body-md text-light-on-surface-variant">
                        We reply within one business day.
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handlePreviewSuccess}
                    className="hidden sm:inline-flex items-center gap-gutter-xs px-gutter-md py-1.5 rounded-full bg-soft-blue border border-light-outline-variant font-label text-label-sm text-button-blue hover:bg-light-surface-container transition-colors duration-state-change cursor-pointer shrink-0"
                  >
                    <span
                      className="material-symbols-outlined text-sm"
                      aria-hidden="true"
                    >
                      check_circle
                    </span>
                    <span>Preview sent state</span>
                  </button>
                </div>

                <form
                  onSubmit={handleSubmit}
                  className="flex flex-col gap-gutter-md"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                    <div className="flex flex-col gap-gutter-xs">
                      <label
                        htmlFor="contact-name"
                        className="font-label text-label-md text-navy-text"
                      >
                        Full Name <span className="text-button-blue">*</span>
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Jordan Taylor"
                        className="w-full px-gutter-md py-3 rounded-md bg-light-surface border border-light-outline-variant font-body text-body-md text-navy-text placeholder:text-light-outline focus:border-button-blue focus:ring-button-blue focus:outline-none"
                      />
                    </div>
                    <div className="flex flex-col gap-gutter-xs">
                      <label
                        htmlFor="contact-phone"
                        className="font-label text-label-md text-navy-text"
                      >
                        Phone Number
                      </label>
                      <input
                        id="contact-phone"
                        name="phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="(555) 019-2834"
                        className="w-full px-gutter-md py-3 rounded-md bg-light-surface border border-light-outline-variant font-body text-body-md text-navy-text placeholder:text-light-outline focus:border-button-blue focus:ring-button-blue focus:outline-none tabular-nums"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                    <div className="flex flex-col gap-gutter-xs">
                      <label
                        htmlFor="contact-email"
                        className="font-label text-label-md text-navy-text"
                      >
                        Email Address{" "}
                        <span className="text-button-blue">*</span>
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="jordan@example.com"
                        className="w-full px-gutter-md py-3 rounded-md bg-light-surface border border-light-outline-variant font-body text-body-md text-navy-text placeholder:text-light-outline focus:border-button-blue focus:ring-button-blue focus:outline-none"
                      />
                    </div>
                    <div className="flex flex-col gap-gutter-xs">
                      <label
                        htmlFor="contact-topic"
                        className="font-label text-label-md text-navy-text"
                      >
                        Topic
                      </label>
                      <select
                        id="contact-topic"
                        name="topic"
                        value={topic}
                        onChange={(e) => setTopic(e.target.value)}
                        className="w-full px-gutter-md py-3 rounded-md bg-light-surface border border-light-outline-variant font-body text-body-md text-navy-text focus:border-button-blue focus:ring-button-blue focus:outline-none"
                      >
                        {TOPICS.map((t) => (
                          <option key={t} value={t}>
                            {t}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="flex flex-col gap-gutter-xs">
                    <label
                      htmlFor="contact-message"
                      className="font-label text-label-md text-navy-text"
                    >
                      How can we help?{" "}
                      <span className="text-button-blue">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share your preferred days, questions about a treatment, or anything else we should know..."
                      className="w-full px-gutter-md py-3 rounded-md bg-light-surface border border-light-outline-variant font-body text-body-md text-navy-text placeholder:text-light-outline focus:border-button-blue focus:ring-button-blue focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md pt-gutter-sm">
                    <p className="font-label text-label-sm text-light-on-surface-variant flex items-center gap-gutter-xs">
                      <span
                        className="material-symbols-outlined text-base text-button-blue"
                        aria-hidden="true"
                      >
                        lock
                      </span>
                      <span>Your details are kept private and never shared.</span>
                    </p>
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-3 rounded-md bg-button-blue text-light-on-primary font-label text-label-lg shadow-md shadow-button-blue/20 hover:bg-light-on-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-blue focus-visible:ring-offset-2 transition-colors duration-state-change cursor-pointer shrink-0"
                    >
                      <span>Send Message</span>
                      <span
                        className="material-symbols-outlined text-lg"
                        aria-hidden="true"
                      >
                        send
                      </span>
                    </button>
                  </div>
                </form>
              </div>
            ) : (
              <div className="py-gutter-xl flex flex-col items-center text-center gap-gutter-lg">
                <div className="w-16 h-16 rounded-full bg-soft-blue border border-light-outline-variant flex items-center justify-center text-button-blue">
                  <span
                    className="material-symbols-outlined text-4xl"
                    aria-hidden="true"
                  >
                    check_circle
                  </span>
                </div>
                <div className="flex flex-col gap-gutter-xs max-w-md">
                  <span className="font-label text-label-sm text-button-blue uppercase tracking-wider">
                    Message Sent
                  </span>
                  <h2 className="font-headline text-headline-lg-mobile text-navy-text">
                    Thank you — we’ve received your note
                  </h2>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    {submittedSummary.name && submittedSummary.email
                      ? `Thanks, ${submittedSummary.name}. Our care coordinator will reply to ${submittedSummary.email} within one business day. For same-day dental concerns, please call ${CLINIC_INFO.phoneDisplay}.`
                      : `Our care coordinator will reply within one business day. For same-day dental concerns, please call us at ${CLINIC_INFO.phoneDisplay}.`}
                  </p>
                </div>
                <div className="w-full max-w-md rounded-lg bg-soft-blue border border-light-outline-variant p-gutter-md flex items-center justify-between gap-gutter-md text-left">
                  <div className="flex items-center gap-gutter-sm">
                    <span
                      className="material-symbols-outlined text-xl text-button-blue"
                      aria-hidden="true"
                    >
                      schedule
                    </span>
                    <div>
                      <p className="font-label text-label-md text-navy-text">
                        Typical reply time
                      </p>
                      <p className="font-body text-label-sm text-light-on-surface-variant">
                        Under 4 business hours
                      </p>
                    </div>
                  </div>
                  <a
                    href={CLINIC_INFO.phoneHref}
                    className="font-label text-label-md text-button-blue hover:underline tabular-nums shrink-0"
                  >
                    {CLINIC_INFO.phoneDisplay}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-2.5 rounded-md bg-soft-blue border border-light-outline-variant text-navy-text font-label text-label-lg hover:bg-light-surface-container transition-colors duration-state-change cursor-pointer"
                >
                  <span
                    className="material-symbols-outlined text-lg text-button-blue"
                    aria-hidden="true"
                  >
                    arrow_back
                  </span>
                  <span>Send another message</span>
                </button>
              </div>
            )}
          </div>

          {/* Right Column: Direct Contact & Opening Hours Table */}
          <div className="lg:col-span-5 flex flex-col gap-gutter-xl">
            {/* Direct Contact Card */}
            <div className="rounded-xl bg-soft-blue border border-light-outline-variant p-gutter-xl flex flex-col gap-gutter-lg">
              <h2 className="font-headline text-title-lg text-navy-text">
                Direct contact
              </h2>

              <div className="flex flex-col gap-gutter-md">
                <a
                  href={CLINIC_INFO.phoneHref}
                  className="flex items-start gap-gutter-md p-gutter-md rounded-lg bg-light-surface border border-light-outline-variant/80 hover:border-button-blue transition-colors duration-state-change"
                >
                  <div className="w-10 h-10 rounded-md bg-soft-blue border border-light-outline-variant flex items-center justify-center text-button-blue shrink-0">
                    <span
                      className="material-symbols-outlined text-xl"
                      aria-hidden="true"
                    >
                      call
                    </span>
                  </div>
                  <div className="flex flex-col">
                    <span className="font-label text-label-sm text-light-on-surface-variant">
                      Phone
                    </span>
                    <span className="font-title text-title-md text-navy-text tabular-nums">
                      {CLINIC_INFO.phoneDisplay}
                    </span>
                  </div>
                </a>

                <a
                  href={`mailto:${CLINIC_INFO.email}`}
                  className="flex items-start gap-gutter-md p-gutter-md rounded-lg bg-light-surface border border-light-outline-variant/80 hover:border-button-blue transition-colors duration-state-change"
                >
                  <div className="w-10 h-10 rounded-md bg-soft-blue border border-light-outline-variant flex items-center justify-center text-button-blue shrink-0">
                    <span
                      className="material-symbols-outlined text-xl"
                      aria-hidden="true"
                    >
                      mail
                    </span>
                  </div>
                  <div className="flex flex-col">
                    <span className="font-label text-label-sm text-light-on-surface-variant">
                      Email
                    </span>
                    <span className="font-title text-title-md text-navy-text">
                      {CLINIC_INFO.email}
                    </span>
                  </div>
                </a>

                <div className="flex items-start gap-gutter-md p-gutter-md rounded-lg bg-light-surface border border-light-outline-variant/80">
                  <div className="w-10 h-10 rounded-md bg-soft-blue border border-light-outline-variant flex items-center justify-center text-button-blue shrink-0">
                    <span
                      className="material-symbols-outlined text-xl"
                      aria-hidden="true"
                    >
                      location_on
                    </span>
                  </div>
                  <div className="flex flex-col">
                    <span className="font-label text-label-sm text-light-on-surface-variant">
                      Studio Address
                    </span>
                    <span className="font-title text-title-md text-navy-text">
                      {CLINIC_INFO.addressLine1}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Opening Hours Table */}
            <div className="rounded-xl bg-light-surface border border-light-outline-variant shadow-lg shadow-navy-text/5 p-gutter-xl flex flex-col gap-gutter-md">
              <div className="flex items-center justify-between gap-gutter-sm">
                <h2 className="font-headline text-title-lg text-navy-text">
                  Opening hours
                </h2>
                <span className="px-gutter-sm py-1 rounded-full bg-soft-blue border border-light-outline-variant font-label text-label-sm text-button-blue">
                  Open Saturdays
                </span>
              </div>

              <table className="w-full text-left border-collapse">
                <tbody className="divide-y divide-light-outline-variant/60 font-body text-body-md">
                  {OPENING_HOURS.map((row) => (
                    <tr key={row.days}>
                      <th scope="row" className="py-2.5 font-medium text-navy-text">
                        {row.days}
                      </th>
                      <td className="py-2.5 text-right text-light-on-surface-variant tabular-nums">
                        {row.hours}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Map & Parking Info */}
      <section className="bg-soft-blue py-section border-t border-light-outline-variant/60">
        <div className="max-w-7xl mx-auto px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-2xl items-center">
          {/* Map Preview */}
          <div className="lg:col-span-7">
            <div className="relative rounded-xl overflow-hidden border border-light-outline-variant shadow-xl shadow-navy-text/10 bg-light-surface">
              <img
                src="/images/studio-map.jpg"
                alt="Map showing BrightNest Dental Studio at 420 Willowbrook Ave"
                className="w-full h-80 sm:h-96 object-cover"
              />
              <div className="absolute bottom-4 left-4 right-4 sm:right-auto sm:max-w-sm rounded-lg bg-light-surface border border-light-outline-variant shadow-lg shadow-navy-text/10 p-gutter-md flex items-center justify-between gap-gutter-md">
                <div className="flex flex-col">
                  <span className="font-title text-title-md text-navy-text">
                    {CLINIC_INFO.fullName}
                  </span>
                  <span className="font-body text-label-md text-light-on-surface-variant">
                    {CLINIC_INFO.addressLine1}
                  </span>
                </div>
                <a
                  href="https://maps.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-gutter-xs px-gutter-md py-2 rounded-md bg-button-blue text-light-on-primary font-label text-label-md hover:bg-light-on-primary-container transition-colors duration-state-change shrink-0"
                >
                  <span>Directions</span>
                  <span
                    className="material-symbols-outlined text-base"
                    aria-hidden="true"
                  >
                    open_in_new
                  </span>
                </a>
              </div>
            </div>
          </div>

          {/* Parking & Accessibility Info */}
          <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-button-blue uppercase tracking-wider">
                Getting Here
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-navy-text">
                Parking &amp; accessibility
              </h2>
            </div>

            <div className="flex flex-col gap-gutter-md">
              {PARKING_ITEMS.map((item) => (
                <div
                  key={item.title}
                  className="flex items-start gap-gutter-md p-gutter-md rounded-lg bg-light-surface border border-light-outline-variant"
                >
                  <span
                    className="material-symbols-outlined text-2xl text-button-blue shrink-0"
                    aria-hidden="true"
                  >
                    {item.icon}
                  </span>
                  <div className="flex flex-col gap-gutter-xs">
                    <h3 className="font-title text-title-md text-navy-text">
                      {item.title}
                    </h3>
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
