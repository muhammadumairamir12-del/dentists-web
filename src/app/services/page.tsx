"use client";

import React, { useState } from "react";
import Link from "next/link";
import { PublicShell } from "@/components/PublicShell";
import { CLINIC_INFO } from "@/data/demoData";

type ServiceFilter =
  | "all"
  | "general"
  | "cosmetic"
  | "orthodontics"
  | "implants"
  | "children"
  | "emergency";

interface ServiceCatalogCard {
  id: string;
  category: Exclude<ServiceFilter, "all">;
  badge: string;
  title: string;
  description: string;
  duration: string;
  price: string;
  image: string;
  alt: string;
  href: string;
  ctaLabel: string;
}

const FILTER_TABS: { id: ServiceFilter; label: string }[] = [
  { id: "all", label: "All Services" },
  { id: "general", label: "General" },
  { id: "cosmetic", label: "Cosmetic" },
  { id: "orthodontics", label: "Orthodontics" },
  { id: "implants", label: "Implants" },
  { id: "children", label: "Children" },
  { id: "emergency", label: "Emergency" },
];

const SERVICES_CATALOG: ServiceCatalogCard[] = [
  {
    id: "general-cleaning",
    category: "general",
    badge: "General",
    title: "Preventive Cleaning & Exam",
    description:
      "Ultrasonic hygiene, low-dose digital X-rays, and a thorough oral health checkup designed for zero sensitivity.",
    duration: "45 min",
    price: "From $145",
    image: "/images/services/services-1.jpg",
    alt: "Dentist discussing preventive dental cleaning with a patient",
    href: "/book?service=general-cleanings",
    ctaLabel: "Book This",
  },
  {
    id: "cosmetic-whitening",
    category: "cosmetic",
    badge: "Cosmetic",
    title: "Whitening & Porcelain Veneers",
    description:
      "Enamel-safe LED whitening and ultra-thin porcelain veneers crafted to match your natural facial symmetry.",
    duration: "60 min",
    price: "From $320",
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrBoOKGYozIGTVgGYsOl0mWYyEqrLGu3JSLdKLONjPuImD4s1YoQL57yl9isbWf9SjpKXXldc4UV5ftvtGEUAkRevqzsQaDakn3-1KgdFBp-loVMaEAtqb1RPohdTtYEWHNLpFL6TG2SR7d0rX0UPwdxZOWK7z_zN9jVetKNgcXdamMnOZKoZtym2KCrB5Erc3WxVsw3oEtoFyTZc2x8p8wtg6XJS55CPY83Dg4hOTU0htJ4ibpTmetkP9QTqg",
    alt: "Smiling patient after enamel-safe whitening",
    href: "/book?service=cosmetic-whitening",
    ctaLabel: "Book This",
  },
  {
    id: "orthodontics-aligners",
    category: "orthodontics",
    badge: "Orthodontics",
    title: "Clear Aligners & Bite Care",
    description:
      "3D-mapped removable aligners that straighten teeth discreetly without brackets, wires, or frequent clinic visits.",
    duration: "30 min consult",
    price: "From $2,850",
    image: "/images/services/invisalign-1.jpg",
    alt: "Dentist reviewing clear aligner trays with a patient",
    href: "/services/invisalign",
    ctaLabel: "Book This",
  },
  {
    id: "implants-crowns",
    category: "implants",
    badge: "Implants",
    title: "Dental Implants & Crowns",
    description:
      "Guided titanium implants and custom ceramic crowns engineered to look, feel, and function like natural teeth.",
    duration: "75 min",
    price: "From $1,650",
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrDnDQmhlRVFYc8KNWASABt6u3tOIUEQz3s4zScAq_qWsLwyTP3bBgx5LuMeMLexHToSlYbjJYjAqtunzirg9h0XjrDjhBQsa9VVckJkPwGAdh4wMfmqgqtYspg9Ez2HpjdwFZ3MNoo6fmj4umyrsZ5wprUUeRCV6GgPvlW6KJGNexn-lryCDMjmsnC_TyH8MPUxHtc0-VzTSYdx23Mn9ttArbXeSEqQSBHgdJY9p1tk3VXn6YBiK_vkbzkt",
    alt: "Dentist showing 3D digital implant model on a tablet",
    href: "/book?service=implants-crowns",
    ctaLabel: "Book This",
  },
  {
    id: "pediatric-visits",
    category: "children",
    badge: "Children",
    title: "Pediatric & Kid Visits",
    description:
      "Calm, encouraging checkups, protective sealants, and gentle fluoride care tailored for toddlers through teens.",
    duration: "35 min",
    price: "From $110",
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrAXEwFcpUl37ve1v0Pyt6anw5CHic8OlZkxuIreLp1VLJmIXHGFP4_sHRyHy_13EDbCyyKUAYpQF3gm0aoO19acKLBfokCiEl5egl1rLOwBg0Am7UQc1cA8lM0aAzE7kQQR4cSCkh6a4mGZZjS11DCf9GvKf_A9fVRRBimlKaQfUU5WIsdTlqaZu2ZYZcuVRTEnJO47VSFge6UwBLE36fuR-AMv1JV4QDpEflBYQbqYRsQtIgTA7NdN5bjQ3w",
    alt: "Mother and young child smiling in BrightNest lounge",
    href: "/book?service=pediatric-family",
    ctaLabel: "Book This",
  },
  {
    id: "emergency-relief",
    category: "emergency",
    badge: "Emergency",
    title: "Same-Day Urgent Relief",
    description:
      "Reserved daily slots for sudden toothaches, chipped teeth, or lost crowns with fast diagnostics and comfort care.",
    duration: "40 min",
    price: "From $125",
    image: "/images/services/emergency-1.jpg",
    alt: "Dentist comforting an emergency dental patient",
    href: "/services/emergency-care",
    ctaLabel: "Book This",
  },
];

