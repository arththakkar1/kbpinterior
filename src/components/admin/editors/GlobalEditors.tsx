"use client";

import { useEffect, useState } from "react";
import { Check, Copy, RefreshCw, Upload } from "lucide-react";
import type { FooterContactCmsData, SongCmsData } from "@/lib/cms-defaults";
import { uploadMediaFile } from "@/lib/upload-media";
import { useAdmin } from "../AdminContext";
import {
  ConfirmDeleteButton,
  Field,
  MediaUploadInput,
  SectionCard,
  TextArea,
} from "../ui";

export function SongEditor({
  data,
  onChange,
}: {
  data: SongCmsData;
  onChange: (next: SongCmsData) => void;
}) {
  return (
    <SectionCard
      title="Background Audio Track"
      description="Plays subtly in the background across the site when unmuted."
    >
      <label className="flex cursor-pointer items-center justify-between rounded-lg border border-zinc-800 bg-zinc-950/60 p-4">
        <div>
          <span className="block text-sm font-medium text-zinc-100">
            Enable Background Song
          </span>
          <span className="text-xs text-zinc-400">
            Visitors can still toggle mute/unmute from the header control.
          </span>
        </div>
        <input
          type="checkbox"
          checked={Boolean(data.enabled)}
          onChange={(e) => onChange({ ...data, enabled: e.target.checked })}
          className="h-4 w-4 accent-white"
        />
      </label>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field
          label="Song Title"
          value={data.title || ""}
          onChange={(v) => onChange({ ...data, title: v })}
        />
        <Field
          label="Artist"
          value={data.artist || ""}
          onChange={(v) => onChange({ ...data, artist: v })}
        />
      </div>

      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          <label className="text-[11px] font-medium uppercase tracking-wider text-zinc-400">
            Default Volume
          </label>
          <span className="font-mono text-xs text-zinc-300">
            {Math.round((data.volume ?? 0.18) * 100)}%
          </span>
        </div>
        <input
          type="range"
          min={0}
          max={1}
          step={0.01}
          value={data.volume ?? 0.18}
          onChange={(e) =>
            onChange({ ...data, volume: Number(e.target.value) })
          }
          className="w-full accent-white"
        />
      </div>

      <MediaUploadInput
        label="Audio File (MP3 / WAV / OGG / M4A)"
        type="audio"
        value={data.src || ""}
        onChange={(v) => onChange({ ...data, src: v })}
      />
    </SectionCard>
  );
}

export function FooterContactEditor({
  data,
  onChange,
}: {
  data: FooterContactCmsData;
  onChange: (next: FooterContactCmsData) => void;
}) {
  return (
    <div className="space-y-6">
      <SectionCard
        title="Footer Brand Header"
        description="Headline and primary call-to-action displayed across the global footer."
      >
        <Field
          label="Brand Kicker"
          value={data.brandKicker || ""}
          onChange={(v) => onChange({ ...data, brandKicker: v })}
        />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field
            label="Tagline"
            value={data.tagline || ""}
            onChange={(v) => onChange({ ...data, tagline: v })}
          />
          <Field
            label="Primary CTA Button Label"
            value={data.ctaLabel || ""}
            onChange={(v) => onChange({ ...data, ctaLabel: v })}
          />
        </div>
      </SectionCard>

      <SectionCard
        title="Office, Workshops & Direct Contact"
        description="Shown in the footer Office & Workshops column and base bar."
      >
        <Field
          label="Studio Name"
          value={data.studioName || ""}
          onChange={(v) => onChange({ ...data, studioName: v })}
        />
        <TextArea
          label="Office Address"
          value={data.address || ""}
          onChange={(v) => onChange({ ...data, address: v })}
        />
        <Field
          label="Manufacturing Units Line"
          value={data.workshopsLine || ""}
          onChange={(v) => onChange({ ...data, workshopsLine: v })}
        />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field
            label="Phone Number"
            value={data.phone || ""}
            onChange={(v) => onChange({ ...data, phone: v })}
          />
          <Field
            label="Email Address"
            type="email"
            value={data.email || ""}
            onChange={(v) => onChange({ ...data, email: v })}
          />
        </div>
        <Field
          label="Visiting Hours"
          value={data.hours || ""}
          onChange={(v) => onChange({ ...data, hours: v })}
        />
      </SectionCard>

      <SectionCard title="Social & Copyright">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field
            label="Instagram URL"
            type="url"
            value={data.instagramUrl || ""}
            onChange={(v) => onChange({ ...data, instagramUrl: v })}
          />
          <Field
            label="LinkedIn URL"
            type="url"
            value={data.linkedinUrl || ""}
            onChange={(v) => onChange({ ...data, linkedinUrl: v })}
          />
        </div>
        <Field
          label="Copyright Text"
          value={data.copyright || ""}
          onChange={(v) => onChange({ ...data, copyright: v })}
        />
      </SectionCard>
    </div>
  );
}

