import { NextRequest, NextResponse } from "next/server";
import { getStaffSession } from "@/lib/staff-auth";
import {
  ALLOWED_UPLOAD_MIME_TYPES,
  MAX_UPLOAD_BYTES,
  createSignedUploadParams,
  type CloudinaryFolder,
} from "@/lib/cloudinary";

export async function POST(request: NextRequest) {
  const session = await getStaffSession(["admin", "receptionist", "dentist"]);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await request.json()) as {
      folder?: string;
      mimeType?: string;
      fileSize?: number;
    };

    const folder = body.folder as CloudinaryFolder | undefined;
    if (
      folder !== "dentists-web/public" &&
      folder !== "dentists-web/private"
    ) {
      return NextResponse.json(
        { error: "Invalid Cloudinary folder." },
        { status: 400 }
      );
    }

    if (folder === "dentists-web/public" && session.role !== "admin") {
      return NextResponse.json(
        { error: "Only clinic admins may upload public website images." },
        { status: 403 }
      );
    }

    if (
      !body.mimeType ||
      !ALLOWED_UPLOAD_MIME_TYPES.includes(
        body.mimeType as (typeof ALLOWED_UPLOAD_MIME_TYPES)[number]
      )
    ) {
      return NextResponse.json(
        { error: "Unsupported file type. Allowed: JPEG, PNG, WebP, PDF." },
        { status: 400 }
      );
    }

    if (
      typeof body.fileSize !== "number" ||
      body.fileSize <= 0 ||
      body.fileSize > MAX_UPLOAD_BYTES
    ) {
      return NextResponse.json(
        { error: "File size must be between 1 byte and 10 MB." },
        { status: 400 }
      );
    }

    const signed = createSignedUploadParams({ folder });
    return NextResponse.json(signed);
  } catch (error) {
    if (
      error instanceof Error &&
      error.message === "CLOUDINARY_NOT_CONFIGURED"
    ) {
      return NextResponse.json(
        { error: "Cloudinary credentials are not configured on the server." },
        { status: 503 }
      );
    }
    console.error("[cloudinary/sign] Error:", error);
    return NextResponse.json(
      { error: "Unable to sign upload request." },
      { status: 500 }
    );
  }
}
