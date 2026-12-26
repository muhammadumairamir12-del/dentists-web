import React from "react";
import Link from "next/link";
import { CLINIC_INFO } from "@/data/demoData";

export function Footer() {
  return (
    <>
      {/* Full Footer (Desktop & Tablet) */}
      <footer className="hidden md:block bg-soft-blue border-t border-light-outline-variant/60 pt-gutter-2xl pb-gutter-xl">
        <div className="max-w-7xl mx-auto px-gutter-xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-gutter-xl pb-gutter-2xl border-b border-light-outline-variant/60">
            <div className="lg:col-span-4 flex flex-col gap-gutter-md">
              <Link href="/" className="flex items-center gap-gutter-sm w-fit">
                <div className="w-10 h-10 rounded-md bg-light-surface border border-light-outline-variant flex items-center justify-center text-button-blue">
                  <svg
                    className="w-6 h-6"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M7.5 4.5C5.2 4.5 3.5 6.4 3.5 9C3.5 12.2 5.3 15.8 6.8 18.8C7.4 20 8.8 20.1 9.5 18.9L11.1 16.1C11.5 15.4 12.5 15.4 12.9 16.1L14.5 18.9C15.2 20.1 16.6 20 17.2 18.8C18.7 15.8 20.5 12.2 20.5 9C20.5 6.4 18.8 4.5 16.5 4.5C14.8 4.5 13.5 5.4 12 6.2C10.5 5.4 9.2 4.5 7.5 4.5Z"
                      fill="#1668C7"
                    />
                    <path
                      d="M9.2 9.8C10.8 11.1 13.2 11.1 14.8 9.8"
                      stroke="#7CC4F5"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
                <div className="flex flex-col">
                  <span className="font-headline text-title-md text-navy-text leading-tight">
                    {CLINIC_INFO.brandName}
                  </span>
                  <span className="font-label text-label-sm text-light-on-surface-variant leading-tight">
                    {CLINIC_INFO.brandSubname}
                  </span>
                </div>
              </Link>
              <p className="font-body text-body-md text-light-on-surface-variant max-w-xs text-pretty">
                {CLINIC_INFO.description}
              </p>
            </div>

            <div className="lg:col-span-3 flex flex-col gap-gutter-sm">
              <h3 className="font-title text-title-md text-navy-text mb-gutter-xs">
                Services
              </h3>
              <Link
                href="/services#general"
                className="font-body text-body-md text-light-on-surface-variant hover:text-button-blue transition-colors duration-state-change"
              >
                Preventive Cleanings
              </Link>
              <Link
                href="/services#cosmetic"
                className="font-body text-body-md text-light-on-surface-variant hover:text-button-blue transition-colors duration-state-change"
              >
                Cosmetic Whitening
              </Link>
              <Link
                href="/services#cosmetic"
                className="font-body text-body-md text-light-on-surface-variant hover:text-button-blue transition-colors duration-state-change"
              >
                Porcelain Veneers
              </Link>
              <Link
                href="/services/invisalign"
                className="font-body text-body-md text-light-on-surface-variant hover:text-button-blue transition-colors duration-state-change"
              >
                Clear Aligners
              </Link>
              <Link
                href="/services/emergency-care"
                className="font-body text-body-md text-light-on-surface-variant hover:text-button-blue transition-colors duration-state-change"
              >
                Emergency Care
              </Link>
            </div>

            <div className="lg:col-span-2 flex flex-col gap-gutter-sm">
              <h3 className="font-title text-title-md text-navy-text mb-gutter-xs">
                Clinic
              </h3>
              <Link
                href="/"
                className="font-body text-body-md text-light-on-surface-variant hover:text-button-blue transition-colors duration-state-change"
              >
                Home
              </Link>
              <Link
                href="/our-team"
                className="font-body text-body-md text-light-on-surface-variant hover:text-button-blue transition-colors duration-state-change"
              >
                Our Team
              </Link>
              <Link
                href="/new-patients"
                className="font-body text-body-md text-light-on-surface-variant hover:text-button-blue transition-colors duration-state-change"
              >
                Patients
              </Link>
              <Link
                href="/about"
                className="font-body text-body-md text-light-on-surface-variant hover:text-button-blue transition-colors duration-state-change"
              >
                About
              </Link>
              <Link
                href="/contact"
                className="font-body text-body-md text-light-on-surface-variant hover:text-button-blue transition-colors duration-state-change"
              >
                Contact
              </Link>
            </div>

            <div className="lg:col-span-3 flex flex-col gap-gutter-sm">
              <h3 className="font-title text-title-md text-navy-text mb-gutter-xs">
                Contact
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant">
                {CLINIC_INFO.addressLine1}
              </p>
              <a
                href={CLINIC_INFO.phoneHref}
                className="font-label text-label-md text-navy-text hover:text-button-blue transition-colors duration-state-change tabular-nums"
              >
                {CLINIC_INFO.phoneDisplay}
              </a>
              <a
                href={`mailto:${CLINIC_INFO.email}`}
                className="font-body text-body-md text-light-on-surface-variant hover:text-button-blue transition-colors duration-state-change"
              >
                {CLINIC_INFO.email}
              </a>
            </div>
          </div>

          <div className="pt-gutter-lg flex flex-col sm:flex-row items-center justify-between gap-gutter-md font-label text-label-sm text-light-on-surface-variant">
            <p>© 2026 BrightNest Dental Studio. All rights reserved.</p>
            <div className="flex items-center gap-gutter-lg">
              <Link
                href="/about#privacy"
                className="hover:text-navy-text transition-colors duration-state-change"
              >
                Privacy Policy
              </Link>
              <Link
                href="/about#accessibility"
                className="hover:text-navy-text transition-colors duration-state-change"
              >
                Accessibility
              </Link>
            </div>
          </div>
        </div>
      </footer>

      {/* Compact Mobile Footer */}
      <footer className="md:hidden bg-light-surface border-t border-light-outline-variant/60 px-gutter-md py-gutter-lg text-center pb-24">
        <p className="font-label text-label-sm text-light-on-surface-variant">
          © 2026 BrightNest Dental Studio. All rights reserved.
        </p>
      </footer>

      {/* Sticky Mobile Bottom Action Bar */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-light-surface border-t border-light-outline-variant shadow-2xl shadow-navy-text/10 px-gutter-md py-3">
        <div className="grid grid-cols-2 gap-gutter-sm">
          <a
            href={CLINIC_INFO.phoneHref}
            className="min-h-12 inline-flex items-center justify-center gap-gutter-xs rounded-md bg-soft-blue text-navy-text border border-light-outline-variant font-label text-label-lg hover:bg-light-surface-container transition-colors duration-state-change"
          >
            <span
              className="material-symbols-outlined text-lg text-button-blue"
              aria-hidden="true"
            >
              call
            </span>
            <span>Call</span>
          </a>
          <Link
            href="/book"
            className="min-h-12 inline-flex items-center justify-center gap-gutter-xs rounded-md bg-button-blue text-light-on-primary font-label text-label-lg shadow-md shadow-button-blue/20 hover:bg-light-on-primary-container transition-colors duration-state-change"
          >
            <span>Book Now</span>
          </Link>
        </div>
      </div>
    </>
  );
}
