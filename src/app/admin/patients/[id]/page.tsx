"use client";

import React, { use, useEffect, useState } from "react";
import Link from "next/link";
import { DEMO_ADMIN_PATIENTS } from "@/lib/admin-demo-data";
import { CloudinaryUploader } from "@/components/CloudinaryUploader";

interface PatientAsset {
  id?: string;
  publicId: string;
  label: string;
  deliveryType: string;
  resourceType: string;
  format: string;
  bytes: number;
}

export default function PatientProfilePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const patient =
    DEMO_ADMIN_PATIENTS.find((p) => p.id === id) || DEMO_ADMIN_PATIENTS[0];

  const [assets, setAssets] = useState<PatientAsset[]>([]);
  const [signedUrl, setSignedUrl] = useState<string | null>(null);
  const [viewError, setViewError] = useState<string | null>(null);

  useEffect(() => {
    async function loadAssets() {
      try {
        const res = await fetch(
          `/api/staff/cloudinary/assets?patientId=${encodeURIComponent(
            patient.id
          )}`
        );
        if (!res.ok) return;
        const data = (await res.json()) as { assets?: PatientAsset[] };
        if (data.assets) setAssets(data.assets);
      } catch {
        // Ignore if Firestore is offline
      }
    }
    loadAssets();
  }, [patient.id]);

  async function handleViewPrivateAsset(asset: PatientAsset) {
    setViewError(null);
    setSignedUrl(null);
    try {
      const res = await fetch(
        `/api/staff/cloudinary/view?publicId=${encodeURIComponent(
          asset.publicId
        )}&resourceType=${encodeURIComponent(
          asset.resourceType || "image"
        )}&format=${encodeURIComponent(asset.format || "")}`
      );
      const data = (await res.json()) as { url?: string; error?: string };
      if (!res.ok || !data.url) {
        setViewError(data.error || "Unable to generate signed link.");
        return;
      }
      setSignedUrl(data.url);
    } catch {
      setViewError("Network error while generating signed URL.");
    }
  }

  return (
    <div className="flex flex-col gap-gutter-lg">
      <Link
        href="/admin/patients"
        className="inline-flex items-center gap-1.5 font-label text-label-md text-button-blue hover:underline w-fit"
      >
        <span className="material-symbols-outlined text-base">arrow_back</span>
        <span>Back to Patients</span>
      </Link>

      <div className="rounded-xl bg-light-surface border border-light-outline-variant p-gutter-lg shadow-sm flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="px-2.5 py-0.5 rounded-full bg-soft-blue border border-light-outline-variant font-label text-label-sm text-button-blue">
            {patient.status} Patient
          </span>
          <h1 className="font-display text-headline-lg text-navy-text mt-1">
            {patient.name}
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant">
            DOB: {patient.dob} • {patient.phone} • {patient.email}
          </p>
        </div>
        <div className="text-right">
          <p className="font-label text-label-sm text-light-on-surface-variant">
            Primary Provider
          </p>
          <p className="font-headline text-title-md text-navy-text">
            {patient.provider}
          </p>
          <p className="font-label text-label-sm text-button-blue">
            {patient.insurance}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg">
        <div className="lg:col-span-6 rounded-xl bg-light-surface border border-light-outline-variant p-gutter-lg shadow-sm flex flex-col gap-3">
          <h2 className="font-headline text-title-lg text-navy-text">
            Clinical Notes &amp; Allergies
          </h2>
          <div className="rounded-md bg-soft-blue/60 border border-light-outline-variant p-3">
            <span className="font-label text-label-sm text-button-blue">
              Allergies
            </span>
            <p className="font-body text-body-md text-navy-text">
              {patient.allergies}
            </p>
          </div>
          <div className="rounded-md bg-soft-blue/40 border border-light-outline-variant p-3">
            <span className="font-label text-label-sm text-light-on-surface-variant">
              Care Notes
            </span>
            <p className="font-body text-body-md text-navy-text">
              {patient.notes}
            </p>
          </div>
        </div>

        {/* Private Cloudinary Documents */}
        <div className="lg:col-span-6 rounded-xl bg-light-surface border border-light-outline-variant p-gutter-lg shadow-sm flex flex-col gap-4">
          <div>
            <h2 className="font-headline text-title-lg text-navy-text">
              Private Patient Documents
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Authenticated Cloudinary delivery — viewed via short-lived
              staff-only links.
            </p>
          </div>

          <CloudinaryUploader
            folder="dentists-web/private"
            patientId={patient.id}
            label="Upload X-Ray / Intake PDF"
            onUploaded={(asset) => setAssets((prev) => [asset, ...prev])}
          />

          {viewError && (
            <p className="font-body text-body-md text-light-error">
              {viewError}
            </p>
          )}
          {signedUrl && (
            <div className="rounded-md bg-soft-blue border border-button-blue/40 p-3 font-label text-label-sm text-navy-text break-all">
              Short-lived Authenticated URL (60s):{" "}
              <a
                href={signedUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-button-blue underline"
              >
                Open Document
              </a>
            </div>
          )}

          <div className="flex flex-col gap-2 pt-2 border-t border-light-outline-variant/60">
            {assets.length === 0 ? (
              <p className="font-body text-body-md text-light-on-surface-variant">
                No private documents uploaded yet.
              </p>
            ) : (
              assets.map((asset, idx) => (
                <div
                  key={asset.id || asset.publicId + idx}
                  className="rounded-md bg-soft-blue/40 border border-light-outline-variant px-3 py-2 flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <p className="font-label text-label-md text-navy-text truncate">
                      {asset.label}
                    </p>
                    <p className="font-label text-label-sm text-light-on-surface-variant truncate">
                      {asset.publicId} • {asset.deliveryType}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleViewPrivateAsset(asset)}
                    className="px-3 py-1.5 rounded-md bg-button-blue text-light-on-primary font-label text-label-sm shrink-0 cursor-pointer"
                  >
                    View (60s)
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
