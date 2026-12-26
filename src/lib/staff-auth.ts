import { cookies, headers } from "next/headers";
import { getAdminAuth } from "@/lib/firebase-admin";

export type StaffRole = "admin" | "receptionist" | "dentist";

export const STAFF_SESSION_COOKIE = "bn_staff_session";
export const VALID_STAFF_ROLES: StaffRole[] = ["admin", "receptionist", "dentist"];

export interface StaffSession {
  uid: string;
  email: string;
  name: string;
  role: StaffRole;
}

function parseRole(raw: unknown): StaffRole | null {
  if (raw === "admin" || raw === "receptionist" || raw === "dentist") {
    return raw;
  }
  return null;
}

/**
 * Verifies the staff Firebase session cookie or Authorization Bearer ID token
 * on the server and enforces custom-claim role membership.
 */
export async function getStaffSession(
  allowedRoles?: StaffRole[]
): Promise<StaffSession | null> {
  try {
    const auth = getAdminAuth();
    const headerStore = await headers();
    const authHeader = headerStore.get("authorization");

    let decoded;
    if (authHeader?.startsWith("Bearer ")) {
      const idToken = authHeader.slice("Bearer ".length).trim();
      decoded = await auth.verifyIdToken(idToken, true);
    } else {
      const cookieStore = await cookies();
      const sessionCookie = cookieStore.get(STAFF_SESSION_COOKIE)?.value;
      if (!sessionCookie) return null;
      decoded = await auth.verifySessionCookie(sessionCookie, true);
    }

    const role = parseRole(decoded.role);
    if (!role) return null;

    if (allowedRoles && !allowedRoles.includes(role)) {
      return null;
    }

    return {
      uid: decoded.uid,
      email: decoded.email || "",
      name: (decoded.name as string) || decoded.email || "Clinic Staff",
      role,
    };
  } catch {
    return null;
  }
}

export function getPortalHomeForRole(role: StaffRole): string {
  switch (role) {
    case "admin":
      return "/admin";
    case "receptionist":
      return "/receptionist";
    case "dentist":
      return "/dentist/schedule";
  }
}
