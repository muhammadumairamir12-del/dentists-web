"use client";

import React, { useState } from "react";
import Link from "next/link";
import { PublicShell } from "@/components/PublicShell";
import { CLINIC_INFO, DEMO_FAQS } from "@/data/demoData";

const HOME_SERVICES = [
  {
    id: "general-cleanings",
    category: "Preventive",
    badge: "45 min",
    title: "Cleanings & Digital Exams",
    summary:
      "Gentle ultrasonic cleanings, low-dose X-rays, and thorough gum health checks.",
    ctaLabel: "Book Cleaning",
    href: "/book",
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrCAfhny7_uqk0LX00b0NrIAXw_qwJUIGTGwOTSFycHpBMGNEaMj0gxersVtIOsmVHFxpDJ3rLNqOW0XSB9YvRpLVkszuRG-CCEEPb5g7TqnkpisjOfPv3cbRLlBNzYAv24-JYaKMixMYooKgtPsDIV0o5s9sd3Vft13sCD2RSJQ4LT940oGQprcAH3zKPkq-j2lDLwct8XLhaWgS27O1z36GlnHvPaWz4TB2V9z5tkweNw6mkXBavlAFgw",
    alt: "Preventive dental cleaning and exam",
    icon: "clean_hands",
  },
  {
    id: "cosmetic-whitening",
    category: "Cosmetic",
    badge: "60 min",
    title: "Enamel-Safe Whitening",
    summary:
      "Lift up to 6 shades in a single visit with desensitizing mineral protection.",
    ctaLabel: "Book Whitening",
    href: "/book",
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrBoOKGYozIGTVgGYsOl0mWYyEqrLGu3JSLdKLONjPuImD4s1YoQL57yl9isbWf9SjpKXXldc4UV5ftvtGEUAkRevqzsQaDakn3-1KgdFBp-loVMaEAtqb1RPohdTtYEWHNLpFL6TG2SR7d0rX0UPwdxZOWK7z_zN9jVetKNgcXdamMnOZKoZtym2KCrB5Erc3WxVsw3oEtoFyTZc2x8p8wtg6XJS55CPY83Dg4hOTU0htJ4ibpTmetkP9QTqg",
    alt: "In-office teeth whitening",
    icon: "auto_awesome",
  },
  {
    id: "invisalign-aligners",
    category: "Orthodontics",
    badge: "3D Scan",
    title: "Invisalign & Clear Aligners",
    summary:
      "Discreet, removable trays planned with 3D digital simulations and flexible payment plans.",
    ctaLabel: "Learn More",
    href: "/services/invisalign",
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrCRFSCN2aXN4H6P_pTl3xp5IL57WKqmf3MPWRP4sav7LgmCuIdkdimXMnndQh3SHuTI1TzXobJAXIPFJv8Qz-JTKsgRDCrE6NhtSqGr-L4ag86kYLeSiFGsve4t5_NTbyU1uMsTTJr0sHSeCZ-jbqQYqOSCtmptpLk1SBsFm-tYEHJV_hvG9nX0qj3O7AZAfrdbccyecQv89p9mICog4KJLvjJq96P-AIO96c0a7rU-WMaigiGclpxbwk7KNwD4lg",
    alt: "Clear aligners and orthodontics",
    icon: "sentiment_satisfied",
  },
  {
    id: "implants-crowns",
    category: "Restorative",
    badge: "Custom Lab",
    title: "Implants & Ceramic Crowns",
    summary:
      "Natural-looking tooth replacements and durable zirconia crowns crafted to match your bite.",
    ctaLabel: "Book Consult",
    href: "/book",
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrDnDQmhlRVFYc8KNWASABt6u3tOIUEQz3s4zScAq_qWsLwyTP3bBgx5LuMeMLexHToSlYbjJYjAqtunzirg9h0XjrDjhBQsa9VVckJkPwGAdh4wMfmqgqtYspg9Ez2HpjdwFZ3MNoo6fmj4umyrsZ5wprUUeRCV6GgPvlW6KJGNexn-lryCDMjmsnC_TyH8MPUxHtc0-VzTSYdx23Mn9ttArbXeSEqQSBHgdJY9p1tk3VXn6YBiK_vkbzkt",
    alt: "Dental implants and porcelain crowns",
    icon: "biotech",
  },
  {
    id: "pediatric-family",
    category: "Family",
    badge: "All Ages",
    title: "Pediatric & Family Care",
    summary:
      "Kid-friendly visits, protective sealants, and back-to-back family appointment blocks.",
    ctaLabel: "Book Family Visit",
    href: "/book",
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrAXEwFcpUl37ve1v0Pyt6anw5CHic8OlZkxuIreLp1VLJmIXHGFP4_sHRyHy_13EDbCyyKUAYpQF3gm0aoO19acKLBfokCiEl5egl1rLOwBg0Am7UQc1cA8lM0aAzE7kQQR4cSCkh6a4mGZZjS11DCf9GvKf_A9fVRRBimlKaQfUU5WIsdTlqaZu2ZYZcuVRTEnJO47VSFge6UwBLE36fuR-AMv1JV4QDpEflBYQbqYRsQtIgTA7NdN5bjQ3w",
    alt: "Family and pediatric dental care",
    icon: "family_restroom",
  },
  {
    id: "emergency-care",
    category: "Urgent Care",
    badge: "Same Day",
    title: "Emergency Dental Relief",
    summary:
      "Fast relief for toothaches, chipped teeth, lost crowns, or sudden swelling.",
    ctaLabel: "Get Urgent Help",
    href: "/services/emergency-care",
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrDtOrh4FZ1hgKIa6814aIEoHEN78m1QIPe6plSC__7AawsDHvxEg0pAI2t_uT66B7--ruMH2ukNGwbmFs4V-K8oUe5auqjBiWAcJlThh3cHY5c7-xu2E3_l66A5qe84usPhyDp6PHUk96kSbh-31rY2Se6m_q3lLRS54BPOd_XL4GoOznMmBA1AX1gGkuy-ruHkOifssvFQ6NMjUozsjlw8krDzujblRq7QTliMGTyPFUYhFDbDt6-WFGFzYw",
    alt: "Same-day emergency dental care",
    icon: "emergency",
    isUrgent: true,
  },
];

