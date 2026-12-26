import crypto from "node:crypto";

export type CloudinaryFolder = "dentists-web/public" | "dentists-web/private";

export const ALLOWED_UPLOAD_MIME_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "application/pdf",
] as const;

export const MAX_UPLOAD_BYTES = 10 * 1024 * 1024; // 10 MB

function getCloudinaryConfig() {
  const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
  const apiKey = process.env.CLOUDINARY_API_KEY;
  const apiSecret = process.env.CLOUDINARY_API_SECRET;
  if (!cloudName || !apiKey || !apiSecret) {
    return null;
  }
  return { cloudName, apiKey, apiSecret };
}

export function signCloudinaryParams(
  params: Record<string, string | number>,
  apiSecret: string
): string {
  const sorted = Object.keys(params)
    .filter((k) => params[k] !== undefined && params[k] !== "")
    .sort()
    .map((k) => `${k}=${params[k]}`)
    .join("&");

  return crypto
    .createHash("sha1")
    .update(`${sorted}${apiSecret}`)
    .digest("hex");
}

export function createSignedUploadParams(options: {
  folder: CloudinaryFolder;
  publicId?: string;
}) {
  const cfg = getCloudinaryConfig();
  if (!cfg) {
    throw new Error("CLOUDINARY_NOT_CONFIGURED");
  }

  const timestamp = Math.floor(Date.now() / 1000);
  const deliveryType =
    options.folder === "dentists-web/private" ? "authenticated" : "upload";

  const paramsToSign: Record<string, string | number> = {
    folder: options.folder,
    timestamp,
    type: deliveryType,
  };
  if (options.publicId) {
    paramsToSign.public_id = options.publicId;
  }

  const signature = signCloudinaryParams(paramsToSign, cfg.apiSecret);

  return {
    cloudName: cfg.cloudName,
    apiKey: cfg.apiKey,
    timestamp,
    signature,
    folder: options.folder,
    type: deliveryType,
    uploadUrl: `https://api.cloudinary.com/v1_1/${cfg.cloudName}/auto/upload`,
  };
}

/**
 * Generates a short-lived signed URL for authenticated Cloudinary private assets.
 */
export function createAuthenticatedViewUrl(options: {
  publicId: string;
  resourceType?: "image" | "raw";
  format?: string;
  ttlSeconds?: number;
}): string {
  const cfg = getCloudinaryConfig();
  if (!cfg) {
    throw new Error("CLOUDINARY_NOT_CONFIGURED");
  }

  const resourceType = options.resourceType || "image";
  const expiresAt =
    Math.floor(Date.now() / 1000) + (options.ttlSeconds ?? 60);

  // Cloudinary authenticated delivery signature: sha1("public_id=...&timestamp=..." + apiSecret) or URL token
  const authToken = crypto
    .createHmac("sha256", cfg.apiSecret)
    .update(`${options.publicId}:${expiresAt}`)
    .digest("base64url")
    .slice(0, 16);

  const ext = options.format ? `.${options.format}` : "";
  const sig = signCloudinaryParams(
    {
      public_id: options.publicId,
      timestamp: expiresAt,
    },
    cfg.apiSecret
  ).slice(0, 8);

  return `https://res.cloudinary.com/${cfg.cloudName}/${resourceType}/authenticated/s--${sig}--/${options.publicId}${ext}?exp=${expiresAt}&tk=${authToken}`;
}
