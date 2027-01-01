"use client";

import { useId, useEffect, useRef, useState, type ChangeEvent, type DragEvent, type ReactNode } from "react";
import { uploadMediaFile } from "@/lib/upload-media";
import type { LocationLinkItem } from "@/lib/cms-defaults";
import {
  MOBILE_ASPECT_OPTIONS,
  type MobileAspectRatio,
} from "@/lib/mobile-aspect";
import {
  ArrowDown,
  ArrowUp,
  ChevronDown,
  ChevronRight,
  Copy,
  Crop,
  Monitor,
  Music,
  Plus,
  Smartphone,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import { ImageCropModal, type AspectPresetId } from "./ImageCropModal";
import { useAdmin } from "./AdminContext";

export function SectionCard({
  title,
  description,
  action,
  children,
}: {
  title: string;
  description?: string;
  action?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-zinc-800/80 bg-zinc-900/45 p-5 shadow-[0_1px_0_0_rgba(255,255,255,0.03)_inset] sm:p-6">
      <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-sm font-semibold tracking-tight text-zinc-100">
            {title}
          </h3>
          {description ? (
            <p className="mt-1 text-xs leading-relaxed text-zinc-400">
              {description}
            </p>
          ) : null}
        </div>
        {action}
      </div>
      <div className="space-y-4">{children}</div>
    </div>
  );
}

export function AddButton({
  label,
  onClick,
  variant = "primary",
}: {
  label: string;
  onClick: () => void;
  variant?: "primary" | "secondary";
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={
        variant === "primary"
          ? "inline-flex items-center gap-1.5 rounded-lg bg-white px-3.5 py-2 text-xs font-semibold text-zinc-950 transition hover:bg-zinc-200 active:scale-[0.98]"
          : "inline-flex items-center gap-1.5 rounded-lg border border-zinc-700 bg-zinc-800/90 px-3 py-1.5 text-xs font-medium text-zinc-100 transition hover:bg-zinc-700 active:scale-[0.98]"
      }
    >
      <Plus className="h-3.5 w-3.5" />
      {label}
    </button>
  );
}

export function EmptyState({
  title,
  description,
  actionLabel,
  onAction,
}: {
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-zinc-800 bg-zinc-950/40 px-6 py-10 text-center">
      <p className="text-sm font-medium text-zinc-300">{title}</p>
      <p className="mt-1 max-w-sm text-xs text-zinc-500">{description}</p>
      {actionLabel && onAction ? (
        <div className="mt-4">
          <AddButton label={actionLabel} onClick={onAction} variant="secondary" />
        </div>
      ) : null}
    </div>
  );
}

export function ConfirmDeleteButton({
  onConfirm,
  label,
}: {
  onConfirm: () => void;
  label?: string;
}) {
  const [confirming, setConfirming] = useState(false);

  useEffect(() => {
    if (!confirming) return;
    const t = setTimeout(() => setConfirming(false), 3200);
    return () => clearTimeout(t);
  }, [confirming]);

  if (confirming) {
    return (
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          setConfirming(false);
          onConfirm();
        }}
        className="inline-flex items-center gap-1 rounded-md bg-red-600 px-2 py-1 text-[10px] font-semibold uppercase tracking-wide text-[#ffffff] transition hover:bg-red-500"
      >
        Confirm
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        setConfirming(true);
      }}
      title={label || "Delete"}
      className="inline-flex items-center gap-1 rounded-md p-1.5 text-zinc-400 transition hover:bg-red-500/15 hover:text-red-400"
    >
      <Trash2 className="h-3.5 w-3.5" />
    </button>
  );
}

