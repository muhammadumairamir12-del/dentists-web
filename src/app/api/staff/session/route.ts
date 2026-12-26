import { NextRequest, NextResponse } from "next/server";
import { getAdminAuth } from "@/lib/firebase-admin";
import {
  STAFF_SESSION_COOKIE,
  VALID_STAFF_ROLES,
  getPortalHomeForRole,
  type StaffRole,
} from "@/lib/staff-auth";

const FIVE_DAYS_MS = 5 * 24 * 60 * 60 * 1000;

export async function POST(request: NextRequest) {
  try {
    const { idToken } = (await request.json()) as { idToken?: string };
    if (!idToken) {
      return NextResponse.json(
        { error: "Missing Firebase ID token." },
        { status: 400 }
      );
    }

    const auth = getAdminAuth();
    const decoded = await auth.verifyIdToken(idToken, true);
    const role = decoded.role as StaffRole | undefined;

    if (!role || !VALID_STAFF_ROLES.includes(role)) {
      return NextResponse.json(
        {
          error:
            "This account does not have an authorized clinic role (admin, receptionist, or dentist).",
        },
        { status: 403 }
      );
    }

    const sessionCookie = await auth.createSessionCookie(idToken, {
      expiresIn: FIVE_DAYS_MS,
    });

    const response = NextResponse.json({
      uid: decoded.uid,
      email: decoded.email || "",
      role,
      redirectTo: getPortalHomeForRole(role),
    });

    response.cookies.set(STAFF_SESSION_COOKIE, sessionCookie, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: FIVE_DAYS_MS / 1000,
    });

    return response;
  } catch (error) {
    console.error("[staff/session] Error:", error);
    return NextResponse.json(
      { error: "Invalid or expired staff credentials." },
      { status: 401 }
    );
  }
}
