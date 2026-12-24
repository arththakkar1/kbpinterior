import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { createWriteStream } from "fs";
import { mkdir, readFile, rm, stat, writeFile } from "fs/promises";
import path from "path";
import { randomUUID } from "crypto";
import { ADMIN_COOKIE_NAME, verifySuperuserToken } from "@/lib/pb";

const allowedTypes = new Set([
  "audio/mpeg",
  "audio/mp3",
  "audio/wav",
  "audio/ogg",
  "audio/mp4",
  "audio/aac",
]);

const extensions: Record<string, string> = {
  "audio/mpeg": ".mp3",
  "audio/mp3": ".mp3",
  "audio/wav": ".wav",
  "audio/ogg": ".ogg",
  "audio/mp4": ".m4a",
  "audio/aac": ".aac",
};

const UPLOAD_ID_RE = /^[a-zA-Z0-9-]{8,64}$/;

async function assembleChunks(
  chunkDir: string,
  totalChunks: number,
  targetPath: string
) {
  await new Promise<void>((resolve, reject) => {
    const out = createWriteStream(targetPath);
    out.on("error", reject);

    (async () => {
      try {
        for (let i = 0; i < totalChunks; i++) {
          const chunkPath = path.join(chunkDir, `${i}`);
          const chunk = await readFile(chunkPath);
          if (!out.write(chunk)) {
            await new Promise<void>((r) => out.once("drain", () => r()));
          }
        }
        out.end(() => resolve());
      } catch (err) {
        out.destroy();
        reject(err);
      }
    })();
  });
}

export async function POST(request: Request) {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  if (!token || !(await verifySuperuserToken(token))) {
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

    const uploadDirectory =
      process.env.UPLOAD_DIR || path.join(process.cwd(), "uploads");
    await mkdir(uploadDirectory, { recursive: true });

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

      const chunkDir = path.join(uploadDirectory, ".chunks", uploadId);
      await mkdir(chunkDir, { recursive: true });
      const buffer = Buffer.from(await file.arrayBuffer());
      await writeFile(path.join(chunkDir, `${chunkIndex}`), buffer);

      if (chunkIndex < totalChunks - 1) {
        return NextResponse.json({
          ok: true,
          done: false,
          chunkIndex,
          totalChunks,
        });
      }

      const ext = extensions[mimeType] || ".mp3";
      const storedName = `audio-${randomUUID()}${ext}`;
      const targetPath = path.join(uploadDirectory, storedName);

      try {
        await assembleChunks(chunkDir, totalChunks, targetPath);
      } finally {
        await rm(chunkDir, { recursive: true, force: true });
      }

      const info = await stat(targetPath);
      return NextResponse.json({
        url: `/api/audio/${storedName}`,
        filename: storedName,
        size: info.size,
        type: mimeType,
        done: true,
      });
    }

    const ext = extensions[mimeType] || ".mp3";
    const storedName = `audio-${randomUUID()}${ext}`;
    const targetPath = path.join(uploadDirectory, storedName);

    const buffer = Buffer.from(await file.arrayBuffer());
    await writeFile(targetPath, buffer);

    return NextResponse.json({
      url: `/api/audio/${storedName}`,
      filename: storedName,
      size: file.size,
      type: mimeType,
    });
  } catch (error) {
    console.error("Audio upload error:", error);
    return NextResponse.json(
      { error: "Failed to upload audio" },
      { status: 500 }
    );
  }
}