export function CollapsibleItem({
  title,
  subtitle,
  badge,
  defaultOpen = false,
  open: controlledOpen,
  onOpenChange,
  itemId,
  onMoveUp,
  onMoveDown,
  onDuplicate,
  onDelete,
  previewImage,
  children,
}: {
  title: string;
  subtitle?: string;
  badge?: string;
  defaultOpen?: boolean;
  open?: boolean;
  onOpenChange?: (next: boolean) => void;
  itemId?: string;
  onMoveUp?: () => void;
  onMoveDown?: () => void;
  onDuplicate?: () => void;
  onDelete?: () => void;
  previewImage?: string;
  children: ReactNode;
}) {
  const [internalOpen, setInternalOpen] = useState(defaultOpen);
  const open = controlledOpen !== undefined ? controlledOpen : internalOpen;
  const setOpen = (next: boolean) => {
    if (controlledOpen === undefined) setInternalOpen(next);
    onOpenChange?.(next);
  };

  return (
    <div
      id={itemId}
      className={`overflow-hidden rounded-xl border transition-colors ${
        open
          ? "border-zinc-700 bg-zinc-900/75"
          : "border-zinc-800/90 bg-zinc-900/45 hover:border-zinc-700"
      }`}
    >
      <div className="flex items-center gap-3 px-4 py-3">
        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="flex min-w-0 flex-1 items-center gap-3 text-left"
        >
          {open ? (
            <ChevronDown className="h-4 w-4 shrink-0 text-zinc-300" />
          ) : (
            <ChevronRight className="h-4 w-4 shrink-0 text-zinc-500" />
          )}
          {previewImage ? (
            <img
              src={previewImage}
              alt=""
              className="h-10 w-14 shrink-0 rounded-md border border-zinc-800 bg-zinc-950 object-cover"
            />
          ) : null}
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              {badge ? (
                <span className="shrink-0 rounded bg-zinc-800 px-1.5 py-0.5 font-mono text-[10px] text-zinc-300">
                  {badge}
                </span>
              ) : null}
              <span className="truncate text-sm font-medium text-zinc-100">
                {title || "Untitled"}
              </span>
            </div>
            {subtitle ? (
              <p className="mt-0.5 truncate text-xs text-zinc-400">{subtitle}</p>
            ) : null}
          </div>
        </button>

        <div className="flex shrink-0 items-center gap-0.5">
          {onMoveUp ? (
            <button
              type="button"
              onClick={onMoveUp}
              title="Move up"
              className="rounded-md p-1.5 text-zinc-400 transition hover:bg-zinc-800 hover:text-zinc-100"
            >
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          ) : null}
          {onMoveDown ? (
            <button
              type="button"
              onClick={onMoveDown}
              title="Move down"
              className="rounded-md p-1.5 text-zinc-400 transition hover:bg-zinc-800 hover:text-zinc-100"
            >
              <ArrowDown className="h-3.5 w-3.5" />
            </button>
          ) : null}
          {onDuplicate ? (
            <button
              type="button"
              onClick={onDuplicate}
              title="Duplicate"
              className="rounded-md p-1.5 text-zinc-400 transition hover:bg-zinc-800 hover:text-zinc-100"
            >
              <Copy className="h-3.5 w-3.5" />
            </button>
          ) : null}
          {onDelete ? <ConfirmDeleteButton onConfirm={onDelete} /> : null}
        </div>
      </div>

      {open ? (
        <div className="space-y-4 border-t border-zinc-800/80 bg-zinc-950/50 p-4 sm:p-5">
          {children}
        </div>
      ) : null}
    </div>
  );
}

export function Field({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  hint,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: "text" | "email" | "url" | "number" | "color";
  hint?: string;
}) {
  const fieldId = useId();
  return (
    <div className="space-y-1.5">
      <label htmlFor={fieldId} className="block text-[11px] font-medium uppercase tracking-wider text-zinc-400">
        {label}
      </label>
      <input
        id={fieldId}
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className={`w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm text-zinc-100 placeholder:text-zinc-600 transition focus:border-zinc-500 focus:outline-none ${
          type === "color" ? "h-10 cursor-pointer p-1" : ""
        }`}
      />
      {hint ? <p className="text-[11px] text-zinc-500">{hint}</p> : null}
    </div>
  );
}

