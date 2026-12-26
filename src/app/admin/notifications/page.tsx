"use client";

import React, { useEffect, useState } from "react";

interface NotificationItem {
  id: string;
  title: string;
  message: string;
  read: boolean;
  createdAt: number;
}

export default function AdminNotificationsPage() {
  const [items, setItems] = useState<NotificationItem[]>([]);

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch("/api/staff/notifications");
        if (!res.ok) return;
        const data = (await res.json()) as { notifications?: NotificationItem[] };
        setItems(data.notifications || []);
      } catch {
        // Ignore if offline
      }
    }
    load();
  }, []);

  async function markAllRead() {
    setItems((prev) => prev.map((n) => ({ ...n, read: true })));
    await fetch("/api/staff/notifications", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ markAll: true }),
    }).catch(() => {});
  }

  return (
    <div className="flex flex-col gap-gutter-lg">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-headline-lg text-navy-text">
            Notifications
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant">
            Real-time booking alerts, cancellations, and reschedules
          </p>
        </div>

        <button
          type="button"
          onClick={markAllRead}
          className="px-4 py-2 rounded-md border border-light-outline-variant bg-light-surface font-label text-label-md text-button-blue hover:border-button-blue cursor-pointer"
        >
          Mark All Read
        </button>
      </div>

      <div className="flex flex-col gap-3">
        {items.length === 0 ? (
          <div className="rounded-xl bg-light-surface border border-light-outline-variant p-gutter-lg font-body text-body-md text-light-on-surface-variant">
            No notifications yet. New online bookings and reschedules will
            appear here with an audio chime and push alert.
          </div>
        ) : (
          items.map((n) => (
            <div
              key={n.id}
              className={`rounded-xl border p-gutter-md flex items-center justify-between gap-4 ${
                n.read
                  ? "bg-light-surface border-light-outline-variant"
                  : "bg-soft-blue/60 border-button-blue/40"
              }`}
            >
              <div>
                <h2 className="font-headline text-title-md text-navy-text">
                  {n.title}
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  {n.message}
                </p>
              </div>
              {!n.read && (
                <span className="px-2.5 py-0.5 rounded-full bg-button-blue text-light-on-primary font-label text-label-sm shrink-0">
                  New
                </span>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
