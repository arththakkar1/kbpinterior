import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { mkdir, readdir, stat, writeFile } from "fs/promises";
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

function getUploadDir() {
  return process.env.UPLOAD_DIR || path.join(process.cwd(), "uploads");
}

async function requireAdmin() {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  if (!token) return false;
  return verifySuperuserToken(token);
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

    if (!allowedTypes.has(file.type)) {
      return NextResponse.json(
        { error: "Only JPG, PNG, WEBP, GIF and SVG images are allowed" },
        { status: 400 }
      );
    }

    const maxSize = 5 * 1024 * 1024;
    if (file.size > maxSize) {
      return NextResponse.json(
        { error: "The maximum image size is 5 MB" },
        { status: 400 }
      );
    }

    const uploadDirectory = getUploadDir();
    await mkdir(uploadDirectory, { recursive: true });

    const ext = extensions[file.type] || ".webp";
    const storedName = `${randomUUID()}${ext}`;
    const targetPath = path.join(uploadDirectory, storedName);

    const buffer = Buffer.from(await file.arrayBuffer());
    await writeFile(targetPath, buffer);

    return NextResponse.json({
      url: `/api/images/${storedName}`,
      filename: storedName,
      size: file.size,
      type: file.type,
    });
  } catch (error) {
    console.error("Image upload error:", error);
    return NextResponse.json(
      { error: "Failed to upload image" },
      { status: 500 }
    );
  }
}
