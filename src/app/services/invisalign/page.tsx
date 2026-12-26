"use client";

import React, { useState } from "react";
import Link from "next/link";
import { PublicShell } from "@/components/PublicShell";

const INVISALIGN_BENEFITS = [
  {
    icon: "visibility_off",
    title: "Virtually Invisible",
    description:
      "Clear SmartTrack® trays blend naturally with your smile in photos, meetings, and everyday conversations.",
  },
  {
    icon: "restaurant",
    title: "Removable for Meals",
    description:
      "Pop your aligners out to enjoy any food you love, then brush and floss normally with zero brackets.",
  },
  {
    icon: "center_focus_strong",
    title: "3D Digital Preview",
    description:
      "Our iTero® scanner captures thousands of frames per second—no putty molds—and previews your future smile.",
  },
  {
    icon: "event_available",
    title: "Fewer Studio Visits",
    description:
      "Quick 15-minute progress check-ins every 6–8 weeks with Dr. Marcus Chen keep your schedule effortless.",
  },
];

const INVISALIGN_TIMELINE = [
  {
    step: "1",
    timing: "Day 1 • 30 min",
    title: "3D Smile Scan & Preview",
    description:
      "Meet Dr. Chen for a digital scan, bite evaluation, and an instant simulation of your aligned smile.",
  },
  {
    step: "2",
    timing: "Week 2 • Fitting",
    title: "Custom Aligner Pickup",
    description:
      "Receive your first series of precision-trimmed aligners and learn how to wear and care for them.",
  },
  {
    step: "3",
    timing: "Months 1–12",
    title: "Gentle Progression",
    description:
      "Switch to a fresh tray every 1–2 weeks at home, with quick studio check-ins every 6–8 weeks.",
  },
  {
    step: "4",
    timing: "Final Visit",
    title: "Retainer & Bright Finish",
    description:
      "Lock in your results with custom Vivera® retainers and a complimentary studio whitening touch-up.",
  },
];

const INVISALIGN_FAQS = [
  {
    id: "wear-hours",
    question: "How many hours a day do I need to wear Invisalign?",
    answer:
      "For predictable, on-time results, wear your aligners 20 to 22 hours per day—removing them only for meals, hot drinks, and brushing.",
  },
  {
    id: "insurance",
    question: "Does dental insurance cover Invisalign treatment?",
    answer:
      "Many PPO dental plans with orthodontic benefits cover $1,500 to $2,500 of clear aligner treatment. We verify your exact benefits before you begin and accept HSA/FSA cards.",
  },
  {
    id: "comfort",
    question: "Is Invisalign painful or noticeable when speaking?",
    answer:
      "You may feel gentle pressure for the first 24–48 hours of each new tray as teeth shift. Most patients adapt to speaking clearly within a day or two.",
  },
  {
    id: "retainers",
    question: "What happens after I finish my last aligner?",
    answer:
      "We fit you with custom clear retainers worn at night to preserve your alignment, plus a complimentary enamel-safe whitening touch-up.",
  },
];

const RELATED_SERVICES = [
  {
    title: "Whitening & Porcelain Veneers",
    description:
      "Brighten your newly aligned smile by up to 6 shades in a single 60-minute visit.",
    price: "From $320",
    href: "/services#cosmetic",
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrBoOKGYozIGTVgGYsOl0mWYyEqrLGu3JSLdKLONjPuImD4s1YoQL57yl9isbWf9SjpKXXldc4UV5ftvtGEUAkRevqzsQaDakn3-1KgdFBp-loVMaEAtqb1RPohdTtYEWHNLpFL6TG2SR7d0rX0UPwdxZOWK7z_zN9jVetKNgcXdamMnOZKoZtym2KCrB5Erc3WxVsw3oEtoFyTZc2x8p8wtg6XJS55CPY83Dg4hOTU0htJ4ibpTmetkP9QTqg",
    alt: "Cosmetic whitening and porcelain veneers",
  },
  {
    title: "Preventive Cleaning & Exam",
    description:
      "Keep gums healthy and plaque-free before and during your orthodontic aligner journey.",
    price: "From $145",
    href: "/services#general",
    image: "/images/services/services-1.jpg",
    alt: "Preventive dental cleaning and exam",
  },
  {
    title: "Dental Implants & Crowns",
    description:
      "Restore missing or worn teeth seamlessly once your bite and spacing are aligned.",
    price: "From $1,650",
    href: "/services#implants",
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrDnDQmhlRVFYc8KNWASABt6u3tOIUEQz3s4zScAq_qWsLwyTP3bBgx5LuMeMLexHToSlYbjJYjAqtunzirg9h0XjrDjhBQsa9VVckJkPwGAdh4wMfmqgqtYspg9Ez2HpjdwFZ3MNoo6fmj4umyrsZ5wprUUeRCV6GgPvlW6KJGNexn-lryCDMjmsnC_TyH8MPUxHtc0-VzTSYdx23Mn9ttArbXeSEqQSBHgdJY9p1tk3VXn6YBiK_vkbzkt",
    alt: "Dental implants and ceramic crowns",
  },
];

