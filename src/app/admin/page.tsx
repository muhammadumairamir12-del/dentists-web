"use client";

import React, { useState } from "react";
import Link from "next/link";
import { DEMO_ADMIN_APPOINTMENTS } from "@/lib/admin-demo-data";

const WEEKLY_VOLUME = [
  { day: "Sat", returning: 12, newPatients: 5 },
  { day: "Sun", returning: 7, newPatients: 4 },
  { day: "Mon", returning: 19, newPatients: 7 },
  { day: "Tue", returning: 21, newPatients: 9 },
  { day: "Wed", returning: 17, newPatients: 6 },
  { day: "Thu", returning: 20, newPatients: 8 },
  { day: "Fri", returning: 18, newPatients: 8 },
];

const INITIAL_PENDING = [
  {
    id: "req-1",
    patient: "Ethan Morales",
    meta: "(555) 392-1184 • New Patient",
    service: "New Patient Exam & X-Rays",
    doctor: "Dr. Elena Vance",
    slot: "Mon, Dec 28 • 10:00 AM",
  },
  {
    id: "req-2",
    patient: "Nadia Al-Mansoor",
    meta: "(555) 841-7720 • Returning",
    service: "Invisalign Follow-Up",
    doctor: "Dr. Marcus Chen",
    slot: "Mon, Dec 28 • 02:30 PM",
  },
  {
    id: "req-3",
    patient: "Oliver Grant",
    meta: "(555) 604-9032 • New Patient",
    service: "Emergency Toothache",
    doctor: "Any Available",
    slot: "Today • 04:45 PM",
  },
  {
    id: "req-4",
    patient: "Sofia Lindqvist",
    meta: "(555) 719-4408 • Returning",
    service: "Porcelain Veneer Consult",
    doctor: "Dr. David Kim",
    slot: "Tue, Dec 29 • 11:15 AM",
  },
];

