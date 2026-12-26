import React from "react";

const DEMO_LOGS = [
  {
    id: "log-1",
    actor: "dr.vance@brightnestdental.com",
    role: "admin",
    action: "Approved booking #BN-2026-4819 for Maya Lin",
    time: "10 mins ago",
  },
  {
    id: "log-2",
    actor: "clara.jennings@brightnestdental.com",
    role: "receptionist",
    action: "Checked in Daniel Ortiz (Suite 4)",
    time: "24 mins ago",
  },
  {
    id: "log-3",
    actor: "system",
    role: "cron",
    action: "Sent 4 next-day reminder emails via Brevo",
    time: "Today, 8:00 AM",
  },
];

export default function AdminActivityLogPage() {
  return (
    <div className="flex flex-col gap-gutter-lg">
      <div>
        <h1 className="font-display text-headline-lg text-navy-text">
          Activity Log
        </h1>
        <p className="font-body text-body-md text-light-on-surface-variant">
          Server-recorded audit trail of staff and automated actions
        </p>
      </div>

      <div className="rounded-xl bg-light-surface border border-light-outline-variant shadow-sm divide-y divide-light-outline-variant/60">
        {DEMO_LOGS.map((log) => (
          <div
            key={log.id}
            className="px-gutter-lg py-3.5 flex flex-wrap items-center justify-between gap-4"
          >
            <div>
              <p className="font-headline text-title-md text-navy-text">
                {log.action}
              </p>
              <p className="font-label text-label-sm text-light-on-surface-variant">
                {log.actor} ({log.role})
              </p>
            </div>
            <span className="font-label text-label-sm text-button-blue">
              {log.time}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
