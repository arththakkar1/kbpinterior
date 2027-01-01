import { readMediaReferences } from "@/lib/cms-history.server";
import { NextResponse } from "next/server";
import { mediaUsage } from "@/lib/media-usage";
import { cookies } from "next/headers";
import { readFile } from "fs/promises";
import path from "path";
import {
  ADMIN_COOKIE_NAME,
  deleteMediaFromPB,
  listMediaFromPB,
  verifySuperuserToken,
} from "@/lib/pb";

const MIME_TYPES: Record<string, string> = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".svg": "image/svg+xml",
};

function getUploadDir() {
  return process.env.UPLOAD_DIR || path.join(process.cwd(), "uploads");
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ filename: string }> }
) {
  try {
    const { filename } = await params;
    const safeName = path.basename(filename);
    if (!safeName || safeName !== filename) {
      return NextResponse.json({ error: "Invalid filename" }, { status: 400 });
    }

    const filePath = path.join(/*turbopackIgnore: true*/ getUploadDir(), safeName);
    const data = await readFile(/*turbopackIgnore: true*/ filePath);
    const ext = path.extname(safeName).toLowerCase();
    const contentType = MIME_TYPES[ext] || "application/octet-stream";

    return new NextResponse(data, {
      status: 200,
      headers: {
        "Content-Type": contentType,
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  } catch {
    return NextResponse.json({ error: "Image not found" }, { status: 404 });
  }
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ filename: string }> }
) {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  if (!token || !(await verifySuperuserToken(token))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { filename } = await params;
    // Filenames are display labels and can repeat. Only delete verified image IDs.
    if (!/^[a-zA-Z0-9]{15}$/.test(filename)) {
      return NextResponse.json({ error: "An image record ID is required" }, { status: 400 });
    }
    const files = await listMediaFromPB("image", token);
    if (!files.some(file => file.id === filename)) {
      return NextResponse.json({ error: "Image not found" }, { status: 404 });
    }
    const usage = mediaUsage(await readMediaReferences(token));
    if (usage.has(filename)) {
      return NextResponse.json({ error: "This image is still used by saved content. Replace it first." }, { status: 409 });
    }
    if (!await deleteMediaFromPB(filename, token)) {
      return NextResponse.json({ error: "Image deletion failed" }, { status: 502 });
    }
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Could not verify image usage or complete deletion. Refresh the library." }, { status: 503 });
  }
}