export default function AdminOverviewPage() {
  const [range, setRange] = useState<"Today" | "7 Days" | "30 Days">("Today");
  const [pending, setPending] = useState(INITIAL_PENDING);

  function handleDecision(id: string) {
    setPending((prev) => prev.filter((item) => item.id !== id));
  }

  return (
    <div className="flex flex-col gap-gutter-xl">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-gutter-md">
        <div>
          <h1 className="font-display text-headline-lg text-navy-text">
            Overview
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant">
            Real-time clinic schedule and booking queue
          </p>
        </div>

        <div className="inline-flex rounded-md border border-light-outline-variant bg-light-surface p-1">
          {(["Today", "7 Days", "30 Days"] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setRange(tab)}
              className={`px-3 py-1.5 rounded-sm font-label text-label-sm cursor-pointer transition-colors ${
                range === tab
                  ? "bg-button-blue text-light-on-primary"
                  : "text-light-on-surface-variant hover:text-navy-text"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
        {[
          {
            label: "Today's Appointments",
            value: "28",
            badge: "+4 vs. Thu",
            sub: "6 completed • 22 remaining",
            icon: "calendar_today",
          },
          {
            label: "Pending Approvals",
            value: String(pending.length),
            badge: "Needs review",
            sub: "Online & phone requests",
            icon: "pending_actions",
          },
          {
            label: "New Patients",
            value: "14",
            badge: "+18% wk",
            sub: "9 booked without login",
            icon: "person_add",
          },
          {
            label: "No-Shows",
            value: "1",
            badge: "3.5% rate",
            sub: "-2 compared to last week",
            icon: "event_busy",
          },
        ].map((kpi) => (
          <div
            key={kpi.label}
            className="rounded-lg bg-light-surface border border-light-outline-variant p-gutter-md shadow-sm flex flex-col gap-2"
          >
            <div className="flex items-center justify-between">
              <span className="font-label text-label-sm text-light-on-surface-variant">
                {kpi.label}
              </span>
              <span className="w-8 h-8 rounded-md bg-soft-blue border border-light-outline-variant text-button-blue flex items-center justify-center">
                <span className="material-symbols-outlined text-lg">
                  {kpi.icon}
                </span>
              </span>
            </div>
            <div className="flex items-baseline justify-between gap-2">
              <span className="font-display text-headline-lg text-navy-text tabular-nums">
                {kpi.value}
              </span>
              <span className="px-2 py-0.5 rounded-full bg-soft-blue border border-light-outline-variant font-label text-label-sm text-button-blue">
                {kpi.badge}
              </span>
            </div>
            <p className="font-label text-label-sm text-light-on-surface-variant">
              {kpi.sub}
            </p>
          </div>
        ))}
      </div>

      {/* Middle Grid: Weekly Volume + Today's Timeline */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch">
        <div className="lg:col-span-7 rounded-xl bg-light-surface border border-light-outline-variant p-gutter-lg shadow-sm flex flex-col justify-between gap-gutter-lg">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="font-headline text-title-lg text-navy-text">
                Weekly Bookings Volume
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Confirmed visits vs. new patient bookings
              </p>
            </div>
            <div className="flex items-center gap-4 font-label text-label-sm text-light-on-surface-variant">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-button-blue" />
                Returning
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-light-blue" />
                New Patients
              </span>
            </div>
          </div>

          <div className="grid grid-cols-7 gap-3 items-end h-44 pt-4">
            {WEEKLY_VOLUME.map((bar) => (
              <div key={bar.day} className="flex flex-col items-center gap-2 h-full justify-end">
                <div className="w-8 flex flex-col justify-end rounded-t-md overflow-hidden">
                  <div
                    className="bg-light-blue w-full"
                    style={{ height: `${bar.newPatients * 4}px` }}
                  />
                  <div
                    className="bg-button-blue w-full"
                    style={{ height: `${bar.returning * 4}px` }}
                  />
                </div>
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  {bar.day}
                </span>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-3 gap-4 pt-3 border-t border-light-outline-variant/60">
            <div>
              <p className="font-label text-label-sm text-light-on-surface-variant">
                Total Weekly Visits
              </p>
              <p className="font-headline text-title-md text-navy-text">
                156 appointments
              </p>
            </div>
            <div>
              <p className="font-label text-label-sm text-light-on-surface-variant">
                Chair Utilization
              </p>
              <p className="font-headline text-title-md text-navy-text">92.4%</p>
            </div>
            <div>
              <p className="font-label text-label-sm text-light-on-surface-variant">
                Peak Day
              </p>
              <p className="font-headline text-title-md text-navy-text">
                Tuesday (30)
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 rounded-xl bg-light-surface border border-light-outline-variant p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-headline text-title-lg text-navy-text">
                Today&apos;s Timeline
              </h2>
              <p className="font-label text-label-sm text-light-on-surface-variant">
                Next up across Suites 1–4
              </p>
            </div>
            <Link
              href="/admin/calendar"
              className="font-label text-label-sm text-button-blue hover:underline"
            >
              Full Calendar
            </Link>
          </div>

          <div className="flex flex-col gap-2.5">
            {DEMO_ADMIN_APPOINTMENTS.map((appt) => (
              <div
                key={appt.bookingId}
                className="rounded-lg bg-soft-blue/40 border border-light-outline-variant/80 px-3.5 py-2.5 flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="font-label text-label-sm text-button-blue tabular-nums shrink-0">
                    {appt.time}
                  </span>
                  <div className="min-w-0">
                    <p className="font-headline text-label-md text-navy-text truncate">
                      {appt.patientName}
                    </p>
                    <p className="font-label text-label-sm text-light-on-surface-variant truncate">
                      {appt.serviceTitle} • {appt.doctorName}
                    </p>
                  </div>
                </div>
                <span className="px-2.5 py-0.5 rounded-full bg-light-surface border border-light-outline-variant font-label text-label-sm text-navy-text shrink-0">
                  {appt.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Pending Requests Table */}
      <div className="rounded-xl bg-light-surface border border-light-outline-variant p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="font-headline text-title-lg text-navy-text">
              Pending Requests
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Review and confirm incoming patient appointment requests
            </p>
          </div>
          <span className="px-3 py-1 rounded-full bg-soft-blue border border-light-outline-variant font-label text-label-sm text-button-blue">
            {pending.length} awaiting action
          </span>
        </div>

        {pending.length === 0 ? (
          <p className="font-body text-body-md text-light-on-surface-variant py-4">
            All pending requests have been reviewed.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-light-outline-variant/60 font-label text-label-sm text-light-on-surface-variant">
                  <th className="py-2.5 pr-4">Patient</th>
                  <th className="py-2.5 pr-4">Service</th>
                  <th className="py-2.5 pr-4">Preferred Doctor</th>
                  <th className="py-2.5 pr-4">Requested Slot</th>
                  <th className="py-2.5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-light-outline-variant/50">
                {pending.map((item) => (
                  <tr key={item.id}>
                    <td className="py-3 pr-4">
                      <p className="font-headline text-title-md text-navy-text">
                        {item.patient}
                      </p>
                      <p className="font-label text-label-sm text-light-on-surface-variant">
                        {item.meta}
                      </p>
                    </td>
                    <td className="py-3 pr-4 font-body text-body-md text-navy-text">
                      {item.service}
                    </td>
                    <td className="py-3 pr-4 font-body text-body-md text-navy-text">
                      {item.doctor}
                    </td>
                    <td className="py-3 pr-4 font-label text-label-md text-navy-text">
                      {item.slot}
                    </td>
                    <td className="py-3 text-right">
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleDecision(item.id)}
                          className="px-3 py-1.5 rounded-md bg-button-blue text-light-on-primary font-label text-label-sm hover:bg-light-on-primary-container cursor-pointer"
                        >
                          Approve
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDecision(item.id)}
                          className="px-3 py-1.5 rounded-md border border-light-outline-variant bg-light-surface text-navy-text font-label text-label-sm hover:border-light-error hover:text-light-error cursor-pointer"
                        >
                          Reject
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
