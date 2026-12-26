import crypto from "node:crypto";

export const OTP_EXPIRY_MS = 10 * 60 * 1000; // 10 minutes
export const OTP_MAX_ATTEMPTS = 5;
export const ACCESS_TOKEN_EXPIRY_MS = 2 * 60 * 60 * 1000; // 2 hours

function getServerSigningSecret(): string {
  return (
    process.env.BOOKING_TOKEN_SECRET ||
    process.env.CRON_SECRET ||
    process.env.FIREBASE_PRIVATE_KEY ||
    "brightnest-dev-booking-secret-change-in-prod"
  );
}

export function normalizePhone(phone: string): string {
  return phone.replace(/\D/g, "");
}

export function generateOtpCode(): string {
  return crypto.randomInt(100000, 1000000).toString();
}

export function hashOtpCode(code: string, salt?: string): {
  hash: string;
  salt: string;
} {
  const usedSalt = salt || crypto.randomBytes(16).toString("hex");
  const hash = crypto
    .createHmac("sha256", `${getServerSigningSecret()}:${usedSalt}`)
    .update(code.trim())
    .digest("hex");
  return { hash, salt: usedSalt };
}

export function verifyOtpHash(
  code: string,
  expectedHash: string,
  salt: string
): boolean {
  const { hash } = hashOtpCode(code, salt);
  const a = Buffer.from(hash, "hex");
  const b = Buffer.from(expectedHash, "hex");
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

export function createBookingAccessToken(
  bookingId: string,
  normalizedPhone: string
): string {
  const exp = Date.now() + ACCESS_TOKEN_EXPIRY_MS;
  const payload = Buffer.from(
    JSON.stringify({ bookingId, phone: normalizedPhone, exp })
  ).toString("base64url");
  const sig = crypto
    .createHmac("sha256", getServerSigningSecret())
    .update(payload)
    .digest("base64url");
  return `${payload}.${sig}`;
}

export function verifyBookingAccessToken(
  token: string,
  expectedBookingId?: string
): { valid: boolean; bookingId?: string; phone?: string } {
  try {
    const parts = token.split(".");
    if (parts.length !== 2) return { valid: false };
    const [payload, sig] = parts;
    const expectedSig = crypto
      .createHmac("sha256", getServerSigningSecret())
      .update(payload)
      .digest("base64url");

    const sigBuf = Buffer.from(sig);
    const expectedBuf = Buffer.from(expectedSig);
    if (
      sigBuf.length !== expectedBuf.length ||
      !crypto.timingSafeEqual(sigBuf, expectedBuf)
    ) {
      return { valid: false };
    }

    const decoded = JSON.parse(
      Buffer.from(payload, "base64url").toString("utf8")
    ) as { bookingId: string; phone: string; exp: number };

    if (!decoded.bookingId || !decoded.exp || Date.now() > decoded.exp) {
      return { valid: false };
    }

    if (expectedBookingId && decoded.bookingId !== expectedBookingId) {
      return { valid: false };
    }

    return {
      valid: true,
      bookingId: decoded.bookingId,
      phone: decoded.phone,
    };
  } catch {
    return { valid: false };
  }
}

export function buildSlotKey(
  doctorId: string,
  date: string,
  time: string
): string {
  const cleanTime = time.replace(/[^a-zA-Z0-9]/g, "-").toLowerCase();
  return `${doctorId}_${date}_${cleanTime}`;
}
