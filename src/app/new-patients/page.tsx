"use client";

import React, { useState } from "react";
import Link from "next/link";
import { PublicShell } from "@/components/PublicShell";
import { CLINIC_INFO } from "@/data/demoData";

const FIRST_VISIT_STEPS = [
  {
    step: 1,
    duration: "10 min",
    title: "Warm Welcome & Check-In",
    description:
      "Enjoy herbal tea in our sunlit lounge while we confirm your health history and comfort preferences.",
  },
  {
    step: 2,
    duration: "15 min",
    title: "Digital Scans & X-Rays",
    description:
      "Ultra-low-dose digital imaging and a 3D iTero® scan give us a clear, radiation-light baseline.",
  },
  {
    step: 3,
    duration: "30 min",
    title: "Gentle Exam & Cleaning",
    description:
      "A thorough tooth-by-tooth checkup paired with warm-water ultrasonic hygiene for zero sensitivity.",
  },
  {
    step: 4,
    duration: "10 min",
    title: "Clear Plan & Pricing",
    description:
      "Review your images chairside with your dentist and leave with a written care plan and exact costs.",
  },
];

const CHECKLIST_ITEMS = [
  {
    title: "Valid Photo ID",
    description:
      "Driver's license, state ID, or passport for patient verification.",
  },
  {
    title: "Dental Insurance Card (or HSA/FSA)",
    description:
      "We verify your benefits ahead of time and file all PPO claims for you.",
  },
  {
    title: "Current Medication List",
    description:
      "Include any prescriptions, supplements, or known allergies.",
  },
  {
    title: "Recent X-Rays (Optional)",
    description:
      "If taken within the last 12 months, your previous office can email them to us.",
  },
];

const PATIENT_FORMS = [
  {
    id: "adult-intake",
    title: "Adult New Patient Intake",
    meta: "PDF • 2 pages • Medical & dental history",
    icon: "description",
    fileName: "BrightNest-Adult-New-Patient-Intake.txt",
    sampleContent:
      "BrightNest Dental Studio — Adult New Patient Intake Form (Demo)\nPlease bring your photo ID and insurance card to your first visit.\nQuestions? Call (555) 234-8910.",
  },
  {
    id: "pediatric-consent",
    title: "Pediatric & Family Consent",
    meta: "PDF • 2 pages • Ages 1–17",
    icon: "child_care",
    fileName: "BrightNest-Pediatric-Family-Consent.txt",
    sampleContent:
      "BrightNest Dental Studio — Pediatric & Family Consent Form (Demo)\nFor patients ages 1–17. Completed by a parent or legal guardian.\nQuestions? Call (555) 234-8910.",
  },
  {
    id: "records-release",
    title: "Dental Records Release Form",
    meta: "PDF • 1 page • Transfer prior X-rays",
    icon: "folder_shared",
    fileName: "BrightNest-Dental-Records-Release.txt",
    sampleContent:
      "BrightNest Dental Studio — Dental Records Release Form (Demo)\nAuthorize transfer of recent X-rays or treatment history to care@brightnestdental.com.",
  },
];

const ACCEPTED_PLANS = [
  "Delta Dental",
  "Cigna",
  "MetLife",
  "Aetna",
  "BlueCross",
  "Guardian",
];

const PAYMENT_OPTIONS = [
  {
    badge: "Most Popular",
    title: "BrightNest Membership",
    price: "$29",
    unit: "/month",
    description:
      "Includes two annual cleanings, digital exams, routine X-rays, and 15% savings on all treatments.",
    footer: "No waiting periods or yearly maximums",
  },
  {
    badge: "Flexible Terms",
    title: "0% APR Monthly Plans",
    price: "From $85",
    unit: "/mo",
    description:
      "Split Invisalign, implants, or porcelain veneers into 6, 12, or 24 predictable monthly payments.",
    footer: "Soft credit check in 60 seconds",
  },
  {
    badge: "Tax-Advantaged",
    title: "HSA, FSA & Direct Pay",
    price: "0% ",
    unit: "card fees",
    description:
      "Use your pre-tax Health Savings or Flexible Spending card for cleanings, orthodontics, and restorative care.",
    footer: "Itemized receipts provided automatically",
  },
];

