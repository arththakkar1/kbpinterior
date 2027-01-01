import { readMediaReferences } from "@/lib/cms-history.server";
import { NextResponse } from "next/server";
import { mediaUsage } from "@/lib/media-usage";
import { cookies } from "next/headers";
import {
  ADMIN_COOKIE_NAME,
  assembleChunksFromPB,
  listMediaFromPB,
  saveChunkToPB,
  uploadMediaToPB,
  verifySuperuserToken,
} from "@/lib/pb";

const allowedTypes = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
  "image/svg+xml",
]);

const extensions: Record<string, string> = {
  "image/jpeg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp",
  "image/gif": ".gif",
  "image/svg+xml": ".svg",
};

const UPLOAD_ID_RE = /^[a-zA-Z0-9-]{8,64}$/;

async function getAdminToken(): Promise<string | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  if (!token) return null;
  const ok = await verifySuperuserToken(token);
  return ok ? token : null;
}

export async function GET() {
  const token = await getAdminToken();
  if (!token) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const files = await listMediaFromPB("image", token);
    const usage = await readMediaReferences(token).then(mediaUsage).catch(() => null);
    return NextResponse.json({ files: files.map(file => ({
      ...file, usedBy: usage ? Array.from(usage.get(file.id) ?? []) : null,
    })) });
  } catch (error) {
    console.error("Image list error:", error);
    return NextResponse.json(
      { error: "Failed to list uploaded images" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  const token = await getAdminToken();
  if (!token) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const formData = await request.formData();
    const file = formData.get("image");

    if (!(file instanceof File)) {
      return NextResponse.json(
        { error: "No image was uploaded" },
        { status: 400 }
      );
    }

    const mimeType = String(formData.get("mimeType") || file.type || "");
    if (!allowedTypes.has(mimeType)) {
      return NextResponse.json(
        { error: "Only JPG, PNG, WEBP, GIF and SVG images are allowed" },
        { status: 400 }
      );
    }

    const ext = extensions[mimeType] || ".webp";
    const rawName = String(formData.get("originalName") || file.name || "");
    const safeBase = rawName
      .replace(/\.[^.]+$/, "")
      .replace(/[^a-zA-Z0-9-_]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 60);
    const storedFilename = `${safeBase || "image"}${ext}`;

    const uploadId = formData.get("uploadId");
    const totalChunksRaw = formData.get("totalChunks");
    const chunkIndexRaw = formData.get("chunkIndex");

    // Chunked upload mode via PocketBase (works on Vercel serverless & Hostinger)
    if (
      typeof uploadId === "string" &&
      totalChunksRaw !== null &&
      chunkIndexRaw !== null
    ) {
      if (!UPLOAD_ID_RE.test(uploadId)) {
        return NextResponse.json(
          { error: "Invalid upload session ID" },
          { status: 400 }
        );
      }

      const totalChunks = Number(totalChunksRaw);
      const chunkIndex = Number(chunkIndexRaw);
      if (
        !Number.isInteger(totalChunks) ||
        !Number.isInteger(chunkIndex) ||
        totalChunks < 1 ||
        chunkIndex < 0 ||
        chunkIndex >= totalChunks
      ) {
        return NextResponse.json(
          { error: "Invalid chunk parameters" },
          { status: 400 }
        );
      }

      await saveChunkToPB(uploadId, chunkIndex, file, token);

      if (chunkIndex < totalChunks - 1) {
        return NextResponse.json({
          ok: true,
          done: false,
          chunkIndex,
          totalChunks,
        });
      }

      const uploaded = await assembleChunksFromPB(
        uploadId,
        totalChunks,
        storedFilename,
        mimeType,
        "image",
        token
      );
      return NextResponse.json({ ...uploaded, done: true });
    }

    // Standard single-request upload straight to PocketBase
    const uploaded = await uploadMediaToPB(
      file,
      storedFilename,
      mimeType,
      "image",
      token
    );
    return NextResponse.json(uploaded);
  } catch (error) {
    console.error("Image upload error:", error);
    const message =
      error instanceof Error ? error.message : "Failed to upload image";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
