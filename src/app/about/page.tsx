import React from "react";
import Link from "next/link";
import { PublicShell } from "@/components/PublicShell";
import { CLINIC_INFO } from "@/data/demoData";

const CLINIC_VALUES = [
  {
    icon: "favorite",
    title: "Gentle by Design",
    description:
      "Warm numbing gels, quiet ultrasonic tools, and check-ins at your own pace.",
  },
  {
    icon: "receipt_long",
    title: "Transparent Pricing",
    description:
      "Clear written estimates and verified insurance coverage before any treatment begins.",
  },
  {
    icon: "schedule",
    title: "Unhurried Visits",
    description:
      "We never double-book, ensuring your dentist has time to answer every question.",
  },
  {
    icon: "verified_user",
    title: "Conservative Care",
    description:
      "We prioritize preserving natural enamel and recommend only what you truly need.",
  },
];

const TECHNOLOGY_ITEMS = [
  {
    icon: "view_in_ar",
    title: "iTero® 3D Intraoral Scanning",
    description:
      "Captures a high-precision 3D model of your teeth in minutes—eliminating messy putty impressions for crowns and Invisalign.",
  },
  {
    icon: "radiology",
    title: "Ultra-Low-Dose Digital X-Rays",
    description:
      "Up to 80% less radiation than traditional film, with instant chairside images we review together on screen.",
  },
  {
    icon: "water_drop",
    title: "Warm-Water Ultrasonic Hygiene",
    description:
      "Body-temperature water jets gently lift plaque and surface stains without cold sensitivity or scraping.",
  },
];

const MILESTONES = [
  {
    year: "2018",
    title: "BrightNest Opens",
    description:
      "Dr. Elena Vance opens our first three-chair family and cosmetic studio on Willowbrook Ave.",
  },
  {
    year: "2020",
    title: "Pediatric Wing Added",
    description:
      "Dr. Priya Nair joins to launch kid-friendly Saturday mornings and gentle preventive sealants.",
  },
  {
    year: "2023",
    title: "3D Digital Lab & Platinum Tier",
    description:
      "Expanded with iTero® 3D scanning and earned Platinum Invisalign Provider recognition under Dr. Chen.",
  },
  {
    year: "2026",
    title: "12,000+ Smiles Cared For",
    description:
      "Six dedicated clinicians and a 4.9-star neighborhood rating across 480+ verified patient reviews.",
  },
];

