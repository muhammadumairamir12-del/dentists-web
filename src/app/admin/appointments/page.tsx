"use client";

import React, { useEffect, useState } from "react";
import {
  DEMO_ADMIN_APPOINTMENTS,
  type AdminAppointmentRecord,
} from "@/lib/admin-demo-data";
import {
  BOOKING_DOCTORS,
  BOOKING_SERVICES,
  FLAT_TIME_SLOTS,
} from "@/lib/booking-catalog";

export default function AdminAppointmentsPage() {
  const [appointments, setAppointments] = useState<AdminAppointmentRecord[]>(
    DEMO_ADMIN_APPOINTMENTS
  );
  const [selected, setSelected] = useState<AdminAppointmentRecord | null>(null);
  const [showNewModal, setShowNewModal] = useState(false);
  const [statusFilter, setStatusFilter] = useState("All");
  const [newForm, setNewForm] = useState({
    patientName: "",
    phone: "",
    email: "",
    serviceId: BOOKING_SERVICES[0].id,
    doctorId: BOOKING_DOCTORS[0].id,
    date: "2027-01-12",
    time: "10:00 AM",
    note: "",
  });
  const [saving, setSaving] = useState(false);
  const [modalError, setModalError] = useState<string | null>(null);

  useEffect(() => {
    async function loadLiveBookings() {
      try {
        const res = await fetch("/api/staff/bookings");
        if (!res.ok) return;
        const data = (await res.json()) as {
          bookings?: AdminAppointmentRecord[];
        };
        if (data.bookings && data.bookings.length > 0) {
          setAppointments([...data.bookings, ...DEMO_ADMIN_APPOINTMENTS]);
        }
      } catch {
        // Keep demo list if Firestore emulator is offline
      }
    }
    loadLiveBookings();
  }, []);

  async function handleCreateBooking(e: React.FormEvent) {
    e.preventDefault();
    setModalError(null);
    setSaving(true);
    try {
      const res = await fetch("/api/staff/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newForm),
      });
      const data = (await res.json()) as {
        booking?: AdminAppointmentRecord;
        error?: string;
      };
      if (!res.ok || !data.booking) {
        setModalError(data.error || "Unable to create booking.");
        return;
      }
      setAppointments((prev) => [data.booking!, ...prev]);
      setShowNewModal(false);
    } catch {
      setModalError("Network error while creating booking.");
    } finally {
      setSaving(false);
    }
  }

  async function handleUpdateStatus(bookingId: string, status: AdminAppointmentRecord["status"]) {
    setAppointments((prev) =>
      prev.map((a) => (a.bookingId === bookingId ? { ...a, status } : a))
    );
    if (selected?.bookingId === bookingId) {
      setSelected({ ...selected, status });
    }
    await fetch("/api/staff/bookings", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ bookingId, status: status.toLowerCase() }),
    }).catch(() => {});
  }

  const filtered =
    statusFilter === "All"
      ? appointments
      : appointments.filter(
          (a) => a.status.toLowerCase() === statusFilter.toLowerCase()
        );

  return (
    <div className="flex flex-col gap-gutter-lg">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-headline-lg text-navy-text">
            Appointments
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant">
            Manage studio bookings, check-ins, and walk-in slots
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowNewModal(true)}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-md bg-button-blue text-light-on-primary font-label text-label-md hover:bg-light-on-primary-container cursor-pointer"
        >
          <span className="material-symbols-outlined text-lg">add</span>
          <span>New Booking</span>
        </button>
      </div>

      {/* Filter Pills */}
      <div className="flex flex-wrap gap-2">
        {["All", "Confirmed", "Checked In", "In Chair", "Completed", "Cancelled"].map(
          (tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setStatusFilter(tab)}
              className={`px-3.5 py-1.5 rounded-full font-label text-label-sm cursor-pointer ${
                statusFilter === tab
                  ? "bg-button-blue text-light-on-primary"
                  : "bg-light-surface border border-light-outline-variant text-navy-text"
              }`}
            >
              {tab}
            </button>
          )
        )}
      </div>

      {/* Appointments Table */}
      <div className="rounded-xl bg-light-surface border border-light-outline-variant shadow-sm overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-light-outline-variant/60 bg-soft-blue/40 font-label text-label-sm text-light-on-surface-variant">
              <th className="py-3 px-4">Booking ID</th>
              <th className="py-3 px-4">Patient</th>
              <th className="py-3 px-4">Service</th>
              <th className="py-3 px-4">Provider</th>
              <th className="py-3 px-4">Date &amp; Time</th>
              <th className="py-3 px-4">Status</th>
              <th className="py-3 px-4 text-right">Details</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-light-outline-variant/50">
            {filtered.map((appt) => (
              <tr key={appt.bookingId} className="hover:bg-soft-blue/20">
                <td className="py-3 px-4 font-label text-label-md text-button-blue">
                  {appt.bookingId}
                </td>
                <td className="py-3 px-4">
                  <p className="font-headline text-title-md text-navy-text">
                    {appt.patientName}
                  </p>
                  <p className="font-label text-label-sm text-light-on-surface-variant">
                    {appt.phone}
                  </p>
                </td>
                <td className="py-3 px-4 font-body text-body-md text-navy-text">
                  {appt.serviceTitle}
                </td>
                <td className="py-3 px-4 font-body text-body-md text-navy-text">
                  {appt.doctorName}
                </td>
                <td className="py-3 px-4 font-label text-label-md text-navy-text">
                  {appt.date} • {appt.time}
                </td>
                <td className="py-3 px-4">
                  <span className="px-2.5 py-1 rounded-full bg-soft-blue border border-light-outline-variant font-label text-label-sm text-navy-text">
                    {appt.status}
                  </span>
                </td>
                <td className="py-3 px-4 text-right">
                  <button
                    type="button"
                    onClick={() => setSelected(appt)}
                    className="px-3 py-1.5 rounded-md border border-light-outline-variant bg-light-surface font-label text-label-sm text-button-blue hover:border-button-blue cursor-pointer"
                  >
                    Inspect
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Appointment Detail Drawer */}
      {selected && (
        <div className="fixed inset-0 z-50 flex justify-end bg-navy-text/40">
          <div className="w-full max-w-md bg-light-surface h-full p-gutter-lg shadow-2xl flex flex-col justify-between overflow-y-auto">
            <div className="flex flex-col gap-gutter-md">
              <div className="flex items-center justify-between pb-3 border-b border-light-outline-variant">
                <div>
                  <span className="font-label text-label-sm text-button-blue">
                    #{selected.bookingId}
                  </span>
                  <h2 className="font-headline text-title-lg text-navy-text">
                    {selected.patientName}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="p-1.5 rounded-md border border-light-outline-variant cursor-pointer"
                >
                  <span className="material-symbols-outlined">close</span>
                </button>
              </div>

              <dl className="flex flex-col gap-3 font-body text-body-md">
                <div>
                  <dt className="font-label text-label-sm text-light-on-surface-variant">
                    Service
                  </dt>
                  <dd className="font-headline text-navy-text">
                    {selected.serviceTitle} ({selected.duration})
                  </dd>
                </div>
                <div>
                  <dt className="font-label text-label-sm text-light-on-surface-variant">
                    Provider
                  </dt>
                  <dd className="text-navy-text">{selected.doctorName}</dd>
                </div>
                <div>
                  <dt className="font-label text-label-sm text-light-on-surface-variant">
                    Date &amp; Time
                  </dt>
                  <dd className="text-navy-text">
                    {selected.date} at {selected.time}
                  </dd>
                </div>
                <div>
                  <dt className="font-label text-label-sm text-light-on-surface-variant">
                    Contact
                  </dt>
                  <dd className="text-navy-text">
                    {selected.phone} • {selected.email}
                  </dd>
                </div>
                <div>
                  <dt className="font-label text-label-sm text-light-on-surface-variant">
                    Notes
                  </dt>
                  <dd className="text-navy-text">
                    {selected.note || "No notes recorded."}
                  </dd>
                </div>
              </dl>

              <div className="flex flex-col gap-2 pt-3 border-t border-light-outline-variant">
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  Update Status
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {(["Checked In", "In Chair", "Completed", "Cancelled"] as const).map(
                    (st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => handleUpdateStatus(selected.bookingId, st)}
                        className="px-3 py-2 rounded-md border border-light-outline-variant bg-soft-blue/50 font-label text-label-sm text-navy-text hover:border-button-blue cursor-pointer"
                      >
                        {st}
                      </button>
                    )
                  )}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setSelected(null)}
              className="w-full py-2.5 rounded-md bg-button-blue text-light-on-primary font-label text-label-md cursor-pointer"
            >
              Done
            </button>
          </div>
        </div>
      )}

      {/* New Booking Modal */}
      {showNewModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy-text/40 p-4">
          <div className="w-full max-w-lg rounded-xl bg-light-surface border border-light-outline-variant p-gutter-lg shadow-2xl flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between pb-3 border-b border-light-outline-variant">
              <h2 className="font-headline text-title-lg text-navy-text">
                New Reception Booking
              </h2>
              <button
                type="button"
                onClick={() => setShowNewModal(false)}
                className="p-1 rounded-md border border-light-outline-variant cursor-pointer"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            {modalError && (
              <p className="rounded-md bg-light-error/10 border border-light-error/30 px-3 py-2 font-body text-body-md text-light-error">
                {modalError}
              </p>
            )}

            <form onSubmit={handleCreateBooking} className="flex flex-col gap-3">
              <input
                type="text"
                required
                placeholder="Patient Full Name *"
                value={newForm.patientName}
                onChange={(e) =>
                  setNewForm({ ...newForm, patientName: e.target.value })
                }
                className="rounded-md border border-light-outline-variant px-3 py-2 font-body text-body-md"
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="tel"
                  required
                  placeholder="Mobile Phone *"
                  value={newForm.phone}
                  onChange={(e) =>
                    setNewForm({ ...newForm, phone: e.target.value })
                  }
                  className="rounded-md border border-light-outline-variant px-3 py-2 font-body text-body-md"
                />
                <input
                  type="email"
                  placeholder="Email Address"
                  value={newForm.email}
                  onChange={(e) =>
                    setNewForm({ ...newForm, email: e.target.value })
                  }
                  className="rounded-md border border-light-outline-variant px-3 py-2 font-body text-body-md"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <select
                  value={newForm.serviceId}
                  onChange={(e) =>
                    setNewForm({ ...newForm, serviceId: e.target.value })
                  }
                  className="rounded-md border border-light-outline-variant px-3 py-2 font-body text-body-md"
                >
                  {BOOKING_SERVICES.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.title}
                    </option>
                  ))}
                </select>
                <select
                  value={newForm.doctorId}
                  onChange={(e) =>
                    setNewForm({ ...newForm, doctorId: e.target.value })
                  }
                  className="rounded-md border border-light-outline-variant px-3 py-2 font-body text-body-md"
                >
                  {BOOKING_DOCTORS.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="date"
                  value={newForm.date}
                  onChange={(e) =>
                    setNewForm({ ...newForm, date: e.target.value })
                  }
                  className="rounded-md border border-light-outline-variant px-3 py-2 font-body text-body-md"
                />
                <select
                  value={newForm.time}
                  onChange={(e) =>
                    setNewForm({ ...newForm, time: e.target.value })
                  }
                  className="rounded-md border border-light-outline-variant px-3 py-2 font-body text-body-md"
                >
                  {FLAT_TIME_SLOTS.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
              </div>
              <button
                type="submit"
                disabled={saving}
                className="w-full py-2.5 rounded-md bg-button-blue text-light-on-primary font-label text-label-md hover:bg-light-on-primary-container disabled:opacity-60 cursor-pointer mt-2"
              >
                {saving ? "Booking..." : "Create Appointment"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
