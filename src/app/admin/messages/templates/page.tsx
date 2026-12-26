import React from "react";
import Link from "next/link";
import { DEMO_MESSAGE_TEMPLATES } from "@/lib/admin-demo-data";

export default function AdminMessageTemplatesPage() {
  return (
    <div className="flex flex-col gap-gutter-lg">
      <Link
        href="/admin/messages"
        className="inline-flex items-center gap-1.5 font-label text-label-md text-button-blue hover:underline w-fit"
      >
        <span className="material-symbols-outlined text-base">arrow_back</span>
        <span>Back to Inbox</span>
      </Link>

      <div>
        <h1 className="font-display text-headline-lg text-navy-text">
          Message Templates
        </h1>
        <p className="font-body text-body-md text-light-on-surface-variant">
          Brevo transactional email templates for confirmations and reminders
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md">
        {DEMO_MESSAGE_TEMPLATES.map((tpl) => (
          <div
            key={tpl.id}
            className="rounded-xl bg-light-surface border border-light-outline-variant p-gutter-lg shadow-sm flex flex-col gap-2"
          >
            <span className="px-2.5 py-0.5 rounded-full bg-soft-blue border border-light-outline-variant font-label text-label-sm text-button-blue w-fit">
              {tpl.channel}
            </span>
            <h2 className="font-headline text-title-md text-navy-text">
              {tpl.name}
            </h2>
            <p className="font-label text-label-sm text-navy-text">
              Subject: {tpl.subject}
            </p>
            <p className="font-body text-body-md text-light-on-surface-variant">
              {tpl.body}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
