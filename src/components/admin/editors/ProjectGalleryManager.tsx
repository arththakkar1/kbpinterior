"use client";

import { useRef, useState, type ChangeEvent, type DragEvent } from "react";
import {
  ArrowDownUp,
  ArrowLeft,
  ArrowRight,
  GripVertical,
  ImagePlus,
  Star,
  Trash2,
  Upload,
} from "lucide-react";
import type { BentoSpan, ProjectGalleryPlate } from "@/lib/site-data";
import { uploadMediaFile } from "@/lib/upload-media";
import {
  AddButton,
  CollapsibleItem,
  Field,
  ResponsivePhotoField,
  SelectField,
  moveItem,
} from "../ui";

const PLATE_TAG_OPTIONS: { value: ProjectGalleryPlate["tag"]; label: string }[] = [
  { value: "Civil & Shell", label: "Civil & Shell" },
  { value: "Interiors", label: "Interiors" },
  { value: "Millwork & Craft", label: "Millwork & Craft" },
  { value: "Styling & MEP", label: "Styling & MEP" },
];

const BENTO_SPAN_OPTIONS: { value: BentoSpan; label: string }[] = [
  { value: "hero", label: "Hero (Full Width · 16:9)" },
  { value: "wide", label: "Wide (Half Width · 16:9)" },
  { value: "tall", label: "Alt (Half Width · 16:9)" },
  { value: "square", label: "Square (Half Width · 16:9)" },
  { value: "panorama", label: "Panorama (Full Width · 16:9)" },
];

const naturalCompare = new Intl.Collator(undefined, {
  numeric: true,
  sensitivity: "base",
}).compare;

