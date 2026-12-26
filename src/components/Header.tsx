"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CLINIC_INFO, DEMO_SERVICES } from "@/data/demoData";

type OpenDropdown = "services" | "patients" | null;

const PATIENT_LINKS = [
  {
    title: "New Patients",
    description: "First-visit guide & digital forms",
    href: "/new-patients",
    icon: "person_add",
  },
  {
    title: "Insurance",
    description: "Accepted plans & membership",
    href: "/new-patients#insurance",
    icon: "verified_user",
  },
  {
    title: "FAQ",
    description: "Comfort, hours, and pricing",
    href: "/faq",
    icon: "help",
  },
  {
    title: "My Booking",
    description: "Manage or reschedule your visit",
    href: "/my-booking",
    icon: "calendar_month",
  },
];

function BrandLogo({ compact = false }: { compact?: boolean }) {
  return (
    <span className="flex items-center gap-gutter-sm shrink-0">
      <span
        className={`${
          compact ? "w-9 h-9" : "w-10 h-10"
        } rounded-md bg-soft-blue border border-light-outline-variant flex items-center justify-center text-button-blue`}
      >
        <svg
          className={compact ? "w-5 h-5" : "w-6 h-6"}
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
      </span>
      {compact ? (
        <span className="font-headline text-title-md text-navy-text">
          BrightNest Dental
        </span>
      ) : (
        <span className="flex flex-col">
          <span className="font-headline text-title-md text-navy-text leading-tight">
            {CLINIC_INFO.brandName}
          </span>
          <span className="font-label text-label-sm text-light-on-surface-variant leading-tight">
            {CLINIC_INFO.brandSubname}
          </span>
        </span>
      )}
    </span>
  );
}

