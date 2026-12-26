"use client";

import React, { useState } from "react";
import { DEMO_ADMIN_APPOINTMENTS } from "@/lib/admin-demo-data";

export default function DentistMobileSchedulePage() {
  const [notes, setNotes] = useState(
    "Mild cold sensitivity on upper left molar (#14). Review bitewing X-rays."
  );
  const [saved, setSaved] = useState(false);
  const [completed, setCompleted] = useState(false);

  return (
    <div className="max-w-lg mx-auto flex flex-col gap-gutter-lg">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-headline-lg-mobile text-navy-text">
            My Schedule
          </h1>
          <p className="font-label text-label-sm text-light-on-surface-variant">
            Suite 2 • Dr. Elena Vance, DDS
          </p>
        </div>
        <span className="px-3 py-1 rounded-full bg-soft-blue border border-light-outline-variant font-label text-label-sm text-button-blue">
          {DEMO_ADMIN_APPOINTMENTS.length} Today
        </span>
      </div>

      {/* Next Patient Card */}
      <div className="rounded-xl bg-light-surface border-2 border-button-blue p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
        <div className="flex items-center justify-between gap-2">
          <span className="px-2.5 py-1 rounded-full bg-button-blue text-light-on-primary font-label text-label-sm">
            NEXT PATIENT • 10:30 AM
          </span>
          <span className="font-label text-label-sm text-button-blue">
            Suite 2 • Checked In
          </span>
        </div>

        <div>
          <h2 className="font-headline text-title-lg text-navy-text">
            Maya Lin
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant">
            Routine Cleaning &amp; Exam • 45 min
          </p>
        </div>

        <div className="rounded-md bg-soft-blue/70 border border-light-outline-variant px-3 py-2 font-label text-label-sm text-navy-text">
          Allergies: None reported • Last visit: Jun 14, 2026
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="chairNotes"
            className="font-label text-label-sm text-navy-text"
          >
            Appointment Notes
          </label>
          <textarea
            id="chairNotes"
            rows={3}
            value={notes}
            onChange={(e) => {
              setNotes(e.target.value);
              setSaved(false);
            }}
            className="rounded-md border border-light-outline-variant px-3 py-2 font-body text-body-md text-navy-text"
          />
        </div>

        <div className="flex items-center gap-gutter-sm">
          <button
            type="button"
            onClick={() => setSaved(true)}
            className="px-4 py-2.5 rounded-md border border-light-outline-variant bg-light-surface text-navy-text font-label text-label-md cursor-pointer"
          >
            {saved ? "Saved" : "Save Note"}
          </button>
          <button
            type="button"
            onClick={() => setCompleted(true)}
            className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-md bg-button-blue text-light-on-primary font-label text-label-md cursor-pointer"
          >
            <span className="material-symbols-outlined text-base">
              check_circle
            </span>
            <span>{completed ? "Completed" : "Mark Completed"}</span>
          </button>
        </div>
      </div>

      {/* Today's List */}
      <div className="rounded-xl bg-light-surface border border-light-outline-variant p-gutter-md shadow-sm flex flex-col gap-2.5">
        <h3 className="font-headline text-title-md text-navy-text">
          Today&apos;s Lineup
        </h3>
        {DEMO_ADMIN_APPOINTMENTS.map((appt) => (
          <div
            key={appt.bookingId}
            className="rounded-md border border-light-outline-variant/80 px-3 py-2.5 flex items-center justify-between gap-3"
          >
            <div>
              <p className="font-headline text-label-md text-navy-text">
                {appt.time} • {appt.patientName}
              </p>
              <p className="font-label text-label-sm text-light-on-surface-variant">
                {appt.serviceTitle} • {appt.suite}
              </p>
            </div>
            <span className="px-2.5 py-0.5 rounded-full bg-soft-blue border border-light-outline-variant font-label text-label-sm text-navy-text">
              {appt.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
