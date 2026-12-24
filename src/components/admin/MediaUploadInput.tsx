"use client";

import { useState, type ChangeEvent } from "react";

interface MediaUploadInputProps {
  label: string;
  value: string;
  onChange: (url: string) => void;
  accept?: string;
  type?: "image" | "audio";
}

export function MediaUploadInput({
  label,
  value,
  onChange,
  accept,
  type = "image",
}: MediaUploadInputProps) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  const handleFile = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setError("");

    try {
      const formData = new FormData();
      formData.append(type === "audio" ? "audio" : "image", file);

      const res = await fetch(type === "audio" ? "/api/audio" : "/api/images", {
        method: "POST",
        body: formData,
      });

      const json = (await res.json()) as { url?: string; error?: string };
      if (!res.ok || !json.url) {
        throw new Error(json.error || "Upload failed");
      }

      onChange(json.url);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  return (
    <div className="space-y-2">
      <label className="block text-xs font-medium uppercase tracking-wider text-neutral-400">
        {label}
      </label>
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={
            type === "audio" ? "/api/audio/..." : "/api/images/..."
          }
          className="w-full rounded-lg border border-neutral-800 bg-neutral-900 px-3 py-2 text-sm text-neutral-100 focus:border-neutral-500 focus:outline-none"
        />
        <label className="inline-flex shrink-0 cursor-pointer items-center justify-center rounded-lg border border-neutral-700 bg-neutral-800 px-3 py-2 text-xs font-medium text-neutral-100 hover:bg-neutral-700">
          {uploading ? "Uploading..." : `Upload ${type === "audio" ? "Audio" : "Image"}`}
          <input
            type="file"
            accept={
              accept ||
              (type === "audio"
                ? "audio/mpeg,audio/mp3,audio/wav,audio/ogg,audio/mp4"
                : "image/jpeg,image/png,image/webp,image/gif,image/svg+xml")
            }
            onChange={handleFile}
            disabled={uploading}
            className="hidden"
          />
        </label>
      </div>
      {error ? <p className="text-xs text-red-400">{error}</p> : null}
      {type === "image" && value ? (
        <div className="mt-1 overflow-hidden rounded-lg border border-neutral-800 bg-neutral-950 p-1 w-fit">
          <img
            src={value}
            alt={label}
            className="h-20 w-32 object-cover rounded"
          />
        </div>
      ) : null}
      {type === "audio" && value ? (
        <audio controls src={value} className="mt-1 h-8 w-full max-w-md" />
      ) : null}
    </div>
  );
}