export default function NewPatientsPage() {
  const [downloadedId, setDownloadedId] = useState<string | null>(null);

  function handleFormDownload(form: (typeof PATIENT_FORMS)[number]) {
    const blob = new Blob([form.sampleContent], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = form.fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    setDownloadedId(form.id);
    window.setTimeout(() => {
      setDownloadedId((current) => (current === form.id ? null : current));
    }, 2500);
  }

  return (
    <PublicShell>
      {/* 1. Hero Section */}
      <section
        id="patients"
        className="bg-gradient-to-b from-soft-blue via-soft-blue/70 to-light-surface py-section border-b border-light-outline-variant/60"
      >
        <div className="max-w-7xl mx-auto px-gutter-xl flex flex-col gap-gutter-xl">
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
            <span className="text-button-blue font-semibold">New Patients</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-2xl items-center">
            <div className="lg:col-span-6 flex flex-col gap-gutter-md">
              <span className="inline-flex items-center gap-gutter-xs px-gutter-md py-1 rounded-full bg-light-surface border border-light-outline-variant font-label text-label-sm text-button-blue w-fit">
                New Patient Guide • ~65 Min First Visit
              </span>
              <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-navy-text text-balance">
                Welcome to your calmest dental visit yet
              </h1>
              <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                Your first appointment is designed to be relaxed, informative,
                and completely transparent—with zero surprise fees or rushed
                exams.
              </p>

              <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
                <Link
                  href="/book"
                  className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded-md bg-button-blue text-light-on-primary font-label text-label-lg shadow-md shadow-button-blue/20 hover:bg-light-on-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-blue focus-visible:ring-offset-2 transition-colors duration-state-change"
                >
                  <span>Book First Visit</span>
                </Link>
                <a
                  href={CLINIC_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-3.5 rounded-md bg-light-surface border border-light-outline-variant text-navy-text font-label text-label-lg hover:bg-soft-blue transition-colors duration-state-change tabular-nums"
                >
                  <span
                    className="material-symbols-outlined text-lg text-button-blue"
                    aria-hidden="true"
                  >
                    call
                  </span>
                  <span>{CLINIC_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-lg overflow-hidden border border-light-outline-variant bg-light-surface shadow-2xl shadow-navy-text/10">
                <img
                  src="/images/new-patients-lounge.jpg"
                  alt="Warm sunlit BrightNest Dental Studio patient lounge"
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. What to Expect on Your First Visit (Steps) */}
      <section className="bg-light-surface py-section">
        <div className="max-w-7xl mx-auto px-gutter-xl flex flex-col gap-gutter-2xl">
          <div className="max-w-2xl flex flex-col gap-gutter-sm">
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-navy-text text-balance">
              What to expect on your first visit
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              Four unhurried steps so you always know what comes next.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
            {FIRST_VISIT_STEPS.map((item) => (
              <article
                key={item.step}
                className="rounded-lg bg-soft-blue/70 border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-sm h-full"
              >
                <div className="flex items-center justify-between gap-gutter-sm">
                  <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-button-blue text-light-on-primary font-title text-title-md tabular-nums">
                    {item.step}
                  </span>
                  <span className="font-label text-label-sm text-button-blue tabular-nums">
                    {item.duration}
                  </span>
                </div>
                <h3 className="font-title text-title-md text-navy-text">
                  {item.title}
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. What to Bring Checklist & Downloadable Forms */}
      <section className="bg-soft-blue py-section">
        <div className="max-w-7xl mx-auto px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-2xl items-start">
          {/* Left: What to Bring Checklist */}
          <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-xs">
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-navy-text">
                What to bring
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                A quick checklist to make check-in effortless.
              </p>
            </div>

            <div className="rounded-lg bg-light-surface border border-light-outline-variant shadow-xl shadow-navy-text/10 divide-y divide-light-outline-variant/60">
              {CHECKLIST_ITEMS.map((item) => (
                <div
                  key={item.title}
                  className="p-gutter-lg flex items-start gap-gutter-md"
                >
                  <span
                    className="material-symbols-outlined text-2xl text-button-blue shrink-0"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                    aria-hidden="true"
                  >
                    check_circle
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

          {/* Right: Patient Forms */}
          <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-xs">
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-navy-text">
                New patient forms
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Save 10 minutes at the front desk by completing your forms ahead
                of your visit.
              </p>
            </div>

            <div className="flex flex-col gap-gutter-md">
              {PATIENT_FORMS.map((form) => {
                const isDownloaded = downloadedId === form.id;
                return (
                  <div
                    key={form.id}
                    className="rounded-lg bg-light-surface border border-light-outline-variant shadow-xl shadow-navy-text/10 p-gutter-lg flex items-center justify-between gap-gutter-md"
                  >
                    <div className="flex items-center gap-gutter-md">
                      <div className="w-11 h-11 rounded-md bg-soft-blue border border-light-outline-variant flex items-center justify-center text-button-blue shrink-0">
                        <span
                          className="material-symbols-outlined text-2xl"
                          aria-hidden="true"
                        >
                          {form.icon}
                        </span>
                      </div>
                      <div className="flex flex-col gap-gutter-xs">
                        <h3 className="font-title text-title-md text-navy-text">
                          {form.title}
                        </h3>
                        <span className="font-label text-label-sm text-light-on-surface-variant">
                          {form.meta}
                        </span>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleFormDownload(form)}
                      className="inline-flex items-center gap-gutter-xs px-gutter-md py-2.5 rounded-md bg-soft-blue text-button-blue border border-light-outline-variant hover:bg-light-surface-container font-label text-label-md transition-colors duration-state-change shrink-0 cursor-pointer"
                    >
                      <span
                        className="material-symbols-outlined text-lg"
                        aria-hidden="true"
                      >
                        {isDownloaded ? "check" : "download"}
                      </span>
                      <span>{isDownloaded ? "Saved" : "PDF"}</span>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Accepted Insurance Grid */}
      <section id="insurance" className="bg-light-surface py-section">
        <div className="max-w-7xl mx-auto px-gutter-xl flex flex-col gap-gutter-xl">
          <div className="max-w-2xl flex flex-col gap-gutter-sm">
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-navy-text text-balance">
              Accepted dental insurance
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              We are in-network with major PPO plans and handle all claim
              submissions on your behalf.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-gutter-md">
            {ACCEPTED_PLANS.map((plan) => (
              <div
                key={plan}
                className="rounded-lg bg-soft-blue/70 border border-light-outline-variant p-gutter-lg flex items-center justify-center text-center"
              >
                <span className="font-title text-title-md text-navy-text">
                  {plan}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Payment Plans & Membership */}
      <section className="bg-soft-blue py-section">
        <div className="max-w-7xl mx-auto px-gutter-xl flex flex-col gap-gutter-2xl">
          <div className="max-w-2xl flex flex-col gap-gutter-sm">
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-navy-text text-balance">
              Flexible payment options
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              No dental insurance? Choose simple membership coverage or
              interest-free monthly installments.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
            {PAYMENT_OPTIONS.map((option) => (
              <article
                key={option.title}
                className="rounded-lg bg-light-surface border border-light-outline-variant p-gutter-lg shadow-xl shadow-navy-text/10 flex flex-col justify-between gap-gutter-md h-full"
              >
                <div className="flex flex-col gap-gutter-sm">
                  <span className="inline-flex items-center px-gutter-sm py-1 rounded-full bg-soft-blue font-label text-label-sm text-button-blue w-fit">
                    {option.badge}
                  </span>
                  <h3 className="font-title text-title-lg text-navy-text">
                    {option.title}
                  </h3>
                  <p className="font-display text-headline-lg text-button-blue tabular-nums">
                    {option.price}
                    <span className="font-label text-label-md text-light-on-surface-variant">
                      {option.unit}
                    </span>
                  </p>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    {option.description}
                  </p>
                </div>
                <span className="font-label text-label-sm text-light-on-surface-variant pt-gutter-sm border-t border-light-outline-variant/60">
                  {option.footer}
                </span>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Final Book First Visit Banner */}
      <section className="bg-light-surface py-section">
        <div className="max-w-7xl mx-auto px-gutter-xl">
          <div className="rounded-xl bg-button-blue text-light-on-primary p-gutter-2xl shadow-2xl shadow-button-blue/20 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-gutter-xl">
            <div className="max-w-2xl flex flex-col gap-gutter-sm">
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-primary text-balance">
                Ready for your first visit?
              </h2>
              <p className="font-body text-body-lg text-light-on-primary text-pretty">
                Pick a morning, afternoon, or Saturday slot online—no referral
                required.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-gutter-md shrink-0">
              <Link
                href="/book"
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-md bg-light-surface text-navy-text font-label text-label-lg shadow-md hover:bg-soft-blue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-blue focus-visible:ring-offset-2 transition-colors duration-state-change ease-state-change"
              >
                <span>Book First Visit</span>
              </Link>
              <a
                href={CLINIC_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-md border border-light-on-primary/40 text-light-on-primary font-label text-label-lg hover:bg-light-on-primary/10 transition-colors duration-state-change ease-state-change tabular-nums"
              >
                <span
                  className="material-symbols-outlined text-lg"
                  aria-hidden="true"
                >
                  call
                </span>
                <span>{CLINIC_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
