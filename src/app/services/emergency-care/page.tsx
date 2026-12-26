import React from "react";
import Link from "next/link";
import { PublicShell } from "@/components/PublicShell";
import { CLINIC_INFO } from "@/data/demoData";

const EMERGENCY_CARDS = [
  {
    icon: "healing",
    title: "Severe Toothache",
    description:
      "Rinse gently with warm salt water and floss carefully to remove trapped food. Never place aspirin directly against your gums.",
    firstStep: "First step: Warm salt-water rinse",
  },
  {
    icon: "timer",
    title: "Knocked-Out Tooth",
    description:
      "Hold only by the white crown (never the root), rinse gently without scrubbing, and keep it moist in milk while coming in within 60 minutes.",
    firstStep: "First step: Store in cold milk & call now",
  },
  {
    icon: "ac_unit",
    title: "Chipped or Cracked Tooth",
    description:
      "Save any broken pieces in a clean container, rinse with warm water, and hold a cold compress outside your cheek to reduce swelling.",
    firstStep: "First step: Cold compress & save fragments",
  },
  {
    icon: "build",
    title: "Lost Crown or Filling",
    description:
      "Keep the crown safe and avoid chewing on that side. Over-the-counter temporary dental cement can shield sensitivity until your visit.",
    firstStep: "First step: Bring crown to your visit",
  },
  {
    icon: "medical_information",
    title: "Swollen Gum or Abscess",
    description:
      "Rinse gently with mild salt water to soothe the area and call us promptly for digital imaging—do not press or drain the swelling.",
    firstStep: "First step: Same-day X-ray & relief",
  },
  {
    icon: "sentiment_satisfied",
    title: "Broken Braces or Wire",
    description:
      "Cover any poking wire end with orthodontic wax or a small piece of damp cotton rather than cutting the wire yourself.",
    firstStep: "First step: Cover sharp edges with wax",
  },
];