interface MediaFile {
  id?: string;
  filename: string;
  url: string;
  size: number;
  modifiedAt: string;
}

export function MediaLibraryEditor({
  onNotify,
}: {
  onNotify: (msg: string, isError?: boolean) => void;
}) {
  const { authenticated } = useAdmin();
  const [files, setFiles] = useState<MediaFile[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [copiedUrl, setCopiedUrl] = useState<string | null>(null);

  const loadFiles = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/images", { cache: "no-store" });
      if (!res.ok) throw new Error("Failed to load images");
      const json = (await res.json()) as { files?: MediaFile[] };
      setFiles(json.files || []);
    } catch {
      onNotify("Could not load uploaded media", true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (authenticated !== true) return;
    void loadFiles();
  }, [authenticated]);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setUploadProgress(0);
    try {
      await uploadMediaFile(file, "image", setUploadProgress);
      onNotify("Image uploaded to PocketBase storage");
      await loadFiles();
    } catch (err) {
      onNotify(err instanceof Error ? err.message : "Upload failed", true);
    } finally {
      setUploading(false);
      setUploadProgress(0);
      e.target.value = "";
    }
  };

  const handleDelete = async (file: MediaFile) => {
    const target = file.id || file.filename;
    try {
      const res = await fetch(`/api/images/${encodeURIComponent(target)}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Delete failed");
      setFiles((prev) =>
        prev.filter((f) => (f.id || f.filename) !== target)
      );
      onNotify("Deleted image");
    } catch {
      onNotify("Failed to delete image", true);
    }
  };

  const handleCopy = (url: string) => {
    navigator.clipboard?.writeText(url).catch(() => {});
    setCopiedUrl(url);
    onNotify("Copied image URL");
    setTimeout(() => setCopiedUrl((c) => (c === url ? null : c)), 2000);
  };

  return (
    <SectionCard
      title="Uploaded Media Library"
      description="Images stored persistently in PocketBase (Hostinger) so uploads work on Vercel and survive deployments."
      action={
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => void loadFiles()}
            className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-1.5 text-xs text-zinc-200 hover:bg-zinc-700"
          >
            <RefreshCw className="h-3.5 w-3.5" /> Refresh
          </button>
          <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 text-xs font-medium text-zinc-950 hover:bg-zinc-200">
            <Upload className="h-3.5 w-3.5" />
            {uploading
              ? uploadProgress > 0
                ? `Uploading ${uploadProgress}%...`
                : "Uploading..."
              : "Upload Image"}
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp,image/gif,image/svg+xml"
              onChange={handleUpload}
              disabled={uploading}
              className="hidden"
            />
          </label>
        </div>
      }
    >
      {loading ? (
        <p className="py-10 text-center text-xs text-zinc-400">
          Loading uploaded media...
        </p>
      ) : files.length === 0 ? (
        <p className="rounded-lg border border-dashed border-zinc-800 py-12 text-center text-xs text-zinc-500">
          No images uploaded yet. Upload your first image above or from any
          section editor.
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {files.map((file) => (
            <div
              key={file.id || file.filename}
              className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950"
            >
              <img
                src={file.url}
                alt={file.filename}
                className="h-36 w-full object-cover"
              />
              <div className="space-y-2 p-3">
                <p className="truncate font-mono text-[11px] text-zinc-300">
                  {file.filename}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-[10px] text-zinc-500">
                    {file.size > 0
                      ? `${(file.size / 1024).toFixed(1)} KB`
                      : file.modifiedAt && !Number.isNaN(Date.parse(file.modifiedAt))
                        ? new Date(file.modifiedAt).toLocaleDateString()
                        : "PocketBase"}
                  </span>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => handleCopy(file.url)}
                      className="inline-flex items-center gap-1 rounded border border-zinc-800 px-2 py-1 text-[10px] text-zinc-300 hover:bg-zinc-800"
                    >
                      {copiedUrl === file.url ? (
                        <>
                          <Check className="h-3 w-3 text-emerald-400" /> Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" /> Copy URL
                        </>
                      )}
                    </button>
                    <ConfirmDeleteButton
                      onConfirm={() => void handleDelete(file)}
                    />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </SectionCard>
  );
}
