import { NextRequest, NextResponse } from "next/server";
import { getStaffSession } from "@/lib/staff-auth";
import { createAuthenticatedViewUrl } from "@/lib/cloudinary";

export async function GET(request: NextRequest) {
  const session = await getStaffSession(["admin", "receptionist", "dentist"]);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const publicId = searchParams.get("publicId");
  const resourceType =
    searchParams.get("resourceType") === "raw" ? "raw" : "image";
  const format = searchParams.get("format") || undefined;

  if (!publicId) {
    return NextResponse.json(
      { error: "publicId is required." },
      { status: 400 }
    );
  }

  try {
    const url = createAuthenticatedViewUrl({
      publicId,
      resourceType,
      format,
      ttlSeconds: 60,
    });
    return NextResponse.json({ url, expiresInSeconds: 60 });
  } catch (error) {
    if (
      error instanceof Error &&
      error.message === "CLOUDINARY_NOT_CONFIGURED"
    ) {
      return NextResponse.json(
        { error: "Cloudinary credentials are not configured." },
        { status: 503 }
      );
    }
    return NextResponse.json(
      { error: "Unable to generate signed view URL." },
      { status: 500 }
    );
  }
}