export function SelectField({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: { value: string; label: string }[];
  onChange: (v: string) => void;
}) {
  const fieldId = useId();
  return (
    <div className="space-y-1.5">
      <label htmlFor={fieldId} className="block text-[11px] font-medium uppercase tracking-wider text-zinc-400">
        {label}
      </label>
      <select
        id={fieldId}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm text-zinc-100 transition focus:border-zinc-500 focus:outline-none"
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}

export function TextArea({
  label,
  value,
  onChange,
  rows = 3,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  rows?: number;
  placeholder?: string;
}) {
  const fieldId = useId();
  return (
    <div className="space-y-1.5">
      <label htmlFor={fieldId} className="block text-[11px] font-medium uppercase tracking-wider text-zinc-400">
        {label}
      </label>
      <textarea
        id={fieldId}
        rows={rows}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm text-zinc-100 placeholder:text-zinc-600 transition focus:border-zinc-500 focus:outline-none"
      />
    </div>
  );
}

export function StringListEditor({
  label,
  items,
  onChange,
  placeholder = "Add item...",
}: {
  label: string;
  items: string[];
  onChange: (next: string[]) => void;
  placeholder?: string;
}) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label className="block text-[11px] font-medium uppercase tracking-wider text-zinc-400">
          {label} ({items.length})
        </label>
        <button
          type="button"
          onClick={() => onChange([...items, ""])}
          className="inline-flex items-center gap-1 rounded-md border border-zinc-700 bg-zinc-800/80 px-2.5 py-1 text-[11px] font-medium text-zinc-200 transition hover:bg-zinc-700"
        >
          <Plus className="h-3 w-3" /> Add
        </button>
      </div>
      <div className="space-y-2">
        {items.map((item, idx) => (
          <div key={idx} className="flex items-center gap-1.5">
            <input
              type="text"
              aria-label={`${label} ${idx + 1}`}
              value={item}
              placeholder={placeholder}
              onChange={(e) => {
                const next = [...items];
                next[idx] = e.target.value;
                onChange(next);
              }}
              className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-1.5 text-sm text-zinc-100 focus:border-zinc-500 focus:outline-none"
            />
            {idx > 0 ? (
              <button
                type="button"
                onClick={() => onChange(moveItem(items, idx, idx - 1))}
                className="shrink-0 rounded-md p-1.5 text-zinc-500 hover:bg-zinc-800 hover:text-zinc-200"
                title="Move up"
              >
                <ArrowUp className="h-3.5 w-3.5" />
              </button>
            ) : null}
            {idx < items.length - 1 ? (
              <button
                type="button"
                onClick={() => onChange(moveItem(items, idx, idx + 1))}
                className="shrink-0 rounded-md p-1.5 text-zinc-500 hover:bg-zinc-800 hover:text-zinc-200"
                title="Move down"
              >
                <ArrowDown className="h-3.5 w-3.5" />
              </button>
            ) : null}
            <button
              type="button"
              onClick={() => onChange(items.filter((_, i) => i !== idx))}
              className="shrink-0 rounded-md p-1.5 text-zinc-500 hover:bg-red-500/15 hover:text-red-400"
              title="Remove"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        ))}
        {items.length === 0 ? (
          <p className="rounded-lg border border-dashed border-zinc-800 px-3 py-2.5 text-xs italic text-zinc-500">
            No items yet. Click Add to create one.
          </p>
        ) : null}
      </div>
    </div>
  );
}

