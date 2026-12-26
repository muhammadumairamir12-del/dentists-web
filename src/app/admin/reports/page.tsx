import React from "react";

export default function AdminReportsPage() {
  return (
    <div className="flex flex-col gap-gutter-lg">
      <div>
        <h1 className="font-display text-headline-lg text-navy-text">
          Reports &amp; Analytics
        </h1>
        <p className="font-body text-body-md text-light-on-surface-variant">
          Studio utilization, service mix, and cancellation metrics (fictional
          demo data)
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md">
        {[
          { label: "Monthly Visits", value: "612", note: "+11% vs last month" },
          { label: "Chair Utilization", value: "92.4%", note: "Suites 1–4" },
          { label: "On-Time Check-In", value: "96.8%", note: "Avg wait 6 min" },
        ].map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl bg-light-surface border border-light-outline-variant p-gutter-lg shadow-sm"
          >
            <p className="font-label text-label-sm text-light-on-surface-variant">
              {stat.label}
            </p>
            <p className="font-display text-headline-lg text-navy-text mt-1">
              {stat.value}
            </p>
            <p className="font-label text-label-sm text-button-blue mt-1">
              {stat.note}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
