"use client";

import React, { useState } from "react";
import { BOOKING_SERVICES } from "@/lib/booking-catalog";

export default function AdminServicesPage() {
  const [services, setServices] = useState(
    BOOKING_SERVICES.map((s) => ({ ...s, active: true }))
  );

  function toggleActive(id: string) {
    setServices((prev) =>
      prev.map((s) => (s.id === id ? { ...s, active: !s.active } : s))
    );
  }

  return (
    <div className="flex flex-col gap-gutter-lg">
      <div>
        <h1 className="font-display text-headline-lg text-navy-text">
          Services Management
        </h1>
        <p className="font-body text-body-md text-light-on-surface-variant">
          Configure bookable treatments, durations, and transparent pricing
        </p>
      </div>

      <div className="rounded-xl bg-light-surface border border-light-outline-variant shadow-sm overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-light-outline-variant/60 bg-soft-blue/40 font-label text-label-sm text-light-on-surface-variant">
              <th className="py-3 px-4">Treatment</th>
              <th className="py-3 px-4">Duration</th>
              <th className="py-3 px-4">Price</th>
              <th className="py-3 px-4">Status</th>
              <th className="py-3 px-4 text-right">Toggle</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-light-outline-variant/50">
            {services.map((svc) => (
              <tr key={svc.id}>
                <td className="py-3 px-4">
                  <p className="font-headline text-title-md text-navy-text">
                    {svc.title}
                  </p>
                  <p className="font-label text-label-sm text-light-on-surface-variant">
                    {svc.description}
                  </p>
                </td>
                <td className="py-3 px-4 font-body text-body-md text-navy-text">
                  {svc.duration}
                </td>
                <td className="py-3 px-4 font-headline text-title-md text-navy-text">
                  {svc.priceLabel}
                </td>
                <td className="py-3 px-4">
                  <span
                    className={`px-2.5 py-0.5 rounded-full font-label text-label-sm border ${
                      svc.active
                        ? "bg-soft-blue border-light-outline-variant text-button-blue"
                        : "bg-light-surface-container border-light-outline-variant text-light-on-surface-variant"
                    }`}
                  >
                    {svc.active ? "Active" : "Paused"}
                  </span>
                </td>
                <td className="py-3 px-4 text-right">
                  <button
                    type="button"
                    onClick={() => toggleActive(svc.id)}
                    className="px-3 py-1.5 rounded-md border border-light-outline-variant bg-light-surface font-label text-label-sm text-navy-text hover:border-button-blue cursor-pointer"
                  >
                    {svc.active ? "Pause" : "Activate"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
