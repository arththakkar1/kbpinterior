"use client";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { createPortal } from "react-dom";
import { Crop, RotateCcw, X } from "lucide-react";
import { uploadMediaFile } from "@/lib/upload-media";

export type AspectPresetId =
  | "free"
  | "16:9"
  | "9:16"
  | "4:5"
  | "4:3"
  | "3:4"
  | "1:1"
  | "original";
type ExportFormat = "image/jpeg" | "image/png";

interface CropBox {
  /** Normalized 0..1 coordinates relative to the rendered image box */
  x: number;
  y: number;
  w: number;
  h: number;
}

type DragMode =
  | { kind: "move"; startX: number; startY: number; startBox: CropBox }
  | {
      kind: "resize";
      corner: "nw" | "ne" | "sw" | "se";
      startX: number;
      startY: number;
      startBox: CropBox;
    };

const ASPECT_PRESETS: { id: AspectPresetId; label: string; ratio: number | null }[] = [
  { id: "free", label: "Free", ratio: null },
  { id: "16:9", label: "16:9", ratio: 16 / 9 },
  { id: "9:16", label: "9:16", ratio: 9 / 16 },
  { id: "4:5", label: "4:5", ratio: 4 / 5 },
  { id: "4:3", label: "4:3", ratio: 4 / 3 },
  { id: "3:4", label: "3:4", ratio: 3 / 4 },
  { id: "1:1", label: "1:1", ratio: 1 },
  { id: "original", label: "Original", ratio: null },
];

const MIN_NORM = 0.06;

function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val));
}

function buildInitialBox(
  naturalW: number,
  naturalH: number,
  targetRatio: number | null
): CropBox {
  if (!naturalW || !naturalH || !targetRatio) {
    return { x: 0.05, y: 0.05, w: 0.9, h: 0.9 };
  }
  const imgRatio = naturalW / naturalH;
  if (imgRatio > targetRatio) {
    // Image wider than target — fit height
    const w = targetRatio / imgRatio;
    return { x: (1 - w) / 2, y: 0, w, h: 1 };
  }
  // Image taller than target — fit width
  const h = imgRatio / targetRatio;
  return { x: 0, y: (1 - h) / 2, w: 1, h };
}

function deriveFilename(src: string, format: ExportFormat): string {
  const ext = format === "image/png" ? ".png" : ".jpg";
  try {
    const cleanPath = src.split("?")[0].split("#")[0];
    const base = cleanPath.split("/").pop() || "image";
    const stem = base
      .replace(/\.[^.]+$/, "")
      .replace(/[^a-zA-Z0-9-_]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 48);
    return `${stem || "image"}-crop${ext}`;
  } catch {
    return `image-crop${ext}`;
  }
}