export function LocationsListEditor({
  title = "Locations & Google Maps Links",
  items,
  onChange,
}: {
  title?: string;
  items: LocationLinkItem[];
  onChange: (next: LocationLinkItem[]) => void;
}) {
  const addLocation = () => {
    onChange([
      ...items,
      {
        id: `loc-${Date.now()}`,
        label: "New Location",
        address: "",
        mapUrl: "",
      },
    ]);
  };

  const updateAt = (idx: number, patch: Partial<LocationLinkItem>) => {
    const next = [...items];
    next[idx] = { ...next[idx], ...patch };
    onChange(next);
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <label className="block text-[11px] font-medium uppercase tracking-wider text-zinc-400">
          {title} ({items.length})
        </label>
        <AddButton label="Add Location" variant="secondary" onClick={addLocation} />
      </div>
      {items.length === 0 ? (
        <p className="rounded-lg border border-dashed border-zinc-800 px-3 py-3 text-xs italic text-zinc-500">
          No locations added yet. Click Add Location to add an office, workshop, or showroom link.
        </p>
      ) : (
        <div className="space-y-2.5">
          {items.map((loc, idx) => (
            <CollapsibleItem
              key={loc.id || idx}
              badge={`0${idx + 1}`}
              title={loc.label || "Untitled Location"}
              subtitle={loc.address || loc.mapUrl || "Click to edit address & map link"}
              onMoveUp={idx > 0 ? () => onChange(moveItem(items, idx, idx - 1)) : undefined}
              onMoveDown={
                idx < items.length - 1
                  ? () => onChange(moveItem(items, idx, idx + 1))
                  : undefined
              }
              onDelete={() => onChange(items.filter((_, i) => i !== idx))}
            >
              <Field
                label="Location Label"
                placeholder="e.g. Head Office, Shilaj Workshop"
                value={loc.label}
                onChange={(v) => updateAt(idx, { label: v })}
              />
              <TextArea
                label="Address"
                rows={2}
                placeholder="Full street address"
                value={loc.address}
                onChange={(v) => updateAt(idx, { address: v })}
              />
              <Field
                label="Google Maps / Location URL"
                type="url"
                placeholder="https://maps.google.com/..."
                hint="Leave blank to auto-generate a Google Maps search link from the address."
                value={loc.mapUrl}
                onChange={(v) => updateAt(idx, { mapUrl: v })}
              />
            </CollapsibleItem>
          ))}
        </div>
      )}
    </div>
  );
}

let uploadCommitChain: Promise<void> = Promise.resolve();

function enqueueUploadCommit(commit: () => void): Promise<void> {
  const run = uploadCommitChain.then(
    () =>
      new Promise<void>((resolve) => {
        commit();
        // Wait briefly for React to commit and flush sibling onChangeRef effects
        // before another concurrent upload writes into the same section object.
        setTimeout(resolve, 60);
      })
  );
  uploadCommitChain = run.catch(() => {});
  return run;
}

