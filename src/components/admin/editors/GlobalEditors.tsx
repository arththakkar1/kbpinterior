"use client";

import { APP_API } from "@/lib/app-api";
import { mediaUsage } from "@/lib/media-usage";
import { useEffect, useMemo, useState, type DragEvent } from "react";
import { Check, Copy, RefreshCw, Upload } from "lucide-react";
import type { FooterContactCmsData, SongCmsData } from "@/lib/cms-defaults";
import { uploadMediaFile } from "@/lib/upload-media";
import { useAdmin } from "../AdminContext";
import {
  Field,
  LocationsListEditor,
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
        description="Phone, email and hours are shared across the website. Edit them here once."
      >
        <Field
          label="Studio Name"
          value={data.studioName || ""}
          onChange={(v) => onChange({ ...data, studioName: v })}
        />
        <TextArea
          label="Office Address (Fallback)"
          value={data.address || ""}
          onChange={(v) => onChange({ ...data, address: v })}
        />
        <Field
          label="Office Google Maps URL (Fallback)"
          type="url"
          placeholder="https://maps.google.com/..."
          value={data.addressMapUrl || ""}
          onChange={(v) => onChange({ ...data, addressMapUrl: v })}
        />
        <Field
          label="Manufacturing Units Line (Fallback)"
          value={data.workshopsLine || ""}
          onChange={(v) => onChange({ ...data, workshopsLine: v })}
        />
        <div className="border-t border-zinc-800/80 pt-4">
          <LocationsListEditor
            title="Footer Locations & Map Links"
            items={data.locations || []}
            onChange={(locations) => onChange({ ...data, locations })}
          />
        </div>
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

      <SectionCard
        title="Social Media Icons & Copyright"
        description="Leave any URL blank to hide its icon in the footer."
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field
            label="Instagram URL"
            type="url"
            placeholder="https://www.instagram.com/..."
            value={data.instagramUrl || ""}
            onChange={(v) => onChange({ ...data, instagramUrl: v })}
          />
          <Field
            label="LinkedIn URL"
            type="url"
            placeholder="https://www.linkedin.com/..."
            value={data.linkedinUrl || ""}
            onChange={(v) => onChange({ ...data, linkedinUrl: v })}
          />
          <Field
            label="Facebook URL"
            type="url"
            placeholder="https://www.facebook.com/..."
            value={data.facebookUrl || ""}
            onChange={(v) => onChange({ ...data, facebookUrl: v })}
          />
          <Field
            label="YouTube URL"
            type="url"
            placeholder="https://www.youtube.com/..."
            value={data.youtubeUrl || ""}
            onChange={(v) => onChange({ ...data, youtubeUrl: v })}
          />
          <Field
            label="X (Twitter) URL"
            type="url"
            placeholder="https://x.com/..."
            value={data.xUrl || ""}
            onChange={(v) => onChange({ ...data, xUrl: v })}
          />
          <Field
            label="Pinterest URL"
            type="url"
            placeholder="https://www.pinterest.com/..."
            value={data.pinterestUrl || ""}
            onChange={(v) => onChange({ ...data, pinterestUrl: v })}
          />
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" checked={data.usePhoneForWhatsApp !== false}
                onChange={(e) => onChange({ ...data, usePhoneForWhatsApp: e.target.checked })} />
              Use company phone for WhatsApp
            </label>
            {data.usePhoneForWhatsApp === false && (
              <Field label="Separate WhatsApp URL" type="url"
                hint="Leave blank to hide WhatsApp."
                value={data.whatsappUrl || ""}
                onChange={(v) => onChange({ ...data, whatsappUrl: v })} />
            )}
          </div>
          <Field
            label="Copyright Text"
            value={data.copyright || ""}
            onChange={(v) => onChange({ ...data, copyright: v })}
          />
        </div>
      </SectionCard>
    </div>
  );
}

interface MediaFile {
  id: string;
  usedBy: string[] | null;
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
  const { authenticated, sections } = useAdmin();
  const [files, setFiles] = useState<MediaFile[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadLabel, setUploadLabel] = useState("");
  const [dragging, setDragging] = useState(false);
  const [copiedUrl, setCopiedUrl] = useState<string | null>(null);

  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");
  const [deleting, setDeleting] = useState("");
  const draftUsage = useMemo(() => mediaUsage(sections), [sections]);
  const library = useMemo(() => {
    const counts = new Map<string, number>();
    for (const file of files) {
      const name = file.filename.toLowerCase();
      counts.set(name, (counts.get(name) ?? 0) + 1);
    }
    return files.map(file => {
      const locations = new Set([...(file.usedBy ?? []), ...(draftUsage.get(file.id) ?? [])]);
      const repeated = (counts.get(file.filename.toLowerCase()) ?? 0) > 1;
      const status = locations.size ? "used" : file.id && file.usedBy ? "unused" : "unknown";
      return { file, locations: [...locations], repeated, status };
    });
  }, [files, draftUsage]);
  const results = library.filter(({ file, locations, repeated, status }) =>
    (filter === "all" || filter === status || (filter === "repeated" && repeated)) &&
    [file.filename, file.id, ...locations.map(key => key.replaceAll("_", " "))].join(" ").toLowerCase().includes(query.trim().toLowerCase())
  );

