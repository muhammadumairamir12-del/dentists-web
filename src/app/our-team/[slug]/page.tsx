import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PublicShell } from "@/components/PublicShell";
import { CLINIC_INFO, DEMO_DOCTORS } from "@/data/demoData";

export function generateStaticParams() {
  return DEMO_DOCTORS.map((doc) => ({ slug: doc.slug }));
}

export default async function DoctorProfilePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const doctor = DEMO_DOCTORS.find((doc) => doc.slug === slug);

  if (!doctor) {
    notFound();
  }

  const bookingName = doctor.shortBookingName ?? doctor.name;
  const upcomingSlots = doctor.upcomingSlots ?? [
    "Tomorrow 10:30 AM",
    "Tomorrow 2:15 PM",
    "Thu 9:00 AM",
    "Fri 11:30 AM",
  ];
  const visitTypes = doctor.visitTypes ?? [
    "New Patient Exam & Cleaning (45 min)",
    "Consultation (30 min)",
  ];

  return (
    <PublicShell>
      {/* Breadcrumb */}
      <section className="bg-light-surface border-b border-light-outline-variant/60 py-gutter-md">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl">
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
              href="/our-team"
              className="hover:text-button-blue transition-colors duration-state-change"
            >
              Our Team
            </Link>
            <span
              className="material-symbols-outlined text-sm text-light-outline"
              aria-hidden="true"
            >
              chevron_right
            </span>
            <span className="text-button-blue font-semibold">{doctor.name}</span>
          </nav>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-gutter-xl lg:py-gutter-2xl bg-light-surface">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          {/* Left 8 Columns: Doctor Bio, Credentials, Specialties, Services, Schedule */}
          <div className="lg:col-span-8 flex flex-col gap-gutter-xl">
            {/* Hero Profile Card */}
            <div className="rounded-xl bg-soft-blue/60 border border-light-outline-variant p-gutter-lg flex flex-col sm:flex-row items-start sm:items-center gap-gutter-lg">
              <img
                src={doctor.imageUrl ?? "/images/team/elena-vance.jpg"}
                alt={doctor.name}
                className="w-full sm:w-56 h-56 object-cover object-top rounded-lg border border-light-outline-variant shrink-0"
              />
              <div className="flex flex-col gap-gutter-sm">
                {doctor.acceptingNewPatients && (
                  <span className="px-3 py-1 rounded-full bg-light-surface border border-light-outline-variant font-label text-label-sm text-button-blue w-fit">
                    Accepting New Patients
                  </span>
                )}
                <h1 className="font-display text-headline-lg-mobile lg:text-headline-lg text-navy-text">
                  {doctor.name}
                </h1>
                <p className="font-label text-label-lg text-button-blue">
                  {doctor.role}
                </p>

                <div className="flex items-center gap-2 mt-1">
                  <div
                    className="flex items-center gap-0.5 text-star-amber"
                    aria-hidden="true"
                  >
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <span
                        key={idx}
                        className="material-symbols-outlined text-base"
                        style={{ fontVariationSettings: "'FILL' 1" }}
                      >
                        star
                      </span>
                    ))}
                  </div>
                  <span className="font-label text-label-md text-navy-text">
                    {doctor.rating ?? "4.9"}
                  </span>
                  <span className="font-body text-body-md text-light-on-surface-variant">
                    ({doctor.reviewCount ?? 180} patient reviews)
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-gutter-sm mt-1">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-light-surface border border-light-outline-variant font-label text-label-sm text-navy-text">
                    <span
                      className="material-symbols-outlined text-sm text-button-blue"
                      aria-hidden="true"
                    >
                      workspace_premium
                    </span>
                    <span>{doctor.experienceYears} Years Experience</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-light-surface border border-light-outline-variant font-label text-label-sm text-navy-text">
                    <span
                      className="material-symbols-outlined text-sm text-button-blue"
                      aria-hidden="true"
                    >
                      translate
                    </span>
                    <span>{doctor.languages.join(" & ")}</span>
                  </span>
                </div>
              </div>
            </div>

            {/* Biography */}
            <div className="flex flex-col gap-gutter-sm">
              <h2 className="font-headline text-title-lg text-navy-text">
                Biography
              </h2>
              <div className="flex flex-col gap-3 font-body text-body-md text-light-on-surface-variant">
                {(doctor.longBio ?? [doctor.bio]).map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </div>

            {/* Education & Credentials */}
            {doctor.educationCredentials && (
              <div className="flex flex-col gap-gutter-md">
                <h2 className="font-headline text-title-lg text-navy-text">
                  Education &amp; Credentials
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md">
                  {doctor.educationCredentials.map((cred) => (
                    <div
                      key={cred.title}
                      className="rounded-lg bg-soft-blue/50 border border-light-outline-variant p-gutter-md flex flex-col gap-2"
                    >
                      <span
                        className="material-symbols-outlined text-xl text-button-blue"
                        aria-hidden="true"
                      >
                        {cred.icon}
                      </span>
                      <h3 className="font-headline text-title-md text-navy-text">
                        {cred.title}
                      </h3>
                      <p className="font-body text-body-md text-light-on-surface-variant">
                        {cred.institution}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Specialties */}
            <div className="flex flex-col gap-gutter-md">
              <h2 className="font-headline text-title-lg text-navy-text">
                Specialties
              </h2>
              <div className="flex flex-wrap gap-gutter-sm">
                {(doctor.specialtyTags ??
                  doctor.specialties.map((label) => ({
                    icon: "verified",
                    label,
                  }))
                ).map((tag) => (
                  <span
                    key={tag.label}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-soft-blue border border-light-outline-variant font-label text-label-sm text-navy-text"
                  >
                    <span
                      className="material-symbols-outlined text-base text-button-blue"
                      aria-hidden="true"
                    >
                      {tag.icon}
                    </span>
                    <span>{tag.label}</span>
                  </span>
                ))}
              </div>
            </div>

            {/* Services Offered */}
            {doctor.servicesOffered && (
              <div className="flex flex-col gap-gutter-md">
                <h2 className="font-headline text-title-lg text-navy-text">
                  Services Offered
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                  {doctor.servicesOffered.map((service) => (
                    <Link
                      key={service.title}
                      href={service.href}
                      className="rounded-lg bg-light-surface border border-light-outline-variant p-gutter-md flex items-center justify-between gap-4 hover:border-button-blue transition-colors"
                    >
                      <div>
                        <h3 className="font-headline text-title-md text-navy-text">
                          {service.title}
                        </h3>
                        <p className="font-label text-label-sm text-light-on-surface-variant mt-0.5">
                          {service.meta}
                        </p>
                      </div>
                      <span
                        className="material-symbols-outlined text-lg text-button-blue shrink-0"
                        aria-hidden="true"
                      >
                        arrow_forward
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* Weekly Availability */}
            {doctor.weeklySchedule && (
              <div className="flex flex-col gap-gutter-md">
                <h2 className="font-headline text-title-lg text-navy-text">
                  Weekly Availability
                </h2>
                <div className="rounded-lg bg-light-surface border border-light-outline-variant divide-y divide-light-outline-variant/60">
                  {doctor.weeklySchedule.map((row) => (
                    <div
                      key={row.day}
                      className="px-gutter-lg py-3 flex items-center justify-between gap-4"
                    >
                      <span className="font-label text-label-md text-navy-text">
                        {row.day}
                      </span>
                      <span
                        className={
                          row.unavailable
                            ? "font-body text-body-md text-light-on-surface-variant"
                            : "font-label text-label-md text-button-blue tabular-nums"
                        }
                      >
                        {row.hours}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right 4 Columns: Sticky Booking Card */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24">
            <div className="rounded-xl bg-light-surface border border-light-outline-variant p-gutter-lg shadow-xl shadow-navy-text/10 flex flex-col gap-gutter-md">
              <div className="flex items-center gap-3 pb-gutter-sm border-b border-light-outline-variant/60">
                <img
                  src={doctor.imageUrl ?? "/images/team/elena-vance.jpg"}
                  alt={doctor.name}
                  className="w-11 h-11 rounded-full object-cover object-top border border-light-outline-variant shrink-0"
                />
                <div>
                  <h2 className="font-headline text-title-md text-navy-text">
                    Book with {bookingName}
                  </h2>
                  <p className="font-label text-label-sm text-button-blue">
                    Next slot: {doctor.nextAvailableSlot}
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="visit-type"
                  className="font-label text-label-sm text-light-on-surface-variant"
                >
                  Select Visit Type
                </label>
                <select
                  id="visit-type"
                  defaultValue={visitTypes[0]}
                  className="w-full rounded-md border border-light-outline-variant bg-light-surface px-3 py-2.5 font-body text-body-md text-navy-text focus:border-button-blue focus:outline-none"
                >
                  {visitTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-2">
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  Upcoming Openings
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {upcomingSlots.map((slot, idx) => (
                    <Link
                      key={slot}
                      href={`/book?doctor=${doctor.slug}&slot=${encodeURIComponent(slot)}`}
                      className={
                        idx === 0
                          ? "px-3 py-2 rounded-md bg-button-blue text-light-on-primary font-label text-label-sm text-center hover:bg-light-on-primary-container transition-colors"
                          : "px-3 py-2 rounded-md bg-soft-blue border border-light-outline-variant text-navy-text font-label text-label-sm text-center hover:border-button-blue transition-colors"
                      }
                    >
                      {slot}
                    </Link>
                  ))}
                </div>
              </div>

              <Link
                href={`/book?doctor=${doctor.slug}`}
                className="w-full inline-flex items-center justify-center px-gutter-lg py-3 rounded-md bg-button-blue text-light-on-primary font-label text-label-lg hover:bg-light-on-primary-container transition-colors"
              >
                Confirm Appointment
              </Link>

              <a
                href={CLINIC_INFO.phoneHref}
                className="w-full inline-flex items-center justify-center gap-2 px-gutter-lg py-2.5 rounded-md border border-light-outline-variant bg-light-surface text-navy-text font-label text-label-md hover:border-button-blue transition-colors tabular-nums"
              >
                <span
                  className="material-symbols-outlined text-base text-button-blue"
                  aria-hidden="true"
                >
                  call
                </span>
                <span>Call {CLINIC_INFO.phoneDisplay}</span>
              </a>

              <p className="font-label text-label-sm text-light-on-surface-variant text-center">
                No referral needed • Most PPO insurance accepted
              </p>
            </div>
          </aside>
        </div>
      </section>
    </PublicShell>
  );
}
