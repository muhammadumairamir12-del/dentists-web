"use client";

import React, { useState } from "react";
import { CLINIC_INFO } from "@/data/demoData";

export default function AdminSettingsPage() {
  const [phone, setPhone] = useState(CLINIC_INFO.phoneDisplay);
  const [email, setEmail] = useState(CLINIC_INFO.email);
  const [saved, setSaved] = useState(false);

  return (
    <div className="flex flex-col gap-gutter-lg max-w-2xl">
      <div>
        <h1 className="font-display text-headline-lg text-navy-text">
          Clinic Settings
        </h1>
        <p className="font-body text-body-md text-light-on-surface-variant">
          Willowbrook Studio contact info and cancellation policy
        </p>
      </div>

      <div className="rounded-xl bg-light-surface border border-light-outline-variant p-gutter-lg shadow-sm flex flex-col gap-4">
        <div className="flex flex-col gap-1.5">
          <label className="font-label text-label-md text-navy-text">
            Studio Phone
          </label>
          <input
            type="tel"
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              setSaved(false);
            }}
            className="rounded-md border border-light-outline-variant px-3.5 py-2.5 font-body text-body-md text-navy-text"
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="font-label text-label-md text-navy-text">
            Care Coordinator Email
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setSaved(false);
            }}
            className="rounded-md border border-light-outline-variant px-3.5 py-2.5 font-body text-body-md text-navy-text"
          />
        </div>
        <button
          type="button"
          onClick={() => setSaved(true)}
          className="px-5 py-2.5 rounded-md bg-button-blue text-light-on-primary font-label text-label-md w-fit cursor-pointer"
        >
          {saved ? "Settings Saved" : "Save Changes"}
        </button>
      </div>
    </div>
  );
}
