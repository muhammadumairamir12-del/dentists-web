"use client";

import React, { useState } from "react";
import { CloudinaryUploader } from "@/components/CloudinaryUploader";

export default function AdminWebsiteContentPage() {
  const [heroHeadline, setHeroHeadline] = useState(
    "Brighter, healthier smiles for every stage of life"
  );
  const [saved, setSaved] = useState(false);

  return (
    <div className="flex flex-col gap-gutter-lg">
      <div>
        <h1 className="font-display text-headline-lg text-navy-text">
          Website Content &amp; Media
        </h1>
        <p className="font-body text-body-md text-light-on-surface-variant">
          Manage public website copy and signed Cloudinary image uploads
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-lg">
        <div className="rounded-xl bg-light-surface border border-light-outline-variant p-gutter-lg shadow-sm flex flex-col gap-4">
          <h2 className="font-headline text-title-lg text-navy-text">
            Hero Section Copy
          </h2>
          <textarea
            rows={3}
            value={heroHeadline}
            onChange={(e) => {
              setHeroHeadline(e.target.value);
              setSaved(false);
            }}
            className="rounded-md border border-light-outline-variant px-3.5 py-2.5 font-body text-body-md text-navy-text"
          />
          <button
            type="button"
            onClick={() => setSaved(true)}
            className="px-4 py-2.5 rounded-md bg-button-blue text-light-on-primary font-label text-label-md w-fit cursor-pointer"
          >
            {saved ? "Saved" : "Save Copy"}
          </button>
        </div>

        <div className="rounded-xl bg-light-surface border border-light-outline-variant p-gutter-lg shadow-sm flex flex-col gap-4">
          <h2 className="font-headline text-title-lg text-navy-text">
            Public Website Images
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant">
            Signed uploads to <code>dentists-web/public</code> (Admin role
            verified on server).
          </p>
          <CloudinaryUploader
            folder="dentists-web/public"
            label="Upload Public Studio Image"
          />
        </div>
      </div>
    </div>
  );
}
