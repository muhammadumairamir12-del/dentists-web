"use client";

import React, { useState } from "react";

interface UploadedAsset {
  id?: string;
  publicId: string;
  folder: string;
  deliveryType: string;
  resourceType: string;
  format: string;
  bytes: number;
  label: string;
}

interface CloudinaryUploaderProps {
  folder: "dentists-web/public" | "dentists-web/private";
  patientId?: string;
  label?: string;
  onUploaded?: (asset: UploadedAsset) => void;
}

export function CloudinaryUploader({
  folder,
  patientId,
  label = "Upload File",
  onUploaded,
}: CloudinaryUploaderProps) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setError(null);
    setSuccess(null);
    setUploading(true);

    try {
      // 1. Request server-side signature (role-checked)
      const signRes = await fetch("/api/staff/cloudinary/sign", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          folder,
          mimeType: file.type,
          fileSize: file.size,
        }),
      });
      const signData = (await signRes.json()) as {
        cloudName?: string;
        apiKey?: string;
        timestamp?: number;
        signature?: string;
        folder?: string;
        type?: string;
        uploadUrl?: string;
        error?: string;
      };

      if (!signRes.ok || !signData.signature || !signData.uploadUrl) {
        setError(signData.error || "Unable to authorize upload.");
        return;
      }

      // 2. Upload directly to Cloudinary with signed params
      const formData = new FormData();
      formData.append("file", file);
      formData.append("api_key", signData.apiKey || "");
      formData.append("timestamp", String(signData.timestamp));
      formData.append("signature", signData.signature);
      formData.append("folder", signData.folder || folder);
      formData.append("type", signData.type || "authenticated");

      const cloudRes = await fetch(signData.uploadUrl, {
        method: "POST",
        body: formData,
      });
      const cloudData = (await cloudRes.json()) as {
        public_id?: string;
        resource_type?: string;
        format?: string;
        bytes?: number;
        error?: { message?: string };
      };

      if (!cloudRes.ok || !cloudData.public_id) {
        setError(cloudData.error?.message || "Cloudinary upload failed.");
        return;
      }

      // 3. Persist only public_id + metadata in Firestore
      const assetPayload: UploadedAsset = {
        publicId: cloudData.public_id,
        folder,
        deliveryType:
          folder === "dentists-web/private" ? "authenticated" : "upload",
        resourceType: cloudData.resource_type === "raw" ? "raw" : "image",
        format: cloudData.format || "",
        bytes: cloudData.bytes || file.size,
        label: file.name,
      };

      const saveRes = await fetch("/api/staff/cloudinary/assets", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...assetPayload, patientId }),
      });

      const saved = (await saveRes.json()) as UploadedAsset;
      setSuccess(`Uploaded ${file.name} (${assetPayload.deliveryType})`);
      onUploaded?.(saved);
    } catch {
      setError("Network error during signed upload.");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  }

  return (
    <div className="flex flex-col gap-2">
      <label className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md bg-button-blue text-light-on-primary font-label text-label-md hover:bg-light-on-primary-container transition-colors cursor-pointer w-fit">
        <span className="material-symbols-outlined text-lg" aria-hidden="true">
          cloud_upload
        </span>
        <span>{uploading ? "Uploading..." : label}</span>
        <input
          type="file"
          accept="image/jpeg,image/png,image/webp,application/pdf"
          disabled={uploading}
          onChange={handleFileChange}
          className="hidden"
        />
      </label>
      <p className="font-label text-label-sm text-light-on-surface-variant">
        Signed upload to <code>{folder}</code> • Max 10 MB (JPG, PNG, WebP, PDF)
      </p>
      {error && (
        <p className="font-body text-body-md text-light-error">{error}</p>
      )}
      {success && (
        <p className="font-label text-label-sm text-button-blue">{success}</p>
      )}
    </div>
  );
}
