import { NextResponse } from "next/server";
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
  "audio/mpeg",
  "audio/mp3",
  "audio/wav",
  "audio/x-wav",
  "audio/wave",
  "audio/vnd.wave",
  "audio/ogg",
  "audio/mp4",
  "audio/x-m4a",
  "audio/aac",
]);

const extensions: Record<string, string> = {
  "audio/mpeg": ".mp3",
  "audio/mp3": ".mp3",
  "audio/wav": ".wav",
  "audio/x-wav": ".wav",
  "audio/wave": ".wav",
  "audio/vnd.wave": ".wav",
  "audio/ogg": ".ogg",
  "audio/mp4": ".m4a",
  "audio/x-m4a": ".m4a",
  "audio/aac": ".aac",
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
    const files = await listMediaFromPB("audio", token);
    return NextResponse.json({ files });
  } catch (error) {
    console.error("Audio list error:", error);
    return NextResponse.json(
      { error: "Failed to list uploaded audio files" },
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
    const file = formData.get("audio");

    if (!(file instanceof File)) {
      return NextResponse.json(
        { error: "No audio file was uploaded" },
        { status: 400 }
      );
    }

    const mimeType = String(formData.get("mimeType") || file.type || "");
    if (!allowedTypes.has(mimeType)) {
      return NextResponse.json(
        { error: "Only MP3, WAV, OGG, M4A and AAC audio files are allowed" },
        { status: 400 }
      );
    }

    const ext = extensions[mimeType] || ".mp3";
    const rawName = String(formData.get("originalName") || file.name || "");
    const safeBase = rawName
      .replace(/\.[^.]+$/, "")
      .replace(/[^a-zA-Z0-9-_]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 60);
    const storedFilename = `${safeBase || "audio"}${ext}`;

    const uploadId = formData.get("uploadId");
    const totalChunksRaw = formData.get("totalChunks");
    const chunkIndexRaw = formData.get("chunkIndex");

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
        "audio",
        token
      );
      return NextResponse.json({ ...uploaded, done: true });
    }

    const uploaded = await uploadMediaToPB(
      file,
      storedFilename,
      mimeType,
      "audio",
      token
    );
    return NextResponse.json(uploaded);
  } catch (error) {
    console.error("Audio upload error:", error);
    const message =
      error instanceof Error ? error.message : "Failed to upload audio";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
