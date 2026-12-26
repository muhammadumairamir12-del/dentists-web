"use client";

import React, { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { PublicShell } from "@/components/PublicShell";
import { BookingStepper } from "@/components/BookingStepper";
import {
  BOOKING_DOCTORS,
  BOOKING_SERVICES,
  getDoctorNameById,
  getServiceById,
} from "@/lib/booking-catalog";
import { CLINIC_INFO } from "@/data/demoData";
import {
  DEFAULT_BOOKING_DRAFT,
  loadBookingDraft,
  saveBookingDraft,
} from "@/lib/booking-store";

function BookStep1Content() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [serviceId, setServiceId] = useState(DEFAULT_BOOKING_DRAFT.serviceId);
  const [doctorId, setDoctorId] = useState(DEFAULT_BOOKING_DRAFT.doctorId);

  useEffect(() => {
    const draft = loadBookingDraft();
    const paramService = searchParams.get("service");
    const paramDoctor = searchParams.get("doctor");
    const nextService =
      paramService && BOOKING_SERVICES.some((s) => s.id === paramService)
        ? paramService
        : draft.serviceId;
    const nextDoctor =
      paramDoctor &&
      (paramDoctor === "any" ||
        BOOKING_DOCTORS.some((d) => d.id === paramDoctor))
        ? paramDoctor
        : draft.doctorId;

    setServiceId(nextService);
    setDoctorId(nextDoctor);
    saveBookingDraft({ serviceId: nextService, doctorId: nextDoctor });
  }, [searchParams]);

  const selectedService = getServiceById(serviceId);
  const selectedDoctorName = getDoctorNameById(doctorId);

  function handleContinue() {
    saveBookingDraft({ serviceId, doctorId });
    router.push("/book/step-2");
  }

  return (
    <PublicShell>
      <section className="bg-light-surface py-gutter-xl lg:py-gutter-2xl">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl flex flex-col gap-gutter-xl">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
            <div>
              <span className="font-label text-label-md uppercase tracking-wider text-button-blue">
                Online Scheduling
              </span>
              <h1 className="font-display text-display-lg-mobile lg:text-headline-lg text-navy-text mt-1">
                Book your visit
              </h1>
            </div>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Reserve in under 2 minutes — no account or password needed.
            </p>
          </div>

          <BookingStepper currentStep={1} />

          {/* Main Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
            {/* Left 8 Cols */}
            <div className="lg:col-span-8 flex flex-col gap-gutter-xl">
              {/* 1. Choose a service */}
              <div className="flex flex-col gap-gutter-md">
                <div className="flex items-end justify-between gap-4">
                  <div>
                    <h2 className="font-headline text-title-lg text-navy-text">
                      1. Choose a service
                    </h2>
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      Select the type of visit you need today.
                    </p>
                  </div>
                  <span className="font-label text-label-sm text-light-on-surface-variant shrink-0">
                    {BOOKING_SERVICES.length} services available
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                  {BOOKING_SERVICES.map((service) => {
                    const isSelected = service.id === serviceId;
                    return (
                      <button
                        key={service.id}
                        type="button"
                        onClick={() => setServiceId(service.id)}
                        className={`text-left rounded-lg border p-gutter-lg transition-all cursor-pointer flex flex-col justify-between gap-4 ${
                          isSelected
                            ? "border-2 border-button-blue bg-light-surface shadow-md shadow-button-blue/10"
                            : "border-light-outline-variant bg-light-surface hover:border-button-blue/60"
                        }`}
                      >
                        <div className="flex flex-col gap-3">
                          <div className="flex items-center justify-between">
                            <div className="w-10 h-10 rounded-md bg-soft-blue border border-light-outline-variant text-button-blue flex items-center justify-center">
                              <span
                                className="material-symbols-outlined text-xl"
                                aria-hidden="true"
                              >
                                {service.icon}
                              </span>
                            </div>
                            <span
                              className={`w-6 h-6 rounded-full flex items-center justify-center border ${
                                isSelected
                                  ? "bg-button-blue border-button-blue text-light-on-primary"
                                  : "border-light-outline-variant bg-light-surface"
                              }`}
                            >
                              {isSelected && (
                                <span
                                  className="material-symbols-outlined text-sm"
                                  aria-hidden="true"
                                >
                                  check
                                </span>
                              )}
                            </span>
                          </div>
                          <div>
                            <h3 className="font-headline text-title-md text-navy-text">
                              {service.title}
                            </h3>
                            <p className="font-body text-body-md text-light-on-surface-variant mt-1">
                              {service.description}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center justify-between pt-3 border-t border-light-outline-variant/60">
                          <span className="inline-flex items-center gap-1.5 font-label text-label-sm text-light-on-surface-variant">
                            <span
                              className="material-symbols-outlined text-base text-button-blue"
                              aria-hidden="true"
                            >
                              schedule
                            </span>
                            <span>{service.duration}</span>
                          </span>
                          <span
                            className={`font-headline text-title-md ${
                              service.priceLabel === "Complimentary"
                                ? "text-button-blue"
                                : "text-navy-text"
                            }`}
                          >
                            {service.priceLabel}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 2. Choose a doctor */}
              <div className="flex flex-col gap-gutter-md">
                <div>
                  <h2 className="font-headline text-title-lg text-navy-text">
                    2. Choose a doctor
                  </h2>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    Pick a preferred dentist or choose Any Available for the
                    earliest time.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setDoctorId("any")}
                  className={`w-full text-left rounded-lg border p-gutter-md flex items-center justify-between gap-4 cursor-pointer transition-all ${
                    doctorId === "any"
                      ? "border-2 border-button-blue bg-soft-blue/40"
                      : "border-light-outline-variant bg-light-surface hover:border-button-blue/60"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-md bg-soft-blue border border-light-outline-variant text-button-blue flex items-center justify-center shrink-0">
                      <span
                        className="material-symbols-outlined text-xl"
                        aria-hidden="true"
                      >
                        event_available
                      </span>
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-headline text-title-md text-navy-text">
                          Any Available Provider
                        </span>
                        <span className="px-2 py-0.5 rounded-full bg-light-surface-container text-button-blue font-label text-label-sm">
                          Fastest
                        </span>
                      </div>
                      <p className="font-body text-body-md text-light-on-surface-variant">
                        See the soonest open time across our entire clinical
                        team.
                      </p>
                    </div>
                  </div>
                  <span
                    className={`w-6 h-6 rounded-full flex items-center justify-center border shrink-0 ${
                      doctorId === "any"
                        ? "bg-button-blue border-button-blue text-light-on-primary"
                        : "border-light-outline-variant bg-light-surface"
                    }`}
                  >
                    {doctorId === "any" && (
                      <span
                        className="material-symbols-outlined text-sm"
                        aria-hidden="true"
                      >
                        check
                      </span>
                    )}
                  </span>
                </button>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                  {BOOKING_DOCTORS.map((doc) => {
                    const isSelected = doctorId === doc.id;
                    return (
                      <button
                        key={doc.id}
                        type="button"
                        onClick={() => setDoctorId(doc.id)}
                        className={`text-left rounded-lg border p-gutter-md flex items-center justify-between gap-3 cursor-pointer transition-all ${
                          isSelected
                            ? "border-2 border-button-blue bg-soft-blue/40"
                            : "border-light-outline-variant bg-light-surface hover:border-button-blue/60"
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <img
                            src={doc.imageUrl}
                            alt={doc.name}
                            className="w-11 h-11 rounded-full object-cover object-top border border-light-outline-variant shrink-0"
                          />
                          <div className="min-w-0">
                            <p className="font-headline text-title-md text-navy-text truncate">
                              {doc.name}
                            </p>
                            <p className="font-label text-label-sm text-light-on-surface-variant truncate">
                              {doc.specialty}
                            </p>
                          </div>
                        </div>
                        <span
                          className={`w-5 h-5 rounded-full flex items-center justify-center border shrink-0 ${
                            isSelected
                              ? "bg-button-blue border-button-blue text-light-on-primary"
                              : "border-light-outline-variant bg-light-surface"
                          }`}
                        >
                          {isSelected && (
                            <span
                              className="material-symbols-outlined text-xs"
                              aria-hidden="true"
                            >
                              check
                            </span>
                          )}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right 4 Cols: Sticky Visit Summary */}
            <aside className="lg:col-span-4 lg:sticky lg:top-24">
              <div className="rounded-xl bg-light-surface border border-light-outline-variant p-gutter-lg shadow-xl shadow-navy-text/10 flex flex-col gap-gutter-md">
                <div className="flex items-center justify-between pb-3 border-b border-light-outline-variant/60">
                  <h2 className="font-headline text-title-lg text-navy-text">
                    Visit summary
                  </h2>
                  <span className="px-2.5 py-0.5 rounded-full bg-soft-blue border border-light-outline-variant font-label text-label-sm text-button-blue">
                    Step 1 of 4
                  </span>
                </div>

                <dl className="flex flex-col gap-3 font-body text-body-md">
                  <div className="flex items-center justify-between gap-2">
                    <dt className="text-light-on-surface-variant">Service</dt>
                    <dd className="font-headline text-navy-text text-right">
                      {selectedService.title}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <dt className="text-light-on-surface-variant">Duration</dt>
                    <dd className="font-label text-navy-text">
                      {selectedService.duration}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <dt className="text-light-on-surface-variant">
                      Estimated Price
                    </dt>
                    <dd className="font-label text-navy-text">
                      {selectedService.priceLabel}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <dt className="text-light-on-surface-variant">Doctor</dt>
                    <dd className="font-label text-navy-text text-right">
                      {selectedDoctorName}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <dt className="text-light-on-surface-variant">
                      Date &amp; Time
                    </dt>
                    <dd className="text-light-on-surface-variant">
                      Select in Step 2
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <dt className="text-light-on-surface-variant">Location</dt>
                    <dd className="font-label text-navy-text text-right">
                      {CLINIC_INFO.addressLine1}
                    </dd>
                  </div>
                </dl>

                <button
                  type="button"
                  onClick={handleContinue}
                  className="w-full inline-flex items-center justify-center gap-2 px-gutter-lg py-3.5 rounded-md bg-button-blue text-light-on-primary font-label text-label-lg hover:bg-light-on-primary-container transition-colors cursor-pointer"
                >
                  <span>Continue to Time</span>
                  <span
                    className="material-symbols-outlined text-lg"
                    aria-hidden="true"
                  >
                    arrow_forward
                  </span>
                </button>

                <p className="font-label text-label-sm text-light-on-surface-variant text-center">
                  No login required. Free changes up to 24h prior.
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}

export default function BookStep1Page() {
  return (
    <Suspense fallback={null}>
      <BookStep1Content />
    </Suspense>
  );
}
