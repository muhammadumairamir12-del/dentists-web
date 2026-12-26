"use client";

import React, { useState } from "react";
import Link from "next/link";
import { DEMO_MESSAGES } from "@/lib/admin-demo-data";

export default function AdminMessagesPage() {
  const [messages, setMessages] = useState(DEMO_MESSAGES);

  function markRead(id: string) {
    setMessages((prev) =>
      prev.map((m) => (m.id === id ? { ...m, unread: false } : m))
    );
  }

  return (
    <div className="flex flex-col gap-gutter-lg">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-headline-lg text-navy-text">
            Messages Inbox
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant">
            Patient questions and reschedule inquiries
          </p>
        </div>

        <Link
          href="/admin/messages/templates"
          className="px-4 py-2 rounded-md border border-light-outline-variant bg-light-surface font-label text-label-md text-button-blue hover:border-button-blue"
        >
          Message Templates
        </Link>
      </div>

      <div className="flex flex-col gap-3">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className="rounded-xl bg-light-surface border border-light-outline-variant p-gutter-md shadow-sm flex flex-wrap items-center justify-between gap-4"
          >
            <div>
              <div className="flex items-center gap-2">
                {msg.unread && (
                  <span className="w-2 h-2 rounded-full bg-button-blue" />
                )}
                <h2 className="font-headline text-title-md text-navy-text">
                  {msg.sender}
                </h2>
                <span className="px-2 py-0.5 rounded-full bg-soft-blue border border-light-outline-variant font-label text-label-sm text-button-blue">
                  {msg.channel}
                </span>
              </div>
              <p className="font-label text-label-md text-navy-text mt-1">
                {msg.subject}
              </p>
              <p className="font-body text-body-md text-light-on-surface-variant">
                {msg.preview}
              </p>
            </div>

            <div className="flex items-center gap-3">
              <span className="font-label text-label-sm text-light-on-surface-variant">
                {msg.time}
              </span>
              {msg.unread && (
                <button
                  type="button"
                  onClick={() => markRead(msg.id)}
                  className="px-3 py-1.5 rounded-md bg-button-blue text-light-on-primary font-label text-label-sm cursor-pointer"
                >
                  Mark Read
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