export function Header() {
  const pathname = usePathname();
  const [openDropdown, setOpenDropdown] = useState<OpenDropdown>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  const isHome = pathname === "/";
  const isServices =
    pathname.startsWith("/services") || pathname.startsWith("/emergency");
  const isTeam =
    pathname.startsWith("/our-team") || pathname.startsWith("/doctors");
  const isPatients =
    pathname.startsWith("/new-patients") ||
    pathname.startsWith("/faq") ||
    pathname.startsWith("/my-booking");
  const isAbout = pathname.startsWith("/about");
  const isContact = pathname.startsWith("/contact");

  useEffect(() => {
    setOpenDropdown(null);
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpenDropdown(null);
        setMobileMenuOpen(false);
      }
    }
    function handleClickOutside(event: MouseEvent) {
      if (
        headerRef.current &&
        !headerRef.current.contains(event.target as Node)
      ) {
        setOpenDropdown(null);
      }
    }
    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const navLinkClass = (active: boolean) =>
    active
      ? "font-label text-label-lg text-button-blue border-b-2 border-button-blue py-1 transition-colors duration-state-change ease-state-change"
      : "font-label text-label-lg text-light-on-surface-variant hover:text-navy-text py-1 transition-colors duration-state-change ease-state-change";

  return (
    <>
      <header
        ref={headerRef}
        className="sticky top-0 z-40 w-full bg-light-surface border-b border-light-outline-variant/60"
      >
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl h-16 lg:h-20 flex items-center justify-between gap-gutter-md lg:gap-gutter-lg">
          {/* Brand Logo */}
          <Link
            href="/"
            className="min-h-12 flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-button-blue rounded-md"
          >
            <BrandLogo />
          </Link>

          {/* Desktop Primary Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-gutter-lg"
          >
            <Link
              href="/"
              aria-current={isHome ? "page" : undefined}
              className={navLinkClass(isHome)}
            >
              Home
            </Link>

            <button
              type="button"
              aria-expanded={openDropdown === "services"}
              aria-controls="desktop-services-menu"
              onClick={() =>
                setOpenDropdown((prev) =>
                  prev === "services" ? null : "services"
                )
              }
              className={`inline-flex items-center gap-1 cursor-pointer ${navLinkClass(
                isServices || openDropdown === "services"
              )}`}
            >
              <span>Services</span>
              <span
                className="material-symbols-outlined text-lg"
                aria-hidden="true"
              >
                {openDropdown === "services" ? "expand_less" : "expand_more"}
              </span>
            </button>

            <Link
              href="/our-team"
              aria-current={isTeam ? "page" : undefined}
              className={navLinkClass(isTeam)}
            >
              Our Team
            </Link>

            <button
              type="button"
              aria-expanded={openDropdown === "patients"}
              aria-controls="desktop-patients-menu"
              onClick={() =>
                setOpenDropdown((prev) =>
                  prev === "patients" ? null : "patients"
                )
              }
              className={`inline-flex items-center gap-1 cursor-pointer ${navLinkClass(
                isPatients || openDropdown === "patients"
              )}`}
            >
              <span>Patients</span>
              <span
                className="material-symbols-outlined text-lg"
                aria-hidden="true"
              >
                {openDropdown === "patients" ? "expand_less" : "expand_more"}
              </span>
            </button>

            <Link
              href="/about"
              aria-current={isAbout ? "page" : undefined}
              className={navLinkClass(isAbout)}
            >
              About
            </Link>

            <Link
              href="/contact"
              aria-current={isContact ? "page" : undefined}
              className={navLinkClass(isContact)}
            >
              Contact
            </Link>
          </nav>

          {/* Desktop Phone & Book Now CTA */}
          <div className="hidden lg:flex items-center gap-gutter-lg shrink-0">
            <a
              href={CLINIC_INFO.phoneHref}
              className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-navy-text hover:text-button-blue transition-colors duration-state-change ease-state-change tabular-nums"
            >
              <span
                className="material-symbols-outlined text-lg text-button-blue"
                aria-hidden="true"
              >
                call
              </span>
              <span>{CLINIC_INFO.phoneDisplay}</span>
            </a>

            <Link
              href="/book"
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-md bg-button-blue text-light-on-primary font-label text-label-lg shadow-md shadow-button-blue/20 hover:bg-light-on-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-blue focus-visible:ring-offset-2 transition-colors duration-state-change ease-state-change"
            >
              Book Now
            </Link>
          </div>

          {/* Mobile Hamburger Trigger */}
          <button
            type="button"
            aria-label="Open navigation menu"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-slide-in-drawer"
            onClick={() => setMobileMenuOpen(true)}
            className="lg:hidden inline-flex items-center justify-center w-12 h-12 rounded-md bg-soft-blue text-navy-text border border-light-outline-variant/60 hover:bg-light-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-button-blue transition-colors duration-state-change ease-state-change cursor-pointer"
          >
            <span className="material-symbols-outlined text-2xl" aria-hidden="true">
              menu
            </span>
          </button>
        </div>

        {/* Desktop Services Mega Dropdown */}
        {openDropdown === "services" && (
          <div
            id="desktop-services-menu"
            className="hidden lg:block absolute inset-x-0 top-full z-50 pt-gutter-sm"
          >
            <div className="max-w-7xl mx-auto px-gutter-xl">
              <div className="bg-light-surface rounded-lg border border-light-outline-variant/60 shadow-2xl shadow-navy-text/10 p-gutter-xl">
                <div className="grid grid-cols-12 gap-gutter-xl items-stretch">
                  <div className="col-span-8 grid grid-cols-2 gap-gutter-md">
                    {DEMO_SERVICES.map((service) => (
                      <Link
                        key={service.id}
                        href={service.href}
                        onClick={() => setOpenDropdown(null)}
                        className="group flex items-start gap-gutter-md p-gutter-md rounded-lg hover:bg-soft-blue transition-colors duration-state-change"
                      >
                        <div className="w-11 h-11 rounded-md bg-soft-blue group-hover:bg-light-surface text-button-blue flex items-center justify-center shrink-0">
                          <span
                            className="material-symbols-outlined text-xl"
                            aria-hidden="true"
                          >
                            {service.icon}
                          </span>
                        </div>
                        <div className="flex flex-col gap-0.5">
                          <span className="font-title text-title-md text-navy-text group-hover:text-button-blue">
                            {service.shortTitle}
                          </span>
                          <span className="font-body text-body-md text-light-on-surface-variant">
                            {service.summary}
                          </span>
                        </div>
                      </Link>
                    ))}
                  </div>

                  {/* Featured Consultation Callout */}
                  <div className="col-span-4 rounded-lg bg-soft-blue border border-light-outline-variant/60 p-gutter-lg flex flex-col justify-between gap-gutter-md">
                    <div className="flex flex-col gap-gutter-sm">
                      <span className="inline-flex items-center gap-1.5 w-fit px-gutter-sm py-1 rounded-full bg-light-surface font-label text-label-sm text-button-blue">
                        <span
                          className="w-2 h-2 rounded-full bg-light-blue"
                          aria-hidden="true"
                        />
                        <span>Same-Day Openings</span>
                      </span>
                      <h2 className="font-title text-title-lg text-navy-text">
                        Not sure which visit to book?
                      </h2>
                      <p className="font-body text-body-md text-light-on-surface-variant">
                        Start with a comprehensive new-patient exam or a
                        complimentary 15-minute cosmetic consultation.
                      </p>
                    </div>
                    <Link
                      href="/book"
                      onClick={() => setOpenDropdown(null)}
                      className="w-full inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-3 rounded-md bg-button-blue text-light-on-primary font-label text-label-md hover:bg-light-on-primary-container transition-colors duration-state-change"
                    >
                      <span>Book Consultation</span>
                      <span
                        className="material-symbols-outlined text-base"
                        aria-hidden="true"
                      >
                        arrow_forward
                      </span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Desktop Patients Dropdown */}
        {openDropdown === "patients" && (
          <div
            id="desktop-patients-menu"
            className="hidden lg:block absolute inset-x-0 top-full z-50 pt-gutter-sm"
          >
            <div className="max-w-7xl mx-auto px-gutter-xl flex justify-center">
              <div className="w-80 bg-light-surface rounded-lg border border-light-outline-variant/60 shadow-2xl shadow-navy-text/10 p-gutter-sm flex flex-col gap-1">
                {PATIENT_LINKS.map((item) => (
                  <Link
                    key={item.title}
                    href={item.href}
                    onClick={() => setOpenDropdown(null)}
                    className="group flex items-start gap-gutter-md p-gutter-md rounded-md hover:bg-soft-blue transition-colors duration-state-change"
                  >
                    <div className="w-10 h-10 rounded-md bg-soft-blue group-hover:bg-light-surface text-button-blue flex items-center justify-center shrink-0">
                      <span
                        className="material-symbols-outlined text-xl"
                        aria-hidden="true"
                      >
                        {item.icon}
                      </span>
                    </div>
                    <div className="flex flex-col">
                      <span className="font-title text-title-md text-navy-text group-hover:text-button-blue">
                        {item.title}
                      </span>
                      <span className="font-body text-body-md text-light-on-surface-variant">
                        {item.description}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Mobile Slide-In Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-50">
          {/* Scrim Overlay */}
          <div
            className="fixed inset-0 bg-navy-text/40"
            aria-hidden="true"
            onClick={() => setMobileMenuOpen(false)}
          />

          <aside
            id="mobile-slide-in-drawer"
            aria-label="Mobile Navigation Drawer"
            className="fixed inset-y-0 right-0 z-50 w-[340px] max-w-full bg-light-surface shadow-2xl shadow-navy-text/25 border-l border-light-outline-variant/60 flex flex-col justify-between"
          >
            {/* Drawer Header */}
            <div className="px-gutter-md h-16 border-b border-light-outline-variant/60 flex items-center justify-between gap-gutter-md shrink-0">
              <Link
                href="/"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-gutter-sm"
              >
                <BrandLogo compact />
              </Link>

              <button
                type="button"
                aria-label="Close navigation menu"
                onClick={() => setMobileMenuOpen(false)}
                className="inline-flex items-center justify-center w-12 h-12 rounded-md bg-soft-blue text-navy-text hover:bg-light-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-button-blue transition-colors duration-state-change cursor-pointer"
              >
                <span
                  className="material-symbols-outlined text-2xl"
                  aria-hidden="true"
                >
                  close
                </span>
              </button>
            </div>

            {/* Scrollable Navigation with Accordions */}
            <nav
              aria-label="Mobile Menu Links"
              className="flex-1 overflow-y-auto px-gutter-md py-gutter-md flex flex-col gap-1"
            >
              <Link
                href="/"
                onClick={() => setMobileMenuOpen(false)}
                className={`min-h-12 flex items-center px-gutter-md rounded-md font-label text-label-lg ${
                  isHome
                    ? "bg-soft-blue text-button-blue"
                    : "text-navy-text hover:bg-soft-blue"
                }`}
              >
                Home
              </Link>

              {/* Services Accordion */}
              <details open className="group rounded-md">
                <summary className="min-h-12 flex items-center justify-between px-gutter-md rounded-md font-label text-label-lg text-navy-text hover:bg-soft-blue cursor-pointer list-none">
                  <span>Services</span>
                  <span
                    className="material-symbols-outlined text-xl text-button-blue transition-transform duration-state-change group-open:rotate-180"
                    aria-hidden="true"
                  >
                    expand_more
                  </span>
                </summary>
                <div className="pl-gutter-sm pr-gutter-xs py-1 flex flex-col gap-1">
                  {DEMO_SERVICES.map((service) => (
                    <Link
                      key={service.id}
                      href={service.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="min-h-11 flex items-center gap-gutter-sm px-gutter-md rounded-md hover:bg-soft-blue font-body text-body-md text-navy-text"
                    >
                      <span
                        className="material-symbols-outlined text-lg text-button-blue"
                        aria-hidden="true"
                      >
                        {service.icon}
                      </span>
                      <span>{service.shortTitle}</span>
                    </Link>
                  ))}
                </div>
              </details>

              <Link
                href="/our-team"
                onClick={() => setMobileMenuOpen(false)}
                className={`min-h-12 flex items-center px-gutter-md rounded-md font-label text-label-lg ${
                  isTeam
                    ? "bg-soft-blue text-button-blue"
                    : "text-navy-text hover:bg-soft-blue"
                }`}
              >
                Our Team
              </Link>

              {/* Patients Accordion */}
              <details open className="group rounded-md">
                <summary className="min-h-12 flex items-center justify-between px-gutter-md rounded-md font-label text-label-lg text-navy-text hover:bg-soft-blue cursor-pointer list-none">
                  <span>Patients</span>
                  <span
                    className="material-symbols-outlined text-xl text-button-blue transition-transform duration-state-change group-open:rotate-180"
                    aria-hidden="true"
                  >
                    expand_more
                  </span>
                </summary>
                <div className="pl-gutter-sm pr-gutter-xs py-1 flex flex-col gap-1">
                  {PATIENT_LINKS.map((item) => (
                    <Link
                      key={item.title}
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="min-h-11 flex items-center gap-gutter-sm px-gutter-md rounded-md hover:bg-soft-blue font-body text-body-md text-navy-text"
                    >
                      <span
                        className="material-symbols-outlined text-lg text-button-blue"
                        aria-hidden="true"
                      >
                        {item.icon}
                      </span>
                      <span>{item.title}</span>
                    </Link>
                  ))}
                </div>
              </details>

              <Link
                href="/about"
                onClick={() => setMobileMenuOpen(false)}
                className={`min-h-12 flex items-center px-gutter-md rounded-md font-label text-label-lg ${
                  isAbout
                    ? "bg-soft-blue text-button-blue"
                    : "text-navy-text hover:bg-soft-blue"
                }`}
              >
                About
              </Link>

              <Link
                href="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className={`min-h-12 flex items-center px-gutter-md rounded-md font-label text-label-lg ${
                  isContact
                    ? "bg-soft-blue text-button-blue"
                    : "text-navy-text hover:bg-soft-blue"
                }`}
              >
                Contact
              </Link>
            </nav>

            {/* Drawer Footer CTAs */}
            <div className="p-gutter-md border-t border-light-outline-variant/60 bg-soft-blue/60 flex flex-col gap-gutter-sm shrink-0">
              <a
                href={CLINIC_INFO.phoneHref}
                className="w-full min-h-12 inline-flex items-center justify-center gap-gutter-xs rounded-md bg-light-surface text-navy-text border border-light-outline-variant font-label text-label-lg tabular-nums"
              >
                <span
                  className="material-symbols-outlined text-lg text-button-blue"
                  aria-hidden="true"
                >
                  call
                </span>
                <span>{CLINIC_INFO.phoneDisplay}</span>
              </a>
              <Link
                href="/book"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full min-h-12 inline-flex items-center justify-center rounded-md bg-button-blue text-light-on-primary font-label text-label-lg shadow-md shadow-button-blue/20"
              >
                Book Now
              </Link>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
