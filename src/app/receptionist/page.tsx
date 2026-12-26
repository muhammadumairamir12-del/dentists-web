"use client";

import React, { useState } from "react";
import { DEMO_ADMIN_APPOINTMENTS } from "@/lib/admin-demo-data";

export default function ReceptionistDashboardPage() {
  const [queue, setQueue] = useState(
    DEMO_ADMIN_APPOINTMENTS.slice(0, 4).map((item, idx) => ({
      ...item,
      arrived: idx < 2,
    }))
  );
  const [lookupId, setLookupId] = useState("BN-2026-4819");
  const [verifiedLabel, setVerifiedLabel] = useState<string | null>(
    "Maya Lin • #BN-2026-4819 — 09:00 AM • Routine Hygiene & Polish"
  );

  function handleCheckIn(bookingId: string) {
    setQueue((prev) =>
      prev.map((q) =>
        q.bookingId === bookingId
          ? { ...q, arrived: true, status: "Checked In" }
          : q
      )
    );
  }

  function handleVerifyVoucher(e: React.FormEvent) {
    e.preventDefault();
    const match = queue.find(
      (q) => q.bookingId.toLowerCase() === lookupId.trim().toLowerCase()
    );
    setVerifiedLabel(
      match
        ? `${match.patientName} • #${match.bookingId} — ${match.time} • ${match.serviceTitle}`
        : `No active arrival matched "${lookupId.trim()}".`
    );
  }

  return (
    <div className="flex flex-col gap-gutter-xl">
      <div>
        <h1 className="font-display text-headline-lg text-navy-text">
          Today&apos;s Front Desk
        </h1>
        <p className="font-body text-body-md text-light-on-surface-variant">
          Manage check-ins, waiting room times, and walk-in arrivals
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md">
        <div className="rounded-xl bg-light-surface border border-light-outline-variant p-gutter-md shadow-sm">
          <span className="font-label text-label-sm text-light-on-surface-variant">
            Today&apos;s Arrivals
          </span>
          <p className="font-display text-headline-lg text-navy-text mt-1">
            14
          </p>
          <p className="font-label text-label-sm text-button-blue">
            4 checked in • 10 remaining
          </p>
        </div>
        <div className="rounded-xl bg-light-surface border border-light-outline-variant p-gutter-md shadow-sm">
          <span className="font-label text-label-sm text-light-on-surface-variant">
            Avg. Waiting Time
          </span>
          <p className="font-display text-headline-lg text-navy-text mt-1">
            6 min
          </p>
          <p className="font-label text-label-sm text-button-blue">
            On schedule • Max 11 min
          </p>
        </div>
        <div className="rounded-xl bg-light-surface border border-light-outline-variant p-gutter-md shadow-sm">
          <span className="font-label text-label-sm text-light-on-surface-variant">
            Walk-In Slots Open
          </span>
          <p className="font-display text-headline-lg text-navy-text mt-1">3</p>
          <p className="font-label text-label-sm text-light-on-surface-variant">
            Next slot: 11:15 AM (Dr. Kim)
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg">
        {/* Arrivals Queue */}
        <div className="lg:col-span-7 rounded-xl bg-light-surface border border-light-outline-variant p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
          <h2 className="font-headline text-title-lg text-navy-text">
            Today&apos;s Arrivals Queue
          </h2>
          <div className="flex flex-col gap-3">
            {queue.map((item) => (
              <div
                key={item.bookingId}
                className="rounded-lg border border-light-outline-variant p-gutter-md flex flex-wrap items-center justify-between gap-3"
              >
                <div>
                  <p className="font-headline text-title-md text-navy-text">
                    {item.patientName}
                  </p>
                  <p className="font-label text-label-sm text-light-on-surface-variant">
                    {item.time} • {item.serviceTitle} • {item.doctorName}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleCheckIn(item.bookingId)}
                  className={`px-4 py-2 rounded-md font-label text-label-sm cursor-pointer ${
                    item.arrived
                      ? "bg-button-blue text-light-on-primary"
                      : "border border-light-outline-variant bg-light-surface text-navy-text hover:border-button-blue"
                  }`}
                >
                  {item.arrived ? `Seat in ${item.suite}` : "Check In"}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Voucher Verifier */}
        <div className="lg:col-span-5 rounded-xl bg-light-surface border border-light-outline-variant p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
          <div>
            <h2 className="font-headline text-title-lg text-navy-text">
              QR Voucher Scanner
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Verify patient booking ID for instant check-in
            </p>
          </div>

          <form onSubmit={handleVerifyVoucher} className="flex gap-2">
            <input
              type="text"
              value={lookupId}
              onChange={(e) => setLookupId(e.target.value)}
              placeholder="BN-2026-4819"
              className="flex-1 rounded-md border border-light-outline-variant px-3 py-2 font-body text-body-md text-navy-text uppercase"
            />
            <button
              type="submit"
              className="px-4 py-2 rounded-md bg-button-blue text-light-on-primary font-label text-label-md cursor-pointer"
            >
              Verify
            </button>
          </form>

          {verifiedLabel && (
            <div className="rounded-md bg-soft-blue border border-light-outline-variant p-3 font-label text-label-md text-navy-text">
              {verifiedLabel}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