function labelFromFilename(filename: string): string {
  return filename
    .replace(/\.[^.]+$/, "")
    .replace(/[_-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function autoRenumberPlates(
  plates: ProjectGalleryPlate[]
): ProjectGalleryPlate[] {
  return plates.map((plate, i) => {
    const pNum = String(i + 1).padStart(2, "0");
    const isGeneric =
      !plate.caption || /^(plate|photo|image)\s*\d+$/i.test(plate.caption.trim());
    return isGeneric ? { ...plate, caption: `Photo ${pNum}` } : plate;
  });
}

export function ProjectGalleryManager({
  projectTitle,
  coverImage,
  gallery,
  onUpdateGallery,
  onSetCover,
}: {
  projectTitle: string;
  coverImage: string;
  gallery: ProjectGalleryPlate[];
  onUpdateGallery: (
    updater: (current: ProjectGalleryPlate[]) => ProjectGalleryPlate[],
    firstUploadedUrl?: string
  ) => void;
  onSetCover: (url: string, alt?: string) => void;
}) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [draggingFiles, setDraggingFiles] = useState(false);
  const [uploadingStatus, setUploadingStatus] = useState<string>("");
  const [uploadPercent, setUploadPercent] = useState(0);
  const [uploadError, setUploadError] = useState("");
  const [dragIndex, setDragIndex] = useState<number | null>(null);
  const [dropIndex, setDropIndex] = useState<number | null>(null);
  const [openPlateIndex, setOpenPlateIndex] = useState<number | null>(null);

  const handleMultiUpload = async (fileList: FileList | File[]) => {
    const files = Array.from(fileList)
      .filter((f) => f.type.startsWith("image/"))
      .sort((a, b) => naturalCompare(a.name, b.name));

    if (files.length === 0) {
      setUploadError("Select one or more image files (JPG, PNG, WEBP, GIF, SVG).");
      return;
    }

    setUploadError("");
    const failed: string[] = [];
    let firstUrl: string | undefined;

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      setUploadingStatus(`Uploading ${i + 1} of ${files.length}: ${file.name}`);
      setUploadPercent(0);
      try {
        const res = await uploadMediaFile(file, "image", (pct) => {
          setUploadPercent(pct);
        });
        if (!firstUrl) firstUrl = res.url;
        const cleanName = labelFromFilename(file.name);
        onUpdateGallery((current) => {
          const pNum = String(current.length + 1).padStart(2, "0");
          const newPlate: ProjectGalleryPlate = {
            src: res.url,
            alt: cleanName
              ? `${projectTitle} — ${cleanName}`
              : `${projectTitle} — Photo ${pNum}`,
            caption: `Photo ${pNum}`,
            tag: "Civil & Shell",
            span: "wide",
          };
          return [...current, newPlate];
        }, firstUrl);
      } catch (err) {
        failed.push(
          `${file.name} (${err instanceof Error ? err.message : "failed"})`
        );
      }
    }

    setUploadingStatus("");
    setUploadPercent(0);
    if (failed.length > 0) {
      setUploadError(`Some images failed: ${failed.join(", ")}`);
    }
  };

  const handleFileInput = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.length) {
      void handleMultiUpload(e.target.files);
    }
    e.target.value = "";
  };

  const handleDropFiles = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setDraggingFiles(false);
    if (uploadingStatus) return;
    if (e.dataTransfer.files?.length) {
      void handleMultiUpload(e.dataTransfer.files);
    }
  };

  const handleTileDrop = (targetIdx: number) => {
    if (dragIndex === null || dragIndex === targetIdx) {
      setDragIndex(null);
      setDropIndex(null);
      return;
    }
    onUpdateGallery((current) =>
      autoRenumberPlates(moveItem(current, dragIndex, targetIdx))
    );
    setOpenPlateIndex(null);
    setDragIndex(null);
    setDropIndex(null);
  };

  const handleAutoOrder = () => {
    onUpdateGallery((current) => {
      const sorted = [...current].sort((a, b) => {
        const keyA = a.caption || a.alt || a.src;
        const keyB = b.caption || b.alt || b.src;
        return naturalCompare(keyA, keyB);
      });
      return autoRenumberPlates(sorted);
    });
    setOpenPlateIndex(null);
  };

  const handleReverseOrder = () => {
    onUpdateGallery((current) => autoRenumberPlates([...current].reverse()));
    setOpenPlateIndex(null);
  };

  return (
    <div className="space-y-4 rounded-xl border border-zinc-800 bg-zinc-900/40 p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <label className="text-[11px] font-medium uppercase tracking-wider text-zinc-300">
            Project Gallery Photos ({gallery.length})
          </label>
          <p className="text-[11px] text-zinc-500">
            Upload multiple photos at once (auto-sorted by filename) or drag tiles to reorder.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {gallery.length > 1 ? (
            <>
              <button
                type="button"
                onClick={handleAutoOrder}
                className="inline-flex items-center gap-1 rounded-lg border border-zinc-700 bg-zinc-800/80 px-2.5 py-1.5 text-[11px] font-medium text-zinc-200 transition hover:bg-zinc-700"
                title="Sort naturally by name/number and re-number"
              >
                <ArrowDownUp className="h-3 w-3" />
                Auto-Order
              </button>
              <button
                type="button"
                onClick={handleReverseOrder}
                className="inline-flex items-center gap-1 rounded-lg border border-zinc-700 bg-zinc-800/80 px-2.5 py-1.5 text-[11px] font-medium text-zinc-200 transition hover:bg-zinc-700"
                title="Reverse gallery order"
              >
                Reverse
              </button>
            </>
          ) : null}
          <AddButton
            label="Add Empty Plate"
            variant="secondary"
            onClick={() =>
              onUpdateGallery((current) => {
                const pNum = String(current.length + 1).padStart(2, "0");
                return [
                  ...current,
                  {
                    src: "",
                    alt: "",
                    caption: `Photo ${pNum}`,
                    tag: "Civil & Shell",
                    span: "wide",
                  },
                ];
              })
            }
          />
        </div>
      </div>

      {/* Multi-file Dropzone */}
      <div
        onDragEnter={(e) => {
          e.preventDefault();
          e.stopPropagation();
          if (!uploadingStatus) setDraggingFiles(true);
        }}
        onDragOver={(e) => {
          e.preventDefault();
          e.stopPropagation();
          if (!uploadingStatus) setDraggingFiles(true);
        }}
        onDragLeave={(e) => {
          e.preventDefault();
          e.stopPropagation();
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
            setDraggingFiles(false);
          }
        }}
        onDrop={handleDropFiles}
        className={`flex flex-col items-center justify-center gap-2 rounded-xl border border-dashed px-4 py-5 text-center transition ${
          draggingFiles
            ? "border-white bg-zinc-800/70"
            : "border-zinc-700/80 bg-zinc-950/50 hover:border-zinc-500"
        }`}
      >
        <div className="flex h-9 w-9 items-center justify-center rounded-full border border-zinc-700 bg-zinc-900 text-zinc-200">
          {uploadingStatus ? (
            <Upload className="h-4 w-4 animate-pulse" />
          ) : (
            <ImagePlus className="h-4 w-4" />
          )}
        </div>
        {uploadingStatus ? (
          <div className="w-full max-w-sm space-y-1.5">
            <p className="text-xs font-medium text-zinc-200">{uploadingStatus}</p>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-zinc-800">
              <div
                className="h-full rounded-full bg-white transition-all duration-150"
                style={{ width: `${uploadPercent}%` }}
              />
            </div>
          </div>
        ) : (
          <>
            <p className="text-xs text-zinc-300">
              Drag &amp; drop multiple photos here, or{" "}
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="font-semibold text-white underline underline-offset-2 hover:text-zinc-200"
              >
                select files
              </button>
            </p>
            <p className="text-[11px] text-zinc-500">
              JPG, PNG, WEBP · Automatically ordered 01, 02, 03… by filename
            </p>
          </>
        )}
        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept="image/jpeg,image/png,image/webp,image/gif,image/svg+xml"
          onChange={handleFileInput}
          disabled={Boolean(uploadingStatus)}
          className="hidden"
        />
      </div>

      {uploadError ? (
        <p className="rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs text-red-300">
          {uploadError}
        </p>
      ) : null}

      {/* Visual Drag-and-Drop Reorder Grid */}
      {gallery.length > 0 ? (
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-4">
          {gallery.map((plate, pi) => {
            const isCover = Boolean(plate.src) && plate.src === coverImage;
            const isDragSource = dragIndex === pi;
            const isDropTarget =
              dropIndex === pi && dragIndex !== null && dragIndex !== pi;

            return (
              <div
                key={`${plate.src || "empty"}-${pi}`}
                draggable
                onDragStart={(e) => {
                  setDragIndex(pi);
                  e.dataTransfer.effectAllowed = "move";
                  e.dataTransfer.setData("text/plain", String(pi));
                }}
                onDragOver={(e) => {
                  if (dragIndex === null) return;
                  e.preventDefault();
                  e.dataTransfer.dropEffect = "move";
                  if (dropIndex !== pi) setDropIndex(pi);
                }}
                onDragLeave={() => {
                  if (dropIndex === pi) setDropIndex(null);
                }}
                onDrop={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  handleTileDrop(pi);
                }}
                onDragEnd={() => {
                  setDragIndex(null);
                  setDropIndex(null);
                }}
                className={`group relative flex flex-col overflow-hidden rounded-lg border bg-zinc-950 transition ${
                  isDropTarget
                    ? "scale-[1.02] border-amber-400 ring-2 ring-amber-400/40"
                    : isDragSource
                      ? "opacity-45 border-zinc-600"
                      : "border-zinc-800 hover:border-zinc-600"
                }`}
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-zinc-900">
                  {plate.src ? (
                    <img
                      src={plate.src}
                      alt={plate.alt || plate.caption}
                      className="h-full w-full object-cover"
                      draggable={false}
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-[11px] text-zinc-500">
                      No image
                    </div>
                  )}

                  <span className="absolute left-1.5 top-1.5 inline-flex items-center gap-0.5 rounded bg-black/75 px-1.5 py-0.5 font-mono text-[10px] font-medium text-white backdrop-blur-sm">
                    <GripVertical className="h-3 w-3 opacity-75" />
                    {String(pi + 1).padStart(2, "0")}
                  </span>

                  {isCover ? (
                    <span className="absolute right-1.5 top-1.5 inline-flex items-center gap-1 rounded bg-amber-500 px-1.5 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-wide text-zinc-950">
                      <Star className="h-2.5 w-2.5 fill-current" />
                      Cover
                    </span>
                  ) : null}
                </div>

                <div className="flex items-center justify-between gap-1 px-2 py-1.5">
                  <button
                    type="button"
                    onClick={() =>
                      setOpenPlateIndex((curr) => (curr === pi ? null : pi))
                    }
                    className="min-w-0 flex-1 truncate text-left text-[11px] font-medium text-zinc-200 hover:text-white"
                    title="Edit photo details"
                  >
                    {plate.caption || `Photo ${pi + 1}`}
                  </button>
                  <div className="flex shrink-0 items-center gap-0.5">
                    {pi > 0 ? (
                      <button
                        type="button"
                        onClick={() =>
                          onUpdateGallery((current) =>
                            autoRenumberPlates(moveItem(current, pi, pi - 1))
                          )
                        }
                        className="rounded p-1 text-zinc-400 hover:bg-zinc-800 hover:text-white"
                        title="Move left"
                        aria-label={`Move photo ${pi + 1} left`}
                      >
                        <ArrowLeft className="h-3 w-3" />
                      </button>
                    ) : null}
                    {pi < gallery.length - 1 ? (
                      <button
                        type="button"
                        onClick={() =>
                          onUpdateGallery((current) =>
                            autoRenumberPlates(moveItem(current, pi, pi + 1))
                          )
                        }
                        className="rounded p-1 text-zinc-400 hover:bg-zinc-800 hover:text-white"
                        title="Move right"
                        aria-label={`Move photo ${pi + 1} right`}
                      >
                        <ArrowRight className="h-3 w-3" />
                      </button>
                    ) : null}
                    {plate.src && !isCover ? (
                      <button
                        type="button"
                        onClick={() => onSetCover(plate.src, plate.alt)}
                        className="rounded p-1 text-zinc-400 hover:bg-amber-500/20 hover:text-amber-300"
                        title="Set as cover image"
                        aria-label={`Set photo ${pi + 1} as cover`}
                      >
                        <Star className="h-3 w-3" />
                      </button>
                    ) : null}
                    <button
                      type="button"
                      onClick={() => {
                        onUpdateGallery((current) =>
                          autoRenumberPlates(current.filter((_, i) => i !== pi))
                        );
                        setOpenPlateIndex(null);
                      }}
                      className="rounded p-1 text-zinc-400 hover:bg-red-500/20 hover:text-red-300"
                      title="Delete photo"
                      aria-label={`Delete photo ${pi + 1}`}
                    >
                      <Trash2 className="h-3 w-3" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : null}

      {/* Detailed Plate Metadata Rows */}
      <div className="space-y-2 pt-1">
        {gallery.map((plate, pi) => (
          <CollapsibleItem
            key={`row-${plate.src || "empty"}-${pi}`}
            badge={`${String(pi + 1).padStart(2, "0")} · ${plate.span}`}
            title={plate.caption || `Photo ${pi + 1}`}
            subtitle={plate.tag}
            previewImage={plate.src}
            open={openPlateIndex === pi}
            onOpenChange={(next) => setOpenPlateIndex(next ? pi : null)}
            onMoveUp={
              pi > 0
                ? () =>
                    onUpdateGallery((current) =>
                      autoRenumberPlates(moveItem(current, pi, pi - 1))
                    )
                : undefined
            }
            onMoveDown={
              pi < gallery.length - 1
                ? () =>
                    onUpdateGallery((current) =>
                      autoRenumberPlates(moveItem(current, pi, pi + 1))
                    )
                : undefined
            }
            onDelete={() => {
              onUpdateGallery((current) =>
                autoRenumberPlates(current.filter((_, i) => i !== pi))
              );
              setOpenPlateIndex(null);
            }}
          >
            <ResponsivePhotoField
              label="Plate Image"
              compact
              desktopValue={plate.src}
              mobileValue={plate.mobileSrc || ""}
              mobileAspect={plate.mobileAspect}
              onDesktopChange={(v) =>
                onUpdateGallery((current) => {
                  const next = [...current];
                  next[pi] = { ...plate, src: v };
                  return next;
                })
              }
              onMobileChange={(v) =>
                onUpdateGallery((current) => {
                  const next = [...current];
                  next[pi] = { ...plate, mobileSrc: v };
                  return next;
                })
              }
              onMobileAspectChange={(v) =>
                onUpdateGallery((current) => {
                  const next = [...current];
                  next[pi] = { ...plate, mobileAspect: v };
                  return next;
                })
              }
            />
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <Field
                label="Caption"
                value={plate.caption}
                onChange={(v) =>
                  onUpdateGallery((current) => {
                    const next = [...current];
                    next[pi] = { ...plate, caption: v };
                    return next;
                  })
                }
              />
              <Field
                label="Alt Text"
                value={plate.alt}
                onChange={(v) =>
                  onUpdateGallery((current) => {
                    const next = [...current];
                    next[pi] = { ...plate, alt: v };
                    return next;
                  })
                }
              />
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <SelectField
                label="Category Tag"
                value={plate.tag}
                options={PLATE_TAG_OPTIONS}
                onChange={(v) =>
                  onUpdateGallery((current) => {
                    const next = [...current];
                    next[pi] = {
                      ...plate,
                      tag: v as ProjectGalleryPlate["tag"],
                    };
                    return next;
                  })
                }
              />
              <SelectField
                label="Bento Grid Span"
                value={plate.span}
                options={BENTO_SPAN_OPTIONS}
                onChange={(v) =>
                  onUpdateGallery((current) => {
                    const next = [...current];
                    next[pi] = { ...plate, span: v as BentoSpan };
                    return next;
                  })
                }
              />
            </div>
          </CollapsibleItem>
        ))}
      </div>
    </div>
  );
}