const HOME_DOCTORS = [
  {
    id: "elena-vance",
    name: "Dr. Elena Vance, DDS",
    role: "Lead Cosmetic & Family Dentist",
    bio: "14 years in aesthetic veneers, Invisalign, and gentle restorative care.",
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrB1XKYG6g7H0ytZjesNTzLGQuJg5fj_S_BH7LMcnjoc0w4gh6aSQbO9gejHHe82Np1Fzi6Vm1tBhdjLVh_1KCJAS1-7v-sdFbJmT4omrW0OJ_kdkA4VN6vQjak_Kke23gAtdl6nZkyKcYbVbDlxEZnBAgx3pfdQJfOzXEk2W4eKgzzMnqDQ1lGTBBUV361ACvpp__s3L9aGWEirKPTpuveQQIT4VJdcwW1jbruhdO1droFIGr7qcfMn-2zMjfU",
  },
  {
    id: "marcus-chen",
    name: "Dr. Marcus Chen, DMD",
    role: "Implant & Restorative Specialist",
    bio: "Board-certified in 3D-guided dental implants and full-arch crowns.",
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrBUyKWWDpy4rKinKDV0w1v-PyE5FNgJna_1uS1G-B2uvZguO6yY4KgBkFp1xKmQ3mBW5pRJ4OawO4zeYGLsHg1T9LTKWa4_QFW7GuLa1cuBel-qC1ACgpW3swvwfoFpAIR1Wtr2FyKMcJZVLv7R-21izaS0jU6-w-OoJFC47PEivgv8gpm5HlAma56FL7FSGe_dHUDDrlRPpQAtufcb5LmMCEB8MaDOMrdsH2u0NR5hcFR8lTClkypeB-rVs3k",
  },
  {
    id: "priya-nair",
    name: "Dr. Priya Nair, DDS",
    role: "Endodontist & Urgent Care",
    bio: "Microscopic, pain-free root canal therapy and emergency relief.",
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrBHBvztUbvNfAP4-MiRkx21WorNMNkqzJFhIBxQg5xXpiJ8XNdFNCZSxbd7gVYCJF-9K2XIw-HQNNB3o4oTSktm8lFH1avlCDkKufvJ_mvYMGDhN55_5kg-vXIYg6pIvOkthkTJhY6O85zSqMl3XEO8Kwe9NF0VkOibsBHiFrf8TcatxpZ2s73xPgdeiHfR2sjnKP9L1fHpc203xHBoLYJDvWgDO5kMWb4GfyKE4TygT6806Tk7zpZUWLCSAw",
  },
  {
    id: "david-kim",
    name: "Dr. David Kim, DDS",
    role: "Pediatric & Family Dentist",
    bio: "Builds lifelong dental confidence for kids, teens, and first-timers.",
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrAdtTRtPYXHdx5tMmokfh9dw9LQ_449irYxTcOmS_IO2JFasJBbyeko7SSzzXMaoyKctCitM31mf9DawAfpdSTwZFI-QNiP_zchMLl8v9Qf0MJhUtcfNM4bdogvm_eMN4ZkNeO6F4VC1k8jyjssFOzCi_dfu72mf2CBKEjIyDg2pgjXDIusdlu3T4YqGeWPwYHEcLIdTvPc2d1hLewg0T0cQxQiAfkq9sB4U-0_5QV1Cn3wIGUJ1Gty8mI",
  },
];

