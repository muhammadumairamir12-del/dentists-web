import { NextRequest, NextResponse } from "next/server";
import { getAdminFirestore } from "@/lib/firebase-admin";
import { getStaffSession } from "@/lib/staff-auth";

export async function GET() {
  const session = await getStaffSession(["admin", "receptionist", "dentist"]);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const db = getAdminFirestore();
    const snap = await db
      .collection("notifications")
      .orderBy("createdAt", "desc")
      .limit(25)
      .get();

    const notifications = snap.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));
    return NextResponse.json({ notifications });
  } catch {
    return NextResponse.json({ notifications: [] });
  }
}

export async function PATCH(request: NextRequest) {
  const session = await getStaffSession(["admin", "receptionist", "dentist"]);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id, markAll } = (await request.json()) as {
      id?: string;
      markAll?: boolean;
    };
    const db = getAdminFirestore();

    if (markAll) {
      const unread = await db
        .collection("notifications")
        .where("read", "==", false)
        .limit(50)
        .get();
      const batch = db.batch();
      unread.docs.forEach((doc) => batch.update(doc.ref, { read: true }));
      await batch.commit();
      return NextResponse.json({ ok: true });
    }

    if (id) {
      await db.collection("notifications").doc(id).update({ read: true });
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: "Unable to update notifications." },
      { status: 500 }
    );
  }
}
