import React from "react";
import Link from "next/link";
import { PublicShell } from "@/components/PublicShell";
import { DEMO_DOCTORS } from "@/data/demoData";

export default function OurTeamPage() {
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
            <span className="text-button-blue font-semibold">Our Team</span>
          </nav>

          <div className="max-w-3xl flex flex-col gap-gutter-sm">
            <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-navy-text text-balance">
              Gentle specialists who listen first
            </h1>
            <p className="font-body text-body-md lg:text-body-lg text-light-on-surface-variant text-pretty">
              Meet the dentists and registered hygienists behind BrightNest
              Dental. Every provider takes time to explain your options clearly
              and tailor care to your comfort.
            </p>
          </div>
        </div>
      </section>

      {/* Team Grid */}
      <section className="py-gutter-2xl lg:py-section bg-light-surface">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
            {DEMO_DOCTORS.map((doc) => (
              <article
                key={doc.id}
                className="rounded-lg bg-light-surface border border-light-outline-variant shadow-xl shadow-navy-text/10 overflow-hidden flex flex-col h-full"
              >
                <Link
                  href={`/our-team/${doc.slug}`}
                  className="block aspect-[4/3] w-full overflow-hidden bg-soft-blue"
                >
                  <img
                    src={doc.imageUrl ?? "/images/team/elena-vance.jpg"}
                    alt={doc.name}
                    className="w-full h-full object-cover object-top hover:scale-[1.02] transition-transform duration-300"
                  />
                </Link>

                <div className="p-gutter-lg flex-1 flex flex-col justify-between gap-gutter-md">
                  <div>
                    <Link href={`/our-team/${doc.slug}`} className="group">
                      <h2 className="font-headline text-title-lg text-navy-text group-hover:text-button-blue transition-colors">
                        {doc.name}
                      </h2>
                    </Link>
                    <p className="font-label text-label-md text-button-blue mt-0.5">
                      {doc.role}
                    </p>
                    <p className="font-body text-body-md text-light-on-surface-variant mt-2">
                      {doc.bio}
                    </p>
                  </div>

                  <div className="flex flex-col gap-gutter-md pt-gutter-sm border-t border-light-outline-variant/60">
                    <div className="flex flex-col gap-1.5 font-label text-label-sm text-light-on-surface-variant">
                      <div className="flex items-center gap-2">
                        <span
                          className="material-symbols-outlined text-base text-button-blue"
                          aria-hidden="true"
                        >
                          translate
                        </span>
                        <span>{doc.languages.join(", ")}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span
                          className="material-symbols-outlined text-base text-button-blue"
                          aria-hidden="true"
                        >
                          calendar_today
                        </span>
                        <span>{doc.availabilitySummary ?? "Mon – Fri"}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-gutter-sm">
                      <Link
                        href={`/book?doctor=${doc.slug}`}
                        className="flex-1 inline-flex items-center justify-center px-gutter-md py-2.5 rounded-md bg-button-blue text-light-on-primary font-label text-label-md hover:bg-light-on-primary-container transition-colors duration-state-change"
                      >
                        Book with Doctor
                      </Link>
                      <Link
                        href={`/our-team/${doc.slug}`}
                        className="inline-flex items-center justify-center px-3 py-2.5 rounded-md border border-light-outline-variant bg-soft-blue text-navy-text font-label text-label-md hover:border-button-blue transition-colors"
                      >
                        Profile
                      </Link>
                    </div>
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
