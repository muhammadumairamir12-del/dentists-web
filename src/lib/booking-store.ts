export interface BookingDraft {
  serviceId: string;
  doctorId: string;
  date: string;
  time: string;
  patientType: "new" | "returning";
  patientName: string;
  dob: string;
  phone: string;
  email: string;
  note: string;
  consent: boolean;
  otpId?: string;
  devPreviewCode?: string;
}

export interface VerifiedBookingRecord {
  bookingId: string;
  serviceId: string;
  serviceTitle: string;
  duration: string;
  priceLabel: string;
  doctorId: string;
  doctorName: string;
  date: string;
  time: string;
  patientType: "new" | "returning";
  patientName: string;
  dob: string;
  phone: string;
  email: string;
  note: string;
  status: string;
}

export interface VerifiedBookingSession {
  booking: VerifiedBookingRecord;
  accessToken: string;
}

const DRAFT_KEY = "brightnest_booking_draft_v1";
const VERIFIED_KEY = "brightnest_verified_booking_v1";

export const DEFAULT_BOOKING_DRAFT: BookingDraft = {
  serviceId: "new-patient-exam",
  doctorId: "any",
  date: "2027-01-12",
  time: "10:00 AM",
  patientType: "new",
  patientName: "",
  dob: "",
  phone: "",
  email: "",
  note: "",
  consent: false,
};

export function loadBookingDraft(): BookingDraft {
  if (typeof window === "undefined") return DEFAULT_BOOKING_DRAFT;
  try {
    const raw = window.sessionStorage.getItem(DRAFT_KEY);
    if (!raw) return DEFAULT_BOOKING_DRAFT;
    return { ...DEFAULT_BOOKING_DRAFT, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_BOOKING_DRAFT;
  }
}

export function saveBookingDraft(patch: Partial<BookingDraft>): BookingDraft {
  const next = { ...loadBookingDraft(), ...patch };
  if (typeof window !== "undefined") {
    window.sessionStorage.setItem(DRAFT_KEY, JSON.stringify(next));
  }
  return next;
}

export function clearBookingDraft(): void {
  if (typeof window !== "undefined") {
    window.sessionStorage.removeItem(DRAFT_KEY);
  }
}

export function saveVerifiedBookingSession(
  session: VerifiedBookingSession
): void {
  if (typeof window !== "undefined") {
    window.sessionStorage.setItem(VERIFIED_KEY, JSON.stringify(session));
  }
}

export function loadVerifiedBookingSession(): VerifiedBookingSession | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.sessionStorage.getItem(VERIFIED_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as VerifiedBookingSession;
  } catch {
    return null;
  }
}