const HOME_TESTIMONIALS = [
  {
    id: "rachel-m",
    patientName: "Rachel M.",
    visitType: "New Patient Exam & Whitening",
    quote:
      "“I used to dread dental visits, but Dr. Vance explained every step calmly and my cleaning was completely painless. Knowing the exact cost upfront was huge.”",
  },
  {
    id: "david-t",
    patientName: "David T.",
    visitType: "Pediatric & Family Care",
    quote:
      "“My two kids actually ask when they get to go back to see Dr. Kim. Booking back-to-back family appointments online took less than two minutes.”",
  },
  {
    id: "sofia-k",
    patientName: "Sofia K.",
    visitType: "Same-Day Emergency Repair",
    quote:
      "“Chipped a front tooth on a Friday morning and they saw me at 2:00 PM the same day. The 3D scan and bonding matched my tooth seamlessly.”",
  },
];

const INSURANCE_TRUST_ICONS = [
  { name: "Delta Dental", icon: "verified_user" },
  { name: "Cigna Dental", icon: "shield" },
  { name: "MetLife", icon: "health_and_safety" },
  { name: "Aetna", icon: "medical_services" },
  { name: "BlueCross", icon: "local_hospital" },
  { name: "Guardian", icon: "workspace_premium" },
];

export default function HomePage() {
  const [openFaqId, setOpenFaqId] = useState<string | null>(
    DEMO_FAQS[0]?.id ?? null
  );

  return (
    <PublicShell>
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-soft-blue via-soft-blue/60 to-light-surface py-gutter-xl lg:py-gutter-2xl">
        {/* Subtle Mobile Sliding Image Flow */}
        <div
          className="md:hidden pointer-events-none select-none absolute inset-0 z-0 flex flex-col justify-end pb-gutter-xl opacity-20"
          aria-hidden="true"
        >
          <div className="bn-flow-track gap-gutter-md">
            {[
              "/images/mobile_home_1.jpg",
              "https://lh3.googleusercontent.com/aida/ALJJyrDKfMnmTV3OBF6hL0P860eEq8Z_w720cZ4KlBKHBqGI0zM9wH62xozlnwXmvvhUFGe4AGv05mawT7kGIu1T5BDcLyJO7_2GmnBldwNgqY_1fUgldUtHpJHY9k4bjk7h3aQfJDC5XfhpKVPQTyd4Gsj8bFlKJcxYAAl6iJhYo_zTzVhaLggWBWmhq1uXxkeS6OfezvQi2hnQNwsBO99fxMF8jTpuKkcv5OHHswKklRnrLrtWTa2jaiLAgYT0zQ",
              "https://lh3.googleusercontent.com/aida/ALJJyrCAfhny7_uqk0LX00b0NrIAXw_qwJUIGTGwOTSFycHpBMGNEaMj0gxersVtIOsmVHFxpDJ3rLNqOW0XSB9YvRpLVkszuRG-CCEEPb5g7TqnkpisjOfPv3cbRLlBNzYAv24-JYaKMixMYooKgtPsDIV0o5s9sd3Vft13sCD2RSJQ4LT940oGQprcAH3zKPkq-j2lDLwct8XLhaWgS27O1z36GlnHvPaWz4TB2V9z5tkweNw6mkXBavlAFgw",
              "https://lh3.googleusercontent.com/aida/ALJJyrAXEwFcpUl37ve1v0Pyt6anw5CHic8OlZkxuIreLp1VLJmIXHGFP4_sHRyHy_13EDbCyyKUAYpQF3gm0aoO19acKLBfokCiEl5egl1rLOwBg0Am7UQc1cA8lM0aAzE7kQQR4cSCkh6a4mGZZjS11DCf9GvKf_A9fVRRBimlKaQfUU5WIsdTlqaZu2ZYZcuVRTEnJO47VSFge6UwBLE36fuR-AMv1JV4QDpEflBYQbqYRsQtIgTA7NdN5bjQ3w",
              "/images/mobile_home_1.jpg",
              "https://lh3.googleusercontent.com/aida/ALJJyrCAfhny7_uqk0LX00b0NrIAXw_qwJUIGTGwOTSFycHpBMGNEaMj0gxersVtIOsmVHFxpDJ3rLNqOW0XSB9YvRpLVkszuRG-CCEEPb5g7TqnkpisjOfPv3cbRLlBNzYAv24-JYaKMixMYooKgtPsDIV0o5s9sd3Vft13sCD2RSJQ4LT940oGQprcAH3zKPkq-j2lDLwct8XLhaWgS27O1z36GlnHvPaWz4TB2V9z5tkweNw6mkXBavlAFgw",
            ].map((src, idx) => (
              <div
                key={idx}
                className="w-48 shrink-0 rounded-lg overflow-hidden border border-light-outline-variant/60"
              >
                <img
                  src={src}
                  alt=""
                  className="w-full aspect-[4/3] object-cover block"
                />
              </div>
            ))}
          </div>
          <div className="absolute inset-0 bg-gradient-to-b from-light-surface via-light-surface/85 to-soft-blue/50" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl lg:gap-gutter-2xl items-center">
          {/* Left Column */}
          <div className="lg:col-span-6 flex flex-col gap-gutter-md">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-light-surface border border-light-outline-variant w-fit">
              <span
                className="w-2 h-2 rounded-full bg-button-blue"
                aria-hidden="true"
              />
              <span className="font-label text-label-sm text-navy-text">
                Willowbrook Studio • Accepting New Patients
              </span>
            </div>

            <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-navy-text text-balance">
              Brighter, healthier smiles for every stage of life
            </h1>

            <p className="font-body text-body-md lg:text-body-lg text-light-on-surface-variant max-w-xl text-pretty">
              Gentle family, preventive, and cosmetic dentistry in a calm studio
              setting—with transparent pricing, digital 3D diagnostics, and
              same-week appointments.
            </p>

            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-gutter-sm sm:gap-gutter-md pt-2">
              <Link
                href="/book"
                className="min-h-12 inline-flex items-center justify-center gap-2 px-gutter-lg py-3.5 rounded-md bg-button-blue text-light-on-primary font-label text-label-lg shadow-md shadow-button-blue/20 hover:bg-light-on-primary-container transition-colors duration-state-change ease-state-change"
              >
                <span
                  className="material-symbols-outlined text-lg"
                  aria-hidden="true"
                >
                  calendar_month
                </span>
                <span>Book Appointment</span>
              </Link>

              <a
                href={CLINIC_INFO.phoneHref}
                className="min-h-12 inline-flex items-center justify-center gap-2 px-gutter-lg py-3.5 rounded-md bg-light-surface border border-light-outline-variant text-navy-text font-label text-label-lg hover:border-button-blue hover:bg-soft-blue transition-colors duration-state-change ease-state-change tabular-nums"
              >
                <span
                  className="material-symbols-outlined text-lg text-button-blue"
                  aria-hidden="true"
                >
                  call
                </span>
                <span>Call {CLINIC_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>

          {/* Right Column: Patient Photo & Next Available Slot Card */}
          <div className="lg:col-span-6 relative">
            <div className="rounded-xl overflow-hidden border border-light-outline-variant/80 shadow-xl bg-light-surface">
              <img
                src="/images/desktop_home_1.jpg"
                alt="Smiling patient at BrightNest Dental Studio"
                className="w-full h-[300px] sm:h-[380px] lg:h-[420px] object-cover object-top"
              />
            </div>

            {/* Next Available Slot Card */}
            <div className="mt-4 lg:mt-0 lg:absolute lg:-bottom-6 lg:left-6 lg:right-6 bg-light-surface rounded-lg border border-light-outline-variant p-gutter-md shadow-xl flex flex-wrap items-center justify-between gap-gutter-md">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-11 h-11 rounded-md bg-light-surface-container text-button-blue flex items-center justify-center shrink-0">
                  <span
                    className="material-symbols-outlined text-2xl"
                    aria-hidden="true"
                  >
                    event_available
                  </span>
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-label text-label-sm uppercase tracking-wider text-button-blue">
                      Next Available Slot
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-soft-blue border border-light-outline-variant font-label text-label-sm text-navy-text whitespace-nowrap">
                      Today, 2:30 PM
                    </span>
                  </div>
                  <p className="font-headline text-title-md text-navy-text truncate mt-0.5">
                    New Patient Exam &amp; Cleaning • Dr. Elena Vance
                  </p>
                </div>
              </div>

              <Link
                href="/book"
                className="px-4 py-2 rounded-md bg-button-blue text-light-on-primary font-label text-label-md hover:bg-light-on-primary-container transition-colors whitespace-nowrap shrink-0"
              >
                Reserve Slot
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Mobile Insurance Trust Strip */}
      <section
        aria-label="Accepted Insurance Providers"
        className="md:hidden bg-light-surface border-y border-light-outline-variant/60 px-gutter-md py-gutter-lg"
      >
        <p className="font-label text-label-sm text-light-on-surface-variant text-center mb-gutter-md">
          In-network with leading dental insurance providers
        </p>
        <div className="grid grid-cols-2 gap-gutter-sm">
          {INSURANCE_TRUST_ICONS.map((provider) => (
            <div
              key={provider.name}
              className="flex items-center justify-center gap-gutter-xs px-gutter-sm py-2.5 rounded-md bg-soft-blue/70 text-navy-text"
            >
              <span
                className="material-symbols-outlined text-base text-button-blue"
                aria-hidden="true"
              >
                {provider.icon}
              </span>
              <span className="font-label text-label-sm">{provider.name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 2. Desktop/Tablet Trust Bar */}
      <section
        aria-label="Clinic Trust Highlights"
        className="bg-light-surface border-b md:border-y border-light-outline-variant/60 pt-8 pb-8 lg:pt-12"
      >
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-md bg-star-amber/15 text-navy-text flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-xl" aria-hidden="true">
                star
              </span>
            </div>
            <div>
              <div className="font-headline text-title-md text-navy-text">
                4.9 / 5.0 Rating
              </div>
              <div className="font-label text-label-sm text-light-on-surface-variant">
                {CLINIC_INFO.reviewCountLabel}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-md bg-light-surface-container text-button-blue flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-xl" aria-hidden="true">
                verified_user
              </span>
            </div>
            <div>
              <div className="font-headline text-title-md text-navy-text">
                PPO Insurance Accepted
              </div>
              <div className="font-label text-label-sm text-light-on-surface-variant">
                Direct billing &amp; instant checks
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-md bg-light-surface-container text-button-blue flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-xl" aria-hidden="true">
                workspace_premium
              </span>
            </div>
            <div>
              <div className="font-headline text-title-md text-navy-text">
                {CLINIC_INFO.yearsInCommunity}
              </div>
              <div className="font-label text-label-sm text-light-on-surface-variant">
                {CLINIC_INFO.familiesServed}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-md bg-light-surface-container text-button-blue flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-xl" aria-hidden="true">
                bolt
              </span>
            </div>
            <div>
              <div className="font-headline text-title-md text-navy-text">
                Same-Day Emergencies
              </div>
              <div className="font-label text-label-sm text-light-on-surface-variant">
                Dedicated daily urgent slots
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. 6 Service Cards (Swipeable on Mobile, Grid on Tablet/Desktop) */}
      <section id="services" className="bg-light-surface py-gutter-2xl lg:py-section">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl flex flex-col gap-gutter-xl">
          <div className="flex flex-wrap items-end justify-between gap-gutter-md">
            <div className="max-w-2xl">
              <span className="font-label text-label-md uppercase tracking-wider text-button-blue">
                Our Services
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-navy-text mt-1">
                Comprehensive care under one roof
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 font-label text-label-lg text-button-blue hover:text-navy-text transition-colors whitespace-nowrap"
            >
              <span>Explore All Services</span>
              <span
                className="material-symbols-outlined text-lg"
                aria-hidden="true"
              >
                arrow_forward
              </span>
            </Link>
          </div>

          <div className="flex overflow-x-auto snap-x snap-mandatory gap-gutter-md pb-gutter-sm -mx-gutter-md px-gutter-md no-scrollbar md:mx-0 md:px-0 md:pb-0 md:overflow-visible md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-gutter-lg">
            {HOME_SERVICES.map((service) => (
              <article
                key={service.id}
                className="w-72 shrink-0 snap-start md:w-auto bg-light-surface rounded-lg border border-light-outline-variant/80 overflow-hidden flex flex-col hover:border-button-blue/60 transition-colors"
              >
                <img
                  src={service.image}
                  alt={service.alt}
                  className="w-full h-44 object-cover"
                />
                <div className="p-gutter-lg flex-1 flex flex-col justify-between gap-gutter-md">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span
                        className={`px-2.5 py-0.5 rounded-full font-label text-label-sm ${
                          service.isUrgent
                            ? "bg-light-error/10 text-light-error"
                            : "bg-light-surface-container text-button-blue"
                        }`}
                      >
                        {service.category}
                      </span>
                      <span className="font-label text-label-sm text-light-on-surface-variant">
                        {service.badge}
                      </span>
                    </div>
                    <h3 className="font-headline text-title-lg text-navy-text">
                      {service.title}
                    </h3>
                    <p className="font-body text-body-md text-light-on-surface-variant mt-1.5">
                      {service.summary}
                    </p>
                  </div>
                  <Link
                    href={service.href}
                    className="font-label text-label-md text-button-blue hover:underline inline-flex items-center gap-1 w-fit"
                  >
                    <span>{service.ctaLabel}</span>
                    <span
                      className="material-symbols-outlined text-base"
                      aria-hidden="true"
                    >
                      arrow_forward
                    </span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Why Choose Us */}
      <section className="bg-soft-blue/60 border-y border-light-outline-variant/60 py-gutter-2xl lg:py-section">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl lg:gap-gutter-2xl items-center">
          <div className="lg:col-span-6 grid grid-cols-2 gap-gutter-md">
            <img
              src="https://lh3.googleusercontent.com/aida/ALJJyrBCvhlnH5TCB-9sFJU9c4ZkNSzwH9wwlbMnh3_ezPwnwecJK4aUuWQEKalbRjLX8TJ9doxZI4-1rXke83b8reSoVAdyKpRlUNrbAAOK71OY-hGVO9BV6rKhnd53XTHIVg8NqmX1TxlnWHk_6hpGIDmE71dfmuvs702ERNvymW81OFRzTi0cAVeeT76rVOiO6vwyHZJyjpgmk3my3bwVCEvJFZEplMpvGZAcPfRFUFQuUwrBnKpUBGQ9RrkqHUb-7okf"
              alt="Calm BrightNest treatment suite"
              className="w-full h-56 sm:h-72 object-cover rounded-lg border border-light-outline-variant"
            />
            <img
              src="https://lh3.googleusercontent.com/aida/ALJJyrBJSCeZUq2hfVgdpyzlWhf_Kq4GgsJCmyn0vwze7w_ASuX-P7K1H7sEmn7so4eSuk2Jnh4tR54BiGeDFahvG-Vs1-ZB8-TcfLs7eubzZkFsrzKL0l2S7Ipjx6dm_a4-WOnXtCKNzhnMxxmqWYgqWpNk133s79Bdlf7w82PEO94eQgzQMSecPgJMKeFpS5Pm7uJ5aDWZlnDeqDEF2bDE8oROorF7Ryl7eumBl8MKnizfaBOS0xjH4CGM3A"
              alt="3D intraoral digital scanner"
              className="w-full h-56 sm:h-72 object-cover rounded-lg border border-light-outline-variant mt-6"
            />
          </div>

          <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
            <div>
              <span className="font-label text-label-md uppercase tracking-wider text-button-blue">
                Why BrightNest
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-navy-text mt-1">
                Designed around comfort, clarity, and modern precision
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              <div className="bg-light-surface rounded-lg border border-light-outline-variant/80 p-gutter-md">
                <span
                  className="material-symbols-outlined text-2xl text-button-blue mb-2"
                  aria-hidden="true"
                >
                  spa
                </span>
                <h3 className="font-headline text-title-md text-navy-text">
                  Anxiety-Free Comfort
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant mt-1">
                  Noise-canceling headphones, warm blankets, and unhurried
                  appointments.
                </p>
              </div>

              <div className="bg-light-surface rounded-lg border border-light-outline-variant/80 p-gutter-md">
                <span
                  className="material-symbols-outlined text-2xl text-button-blue mb-2"
                  aria-hidden="true"
                >
                  view_in_ar
                </span>
                <h3 className="font-headline text-title-md text-navy-text">
                  3D Digital Scanning
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant mt-1">
                  No messy putty impressions—fast optical scans for crowns and
                  aligners.
                </p>
              </div>

              <div className="bg-light-surface rounded-lg border border-light-outline-variant/80 p-gutter-md">
                <span
                  className="material-symbols-outlined text-2xl text-button-blue mb-2"
                  aria-hidden="true"
                >
                  receipt_long
                </span>
                <h3 className="font-headline text-title-md text-navy-text">
                  Upfront Pricing
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant mt-1">
                  Clear out-of-pocket estimates before any procedure begins.
                </p>
              </div>

              <div className="bg-light-surface rounded-lg border border-light-outline-variant/80 p-gutter-md">
                <span
                  className="material-symbols-outlined text-2xl text-button-blue mb-2"
                  aria-hidden="true"
                >
                  schedule
                </span>
                <h3 className="font-headline text-title-md text-navy-text">
                  Evening &amp; Sat Hours
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant mt-1">
                  Flexible early-morning, evening, and Saturday visits for busy
                  families.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. 3-Step Booking Explainer */}
      <section className="bg-light-surface py-gutter-2xl lg:py-section">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl flex flex-col gap-gutter-xl">
          <div className="text-center max-w-2xl mx-auto">
            <span className="font-label text-label-md uppercase tracking-wider text-button-blue">
              Easy Scheduling
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-navy-text mt-1">
              Book your visit in 3 simple steps
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
            <div className="rounded-lg bg-soft-blue/60 border border-light-outline-variant/80 p-gutter-lg flex flex-col gap-3">
              <div className="w-10 h-10 rounded-full bg-button-blue text-light-on-primary font-headline text-title-md flex items-center justify-center">
                1
              </div>
              <h3 className="font-headline text-title-lg text-navy-text">
                Pick Your Service &amp; Time
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Choose a cleaning, consultation, or urgent slot and see
                real-time availability with your preferred doctor.
              </p>
            </div>

            <div className="rounded-lg bg-soft-blue/60 border border-light-outline-variant/80 p-gutter-lg flex flex-col gap-3">
              <div className="w-10 h-10 rounded-full bg-button-blue text-light-on-primary font-headline text-title-md flex items-center justify-center">
                2
              </div>
              <h3 className="font-headline text-title-lg text-navy-text">
                Share Details Online
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Complete digital intake and optional PPO insurance info from
                your phone—no clipboard waiting room.
              </p>
            </div>

            <div className="rounded-lg bg-soft-blue/60 border border-light-outline-variant/80 p-gutter-lg flex flex-col gap-3">
              <div className="w-10 h-10 rounded-full bg-button-blue text-light-on-primary font-headline text-title-md flex items-center justify-center">
                3
              </div>
              <h3 className="font-headline text-title-lg text-navy-text">
                Arrive &amp; Smile
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Walk straight into your reserved suite for gentle, personalized
                care and a clear follow-up plan.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Doctor Cards */}
      <section
        id="our-team"
        className="bg-soft-blue/60 border-y border-light-outline-variant/60 py-gutter-2xl lg:py-section"
      >
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl flex flex-col gap-gutter-xl">
          <div className="flex flex-wrap items-end justify-between gap-gutter-md">
            <div>
              <span className="font-label text-label-md uppercase tracking-wider text-button-blue">
                Meet the Team
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-navy-text mt-1">
                Experienced, compassionate clinicians
              </h2>
            </div>
            <Link
              href="/our-team"
              className="inline-flex items-center gap-1.5 font-label text-label-lg text-button-blue hover:text-navy-text transition-colors whitespace-nowrap"
            >
              <span>View Full Team</span>
              <span
                className="material-symbols-outlined text-lg"
                aria-hidden="true"
              >
                arrow_forward
              </span>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
            {HOME_DOCTORS.map((doc) => (
              <article
                key={doc.id}
                className="bg-light-surface rounded-lg border border-light-outline-variant/80 overflow-hidden flex flex-col"
              >
                <img
                  src={doc.image}
                  alt={doc.name}
                  className="w-full h-60 object-cover object-top"
                />
                <div className="p-gutter-md flex flex-col gap-1">
                  <h3 className="font-headline text-title-md text-navy-text">
                    {doc.name}
                  </h3>
                  <p className="font-label text-label-sm text-button-blue">
                    {doc.role}
                  </p>
                  <p className="font-body text-body-md text-light-on-surface-variant mt-1 text-balance">
                    {doc.bio}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Sample Testimonials */}
      <section id="patients" className="bg-light-surface py-gutter-2xl lg:py-section">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl flex flex-col gap-gutter-xl">
          <div className="text-center max-w-2xl mx-auto">
            <span className="font-label text-label-md uppercase tracking-wider text-button-blue">
              Patient Stories
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-navy-text mt-1">
              Loved by Willowbrook families
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
            {HOME_TESTIMONIALS.map((item) => (
              <article
                key={item.id}
                className="bg-soft-blue/50 rounded-lg border border-light-outline-variant/80 p-gutter-lg flex flex-col justify-between gap-gutter-md"
              >
                <div>
                  <div
                    className="flex items-center gap-0.5 text-star-amber mb-3"
                    aria-label="5 out of 5 stars"
                  >
                    {Array.from({ length: 5 }).map((_, starIdx) => (
                      <span
                        key={starIdx}
                        className="material-symbols-outlined text-lg"
                        style={{ fontVariationSettings: "'FILL' 1" }}
                        aria-hidden="true"
                      >
                        star
                      </span>
                    ))}
                  </div>
                  <p className="font-body text-body-md text-navy-text">
                    {item.quote}
                  </p>
                </div>
                <div>
                  <div className="font-label text-label-md text-navy-text">
                    {item.patientName}
                  </div>
                  <div className="font-label text-label-sm text-light-on-surface-variant">
                    {item.visitType}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 8. FAQ Accordion */}
      <section className="bg-soft-blue/60 border-y border-light-outline-variant/60 py-gutter-2xl lg:py-section">
        <div className="max-w-4xl mx-auto px-gutter-md lg:px-gutter-xl flex flex-col gap-gutter-lg">
          <div className="text-center">
            <span className="font-label text-label-md uppercase tracking-wider text-button-blue">
              Common Questions
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-navy-text mt-1">
              Everything you need to know before your visit
            </h2>
          </div>

          <div className="flex flex-col gap-gutter-sm">
            {DEMO_FAQS.map((faq) => {
              const isExpanded = openFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="bg-light-surface rounded-lg border border-light-outline-variant/80 overflow-hidden"
                >
                  <button
                    type="button"
                    aria-expanded={isExpanded}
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
                      {isExpanded ? "expand_less" : "expand_more"}
                    </span>
                  </button>
                  {isExpanded && (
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

      {/* 9. Map with Hours */}
      <section id="contact" className="bg-light-surface py-gutter-2xl lg:py-section">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-stretch">
          <div className="lg:col-span-7 relative rounded-xl overflow-hidden border border-light-outline-variant min-h-[280px] lg:min-h-[340px]">
            <img
              src="https://lh3.googleusercontent.com/aida/ALJJyrCpcJKSLDhyejG_whc2x9bSeShQJg1vxxBlO3r0iACLmYbMSuQb1KdNGij609O6sIefiMJJdpmesOIiXHaakDogWrNV25-QFy3FU0Y4jT6Q7-yZOli6T48Z5Wz32XIkPkQ2FQ84eJMdKIqNfvn4bQBfshr-_1yhDHIcN2H1h-h4EKyXP-8KxQtQMbcSCmLdXFnLYlEXAbhro4Vh3vY2ENt-F3ax97VLd-xEF7r7hmxnzx0zKonzER9m3RyJAYo"
              alt="Map showing BrightNest Dental Studio at 420 Willowbrook Ave"
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-4 left-4 right-4 sm:right-auto bg-light-surface/95 backdrop-blur-sm rounded-md border border-light-outline-variant px-4 py-2.5 shadow-md flex items-center gap-3">
              <span
                className="material-symbols-outlined text-xl text-button-blue shrink-0"
                aria-hidden="true"
              >
                location_on
              </span>
              <div>
                <div className="font-label text-label-md text-navy-text">
                  {CLINIC_INFO.addressLine1}
                </div>
                <div className="font-label text-label-sm text-light-on-surface-variant">
                  {CLINIC_INFO.parkingNote}
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 bg-soft-blue/60 rounded-xl border border-light-outline-variant p-gutter-lg lg:p-gutter-xl flex flex-col justify-between gap-gutter-lg">
            <div>
              <span className="font-label text-label-md uppercase tracking-wider text-button-blue">
                Visit Us
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-navy-text mt-1">
                {CLINIC_INFO.studioLocationName} Hours
              </h2>
            </div>

            <dl className="divide-y divide-light-outline-variant/60 font-body text-body-md">
              {CLINIC_INFO.hours.map((row) => (
                <div
                  key={row.days}
                  className="py-2.5 flex items-center justify-between gap-gutter-sm"
                >
                  <dt className="text-light-on-surface-variant">{row.days}</dt>
                  <dd
                    className={`font-label text-label-md tabular-nums ${
                      row.isClosed
                        ? "text-light-on-surface-variant"
                        : "text-navy-text"
                    }`}
                  >
                    {row.hours}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="flex flex-wrap items-center gap-gutter-sm">
              <Link
                href="/contact"
                className="px-4 py-2.5 rounded-md bg-button-blue text-light-on-primary font-label text-label-md hover:bg-light-on-primary-container transition-colors"
              >
                Get Directions
              </Link>
              <a
                href={CLINIC_INFO.phoneHref}
                className="px-4 py-2.5 rounded-md bg-light-surface border border-light-outline-variant text-navy-text font-label text-label-md hover:border-button-blue transition-colors tabular-nums"
              >
                {CLINIC_INFO.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 10. Bottom Booking Banner */}
      <section className="bg-light-surface pb-gutter-2xl lg:pb-section">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl">
          <div className="rounded-xl bg-button-blue text-light-on-primary p-gutter-lg sm:p-gutter-2xl shadow-2xl shadow-button-blue/20 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-gutter-xl">
            <div className="max-w-2xl flex flex-col gap-gutter-sm">
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-primary text-balance">
                Ready for a calmer, brighter dental visit?
              </h2>
              <p className="font-body text-body-md lg:text-body-lg text-light-on-primary text-pretty">
                Book your appointment online in under a minute or call our care
                coordinators for insurance questions and same-week
                availability.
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
