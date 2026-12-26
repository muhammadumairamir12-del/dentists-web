import React from "react";
import { DEMO_DOCTORS } from "@/data/demoData";

export default function AdminStaffPage() {
  return (
    <div className="flex flex-col gap-gutter-lg">
      <div>
        <h1 className="font-display text-headline-lg text-navy-text">
          Doctors &amp; Staff
        </h1>
        <p className="font-body text-body-md text-light-on-surface-variant">
          Active clinical providers and role assignments (managed via Firebase
          Auth custom claims)
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-md">
        {DEMO_DOCTORS.map((doc) => (
          <div
            key={doc.id}
            className="rounded-xl bg-light-surface border border-light-outline-variant p-gutter-md shadow-sm flex items-start gap-3"
          >
            <img
              src={doc.imageUrl || "/images/team/elena-vance.jpg"}
              alt={doc.name}
              className="w-14 h-14 rounded-lg object-cover object-top border border-light-outline-variant shrink-0"
            />
            <div className="min-w-0">
              <h2 className="font-headline text-title-md text-navy-text truncate">
                {doc.name}
              </h2>
              <p className="font-label text-label-sm text-button-blue">
                {doc.role}
              </p>
              <p className="font-label text-label-sm text-light-on-surface-variant mt-1">
                {doc.availabilitySummary || "Mon – Fri"}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