export function ImageCropModal({
  src,
  label,
  defaultAspect = "16:9",
  onClose,
  onCropped,
}: {
  src: string;
  label: string;
  defaultAspect?: AspectPresetId;
  onClose: () => void;
  onCropped: (uploadedUrl: string) => Promise<void> | void;
}) {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const dragRef = useRef<DragMode | null>(null);

  const [naturalSize, setNaturalSize] = useState<{ w: number; h: number }>({
    w: 0,
    h: 0,
  });
  const [preset, setPreset] = useState<AspectPresetId>(defaultAspect);
  const [format, setFormat] = useState<ExportFormat>("image/jpeg");
  const [box, setBox] = useState<CropBox>({ x: 0.05, y: 0.05, w: 0.9, h: 0.9 });
  const [saving, setSaving] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState("");
  const [loadError, setLoadError] = useState(false);

  const activeRatio = useMemo(() => {
    if (preset === "original") {
      return naturalSize.w && naturalSize.h ? naturalSize.w / naturalSize.h : null;
    }
    return ASPECT_PRESETS.find((p) => p.id === preset)?.ratio ?? null;
  }, [preset, naturalSize]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !saving) onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, saving]);

  const applyPreset = (nextPreset: AspectPresetId) => {
    setPreset(nextPreset);
    const ratio =
      nextPreset === "original"
        ? naturalSize.w && naturalSize.h
          ? naturalSize.w / naturalSize.h
          : null
        : ASPECT_PRESETS.find((p) => p.id === nextPreset)?.ratio ?? null;
    setBox(buildInitialBox(naturalSize.w, naturalSize.h, ratio));
  };

  const handleImageLoad = () => {
    const img = imgRef.current;
    if (!img) return;
    const w = img.naturalWidth;
    const h = img.naturalHeight;
    setNaturalSize({ w, h });
    setLoadError(false);
    const initialRatio =
      defaultAspect === "original"
        ? w && h
          ? w / h
          : null
        : ASPECT_PRESETS.find((p) => p.id === defaultAspect)?.ratio ?? null;
    setBox(buildInitialBox(w, h, initialRatio));
  };

  const beginMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (saving) return;
    e.preventDefault();
    e.stopPropagation();
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = {
      kind: "move",
      startX: e.clientX,
      startY: e.clientY,
      startBox: box,
    };
  };

  const beginResize = (
    corner: "nw" | "ne" | "sw" | "se",
    e: ReactPointerEvent<HTMLButtonElement>
  ) => {
    if (saving) return;
    e.preventDefault();
    e.stopPropagation();
    stageRef.current?.setPointerCapture(e.pointerId);
    dragRef.current = {
      kind: "resize",
      corner,
      startX: e.clientX,
      startY: e.clientY,
      startBox: box,
    };
  };

  const handlePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    const stage = stageRef.current;
    if (!drag || !stage) return;
    const rect = stage.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const dx = (e.clientX - drag.startX) / rect.width;
    const dy = (e.clientY - drag.startY) / rect.height;
    const sb = drag.startBox;

    if (drag.kind === "move") {
      setBox({
        x: clamp(sb.x + dx, 0, 1 - sb.w),
        y: clamp(sb.y + dy, 0, 1 - sb.h),
        w: sb.w,
        h: sb.h,
      });
      return;
    }

    const imgRatio =
      naturalSize.w && naturalSize.h ? naturalSize.w / naturalSize.h : 1;
    // Normalized w/h ratio that corresponds to activeRatio in pixels
    const normRatio = activeRatio ? activeRatio / imgRatio : null;

    let left = sb.x;
    let right = sb.x + sb.w;
    let top = sb.y;
    let bottom = sb.y + sb.h;

    if (drag.corner === "nw" || drag.corner === "sw") {
      left = clamp(sb.x + dx, 0, right - MIN_NORM);
    } else {
      right = clamp(sb.x + sb.w + dx, left + MIN_NORM, 1);
    }

    if (drag.corner === "nw" || drag.corner === "ne") {
      top = clamp(sb.y + dy, 0, bottom - MIN_NORM);
    } else {
      bottom = clamp(sb.y + sb.h + dy, top + MIN_NORM, 1);
    }

    let w = right - left;
    let h = bottom - top;

    if (normRatio) {
      // Anchor opposite corner and enforce locked aspect ratio strictly inside 0..1
      const anchorX = drag.corner === "nw" || drag.corner === "sw" ? right : left;
      const anchorY = drag.corner === "nw" || drag.corner === "ne" ? bottom : top;
      const maxW =
        drag.corner === "nw" || drag.corner === "sw" ? anchorX : 1 - anchorX;
      const maxH =
        drag.corner === "nw" || drag.corner === "ne" ? anchorY : 1 - anchorY;

      h = w / normRatio;
      if (h > maxH) {
        h = maxH;
        w = h * normRatio;
      }
      if (w > maxW) {
        w = maxW;
        h = w / normRatio;
      }
      if (w < MIN_NORM) {
        w = MIN_NORM;
        h = w / normRatio;
      }
      if (h < MIN_NORM) {
        h = MIN_NORM;
        w = h * normRatio;
      }
      if (h > maxH || w > maxW) return;

      left =
        drag.corner === "nw" || drag.corner === "sw" ? anchorX - w : anchorX;
      top = drag.corner === "nw" || drag.corner === "ne" ? anchorY - h : anchorY;
    }

    setBox({ x: left, y: top, w, h });
  };

  const endDrag = () => {
    dragRef.current = null;
  };

  const outputPixels = useMemo(() => {
    if (!naturalSize.w || !naturalSize.h) return { w: 0, h: 0 };
    return {
      w: Math.max(1, Math.round(box.w * naturalSize.w)),
      h: Math.max(1, Math.round(box.h * naturalSize.h)),
    };
  }, [box, naturalSize]);

  const handleApplyCrop = async () => {
    const img = imgRef.current;
    if (!img || !naturalSize.w || !naturalSize.h) return;
    setSaving(true);
    setProgress(0);
    setError("");

    try {
      const sx = Math.round(box.x * naturalSize.w);
      const sy = Math.round(box.y * naturalSize.h);
      const sw = clamp(Math.round(box.w * naturalSize.w), 1, naturalSize.w - sx);
      const sh = clamp(Math.round(box.h * naturalSize.h), 1, naturalSize.h - sy);

      const canvas = document.createElement("canvas");
      canvas.width = sw;
      canvas.height = sh;
      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("Canvas context unavailable.");
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      ctx.drawImage(img, sx, sy, sw, sh, 0, 0, sw, sh);

      const blob = await new Promise<Blob>((resolve, reject) => {
        try {
          canvas.toBlob(
            (b) => {
              if (!b) reject(new Error("Could not encode cropped image."));
              else resolve(b);
            },
            format,
            format === "image/jpeg" ? 0.95 : undefined
          );
        } catch (err) {
          reject(err);
        }
      });

      const file = new File([blob], deriveFilename(src, format), {
        type: format,
      });
      const uploaded = await uploadMediaFile(file, "image", setProgress);
      await onCropped(uploaded.url);
      onClose();
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Crop failed";
      setError(
        /tainted|cross-origin|security/i.test(msg)
          ? "This external image blocks browser cropping (CORS). Upload the image first to crop it."
          : msg
      );
    } finally {
      setSaving(false);
      setProgress(0);
    }
  };

  if (typeof document === "undefined") return null;

  return createPortal(
    <div
      className="admin-crop-modal fixed inset-0 z-[185] flex items-center justify-center bg-black/85 p-3 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={`Crop ${label}`}
      onClick={() => !saving && onClose()}
    >
      <div
        className="flex max-h-[94vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[#27272a] bg-[#0f0f12] text-[#f4f4f5] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-3 border-b border-[#27272a] px-5 py-3.5">
          <div className="flex min-w-0 items-center gap-2.5">
            <Crop className="h-4 w-4 shrink-0 text-[#f4f4f5]" />
            <div className="min-w-0">
              <h3 className="truncate text-sm font-semibold text-[#f4f4f5]">
                Crop Photo · {label}
              </h3>
              <p className="font-mono text-[11px] text-[#a1a1aa]">
                {naturalSize.w
                  ? `Source ${naturalSize.w}×${naturalSize.h} → Output ${outputPixels.w}×${outputPixels.h} px`
                  : "Loading image..."}
              </p>
            </div>
          </div>
          <button
            type="button"
            disabled={saving}
            onClick={onClose}
            aria-label="Close crop dialog"
            className="rounded-lg border border-[#27272a] p-1.5 text-[#a1a1aa] transition hover:bg-[#27272a] hover:text-white disabled:opacity-50"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Aspect Ratio & Format Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#27272a] bg-[#141418] px-5 py-2.5">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-1 font-mono text-[10px] uppercase tracking-wider text-[#71717a]">
              Ratio:
            </span>
            {ASPECT_PRESETS.map((p) => (
              <button
                key={p.id}
                type="button"
                disabled={saving}
                onClick={() => applyPreset(p.id)}
                className={`rounded-md px-2.5 py-1 text-xs font-medium transition ${
                  preset === p.id
                    ? "bg-[#ffffff] text-[#09090b]"
                    : "border border-[#27272a] bg-[#18181b] text-[#d4d4d8] hover:border-[#52525b]"
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <span className="font-mono text-[10px] uppercase tracking-wider text-[#71717a]">
              Export:
            </span>
            <select
              value={format}
              disabled={saving}
              onChange={(e) => setFormat(e.target.value as ExportFormat)}
              className="rounded-md border border-[#27272a] bg-[#18181b] px-2.5 py-1 text-xs text-[#f4f4f5] focus:border-[#71717a] focus:outline-none"
            >
              <option value="image/jpeg">JPG (High Quality · 95%)</option>
              <option value="image/png">PNG (Lossless)</option>
            </select>
            <button
              type="button"
              disabled={saving}
              onClick={() => applyPreset(preset)}
              title="Reset crop box"
              className="inline-flex items-center gap-1 rounded-md border border-[#27272a] px-2 py-1 text-xs text-[#d4d4d8] transition hover:bg-[#27272a]"
            >
              <RotateCcw className="h-3 w-3" /> Reset
            </button>
          </div>
        </div>

        {/* Crop Canvas Stage */}
        <div className="flex min-h-0 flex-1 items-center justify-center overflow-hidden bg-[#09090b] p-4 sm:p-6">
          {loadError ? (
            <p className="max-w-sm rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-center text-xs text-red-300">
              Could not load this image for cropping. Check that the URL is reachable and allows cross-origin access.
            </p>
          ) : (
            <div
              ref={stageRef}
              onPointerMove={handlePointerMove}
              onPointerUp={endDrag}
              onPointerCancel={endDrag}
              className="relative select-none touch-none overflow-hidden"
            >
              <img
                ref={imgRef}
                src={src}
                alt={label}
                crossOrigin="anonymous"
                draggable={false}
                onLoad={handleImageLoad}
                onError={() => setLoadError(true)}
                className="block max-h-[58vh] max-w-full object-contain"
              />

              {naturalSize.w > 0 ? (
                <div
                  onPointerDown={beginMove}
                  style={{
                    left: `${box.x * 100}%`,
                    top: `${box.y * 100}%`,
                    width: `${box.w * 100}%`,
                    height: `${box.h * 100}%`,
                    boxShadow: "0 0 0 9999px rgba(0, 0, 0, 0.62)",
                  }}
                  className="absolute cursor-move border border-white/95"
                >
                  {/* Rule of thirds guides */}
                  <div className="pointer-events-none absolute inset-0">
                    <div className="absolute inset-y-0 left-1/3 border-l border-white/30" />
                    <div className="absolute inset-y-0 left-2/3 border-l border-white/30" />
                    <div className="absolute inset-x-0 top-1/3 border-t border-white/30" />
                    <div className="absolute inset-x-0 top-2/3 border-t border-white/30" />
                  </div>

                  {/* Corner resize handles */}
                  {(["nw", "ne", "sw", "se"] as const).map((corner) => (
                    <button
                      key={corner}
                      type="button"
                      aria-label={`Resize ${corner}`}
                      onPointerDown={(e) => beginResize(corner, e)}
                      className={`absolute h-4 w-4 rounded-sm border-2 border-[#09090b] bg-white shadow ${
                        corner === "nw"
                          ? "-left-2 -top-2 cursor-nwse-resize"
                          : corner === "ne"
                            ? "-right-2 -top-2 cursor-nesw-resize"
                            : corner === "sw"
                              ? "-bottom-2 -left-2 cursor-nesw-resize"
                              : "-bottom-2 -right-2 cursor-nwse-resize"
                      }`}
                    />
                  ))}
                </div>
              ) : null}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#27272a] bg-[#141418] px-5 py-3">
          <div className="min-w-0 flex-1">
            {error ? (
              <p className="text-xs text-red-400">{error}</p>
            ) : (
              <p className="text-xs text-[#a1a1aa]">
                Drag box to reposition, drag corners to resize. Exports at native cropped resolution.
              </p>
            )}
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={saving}
              onClick={onClose}
              className="rounded-lg border border-[#27272a] px-3.5 py-2 text-xs font-medium text-[#d4d4d8] transition hover:bg-[#27272a] disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="button"
              disabled={saving || loadError || !naturalSize.w}
              onClick={() => void handleApplyCrop()}
              className="rounded-lg bg-[#ffffff] px-4 py-2 text-xs font-semibold text-[#09090b] transition hover:bg-[#e4e4e7] disabled:opacity-50"
            >
              {saving
                ? progress > 0
                  ? `Saving Crop ${progress}%...`
                  : "Saving to Database..."
                : "Apply & Save Crop"}
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
