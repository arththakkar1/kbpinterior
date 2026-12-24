import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { createWriteStream } from "fs";
import { mkdir, readdir, readFile, rm, stat, writeFile } from "fs/promises";
import path from "path";
import { randomUUID } from "crypto";
import { ADMIN_COOKIE_NAME, verifySuperuserToken } from "@/lib/pb";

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

const imageExts = new Set([".jpg", ".jpeg", ".png", ".webp", ".gif", ".svg"]);
const UPLOAD_ID_RE = /^[a-zA-Z0-9-]{8,64}$/;

function getUploadDir() {
  return process.env.UPLOAD_DIR || path.join(process.cwd(), "uploads");
}

async function requireAdmin() {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  if (!token) return false;
  return verifySuperuserToken(token);
}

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

export async function GET() {
  if (!(await requireAdmin())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const uploadDirectory = getUploadDir();
    await mkdir(uploadDirectory, { recursive: true });
    const entries = await readdir(uploadDirectory);

    const files = await Promise.all(
      entries
        .filter((name) => imageExts.has(path.extname(name).toLowerCase()))
        .map(async (name) => {
          const info = await stat(path.join(uploadDirectory, name));
          return {
            filename: name,
            url: `/api/images/${name}`,
            size: info.size,
            modifiedAt: info.mtime.toISOString(),
          };
        })
    );

    files.sort((a, b) => b.modifiedAt.localeCompare(a.modifiedAt));
    return NextResponse.json({ files });
  } catch (error) {
    console.error("Image list error:", error);
    return NextResponse.json(
      { error: "Failed to list uploaded images" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  if (!(await requireAdmin())) {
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

    const uploadDirectory = getUploadDir();
    await mkdir(uploadDirectory, { recursive: true });

    const uploadId = formData.get("uploadId");
    const totalChunksRaw = formData.get("totalChunks");
    const chunkIndexRaw = formData.get("chunkIndex");

    // Chunked upload mode (for large files bypassing proxy 413 limits)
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

      const ext = extensions[mimeType] || ".webp";
      const storedName = `${randomUUID()}${ext}`;
      const targetPath = path.join(uploadDirectory, storedName);

      try {
        await assembleChunks(chunkDir, totalChunks, targetPath);
      } finally {
        await rm(chunkDir, { recursive: true, force: true });
      }

      const info = await stat(targetPath);
      return NextResponse.json({
        url: `/api/images/${storedName}`,
        filename: storedName,
        size: info.size,
        type: mimeType,
        done: true,
      });
    }

    // Standard single-request upload
    const ext = extensions[mimeType] || ".webp";
    const storedName = `${randomUUID()}${ext}`;
    const targetPath = path.join(uploadDirectory, storedName);

    const buffer = Buffer.from(await file.arrayBuffer());
    await writeFile(targetPath, buffer);

    return NextResponse.json({
      url: `/api/images/${storedName}`,
      filename: storedName,
      size: file.size,
      type: mimeType,
    });
  } catch (error) {
    console.error("Image upload error:", error);
    return NextResponse.json(
      { error: "Failed to upload image" },
      { status: 500 }
    );
  }
}
