import { NextRequest, NextResponse } from "next/server";
import { getAdminFirestore } from "@/lib/firebase-admin";
import { getStaffSession } from "@/lib/staff-auth";

export async function POST(request: NextRequest) {
  const session = await getStaffSession(["admin", "receptionist", "dentist"]);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { token } = (await request.json()) as { token?: string };
    if (!token) {
      return NextResponse.json(
        { error: "Missing FCM token." },
        { status: 400 }
      );
    }

    const db = getAdminFirestore();
    await db.collection("staffPushTokens").doc(session.uid).set(
      {
        uid: session.uid,
        email: session.email,
        role: session.role,
        token,
        updatedAt: Date.now(),
      },
      { merge: true }
    );

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[push-token] Error:", error);
    return NextResponse.json(
      { error: "Unable to register push token." },
      { status: 500 }
    );
  }
}
