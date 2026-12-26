import React from "react";
import { CLINIC_INFO } from "@/data/demoData";

export default function AdminSchedulePage() {
  return (
    <div className="flex flex-col gap-gutter-lg">
      <div>
        <h1 className="font-display text-headline-lg text-navy-text">
          Schedule Settings
        </h1>
        <p className="font-body text-body-md text-light-on-surface-variant">
          Studio operating hours and online booking slot rules
        </p>
      </div>

      <div className="rounded-xl bg-light-surface border border-light-outline-variant p-gutter-lg shadow-sm divide-y divide-light-outline-variant/60 max-w-2xl">
        {CLINIC_INFO.hours.map((row) => (
          <div
            key={row.days}
            className="py-3 flex items-center justify-between gap-4"
          >
            <span className="font-headline text-title-md text-navy-text">
              {row.days}
            </span>
            <span
              className={
                row.isClosed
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
  );
}
