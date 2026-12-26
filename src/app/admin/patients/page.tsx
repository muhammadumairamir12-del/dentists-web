"use client";

import React, { useState } from "react";
import Link from "next/link";
import { DEMO_ADMIN_PATIENTS } from "@/lib/admin-demo-data";

export default function AdminPatientsPage() {
  const [search, setSearch] = useState("");
  const filtered = DEMO_ADMIN_PATIENTS.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.phone.includes(search) ||
      p.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex flex-col gap-gutter-lg">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-headline-lg text-navy-text">
            Patients Directory
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant">
            Fictional patient records, visit history, and private documents
          </p>
        </div>

        <input
          type="search"
          placeholder="Search patients by name, phone, or email..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full sm:w-80 rounded-md border border-light-outline-variant bg-light-surface px-3.5 py-2 font-body text-body-md text-navy-text focus:border-button-blue focus:outline-none"
        />
      </div>

      <div className="rounded-xl bg-light-surface border border-light-outline-variant shadow-sm overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-light-outline-variant/60 bg-soft-blue/40 font-label text-label-sm text-light-on-surface-variant">
              <th className="py-3 px-4">Patient</th>
              <th className="py-3 px-4">Contact</th>
              <th className="py-3 px-4">Provider</th>
              <th className="py-3 px-4">Insurance</th>
              <th className="py-3 px-4">Next Visit</th>
              <th className="py-3 px-4 text-right">Profile</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-light-outline-variant/50">
            {filtered.map((pat) => (
              <tr key={pat.id} className="hover:bg-soft-blue/20">
                <td className="py-3 px-4">
                  <p className="font-headline text-title-md text-navy-text">
                    {pat.name}
                  </p>
                  <p className="font-label text-label-sm text-button-blue">
                    {pat.status}
                  </p>
                </td>
                <td className="py-3 px-4 font-body text-body-md text-navy-text">
                  <p>{pat.phone}</p>
                  <p className="text-light-on-surface-variant text-label-sm">
                    {pat.email}
                  </p>
                </td>
                <td className="py-3 px-4 font-body text-body-md text-navy-text">
                  {pat.provider}
                </td>
                <td className="py-3 px-4 font-body text-body-md text-navy-text">
                  {pat.insurance}
                </td>
                <td className="py-3 px-4 font-label text-label-md text-navy-text">
                  {pat.nextVisit}
                </td>
                <td className="py-3 px-4 text-right">
                  <Link
                    href={`/admin/patients/${pat.id}`}
                    className="px-3 py-1.5 rounded-md border border-light-outline-variant bg-light-surface font-label text-label-sm text-button-blue hover:border-button-blue"
                  >
                    Open Chart
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
