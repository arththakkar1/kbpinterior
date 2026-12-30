import { APP_API } from "@/lib/app-api";
const CHUNK_SIZE = 750 * 1024; // 750 KB — safely below proxy/nginx 413 limits

export interface UploadResult {
  url: string;
  filename: string;
  size: number;
  type: string;
}

async function parseResponseJson<T>(res: Response): Promise<T> {
  const raw = await res.text();
  let parsed: (T & { error?: string }) | null = null;

  if (raw) {
    try {
      parsed = JSON.parse(raw) as T & { error?: string };
    } catch {
      const snippet = raw.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim().slice(0, 140);
      if (res.status === 413) {
        throw new Error("File chunk rejected by server (413 Request Entity Too Large).");
      }
      throw new Error(
        snippet
          ? `Server error (${res.status}): ${snippet}`
          : `Server returned an unexpected response (${res.status}).`
      );
    }
  }

  if (!res.ok) {
    throw new Error(parsed?.error || `Upload failed (${res.status}).`);
  }

  if (!parsed) {
    throw new Error("Server returned an empty response.");
  }

  return parsed;
}

function makeUploadId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

export async function uploadMediaFile(
  file: File,
  kind: "image" | "audio",
  onProgress?: (percent: number) => void
): Promise<UploadResult> {
  const endpoint = kind === "audio" ? `${APP_API}/audio` : `${APP_API}/images`;
  const fieldName = kind === "audio" ? "audio" : "image";

  // Small files: upload in a single request
  if (file.size <= CHUNK_SIZE) {
    onProgress?.(20);
    const formData = new FormData();
    formData.append(fieldName, file);
    formData.append("originalName", file.name);

    const res = await fetch(endpoint, {
      method: "POST",
      body: formData,
    });
    const result = await parseResponseJson<UploadResult>(res);
    onProgress?.(100);
    return result;
  }

  // Large files: chunked upload to bypass Hostinger / nginx / proxy 413 limits
  const totalChunks = Math.ceil(file.size / CHUNK_SIZE);
  const uploadId = makeUploadId();
  let lastResult: (UploadResult & { ok?: boolean; done?: boolean }) | null = null;

  for (let chunkIndex = 0; chunkIndex < totalChunks; chunkIndex++) {
    const start = chunkIndex * CHUNK_SIZE;
    const end = Math.min(file.size, start + CHUNK_SIZE);
    const chunkBlob = file.slice(start, end, file.type || "application/octet-stream");

    const formData = new FormData();
    formData.append(fieldName, chunkBlob, file.name);
    formData.append("uploadId", uploadId);
    formData.append("chunkIndex", String(chunkIndex));
    formData.append("totalChunks", String(totalChunks));
    formData.append("mimeType", file.type);
    formData.append("originalName", file.name);
    formData.append("originalSize", String(file.size));

    const res = await fetch(endpoint, {
      method: "POST",
      body: formData,
    });

    lastResult = await parseResponseJson<UploadResult & { ok?: boolean; done?: boolean }>(res);
    onProgress?.(Math.round(((chunkIndex + 1) / totalChunks) * 100));
  }

  if (!lastResult?.url) {
    throw new Error("Upload completed without returning a file URL.");
  }

  return lastResult;
}
