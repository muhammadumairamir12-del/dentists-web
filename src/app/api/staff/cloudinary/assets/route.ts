import { NextRequest, NextResponse } from "next/server";
import { getAdminFirestore } from "@/lib/firebase-admin";
import { getStaffSession } from "@/lib/staff-auth";

export async function GET(request: NextRequest) {
  const session = await getStaffSession(["admin", "receptionist", "dentist"]);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const patientId = searchParams.get("patientId");

  try {
    const db = getAdminFirestore();
    let query: FirebaseFirestore.Query = db
      .collection("cloudinaryAssets")
      .orderBy("createdAt", "desc")
      .limit(50);

    if (patientId) {
      query = db
        .collection("cloudinaryAssets")
        .where("patientId", "==", patientId)
        .limit(50);
    }

    const snap = await query.get();
    const assets = snap.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
    return NextResponse.json({ assets });
  } catch (error) {
    console.error("[cloudinary/assets GET] Error:", error);
    return NextResponse.json({ assets: [] });
  }
}

export async function POST(request: NextRequest) {
  const session = await getStaffSession(["admin", "receptionist", "dentist"]);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await request.json()) as {
      publicId?: string;
      folder?: string;
      deliveryType?: "upload" | "authenticated";
      resourceType?: "image" | "raw";
      format?: string;
      bytes?: number;
      label?: string;
      patientId?: string;
    };

    if (!body.publicId || !body.folder) {
      return NextResponse.json(
        { error: "publicId and folder are required." },
        { status: 400 }
      );
    }

    const db = getAdminFirestore();
    const record = {
      publicId: body.publicId,
      folder: body.folder,
      deliveryType:
        body.folder === "dentists-web/private" ? "authenticated" : "upload",
      resourceType: body.resourceType || "image",
      format: body.format || "",
      bytes: body.bytes || 0,
      label: (body.label || body.publicId).slice(0, 120),
      patientId: body.patientId || null,
      uploadedBy: session.email,
      uploadedByRole: session.role,
      createdAt: Date.now(),
    };

    const ref = await db.collection("cloudinaryAssets").add(record);
    return NextResponse.json({ id: ref.id, ...record });
  } catch (error) {
    console.error("[cloudinary/assets POST] Error:", error);
    return NextResponse.json(
      { error: "Unable to save asset metadata." },
      { status: 500 }
    );
  }
}