export default function InvisalignPage() {
  const [openFaqId, setOpenFaqId] = useState<string | null>(
    INVISALIGN_FAQS[0].id
  );

  return (
    <PublicShell>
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
            <span className="text-button-blue font-semibold">Invisalign</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-6 flex flex-col gap-gutter-md">
              <span className="px-3 py-1 rounded-full bg-light-surface border border-light-outline-variant font-label text-label-sm text-button-blue w-fit">
                Orthodontics • Platinum Provider
              </span>

              <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-navy-text text-balance">
                Invisalign® Clear Aligners
              </h1>

              <p className="font-body text-body-md lg:text-body-lg text-light-on-surface-variant text-pretty">
                Straighten your teeth discreetly with custom 3D-mapped clear
                aligners—comfortable, removable, and designed around your daily
                life.
              </p>

              {/* Pricing & Duration Summary Card */}
              <div className="rounded-lg bg-light-surface border border-light-outline-variant p-gutter-md shadow-xl shadow-navy-text/5 flex flex-col gap-gutter-md">
                <div className="grid grid-cols-2 gap-gutter-md pb-gutter-sm border-b border-light-outline-variant/60">
                  <div>
                    <div className="inline-flex items-center gap-1.5 font-label text-label-sm text-light-on-surface-variant">
                      <span
                        className="material-symbols-outlined text-base text-button-blue"
                        aria-hidden="true"
                      >
                        schedule
                      </span>
                      <span>Typical Duration</span>
                    </div>
                    <p className="font-headline text-title-md text-navy-text mt-1">
                      6–14 months
                    </p>
                  </div>
                  <div>
                    <div className="inline-flex items-center gap-1.5 font-label text-label-sm text-light-on-surface-variant">
                      <span
                        className="material-symbols-outlined text-base text-button-blue"
                        aria-hidden="true"
                      >
                        payments
                      </span>
                      <span>Starting Price</span>
                    </div>
                    <p className="font-headline text-title-md text-navy-text mt-1">
                      From $2,850
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-gutter-md">
                  <div>
                    <p className="font-label text-label-md text-navy-text">
                      0% APR monthly plans from $135/mo
                    </p>
                    <p className="font-label text-label-sm text-light-on-surface-variant">
                      Complimentary 3D iTero® scan included
                    </p>
                  </div>
                  <Link
                    href="/book?service=invisalign-aligners"
                    className="inline-flex items-center justify-center px-gutter-lg py-3 rounded-md bg-button-blue text-light-on-primary font-label text-label-lg hover:bg-light-on-primary-container transition-colors duration-state-change"
                  >
                    Book Invisalign Consult
                  </Link>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-xl overflow-hidden border border-light-outline-variant shadow-xl bg-light-surface">
                <img
                  src="/images/services/invisalign-1.jpg"
                  alt="Dentist reviewing Invisalign clear aligners with a smiling patient"
                  className="w-full h-[300px] sm:h-[380px] object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Grid */}
      <section className="py-gutter-2xl lg:py-section bg-light-surface">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl flex flex-col gap-gutter-xl">
          <div className="max-w-2xl">
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-navy-text">
              Why patients choose Invisalign at BrightNest
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant mt-2">
              Modern orthodontics engineered for comfort, predictability, and
              minimal disruption to your routine.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
            {INVISALIGN_BENEFITS.map((item) => (
              <div
                key={item.title}
                className="rounded-lg bg-light-surface border border-light-outline-variant/80 p-gutter-lg flex flex-col gap-3 shadow-sm"
              >
                <div className="w-10 h-10 rounded-md bg-soft-blue border border-light-outline-variant text-button-blue flex items-center justify-center">
                  <span
                    className="material-symbols-outlined text-xl"
                    aria-hidden="true"
                  >
                    {item.icon}
                  </span>
                </div>
                <h3 className="font-headline text-title-md text-navy-text">
                  {item.title}
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Treatment Timeline */}
      <section className="py-gutter-2xl lg:py-section bg-soft-blue/50 border-y border-light-outline-variant/60">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl flex flex-col gap-gutter-xl">
          <div>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-navy-text">
              Your Invisalign treatment timeline
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant mt-1">
              Four clear milestones from your first 3D digital scan to your final
              retainer fit.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
            {INVISALIGN_TIMELINE.map((phase) => (
              <div
                key={phase.step}
                className="rounded-lg bg-light-surface border border-light-outline-variant p-gutter-lg flex flex-col gap-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="w-8 h-8 rounded-full bg-button-blue text-light-on-primary font-headline text-title-md flex items-center justify-center">
                    {phase.step}
                  </span>
                  <span className="font-label text-label-sm text-button-blue">
                    {phase.timing}
                  </span>
                </div>
                <h3 className="font-headline text-title-md text-navy-text">
                  {phase.title}
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  {phase.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Real Invisalign Transformations */}
      <section className="py-gutter-2xl lg:py-section bg-light-surface">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl flex flex-col gap-gutter-xl">
          <div>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-navy-text">
              Real Invisalign transformations
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant mt-1">
              Conservative orthodontic alignment paired with gentle enamel
              contouring for balanced, natural smiles.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-lg">
            <article className="rounded-lg bg-light-surface border border-light-outline-variant p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
              <div className="grid grid-cols-2 gap-gutter-sm">
                <div>
                  <img
                    src="https://lh3.googleusercontent.com/aida/ALJJyrCRFSCN2aXN4H6P_pTl3xp5IL57WKqmf3MPWRP4sav7LgmCuIdkdimXMnndQh3SHuTI1TzXobJAXIPFJv8Qz-JTKsgRDCrE6NhtSqGr-L4ag86kYLeSiFGsve4t5_NTbyU1uMsTTJr0sHSeCZ-jbqQYqOSCtmptpLk1SBsFm-tYEHJV_hvG9nX0qj3O7AZAfrdbccyecQv89p9mICog4KJLvjJq96P-AIO96c0a7rU-WMaigiGclpxbwk7KNwD4lg"
                    alt="Gap closure before treatment"
                    className="w-full h-44 object-cover rounded-md border border-light-outline-variant/60"
                  />
                  <span className="block mt-1.5 font-label text-label-sm text-light-on-surface-variant">
                    Before
                  </span>
                </div>
                <div>
                  <img
                    src="https://lh3.googleusercontent.com/aida/ALJJyrBoOKGYozIGTVgGYsOl0mWYyEqrLGu3JSLdKLONjPuImD4s1YoQL57yl9isbWf9SjpKXXldc4UV5ftvtGEUAkRevqzsQaDakn3-1KgdFBp-loVMaEAtqb1RPohdTtYEWHNLpFL6TG2SR7d0rX0UPwdxZOWK7z_zN9jVetKNgcXdamMnOZKoZtym2KCrB5Erc3WxVsw3oEtoFyTZc2x8p8wtg6XJS55CPY83Dg4hOTU0htJ4ibpTmetkP9QTqg"
                    alt="Aligned smile after Invisalign"
                    className="w-full h-44 object-cover rounded-md border border-light-outline-variant/60"
                  />
                  <span className="block mt-1.5 font-label text-label-sm text-button-blue">
                    After
                  </span>
                </div>
              </div>
              <div className="flex items-center justify-between gap-2 pt-2 border-t border-light-outline-variant/60">
                <div>
                  <h3 className="font-headline text-title-md text-navy-text">
                    Gap Closure &amp; Bite Alignment
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    Invisalign Moderate + studio whitening
                  </p>
                </div>
                <span className="px-3 py-1 rounded-full bg-soft-blue border border-light-outline-variant font-label text-label-sm text-navy-text shrink-0">
                  10 months
                </span>
              </div>
            </article>

            <article className="rounded-lg bg-light-surface border border-light-outline-variant p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
              <div className="grid grid-cols-2 gap-gutter-sm">
                <div>
                  <img
                    src="/images/desktop_home_1.jpg"
                    alt="Lower crowding before treatment"
                    className="w-full h-44 object-cover object-top rounded-md border border-light-outline-variant/60"
                  />
                  <span className="block mt-1.5 font-label text-label-sm text-light-on-surface-variant">
                    Before
                  </span>
                </div>
                <div>
                  <img
                    src="/images/services/invisalign-1.jpg"
                    alt="Arch widening after Invisalign"
                    className="w-full h-44 object-cover rounded-md border border-light-outline-variant/60"
                  />
                  <span className="block mt-1.5 font-label text-label-sm text-button-blue">
                    After
                  </span>
                </div>
              </div>
              <div className="flex items-center justify-between gap-2 pt-2 border-t border-light-outline-variant/60">
                <div>
                  <h3 className="font-headline text-title-md text-navy-text">
                    Lower Crowding &amp; Arch Widening
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    Invisalign Express + edge smoothing
                  </p>
                </div>
                <span className="px-3 py-1 rounded-full bg-soft-blue border border-light-outline-variant font-label text-label-sm text-navy-text shrink-0">
                  7 months
                </span>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Invisalign FAQ */}
      <section className="py-gutter-2xl lg:py-section bg-soft-blue/50 border-y border-light-outline-variant/60">
        <div className="max-w-3xl mx-auto px-gutter-md lg:px-gutter-xl flex flex-col gap-gutter-lg">
          <div className="text-center">
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-navy-text">
              Invisalign questions, answered
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant mt-1">
              Everything you need to know about daily wear, insurance, and
              retention.
            </p>
          </div>

          <div className="flex flex-col gap-gutter-sm">
            {INVISALIGN_FAQS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="rounded-lg bg-light-surface border border-light-outline-variant overflow-hidden"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() =>
                      setOpenFaqId((prev) => (prev === faq.id ? null : faq.id))
                    }
                    className="w-full px-gutter-lg py-gutter-md flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="font-headline text-title-md text-navy-text">
                      {faq.question}
                    </span>
                    <span
                      className="material-symbols-outlined text-xl text-button-blue shrink-0"
                      aria-hidden="true"
                    >
                      {isOpen ? "expand_less" : "expand_more"}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-gutter-lg pb-gutter-md font-body text-body-md text-light-on-surface-variant">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Related Services */}
      <section className="py-gutter-2xl lg:py-section bg-light-surface">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl flex flex-col gap-gutter-xl">
          <div className="flex flex-wrap items-end justify-between gap-gutter-md">
            <div>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-navy-text">
                Related services
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant mt-1">
                Treatments often paired with Invisalign for a complete smile
                refresh.
              </p>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 font-label text-label-md text-button-blue hover:underline"
            >
              <span>View all services</span>
              <span
                className="material-symbols-outlined text-base"
                aria-hidden="true"
              >
                arrow_forward
              </span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
            {RELATED_SERVICES.map((item) => (
              <article
                key={item.title}
                className="rounded-lg bg-light-surface border border-light-outline-variant overflow-hidden flex flex-col"
              >
                <img
                  src={item.image}
                  alt={item.alt}
                  className="w-full h-44 object-cover"
                />
                <div className="p-gutter-lg flex-1 flex flex-col justify-between gap-gutter-md">
                  <div>
                    <h3 className="font-headline text-title-md text-navy-text">
                      {item.title}
                    </h3>
                    <p className="font-body text-body-md text-light-on-surface-variant mt-1">
                      {item.description}
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t border-light-outline-variant/60">
                    <span className="font-headline text-title-md text-navy-text">
                      {item.price}
                    </span>
                    <Link
                      href={item.href}
                      className="inline-flex items-center gap-1 font-label text-label-md text-button-blue hover:underline"
                    >
                      <span>Explore</span>
                      <span
                        className="material-symbols-outlined text-base"
                        aria-hidden="true"
                      >
                        arrow_forward
                      </span>
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
