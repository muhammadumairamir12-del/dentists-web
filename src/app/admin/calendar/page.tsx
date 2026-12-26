import React from "react";
import { DEMO_ADMIN_APPOINTMENTS } from "@/lib/admin-demo-data";
import { BOOKING_DOCTORS } from "@/lib/booking-catalog";

export default function AdminCalendarPage() {
  return (
    <div className="flex flex-col gap-gutter-lg">
      <div>
        <h1 className="font-display text-headline-lg text-navy-text">
          Clinic Calendar
        </h1>
        <p className="font-body text-body-md text-light-on-surface-variant">
          Provider schedule columns across Suites 1–4
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
        {BOOKING_DOCTORS.map((doc) => {
          const docAppts = DEMO_ADMIN_APPOINTMENTS.filter((a) =>
            a.doctorName.includes(doc.name.split(",")[0])
          );
          return (
            <div
              key={doc.id}
              className="rounded-xl bg-light-surface border border-light-outline-variant p-gutter-md shadow-sm flex flex-col gap-3"
            >
              <div className="flex items-center gap-2.5 pb-2 border-b border-light-outline-variant/60">
                <img
                  src={doc.imageUrl}
                  alt={doc.name}
                  className="w-9 h-9 rounded-full object-cover object-top"
                />
                <div className="min-w-0">
                  <p className="font-headline text-label-md text-navy-text truncate">
                    {doc.name}
                  </p>
                  <p className="font-label text-label-sm text-button-blue truncate">
                    {doc.specialty}
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                {docAppts.length === 0 ? (
                  <p className="font-body text-body-md text-light-on-surface-variant py-4 text-center">
                    Open schedule
                  </p>
                ) : (
                  docAppts.map((appt) => (
                    <div
                      key={appt.bookingId}
                      className="rounded-md bg-soft-blue/70 border border-light-outline-variant p-3 flex flex-col gap-1"
                    >
                      <div className="flex items-center justify-between text-label-sm font-label">
                        <span className="text-button-blue">{appt.time}</span>
                        <span className="text-light-on-surface-variant">
                          {appt.suite}
                        </span>
                      </div>
                      <p className="font-headline text-label-md text-navy-text">
                        {appt.patientName}
                      </p>
                      <p className="font-label text-label-sm text-light-on-surface-variant">
                        {appt.serviceTitle}
                      </p>
                    </div>
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
