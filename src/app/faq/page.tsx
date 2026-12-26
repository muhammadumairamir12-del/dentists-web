"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { PublicShell } from "@/components/PublicShell";
import { CLINIC_INFO } from "@/data/demoData";

type FaqCategoryKey = "all" | "booking" | "insurance" | "treatments" | "children";

interface FaqEntry {
  id: string;
  category: Exclude<FaqCategoryKey, "all">;
  badge: string;
  question: string;
  answer: string;
}

const FAQ_CATEGORIES: { key: FaqCategoryKey; label: string }[] = [
  { key: "all", label: "All Topics" },
  { key: "booking", label: "Booking" },
  { key: "insurance", label: "Insurance" },
  { key: "treatments", label: "Treatments" },
  { key: "children", label: "Children" },
];

const FAQ_ENTRIES: FaqEntry[] = [
  {
    id: "booking-reschedule",
    category: "booking",
    badge: "Booking",
    question: "How do I book, reschedule, or cancel an appointment?",
    answer:
      "You can reserve or adjust your visit online anytime in under two minutes, or call our care coordinators at (555) 234-8910. We kindly ask for 24 hours' notice for rescheduling.",
  },
  {
    id: "booking-saturday-emergency",
    category: "booking",
    badge: "Booking",
    question: "Do you offer Saturday or same-day emergency appointments?",
    answer:
      "Yes—we are open Saturdays from 9:00 AM to 3:00 PM and reserve dedicated daily slots for sudden toothaches, chipped teeth, or lost crowns.",
  },
  {
    id: "insurance-plans",
    category: "insurance",
    badge: "Insurance",
    question: "Which dental insurance plans do you accept?",
    answer:
      "We are in-network with Delta Dental, Cigna, MetLife, Aetna, BlueCross BlueShield, and Guardian. Our team verifies your benefits ahead of your visit and files all PPO claims on your behalf.",
  },
  {
    id: "insurance-membership",
    category: "insurance",
    badge: "Insurance",
    question: "What if I do not have dental insurance?",
    answer:
      "Our BrightNest Care Membership ($29/month) includes two routine cleanings, exams, digital X-rays, and 15% savings on all treatments—with no waiting periods or yearly maximums.",
  },
  {
    id: "treatments-invisalign",
    category: "treatments",
    badge: "Treatments",
    question: "How long does Invisalign treatment typically take?",
    answer:
      "Most Invisalign cases finish in 6 to 14 months depending on your alignment goals. During your complimentary 3D iTero® scan, Dr. Chen previews your exact timeline.",
  },
  {
    id: "treatments-comfort",
    category: "treatments",
    badge: "Treatments",
    question: "What comfort options are available for anxious patients?",
    answer:
      "We offer warm-water ultrasonic cleanings, topical numbing gels, noise-canceling headphones, weighted blankets, and mild nitrous oxide relaxation upon request.",
  },
  {
    id: "children-first-visit",
    category: "children",
    badge: "Children",
    question: "At what age should my child have their first dental visit?",
    answer:
      "We welcome children starting around their first birthday or within six months of their first tooth. Dr. Priya Nair keeps early visits playful, brief, and confidence-building.",
  },
  {
    id: "children-family-blocks",
    category: "children",
    badge: "Children",
    question: "Can I book my whole family together on the same morning?",
    answer:
      "Yes—we offer adjacent family appointment blocks on weekday afternoons and Saturday mornings so parents and kids can be seen in a single trip.",
  },
];

