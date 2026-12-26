"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { PublicShell } from "@/components/PublicShell";
import { BookingStepper } from "@/components/BookingStepper";
import {
  ALL_TIME_SLOTS,
  getDoctorNameById,
  getServiceById,
} from "@/lib/booking-catalog";
import { CLINIC_INFO } from "@/data/demoData";
import {
  DEFAULT_BOOKING_DRAFT,
  loadBookingDraft,
  saveBookingDraft,
} from "@/lib/booking-store";

interface CalendarDay {
  iso: string;
  dayNumber: number;
  label: string;
  disabled?: boolean;
}

const JANUARY_2027_DAYS: CalendarDay[] = [
  { iso: "2027-01-01", dayNumber: 1, label: "Fri, Jan 1, 2027", disabled: true },
  { iso: "2027-01-02", dayNumber: 2, label: "Sat, Jan 2, 2027" },
  { iso: "2027-01-03", dayNumber: 3, label: "Sun, Jan 3, 2027", disabled: true },
  { iso: "2027-01-04", dayNumber: 4, label: "Mon, Jan 4, 2027" },
  { iso: "2027-01-05", dayNumber: 5, label: "Tue, Jan 5, 2027" },
  { iso: "2027-01-06", dayNumber: 6, label: "Wed, Jan 6, 2027" },
  { iso: "2027-01-07", dayNumber: 7, label: "Thu, Jan 7, 2027" },
  { iso: "2027-01-08", dayNumber: 8, label: "Fri, Jan 8, 2027" },
  { iso: "2027-01-09", dayNumber: 9, label: "Sat, Jan 9, 2027" },
  { iso: "2027-01-10", dayNumber: 10, label: "Sun, Jan 10, 2027", disabled: true },
  { iso: "2027-01-11", dayNumber: 11, label: "Mon, Jan 11, 2027" },
  { iso: "2027-01-12", dayNumber: 12, label: "Tue, Jan 12, 2027" },
  { iso: "2027-01-13", dayNumber: 13, label: "Wed, Jan 13, 2027" },
  { iso: "2027-01-14", dayNumber: 14, label: "Thu, Jan 14, 2027" },
  { iso: "2027-01-15", dayNumber: 15, label: "Fri, Jan 15, 2027" },
  { iso: "2027-01-16", dayNumber: 16, label: "Sat, Jan 16, 2027" },
  { iso: "2027-01-17", dayNumber: 17, label: "Sun, Jan 17, 2027", disabled: true },
  { iso: "2027-01-18", dayNumber: 18, label: "Mon, Jan 18, 2027" },
  { iso: "2027-01-19", dayNumber: 19, label: "Tue, Jan 19, 2027" },
  { iso: "2027-01-20", dayNumber: 20, label: "Wed, Jan 20, 2027" },
  { iso: "2027-01-21", dayNumber: 21, label: "Thu, Jan 21, 2027" },
  { iso: "2027-01-22", dayNumber: 22, label: "Fri, Jan 22, 2027" },
  { iso: "2027-01-23", dayNumber: 23, label: "Sat, Jan 23, 2027" },
];