export default function ServicesPage() {
  const [activeFilter, setActiveFilter] = useState<ServiceFilter>("all");

  const filteredServices =
    activeFilter === "all"
      ? SERVICES_CATALOG
      : SERVICES_CATALOG.filter((item) => item.category === activeFilter);

  return (
    <PublicShell>
      {/* Page Header */}
      <section className="bg-gradient-to-b from-soft-blue via-soft-blue/60 to-light-surface border-b border-light-outline-variant/60 py-gutter-2xl">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl flex flex-col gap-gutter-md">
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
            <span className="text-button-blue font-semibold">Services</span>
          </nav>

          <div className="max-w-3xl flex flex-col gap-gutter-sm">
            <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-navy-text text-balance">
              Complete dental care, tailored to your comfort
            </h1>
            <p className="font-body text-body-md lg:text-body-lg text-light-on-surface-variant text-pretty">
              From gentle routine cleanings to custom smile design and same-day
              relief, explore our treatments with clear upfront pricing and
              unhurried appointments.
            </p>
          </div>
        </div>
      </section>

      {/* Category Filter Tabs & Services Grid */}
      <section id="services" className="py-gutter-2xl lg:py-section bg-light-surface">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl flex flex-col gap-gutter-xl">
          {/* Filter Bar */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-md">
            <div
              role="tablist"
              aria-label="Filter dental services by category"
              className="flex flex-wrap items-center gap-gutter-sm"
            >
              {FILTER_TABS.map((tab) => {
                const isSelected = activeFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveFilter(tab.id)}
                    className={
                      isSelected
                        ? "inline-flex items-center gap-gutter-xs px-gutter-md py-2.5 rounded-full bg-button-blue text-light-on-primary font-label text-label-md shadow-sm shadow-button-blue/20 transition-colors duration-state-change cursor-pointer"
                        : "inline-flex items-center gap-gutter-xs px-gutter-md py-2.5 rounded-full bg-soft-blue text-navy-text border border-light-outline-variant hover:bg-light-surface-container font-label text-label-md transition-colors duration-state-change cursor-pointer"
                    }
                  >
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            <p className="font-label text-label-md text-light-on-surface-variant tabular-nums shrink-0">
              Showing {filteredServices.length}{" "}
              {filteredServices.length === 1 ? "treatment" : "treatments"}
            </p>
          </div>

          {/* Service Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
            {filteredServices.map((service) => (
              <article
                key={service.id}
                id={service.category}
                className="rounded-lg bg-light-surface border border-light-outline-variant shadow-xl shadow-navy-text/10 overflow-hidden flex flex-col h-full"
              >
                <div className="relative aspect-video w-full overflow-hidden bg-soft-blue">
                  <img
                    src={service.image}
                    alt={service.alt}
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-light-surface/95 backdrop-blur-sm border border-light-outline-variant font-label text-label-sm text-button-blue shadow-sm">
                    {service.badge}
                  </span>
                </div>

                <div className="p-gutter-lg flex-1 flex flex-col justify-between gap-gutter-md">
                  <div className="flex flex-col gap-gutter-xs">
                    <h2 className="font-headline text-title-lg text-navy-text">
                      {service.title}
                    </h2>
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      {service.description}
                    </p>
                  </div>

                  <div className="flex flex-col gap-gutter-md pt-gutter-sm border-t border-light-outline-variant/60">
                    <div className="flex items-center justify-between gap-gutter-sm">
                      <span className="inline-flex items-center gap-1.5 font-label text-label-sm text-light-on-surface-variant">
                        <span
                          className="material-symbols-outlined text-base text-button-blue"
                          aria-hidden="true"
                        >
                          schedule
                        </span>
                        <span>{service.duration}</span>
                      </span>
                      <span className="font-headline text-title-md text-navy-text tabular-nums">
                        {service.price}
                      </span>
                    </div>

                    <Link
                      href={service.href}
                      className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-3 rounded-md bg-button-blue text-light-on-primary font-label text-label-lg hover:bg-light-on-primary-container transition-colors duration-state-change"
                    >
                      <span>{service.ctaLabel}</span>
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Consultation CTA Banner */}
          <div className="mt-gutter-md rounded-xl bg-button-blue text-light-on-primary p-gutter-xl lg:p-gutter-2xl flex flex-col lg:flex-row items-start lg:items-center justify-between gap-gutter-lg shadow-xl shadow-button-blue/20">
            <div className="max-w-xl flex flex-col gap-gutter-xs">
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-primary">
                Not sure which treatment fits your goals?
              </h2>
              <p className="font-body text-body-md text-light-primary-container">
                Book a complimentary 15-minute consultation or call our care
                coordinators for insurance coverage and personalized
                recommendations.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-gutter-sm shrink-0">
              <Link
                href="/book"
                className="inline-flex items-center justify-center px-gutter-lg py-3 rounded-md bg-light-surface text-navy-text font-label text-label-lg hover:bg-soft-blue transition-colors duration-state-change"
              >
                Book Free Consultation
              </Link>
              <a
                href={CLINIC_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-3 rounded-md border border-light-on-primary/30 bg-light-on-primary-container/20 text-light-on-primary font-label text-label-lg hover:bg-light-on-primary-container/40 transition-colors duration-state-change tabular-nums"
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