export default function FaqPage() {
  const [activeCategory, setActiveCategory] = useState<FaqCategoryKey>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({
    "booking-reschedule": true,
  });

  const filteredFaqs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return FAQ_ENTRIES.filter((item) => {
      const matchesCategory =
        activeCategory === "all" || item.category === activeCategory;
      const matchesQuery =
        !q ||
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q) ||
        item.badge.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [activeCategory, searchQuery]);

  function toggleFaq(id: string) {
    setOpenIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  }

  return (
    <PublicShell>
      {/* 1. Hero Header + Search Bar */}
      <section className="bg-gradient-to-b from-soft-blue via-soft-blue/70 to-light-surface border-b border-light-outline-variant/60 py-gutter-2xl">
        <div className="max-w-4xl mx-auto px-gutter-xl flex flex-col items-center text-center gap-gutter-lg">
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
              href="/new-patients"
              className="hover:text-button-blue transition-colors duration-state-change"
            >
              Patients
            </Link>
            <span
              className="material-symbols-outlined text-sm text-light-outline"
              aria-hidden="true"
            >
              chevron_right
            </span>
            <span className="text-button-blue font-semibold">FAQ</span>
          </nav>

          <div className="flex flex-col gap-gutter-sm max-w-2xl">
            <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-navy-text text-balance">
              Frequently asked questions
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              Clear answers about booking, dental insurance, comfort options,
              and children&apos;s visits.
            </p>
          </div>

          {/* Search Bar */}
          <div className="w-full max-w-xl relative">
            <span
              className="material-symbols-outlined text-xl text-button-blue absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            >
              search
            </span>
            <label htmlFor="faq-search" className="sr-only">
              Search frequently asked questions
            </label>
            <input
              id="faq-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by keyword (e.g. Invisalign, insurance, kids, Saturday)..."
              className="w-full pl-12 pr-4 py-3.5 rounded-lg bg-light-surface border border-light-outline-variant shadow-lg shadow-navy-text/10 font-body text-body-md text-navy-text placeholder:text-light-outline focus:border-button-blue focus:ring-button-blue focus:outline-none"
            />
          </div>
        </div>
      </section>

      {/* 2. Category Tabs & Accordion Questions */}
      <section className="bg-light-surface py-section">
        <div className="max-w-4xl mx-auto px-gutter-xl flex flex-col gap-gutter-xl">
          {/* Category Tabs */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
            <div
              role="tablist"
              aria-label="Filter FAQ by category"
              className="flex flex-wrap items-center gap-gutter-sm"
            >
              {FAQ_CATEGORIES.map((tab) => {
                const isSelected = activeCategory === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveCategory(tab.key)}
                    className={`inline-flex items-center px-gutter-md py-2.5 rounded-full font-label text-label-md transition-colors duration-state-change cursor-pointer ${
                      isSelected
                        ? "bg-button-blue text-light-on-primary shadow-sm shadow-button-blue/20"
                        : "bg-soft-blue text-navy-text border border-light-outline-variant hover:bg-light-surface-container"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <p className="font-label text-label-md text-light-on-surface-variant tabular-nums shrink-0">
              Showing {filteredFaqs.length}{" "}
              {filteredFaqs.length === 1 ? "question" : "questions"}
            </p>
          </div>

          {/* Accordion List */}
          {filteredFaqs.length > 0 ? (
            <div className="flex flex-col gap-gutter-md">
              {filteredFaqs.map((item) => {
                const isOpen = !!openIds[item.id];
                return (
                  <div
                    key={item.id}
                    className="bg-soft-blue/60 rounded-lg border border-light-outline-variant/60 p-gutter-lg"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${item.id}`}
                      onClick={() => toggleFaq(item.id)}
                      className="w-full flex items-center justify-between gap-gutter-md cursor-pointer text-left font-title text-title-md text-navy-text"
                    >
                      <span className="flex items-center gap-gutter-sm">
                        <span className="px-gutter-sm py-0.5 rounded-full bg-light-surface border border-light-outline-variant font-label text-label-sm text-button-blue shrink-0">
                          {item.badge}
                        </span>
                        <span>{item.question}</span>
                      </span>
                      <span
                        className={`material-symbols-outlined text-xl text-button-blue transition-transform duration-state-change shrink-0 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                        aria-hidden="true"
                      >
                        expand_more
                      </span>
                    </button>
                    {isOpen && (
                      <p
                        id={`faq-panel-${item.id}`}
                        className="font-body text-body-md text-light-on-surface-variant pt-gutter-sm text-pretty"
                      >
                        {item.answer}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="rounded-lg bg-soft-blue/60 border border-light-outline-variant p-gutter-xl text-center flex flex-col items-center gap-gutter-sm">
              <span
                className="material-symbols-outlined text-3xl text-button-blue"
                aria-hidden="true"
              >
                search_off
              </span>
              <p className="font-title text-title-md text-navy-text">
                No matching questions found
              </p>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Try another keyword or reach out to our care team directly
                below.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* 3. Still Have Questions Contact Card */}
      <section className="bg-soft-blue py-section border-t border-light-outline-variant/60">
        <div className="max-w-4xl mx-auto px-gutter-xl">
          <div className="rounded-xl bg-light-surface border border-light-outline-variant shadow-xl shadow-navy-text/10 p-gutter-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-xl">
            <div className="flex items-start gap-gutter-md max-w-lg">
              <div className="w-12 h-12 rounded-md bg-soft-blue border border-light-outline-variant flex items-center justify-center text-button-blue shrink-0">
                <span
                  className="material-symbols-outlined text-2xl"
                  aria-hidden="true"
                >
                  support_agent
                </span>
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <h2 className="font-headline text-title-lg text-navy-text">
                  Still have questions?
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  Our care coordinators are happy to check your insurance
                  benefits, explain treatment options, or help you pick a time.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-gutter-md shrink-0">
              <a
                href={CLINIC_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-3 rounded-md bg-button-blue text-light-on-primary font-label text-label-lg shadow-md shadow-button-blue/20 hover:bg-light-on-primary-container transition-colors duration-state-change tabular-nums"
              >
                <span
                  className="material-symbols-outlined text-lg"
                  aria-hidden="true"
                >
                  call
                </span>
                <span>{CLINIC_INFO.phoneDisplay}</span>
              </a>
              <a
                href={`mailto:${CLINIC_INFO.email}`}
                className="inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-3 rounded-md bg-soft-blue border border-light-outline-variant text-navy-text font-label text-label-lg hover:bg-light-surface-container transition-colors duration-state-change"
              >
                <span
                  className="material-symbols-outlined text-lg text-button-blue"
                  aria-hidden="true"
                >
                  mail
                </span>
                <span>Email Us</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