  const loadFiles = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${APP_API}/images`, { cache: "no-store" });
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

  const uploadFiles = async (fileList: File[]) => {
    const images = fileList.filter((f) => f.type.startsWith("image/"));
    if (images.length === 0) {
      onNotify("Please select or drop image files (JPG, PNG, WEBP, GIF, SVG)", true);
      return;
    }
    setUploading(true);
    setUploadProgress(0);
    let uploadedCount = 0;
    try {
      for (let i = 0; i < images.length; i++) {
        const file = images[i];
        setUploadLabel(
          images.length > 1 ? `${i + 1}/${images.length}` : ""
        );
        await uploadMediaFile(file, "image", setUploadProgress);
        uploadedCount++;
      }
      onNotify(
        uploadedCount > 1
          ? `Uploaded ${uploadedCount} images to PocketBase storage`
          : "Image uploaded to PocketBase storage"
      );
      await loadFiles();
    } catch (err) {
      onNotify(err instanceof Error ? err.message : "Upload failed", true);
      if (uploadedCount > 0) await loadFiles();
    } finally {
      setUploading(false);
      setUploadProgress(0);
      setUploadLabel("");
    }
  };

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const picked = e.target.files ? Array.from(e.target.files) : [];
    e.target.value = "";
    if (picked.length > 0) await uploadFiles(picked);
  };

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (!uploading) setDragging(true);
  };

  const handleDragLeave = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
      setDragging(false);
    }
  };

  const handleDrop = async (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setDragging(false);
    if (uploading) return;
    const dropped = e.dataTransfer.files ? Array.from(e.dataTransfer.files) : [];
    if (dropped.length > 0) await uploadFiles(dropped);
  };

  const handleDelete = async (file: MediaFile) => {
    if (deleting || !file.id || !file.usedBy || file.usedBy.length || draftUsage.has(file.id)) return;
    if (!window.confirm(`Permanently delete "${file.filename}" (ID ${file.id})? This cannot be undone.`)) return;
    setDeleting(file.id);
    try {
      const res = await fetch(`${APP_API}/images/${encodeURIComponent(file.id)}`, { method: "DELETE" });
      if (!res.ok) {
        const body = await res.json();
        onNotify(body.error || "Deletion failed", true);
        await loadFiles();
        return;
      }
      setFiles(prev => prev.filter(item => item.id !== file.id));
      onNotify("Deleted image");
    } catch {
      onNotify("Could not confirm deletion. Refresh the library.", true);
    } finally {
      setDeleting("");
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
                ? `Uploading ${uploadLabel ? `${uploadLabel} ` : ""}(${uploadProgress}%)...`
                : "Uploading..."
              : "Upload Images"}
            <input
              type="file"
              multiple
              accept="image/jpeg,image/png,image/webp,image/gif,image/svg+xml"
              onChange={handleUpload}
              disabled={uploading}
              className="hidden"
            />
          </label>
        </div>
      }
    >
      <div
        onDragEnter={handleDragOver}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={(e) => void handleDrop(e)}
        className={`flex flex-col items-center justify-center rounded-xl border border-dashed px-6 py-7 text-center transition ${
          dragging
            ? "border-zinc-300 bg-zinc-800/60"
            : "border-zinc-700/80 bg-zinc-950/40"
        }`}
      >
        <Upload className="h-5 w-5 text-zinc-400" />
        <p className="mt-2 text-xs font-medium text-zinc-200">
          {uploading
            ? `Uploading ${uploadLabel ? `${uploadLabel} ` : ""}${uploadProgress > 0 ? `(${uploadProgress}%)` : ""}...`
            : dragging
              ? "Drop photos here to upload"
              : "Drag & drop one or more photos here"}
        </p>
        <p className="mt-1 text-[11px] text-zinc-500">
          Supports JPG, PNG, WEBP, GIF, and SVG — uploads directly to PocketBase
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-3 text-sm">
        <input type="search" aria-label="Search media" placeholder="Search filename, ID or section"
          className="min-w-0 flex-1 rounded-lg border border-zinc-700 bg-zinc-950 p-2"
          value={query} onChange={event => setQuery(event.target.value)} />
        <select aria-label="Filter media" value={filter} onChange={event => setFilter(event.target.value)}
          className="rounded-lg border border-zinc-700 bg-zinc-950 p-2">
          <option value="all">All images</option>
          <option value="used">In use</option>
          <option value="unused">Unused</option>
          <option value="repeated">Repeated filenames</option>
          <option value="unknown">Usage unknown</option>
        </select>
        <span role="status">{results.length} of {files.length}</span>
      </div>
      {loading ? (
        <p className="py-10 text-center text-xs text-zinc-400">
          Loading uploaded media...
        </p>
      ) : files.length === 0 ? (
        <p className="rounded-lg border border-dashed border-zinc-800 py-12 text-center text-xs text-zinc-500">
          No images uploaded yet. Upload your first image above or from any
          section editor.
        </p>
      ) : !results.length ? (
        <p>No images match the current search and filter.</p>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {results.map(({ file, locations, status, repeated }) => (
            <div
              key={file.id || file.url}
              className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950"
            >
              <img
                src={file.url}
                loading="lazy"
                alt={file.filename}
                className="h-36 w-full object-cover"
              />
              <div className="space-y-2 p-3">
                <p className="break-all font-mono text-[11px] text-zinc-300">
                  {file.filename}
                </p>
                <p className="break-words text-xs text-zinc-300">
                  {repeated && <span className="text-amber-400">Repeated name · </span>}
                  ID {file.id}
                </p>
                <p className="text-xs text-zinc-300">
                  {status === "used" ? "In use · " + locations.join(", ").replaceAll("_", " ")
                    : status === "unused" ? "Unused" : "Usage unknown · deletion locked"}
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
                    <button type="button" disabled={status !== "unused" || !!deleting}
                      aria-label={`Delete ${file.filename} ${file.id}`}
                      className="p-1 text-xs text-red-400 disabled:cursor-not-allowed disabled:text-zinc-500"
                      onClick={() => void handleDelete(file)}>
                      {status !== "unused" ? "Locked" : deleting === file.id ? "Deleting…" : "Delete"}
                    </button>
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