export function MediaUploadInput({
  label,
  value,
  onChange,
  accept,
  type = "image",
  compact = false,
  defaultAspect = "16:9",
}: {
  label: string;
  value: string;
  onChange: (url: string) => void;
  accept?: string;
  type?: "image" | "audio";
  compact?: boolean;
  defaultAspect?: AspectPresetId;
}) {
  const fieldId = useId();
  const { saveDirtyKeys } = useAdmin();
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState("");
  const [dragging, setDragging] = useState(false);
  const [cropOpen, setCropOpen] = useState(false);
  const onChangeRef = useRef(onChange);

  useEffect(() => {
    onChangeRef.current = onChange;
  }, [onChange]);

  const uploadSingleFile = async (file: File) => {
    const isValid =
      type === "audio"
        ? file.type.startsWith("audio/")
        : file.type.startsWith("image/");
    if (!isValid) {
      setError(
        type === "audio"
          ? "Please drop an audio file (MP3, WAV, OGG, M4A)."
          : "Please drop an image file (JPG, PNG, WEBP, GIF, SVG)."
      );
      return;
    }

    setUploading(true);
    setProgress(0);
    setError("");

    try {
      const json = await uploadMediaFile(file, type, setProgress);
      await enqueueUploadCommit(() => onChangeRef.current(json.url));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setUploading(false);
      setProgress(0);
    }
  };

  const handleFile = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    await uploadSingleFile(file);
    e.target.value = "";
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
    const file = e.dataTransfer.files?.[0];
    if (!file) return;
    await uploadSingleFile(file);
  };

  return (
    <div
      className={`space-y-2 rounded-xl border border-dashed p-3 transition ${
        dragging
          ? "border-zinc-300 bg-zinc-800/60"
          : "border-zinc-800/90 bg-zinc-950/30"
      }`}
      onDragEnter={handleDragOver}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={(e) => void handleDrop(e)}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <label htmlFor={fieldId} className="block text-[11px] font-medium uppercase tracking-wider text-zinc-400">
          {label}
        </label>
        <span className="font-mono text-[10px] text-zinc-500">
          {dragging
            ? `Drop ${type} to upload`
            : `Drag & drop ${type} here or click upload`}
        </span>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <input
          id={fieldId}
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={
            type === "audio"
              ? "https://... or /assets/audio/..."
              : "https://... or /images/..."
          }
          className="min-w-[180px] flex-1 rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 font-mono text-xs text-zinc-200 placeholder:text-zinc-600 focus:border-zinc-500 focus:outline-none"
        />
        <label className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-xs font-medium text-zinc-100 transition hover:bg-zinc-700">
          {type === "audio" ? (
            <Music className="h-3.5 w-3.5" />
          ) : (
            <Upload className="h-3.5 w-3.5" />
          )}
          {uploading
            ? progress > 0
              ? `Uploading ${progress}%...`
              : "Uploading..."
            : value
              ? `Update ${type === "audio" ? "Audio" : "Photo"}`
              : `Add ${type === "audio" ? "Audio" : "Photo"}`}
          <input
            type="file"
            accept={
              accept ||
              (type === "audio"
                ? "audio/mpeg,audio/mp3,audio/wav,audio/ogg,audio/mp4,audio/aac"
                : "image/jpeg,image/png,image/webp,image/gif,image/svg+xml")
            }
            onChange={handleFile}
            disabled={uploading}
            className="hidden"
          />
        </label>
        {type === "image" && value ? (
          <button
            type="button"
            disabled={uploading}
            onClick={() => setCropOpen(true)}
            className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 text-xs font-medium text-zinc-100 transition hover:bg-zinc-800 disabled:opacity-50"
            title="Crop photo"
          >
            <Crop className="h-3.5 w-3.5" />
            Crop
          </button>
        ) : null}
        {value ? (
          <button
            type="button"
            disabled={uploading}
            onClick={() => {
              setError("");
              onChange("");
            }}
            className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg border border-zinc-800 px-3 py-2 text-xs font-medium text-zinc-300 transition hover:border-red-500/40 hover:bg-red-500/15 hover:text-red-300 disabled:opacity-50"
            title={`Delete ${type === "audio" ? "audio" : "photo"}`}
          >
            <Trash2 className="h-3.5 w-3.5" />
            Delete
          </button>
        ) : null}
      </div>
      {error ? (
        <p className="rounded-lg border border-red-500/30 bg-red-500/10 px-2.5 py-1.5 text-xs text-red-300">
          {error}
        </p>
      ) : null}
      {type === "image" && value ? (
        <div className="mt-1 w-fit overflow-hidden rounded-lg border border-zinc-800 bg-zinc-950 p-1">
          <img
            src={value}
            alt={label}
            className={`${compact ? "h-14 w-24" : "h-24 w-40"} rounded object-cover`}
          />
        </div>
      ) : null}
      {type === "audio" && value ? (
        <audio controls src={value} className="mt-1 h-9 w-full max-w-md" />
      ) : null}
      {cropOpen && type === "image" && value ? (
        <ImageCropModal
          src={value}
          label={label}
          defaultAspect={defaultAspect}
          onClose={() => setCropOpen(false)}
          onCropped={async (uploadedUrl) => {
            await enqueueUploadCommit(() => onChangeRef.current(uploadedUrl));
            await saveDirtyKeys({
              successMsg: "Cropped image saved to database & cache refreshed",
              throwOnError: true,
            });
          }}
        />
      ) : null}
    </div>
  );
}