export default function AboutPage() {
  return (
    <PublicShell>
      {/* 1. Clinic Story Hero */}
      <section
        id="about"
        className="bg-gradient-to-b from-soft-blue via-soft-blue/70 to-light-surface py-gutter-2xl lg:py-section border-b border-light-outline-variant/60"
      >
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl flex flex-col gap-gutter-xl">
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
            <span className="text-button-blue font-semibold">About</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl lg:gap-gutter-2xl items-center">
            <div className="lg:col-span-6 flex flex-col gap-gutter-md">
              <span className="inline-flex items-center gap-gutter-xs px-gutter-md py-1 rounded-full bg-light-surface border border-light-outline-variant font-label text-label-sm text-button-blue w-fit">
                Our Story • Est. 2018
              </span>
              <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-navy-text text-balance">
                Dentistry built around calm, clarity, and trust
              </h1>
              <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                Dr. Elena Vance founded BrightNest Dental in 2018 with a
                straightforward goal: create a neighborhood studio where
                families never feel rushed, judged, or surprised by a bill.
              </p>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                From sunlit treatment rooms and noise-canceling headphones to
                conservative, evidence-based care, every detail is thoughtfully
                designed to help you look forward to your checkups.
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-lg overflow-hidden border border-light-outline-variant bg-light-surface shadow-2xl shadow-navy-text/10">
                <img
                  src="/images/about_1.jpg"
                  alt="Sunlit BrightNest Dental reception lounge with soft blue seating"
                  className="w-full aspect-video object-cover block"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Clinic Values */}
      <section className="bg-soft-blue py-gutter-2xl lg:py-section">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl flex flex-col gap-gutter-xl lg:gap-gutter-2xl">
          <div className="max-w-2xl flex flex-col gap-gutter-sm">
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-navy-text text-balance">
              Values that guide every visit
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              Four commitments our entire clinical and hospitality team
              practices every day.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
            {CLINIC_VALUES.map((value) => (
              <article
                key={value.title}
                className="rounded-lg bg-light-surface border border-light-outline-variant p-gutter-lg shadow-xl shadow-navy-text/10 flex flex-col gap-gutter-md h-full"
              >
                <div className="w-12 h-12 rounded-md bg-soft-blue border border-light-outline-variant flex items-center justify-center text-button-blue">
                  <span
                    className="material-symbols-outlined text-2xl"
                    aria-hidden="true"
                  >
                    {value.icon}
                  </span>
                </div>
                <div className="flex flex-col gap-gutter-xs">
                  <h3 className="font-title text-title-md text-navy-text">
                    {value.title}
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    {value.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Office Photo Gallery */}
      <section className="bg-light-surface py-gutter-2xl lg:py-section">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl flex flex-col gap-gutter-xl lg:gap-gutter-2xl">
          <div className="max-w-2xl flex flex-col gap-gutter-sm">
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-navy-text text-balance">
              Inside our Willowbrook studio
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              Thoughtfully lit spaces designed to feel calm, clean, and
              welcoming for kids and adults alike.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
            <figure className="md:col-span-2 rounded-lg overflow-hidden border border-light-outline-variant bg-soft-blue shadow-xl shadow-navy-text/10">
              <img
                src="https://lh3.googleusercontent.com/aida/ALJJyrAMN7W7jvwJGxn2MyvNtjDOw2YSQqKNZr_1kgOR5j1yb2_c_sSHX29Tm2uVyPvRNoujcW7dRP9ivgzT25eOb1lvz6MvGGTgYBT6q2PSCVDOask8QhOvK0-V77AF10BcymANUIXjW6Go8v7wYr0UdrfxrKf-dhrqs1NsQfWF7u5lPfJ1xcv1kYsfSZ2AUjAe8vSRmg3_5k4j4rS6QEuH3FmBEby0GQee-yMlS_g4AmsTskqvjdKS6XfM"
                alt="BrightNest Dental reception lounge"
                className="w-full aspect-[21/9] object-cover block"
              />
              <figcaption className="px-gutter-lg py-gutter-md bg-light-surface flex flex-wrap items-center justify-between gap-2 border-t border-light-outline-variant/60">
                <span className="font-title text-title-md text-navy-text">
                  Sunlit Welcome Lounge
                </span>
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  Herbal tea bar &amp; quiet reading nook
                </span>
              </figcaption>
            </figure>

            <figure className="rounded-lg overflow-hidden border border-light-outline-variant bg-soft-blue shadow-xl shadow-navy-text/10">
              <img
                src="https://lh3.googleusercontent.com/aida/ALJJyrBCvhlnH5TCB-9sFJU9c4ZkNSzwH9wwlbMnh3_ezPwnwecJK4aUuWQEKalbRjLX8TJ9doxZI4-1rXke83b8reSoVAdyKpRlUNrbAAOK71OY-hGVO9BV6rKhnd53XTHIVg8NqmX1TxlnWHk_6hpGIDmE71dfmuvs702ERNvymW81OFRzTi0cAVeeT76rVOiO6vwyHZJyjpgmk3my3bwVCEvJFZEplMpvGZAcPfRFUFQuUwrBnKpUBGQ9RrkqHUb-7okf"
                alt="Private dental treatment suite"
                className="w-full aspect-[4/3] object-cover block"
              />
              <figcaption className="px-gutter-lg py-gutter-md bg-light-surface flex flex-wrap items-center justify-between gap-2 border-t border-light-outline-variant/60">
                <span className="font-title text-title-md text-navy-text">
                  Private Treatment Suites
                </span>
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  Memory-foam chairs &amp; ceiling screens
                </span>
              </figcaption>
            </figure>

            <figure className="rounded-lg overflow-hidden border border-light-outline-variant bg-soft-blue shadow-xl shadow-navy-text/10">
              <img
                src="https://lh3.googleusercontent.com/aida/ALJJyrDKfMnmTV3OBF6hL0P860eEq8Z_w720cZ4KlBKHBqGI0zM9wH62xozlnwXmvvhUFGe4AGv05mawT7kGIu1T5BDcLyJO7_2GmnBldwNgqY_1fUgldUtHpJHY9k4bjk7h3aQfJDC5XfhpKVPQTyd4Gsj8bFlKJcxYAAl6iJhYo_zTzVhaLggWBWmhq1uXxkeS6OfezvQi2hnQNwsBO99fxMF8jTpuKkcv5OHHswKklRnrLrtWTa2jaiLAgYT0zQ"
                alt="Modern BrightNest clinical studio"
                className="w-full aspect-[4/3] object-cover block"
              />
              <figcaption className="px-gutter-lg py-gutter-md bg-light-surface flex flex-wrap items-center justify-between gap-2 border-t border-light-outline-variant/60">
                <span className="font-title text-title-md text-navy-text">
                  Digital Diagnostics &amp; Hygiene
                </span>
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  Hospital-grade air filtration
                </span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* 4. Technology Section */}
      <section className="bg-soft-blue py-gutter-2xl lg:py-section">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl lg:gap-gutter-2xl items-center">
          <div className="lg:col-span-6">
            <div className="rounded-lg overflow-hidden border border-light-outline-variant bg-light-surface shadow-2xl shadow-navy-text/10">
              <img
                src="https://lh3.googleusercontent.com/aida/ALJJyrBJSCeZUq2hfVgdpyzlWhf_Kq4GgsJCmyn0vwze7w_ASuX-P7K1H7sEmn7so4eSuk2Jnh4tR54BiGeDFahvG-Vs1-ZB8-TcfLs7eubzZkFsrzKL0l2S7Ipjx6dm_a4-WOnXtCKNzhnMxxmqWYgqWpNk133s79Bdlf7w82PEO94eQgzQMSecPgJMKeFpS5Pm7uJ5aDWZlnDeqDEF2bDE8oROorF7Ryl7eumBl8MKnizfaBOS0xjH4CGM3A"
                alt="Wireless 3D intraoral dental scanner and digital monitor"
                className="w-full aspect-[4/3] object-cover block"
              />
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-sm">
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-navy-text text-balance">
                Modern technology for gentler, faster care
              </h2>
              <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                We invest in proven digital diagnostics that make appointments
                more comfortable and results more predictable.
              </p>
            </div>

            <div className="flex flex-col gap-gutter-md">
              {TECHNOLOGY_ITEMS.map((tech) => (
                <div
                  key={tech.title}
                  className="rounded-lg bg-light-surface border border-light-outline-variant p-gutter-lg flex items-start gap-gutter-md"
                >
                  <div className="w-10 h-10 rounded-md bg-soft-blue flex items-center justify-center text-button-blue shrink-0">
                    <span
                      className="material-symbols-outlined text-xl"
                      aria-hidden="true"
                    >
                      {tech.icon}
                    </span>
                  </div>
                  <div className="flex flex-col gap-gutter-xs">
                    <h3 className="font-title text-title-md text-navy-text">
                      {tech.title}
                    </h3>
                    <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                      {tech.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Milestones Timeline */}
      <section className="bg-light-surface py-gutter-2xl lg:py-section">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl flex flex-col gap-gutter-xl lg:gap-gutter-2xl">
          <div className="max-w-2xl flex flex-col gap-gutter-sm">
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-navy-text text-balance">
              Our studio milestones
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              Eight years of growing alongside the families in our community.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
            {MILESTONES.map((milestone) => (
              <div
                key={milestone.year}
                className="rounded-lg bg-soft-blue/70 border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-sm h-full"
              >
                <span className="font-display text-title-lg text-button-blue tabular-nums">
                  {milestone.year}
                </span>
                <h3 className="font-title text-title-md text-navy-text">
                  {milestone.title}
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  {milestone.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Booking Banner */}
      <section className="bg-light-surface pb-gutter-2xl lg:pb-section">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl">
          <div className="rounded-xl bg-button-blue text-light-on-primary p-gutter-lg sm:p-gutter-2xl shadow-2xl shadow-button-blue/20 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-gutter-xl">
            <div className="max-w-2xl flex flex-col gap-gutter-sm">
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-primary text-balance">
                Experience dentistry without the stress
              </h2>
              <p className="font-body text-body-md lg:text-body-lg text-light-on-primary text-pretty">
                New patients and families are always welcome—book your first
                visit online in under two minutes.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-gutter-md shrink-0">
              <Link
                href="/book"
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-md bg-light-surface text-navy-text font-label text-label-lg shadow-md hover:bg-soft-blue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-blue focus-visible:ring-offset-2 transition-colors duration-state-change ease-state-change"
              >
                <span>Book Appointment</span>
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