export default function EmergencyCarePage() {
  return (
    <PublicShell>
      {/* Urgent Medical Notice Banner */}
      <div className="bg-light-error/5 border-b border-light-error/20 py-3 px-gutter-md lg:px-gutter-xl">
        <div className="max-w-7xl mx-auto flex items-center gap-3 text-light-error">
          <span
            className="material-symbols-outlined text-xl shrink-0"
            aria-hidden="true"
          >
            local_hospital
          </span>
          <p className="font-body text-body-md text-navy-text">
            <strong className="font-headline text-light-error">
              Medical Emergency Notice:
            </strong>{" "}
            If you are experiencing trouble breathing, trouble swallowing, or
            uncontrolled bleeding, please call <strong>911</strong> or your
            local emergency services immediately.
          </p>
        </div>
      </div>

      {/* Hero Section */}
      <section className="bg-gradient-to-b from-soft-blue via-soft-blue/60 to-light-surface border-b border-light-outline-variant/60 py-gutter-2xl">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl flex flex-col gap-gutter-lg">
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
            <Link
              href="/services"
              className="hover:text-button-blue transition-colors duration-state-change"
            >
              Services
            </Link>
            <span
              className="material-symbols-outlined text-sm text-light-outline"
              aria-hidden="true"
            >
              chevron_right
            </span>
            <span className="text-button-blue font-semibold">
              Emergency Dentistry
            </span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-6 flex flex-col gap-gutter-md">
              <span className="px-3 py-1 rounded-full bg-light-surface border border-light-outline-variant font-label text-label-sm text-button-blue w-fit">
                Same-Day Urgent Care • Open Today
              </span>

              <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-navy-text text-balance">
                Same-day relief for sudden dental pain
              </h1>

              <p className="font-body text-body-md lg:text-body-lg text-light-on-surface-variant text-pretty">
                Toothaches, broken teeth, and lost crowns happen at the worst
                times. Call our studio directly—we reserve daily urgent slots so
                you are seen quickly and comfortably.
              </p>

              <div className="flex flex-wrap items-center gap-gutter-sm pt-1">
                <a
                  href={CLINIC_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-2 px-gutter-lg py-3 rounded-md bg-button-blue text-light-on-primary font-label text-label-lg shadow-md shadow-button-blue/20 hover:bg-light-on-primary-container transition-colors duration-state-change tabular-nums"
                >
                  <span
                    className="material-symbols-outlined text-lg"
                    aria-hidden="true"
                  >
                    call
                  </span>
                  <span>Call Now: {CLINIC_INFO.phoneDisplay}</span>
                </a>

                <Link
                  href="/book?service=emergency-care"
                  className="inline-flex items-center justify-center px-gutter-lg py-3 rounded-md bg-light-surface border border-light-outline-variant text-navy-text font-label text-label-lg hover:border-button-blue hover:bg-soft-blue transition-colors duration-state-change"
                >
                  Request Urgent Slot
                </Link>
              </div>

              <div className="rounded-lg bg-light-surface border border-light-outline-variant p-gutter-md shadow-sm flex flex-wrap items-center justify-between gap-gutter-md mt-2">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-soft-blue border border-light-outline-variant text-button-blue flex items-center justify-center shrink-0">
                    <span
                      className="material-symbols-outlined text-xl"
                      aria-hidden="true"
                    >
                      schedule
                    </span>
                  </div>
                  <div>
                    <p className="font-headline text-title-md text-navy-text">
                      Today&apos;s Hours: 8:00 AM – 6:00 PM
                    </p>
                    <p className="font-label text-label-sm text-light-on-surface-variant">
                      Walk-ins welcome • 2 urgent slots remaining today
                    </p>
                  </div>
                </div>
                <span className="px-3 py-1 rounded-full bg-soft-blue border border-light-outline-variant font-label text-label-sm text-button-blue">
                  420 Willowbrook Ave
                </span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-xl overflow-hidden border border-light-outline-variant shadow-xl bg-light-surface">
                <img
                  src="/images/services/emergency-1.jpg"
                  alt="Dentist comforting an emergency dental patient"
                  className="w-full h-[300px] sm:h-[380px] object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Common Emergencies & First Steps */}
      <section className="py-gutter-2xl lg:py-section bg-light-surface">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl flex flex-col gap-gutter-xl">
          <div className="max-w-2xl">
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-navy-text">
              Common emergencies &amp; calm first steps
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant mt-1">
              What to do right now while you head to our Willowbrook studio.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg">
            {EMERGENCY_CARDS.map((card) => (
              <article
                key={card.title}
                className="rounded-lg bg-light-surface border border-light-outline-variant p-gutter-lg flex flex-col justify-between gap-gutter-md shadow-sm"
              >
                <div className="flex flex-col gap-3">
                  <div className="w-10 h-10 rounded-md bg-soft-blue border border-light-outline-variant text-button-blue flex items-center justify-center">
                    <span
                      className="material-symbols-outlined text-xl"
                      aria-hidden="true"
                    >
                      {card.icon}
                    </span>
                  </div>
                  <h3 className="font-headline text-title-md text-navy-text">
                    {card.title}
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    {card.description}
                  </p>
                </div>

                <p className="pt-gutter-sm border-t border-light-outline-variant/60 font-label text-label-sm text-button-blue">
                  {card.firstStep}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Map & Emergency Hours */}
      <section className="py-gutter-2xl lg:py-section bg-soft-blue/50 border-t border-light-outline-variant/60">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch">
          <div className="lg:col-span-7 rounded-xl bg-light-surface border border-light-outline-variant overflow-hidden shadow-sm flex flex-col">
            <img
              src="/images/studio-map.jpg"
              alt="Map to BrightNest Dental Studio at 420 Willowbrook Ave"
              className="w-full h-64 sm:h-72 object-cover"
            />
            <div className="p-gutter-lg flex flex-wrap items-center justify-between gap-gutter-md">
              <div>
                <h3 className="font-headline text-title-md text-navy-text">
                  {CLINIC_INFO.fullName}
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  {CLINIC_INFO.addressLine1} • Free ground-level parking
                </p>
              </div>
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md border border-light-outline-variant bg-soft-blue text-button-blue font-label text-label-md hover:border-button-blue transition-colors"
              >
                <span
                  className="material-symbols-outlined text-base"
                  aria-hidden="true"
                >
                  directions
                </span>
                <span>Get Directions</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-xl bg-light-surface border border-light-outline-variant p-gutter-lg shadow-sm flex flex-col justify-between gap-gutter-lg">
            <div>
              <h2 className="font-headline text-title-lg text-navy-text">
                Clinic &amp; Emergency Hours
              </h2>
              <div className="mt-gutter-md divide-y divide-light-outline-variant/60">
                <div className="py-3 flex items-center justify-between">
                  <span className="font-body text-body-md text-navy-text">
                    Monday – Friday
                  </span>
                  <span className="font-label text-label-md text-button-blue tabular-nums">
                    8:00 AM – 6:00 PM
                  </span>
                </div>
                <div className="py-3 flex items-center justify-between">
                  <span className="font-body text-body-md text-navy-text">
                    Saturday
                  </span>
                  <span className="font-label text-label-md text-button-blue tabular-nums">
                    9:00 AM – 3:00 PM
                  </span>
                </div>
                <div className="py-3 flex items-center justify-between">
                  <span className="font-body text-body-md text-navy-text">
                    Sunday
                  </span>
                  <span className="font-body text-body-md text-light-on-surface-variant">
                    On-call urgent phone line
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <a
                href={CLINIC_INFO.phoneHref}
                className="w-full inline-flex items-center justify-center gap-2 px-gutter-lg py-3 rounded-md bg-button-blue text-light-on-primary font-label text-label-lg hover:bg-light-on-primary-container transition-colors tabular-nums"
              >
                <span
                  className="material-symbols-outlined text-lg"
                  aria-hidden="true"
                >
                  call
                </span>
                <span>Call {CLINIC_INFO.phoneDisplay}</span>
              </a>
              <p className="font-label text-label-sm text-light-on-surface-variant text-center">
                Most PPO dental insurance accepted • Transparent emergency exam
                fee
              </p>
            </div>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