export function MobileAspectSelect({
  label = "Mobile Aspect Ratio",
  value,
  onChange,
  defaultHint = "Default",
}: {
  label?: string;
  value?: MobileAspectRatio;
  onChange: (next: MobileAspectRatio | undefined) => void;
  defaultHint?: string;
}) {
  const selectId = useId();
  return (
    <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-zinc-800/80 bg-zinc-950/50 px-3 py-2">
      <label
        htmlFor={selectId}
        className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wider text-zinc-400"
      >
        <Smartphone className="h-3.5 w-3.5" />
        {label}
      </label>
      <select
        id={selectId}
        value={value || ""}
        onChange={(e) => {
          const v = e.target.value as MobileAspectRatio | "";
          onChange(v === "" ? undefined : v);
        }}
        className="rounded-md border border-zinc-700 bg-zinc-900 px-2.5 py-1 text-xs text-zinc-100 focus:border-zinc-500 focus:outline-none"
      >
        <option value="">{defaultHint}</option>
        {MOBILE_ASPECT_OPTIONS.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}

export function ResponsivePhotoField({
  label,
  desktopValue,
  mobileValue,
  onDesktopChange,
  onMobileChange,
  mobileAspect,
  onMobileAspectChange,
  desktopLabel = "Desktop (16:9)",
  mobileLabel = "Mobile Portrait (9:16)",
  compact = false,
  hint,
}: {
  label: string;
  desktopValue: string;
  mobileValue: string;
  onDesktopChange: (url: string) => void;
  onMobileChange: (url: string) => void;
  mobileAspect?: MobileAspectRatio;
  onMobileAspectChange?: (next: MobileAspectRatio | undefined) => void;
  desktopLabel?: string;
  mobileLabel?: string;
  compact?: boolean;
  hint?: string;
}) {
  return (
    <div className="space-y-2.5 rounded-xl border border-zinc-800/80 bg-zinc-950/35 p-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-200">
          {label}
        </span>
        <div className="flex flex-wrap items-center gap-1.5 font-mono text-[10px]">
          <span className="inline-flex items-center gap-1 rounded-full border border-zinc-700 bg-zinc-900 px-2 py-0.5 text-zinc-300">
            <Monitor className="h-3 w-3" />
            16:9
          </span>
          <span
            className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 ${
              mobileValue
                ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-300"
                : "border-zinc-800 bg-zinc-900/60 text-zinc-500"
            }`}
          >
            <Smartphone className="h-3 w-3" />
            {mobileValue
              ? `${mobileAspect || "9/16"} active`
              : `${mobileAspect || "9/16"} fallback`}
          </span>
        </div>
      </div>

      <p className="text-[11px] leading-relaxed text-zinc-500">
        {hint ||
          "Upload a landscape 16:9 photo for desktop and an optional portrait photo for phones (≤ 767px) so mobile photos stay sharp without cropping. Leave Mobile blank to fall back to Desktop."}
      </p>

      {onMobileAspectChange ? (
        <MobileAspectSelect
          value={mobileAspect}
          onChange={onMobileAspectChange}
          defaultHint="Default (9:16)"
        />
      ) : null}

      <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
        <MediaUploadInput
          label={desktopLabel}
          compact={compact}
          defaultAspect="16:9"
          value={desktopValue}
          onChange={onDesktopChange}
        />
        <MediaUploadInput
          label={mobileLabel}
          compact={compact}
          defaultAspect={
            mobileAspect && mobileAspect !== "auto"
              ? (mobileAspect.replace("/", ":") as AspectPresetId)
              : "9:16"
          }
          value={mobileValue}
          onChange={onMobileChange}
        />
      </div>
    </div>
  );
}

export function moveItem<T>(arr: T[], from: number, to: number): T[] {
  if (to < 0 || to >= arr.length) return arr;
  const next = [...arr];
  const [moved] = next.splice(from, 1);
  next.splice(to, 0, moved);
  return next;
}