export default function BookStep2Page() {
  const router = useRouter();
  const [draft, setDraft] = useState(DEFAULT_BOOKING_DRAFT);
  const [selectedDate, setSelectedDate] = useState(DEFAULT_BOOKING_DRAFT.date);
  const [selectedTime, setSelectedTime] = useState(DEFAULT_BOOKING_DRAFT.time);
  const [bookedSlots, setBookedSlots] = useState<string[]>([]);
  const [loadingSlots, setLoadingSlots] = useState(false);

  useEffect(() => {
    const loaded = loadBookingDraft();
    setDraft(loaded);
    setSelectedDate(loaded.date);
    setSelectedTime(loaded.time);
  }, []);

  useEffect(() => {
    let active = true;
    async function fetchSlots() {
      setLoadingSlots(true);
      try {
        const res = await fetch(
          `/api/bookings/slots?date=${encodeURIComponent(
            selectedDate
          )}&doctorId=${encodeURIComponent(draft.doctorId)}`
        );
        if (res.ok) {
          const data = (await res.json()) as { bookedSlots?: string[] };
          if (active) {
            const taken = data.bookedSlots || [];
            setBookedSlots(taken);
            if (taken.includes(selectedTime)) {
              setSelectedTime("");
            }
          }
        }
      } catch {
        // Keep current UI responsive
      } finally {
        if (active) setLoadingSlots(false);
      }
    }
    fetchSlots();
    return () => {
      active = false;
    };
  }, [selectedDate, draft.doctorId, selectedTime]);

  const service = getServiceById(draft.serviceId);
  const doctorName = getDoctorNameById(draft.doctorId);
  const selectedDayObj =
    JANUARY_2027_DAYS.find((d) => d.iso === selectedDate) ||
    JANUARY_2027_DAYS[11];

  function handleContinue() {
    if (!selectedDate || !selectedTime) return;
    saveBookingDraft({ date: selectedDate, time: selectedTime });
    router.push("/book/step-3");
  }

  return (
    <PublicShell>
      <section className="bg-light-surface py-gutter-xl lg:py-gutter-2xl">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl flex flex-col gap-gutter-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
            <div>
              <span className="font-label text-label-md uppercase tracking-wider text-button-blue">
                Online Scheduling
              </span>
              <h1 className="font-display text-display-lg-mobile lg:text-headline-lg text-navy-text mt-1">
                Choose a date &amp; time
              </h1>
            </div>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Times are shown in studio local time (EST).
            </p>
          </div>

          <BookingStepper currentStep={2} />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
            <div className="lg:col-span-8 flex flex-col gap-gutter-lg">
              {/* Calendar Card */}
              <div className="rounded-xl bg-light-surface border border-light-outline-variant p-gutter-lg shadow-sm">
                <div className="flex items-center justify-between gap-4 mb-gutter-md">
                  <div>
                    <h2 className="font-headline text-title-lg text-navy-text">
                      January 2027
                    </h2>
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      Select an available date for your visit.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-7 gap-2 text-center font-label text-label-sm text-light-on-surface-variant mb-2">
                  {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(
                    (day) => (
                      <div key={day} className="py-1">
                        {day}
                      </div>
                    )
                  )}
                </div>

                <div className="grid grid-cols-7 gap-2">
                  {/* Jan 1, 2027 is Friday -> 5 leading empty cells */}
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <div key={`empty-${idx}`} />
                  ))}
                  {JANUARY_2027_DAYS.map((day) => {
                    const isSelected = day.iso === selectedDate;
                    return (
                      <button
                        key={day.iso}
                        type="button"
                        disabled={day.disabled}
                        onClick={() => setSelectedDate(day.iso)}
                        className={`h-11 rounded-md font-label text-label-md transition-colors ${
                          day.disabled
                            ? "bg-soft-blue/40 text-light-outline/60 cursor-not-allowed"
                            : isSelected
                            ? "bg-button-blue text-light-on-primary shadow-sm cursor-pointer"
                            : "bg-light-surface border border-light-outline-variant text-navy-text hover:border-button-blue cursor-pointer"
                        }`}
                      >
                        {day.dayNumber}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Time Slots Card */}
              <div className="rounded-xl bg-light-surface border border-light-outline-variant p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
                <div className="flex flex-wrap items-center justify-between gap-4 pb-3 border-b border-light-outline-variant/60">
                  <div>
                    <h2 className="font-headline text-title-lg text-navy-text">
                      Available times for {selectedDayObj.label}
                    </h2>
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      {service.duration} appointment with {doctorName}.
                    </p>
                  </div>
                  <div className="flex items-center gap-3 font-label text-label-sm text-light-on-surface-variant">
                    <span className="inline-flex items-center gap-1">
                      <span className="w-2.5 h-2.5 rounded-full bg-button-blue" />
                      Selected
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <span className="w-2.5 h-2.5 rounded-full border border-light-outline-variant bg-light-surface" />
                      Open
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <span className="w-2.5 h-2.5 rounded-full bg-light-surface-container" />
                      Booked
                    </span>
                  </div>
                </div>

                {loadingSlots ? (
                  <p className="font-body text-body-md text-light-on-surface-variant py-4">
                    Checking live studio availability...
                  </p>
                ) : (
                  <div className="flex flex-col gap-gutter-md">
                    {(
                      [
                        { label: "Morning", icon: "wb_twilight", slots: ALL_TIME_SLOTS.morning },
                        { label: "Afternoon", icon: "wb_sunny", slots: ALL_TIME_SLOTS.afternoon },
                        { label: "Evening", icon: "nights_stay", slots: ALL_TIME_SLOTS.evening },
                      ] as const
                    ).map((group) => (
                      <div key={group.label} className="flex flex-col gap-2">
                        <div className="flex items-center gap-1.5 font-label text-label-sm text-navy-text">
                          <span
                            className="material-symbols-outlined text-base text-button-blue"
                            aria-hidden="true"
                          >
                            {group.icon}
                          </span>
                          <span>{group.label}</span>
                        </div>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                          {group.slots.map((slot) => {
                            const isBooked = bookedSlots.includes(slot);
                            const isSelected = selectedTime === slot && !isBooked;
                            return (
                              <button
                                key={slot}
                                type="button"
                                disabled={isBooked}
                                onClick={() => setSelectedTime(slot)}
                                className={`py-2.5 px-3 rounded-md font-label text-label-md transition-colors ${
                                  isBooked
                                    ? "bg-light-surface-container text-light-outline/70 line-through cursor-not-allowed"
                                    : isSelected
                                    ? "bg-button-blue text-light-on-primary shadow-sm cursor-pointer"
                                    : "bg-light-surface border border-light-outline-variant text-navy-text hover:border-button-blue cursor-pointer"
                                }`}
                              >
                                {slot}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Sticky Summary */}
            <aside className="lg:col-span-4 lg:sticky lg:top-24">
              <div className="rounded-xl bg-light-surface border border-light-outline-variant p-gutter-lg shadow-xl shadow-navy-text/10 flex flex-col gap-gutter-md">
                <div className="flex items-center justify-between pb-3 border-b border-light-outline-variant/60">
                  <h2 className="font-headline text-title-lg text-navy-text">
                    Visit summary
                  </h2>
                  <span className="px-2.5 py-0.5 rounded-full bg-soft-blue border border-light-outline-variant font-label text-label-sm text-button-blue">
                    Step 2 of 4
                  </span>
                </div>

                <dl className="flex flex-col gap-3 font-body text-body-md">
                  <div className="flex items-center justify-between gap-2">
                    <dt className="text-light-on-surface-variant">Service</dt>
                    <dd className="font-headline text-navy-text text-right">
                      {service.title}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <dt className="text-light-on-surface-variant">Duration</dt>
                    <dd className="font-label text-navy-text">
                      {service.duration}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <dt className="text-light-on-surface-variant">
                      Estimated Price
                    </dt>
                    <dd className="font-label text-navy-text">
                      {service.priceLabel}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <dt className="text-light-on-surface-variant">Doctor</dt>
                    <dd className="font-label text-navy-text text-right">
                      {doctorName}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <dt className="text-light-on-surface-variant">Date</dt>
                    <dd className="font-label text-button-blue">
                      {selectedDayObj.label}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <dt className="text-light-on-surface-variant">Time</dt>
                    <dd className="font-label text-button-blue">
                      {selectedTime || "Select a time"}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <dt className="text-light-on-surface-variant">Location</dt>
                    <dd className="font-label text-navy-text text-right">
                      {CLINIC_INFO.addressLine1}
                    </dd>
                  </div>
                </dl>

                <div className="grid grid-cols-2 gap-gutter-sm pt-2">
                  <Link
                    href="/book"
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-md border border-light-outline-variant bg-light-surface text-navy-text font-label text-label-md hover:border-button-blue transition-colors"
                  >
                    <span
                      className="material-symbols-outlined text-base"
                      aria-hidden="true"
                    >
                      arrow_back
                    </span>
                    <span>Back</span>
                  </Link>
                  <button
                    type="button"
                    disabled={!selectedTime}
                    onClick={handleContinue}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-md bg-button-blue text-light-on-primary font-label text-label-md hover:bg-light-on-primary-container disabled:opacity-50 disabled:cursor-not-allowed transition-colors cursor-pointer"
                  >
                    <span>Continue</span>
                    <span
                      className="material-symbols-outlined text-base"
                      aria-hidden="true"
                    >
                      arrow_forward
                    </span>
                  </button>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
