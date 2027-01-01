"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  ExternalLink,
  Maximize2,
  Minimize2,
  Monitor,
  RefreshCw,
  Smartphone,
  Tablet,
  X,
} from "lucide-react";
import type { CmsData } from "@/lib/cms-defaults";
import {
  PREVIEW_GROUPS,
  PREVIEW_SECTIONS,
  PREVIEW_SECTION_MAP,
} from "@/components/preview/sections";

type PreviewViewport = "desktop" | "tablet" | "mobile";

const VIEWPORT_STORAGE_KEY = "kbp_admin_preview_viewport";
const PREVIEW_MESSAGE_TYPE = "kbp-cms-preview";
const PREVIEW_READY_TYPE = "kbp-preview-ready";

const VIEWPORT_DIMENSIONS: Record<
  PreviewViewport,
  { width: number; height?: number; label: string }
> = {
  desktop: { width: 1280, label: "Desktop" },
  tablet: { width: 768, label: "Tablet" },
  mobile: { width: 390, height: 844, label: "Mobile" },
};

function sanitizePreviewPath(raw?: string): string {
  if (!raw || !raw.startsWith("/") || raw.startsWith("/admin")) return "/";
  return raw;
}

interface AdminLivePreviewProps {
  open: boolean;
  onClose: () => void;
  defaultHref: string;
  liveHref?: string;
  sections: CmsData;
  dirtyCount: number;
  expanded: boolean;
  onToggleExpand: () => void;
}

export function AdminLivePreview({
  open,
  onClose,
  defaultHref,
  liveHref = "/",
  sections,
  dirtyCount,
  expanded,
  onToggleExpand,
}: AdminLivePreviewProps) {
  const safeDefault = sanitizePreviewPath(defaultHref);
  const [previewUrl, setPreviewUrl] = useState<string>(safeDefault);
  const [viewport, setViewport] = useState<PreviewViewport>("desktop");
  const [reloadNonce, setReloadNonce] = useState(0);
  const [status, setStatus] = useState<"loading" | "ready" | "failed">("loading");
  const isLoaded = status === "ready";
  const [stageSize, setStageSize] = useState<{ w: number; h: number }>({
    w: 560,
    h: 720,
  });

  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const sectionsRef = useRef<CmsData>(sections);
  const prevDefaultRef = useRef<string>(safeDefault);
  const sentRef = useRef<{ doc: Document; sections: CmsData } | null>(null);
  const pendingRef = useRef<number | null>(null);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(VIEWPORT_STORAGE_KEY);
      if (saved === "desktop" || saved === "tablet" || saved === "mobile") {
        setViewport(saved);
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const handleViewportChange = (next: PreviewViewport) => {
    setViewport(next);
    try {
      window.localStorage.setItem(VIEWPORT_STORAGE_KEY, next);
    } catch {
      // Ignore storage errors
    }
  };

  // Follow the active Admin section's page automatically when navigating Admin
  useEffect(() => {
    if (prevDefaultRef.current !== safeDefault) {
      prevDefaultRef.current = safeDefault;
      if (previewUrl !== safeDefault) {
        setPreviewUrl(safeDefault);
        setStatus("loading");
      }
    }
  }, [safeDefault, previewUrl]);

  // Measure preview stage so scaled desktop/tablet/mobile frames stay crisp
  useEffect(() => {
    if (!open) return;
    const el = stageRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      const w = Math.round(width);
      const h = Math.round(height);
      if (w && h) {
        setStageSize(prev => prev.w === w && prev.h === h ? prev : { w, h });
      }
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [open]);

  // Send a snapshot once per document, then only the edited top-level keys.
  // AdminContext preserves the identity of every untouched CMS section.
  const pushDraft = useCallback((ready = false) => {
    const frame = iframeRef.current;
    const doc = frame?.contentDocument;
    const win = frame?.contentWindow;
    if (!doc || !win) return;
    const previous = sentRef.current?.doc === doc ? sentRef.current.sections : null;
    if (!previous && !ready) return;
    const next = sectionsRef.current;
    if (next === previous) return;
    const cms = previous
      ? Object.fromEntries(Object.entries(next).filter(([key, value]) =>
          previous[key as keyof CmsData] !== value))
      : next;
    if (Object.keys(cms).length) {
      win.postMessage({ type: PREVIEW_MESSAGE_TYPE, cms, patch: !!previous }, window.location.origin);
    }
    sentRef.current = { doc, sections: next };
  }, []);

  // Throttle instead of restarting a debounce on every keystroke. Continuous
  // typing still shows the most recent draft and the final edit always lands.
  useEffect(() => {
    sectionsRef.current = sections;
    if (!open || !sentRef.current || pendingRef.current !== null) return;
    pendingRef.current = window.setTimeout(() => {
      pendingRef.current = null;
      pushDraft();
    }, 100);
  }, [open, sections, pushDraft]);

  useEffect(() => {
    if (!open) {
      setStatus("loading");
      return;
    }
    if (status !== "loading") return;
    const timer = window.setTimeout(() => setStatus("failed"), 12000);
    return () => window.clearTimeout(timer);
  }, [open, previewUrl, reloadNonce, status]);

  // Respond immediately whenever the iframe mounts or reloads
  useEffect(() => {
    if (!open) return;
    const onMessage = (e: MessageEvent) => {
      if (e.origin !== window.location.origin) return;
      if (e.source !== iframeRef.current?.contentWindow) return;
      if (e.data?.type === PREVIEW_READY_TYPE) {
        setStatus("ready");
        pushDraft(true);
      }
    };
    window.addEventListener("message", onMessage);
    return () => {
      window.removeEventListener("message", onMessage);
      if (pendingRef.current !== null) window.clearTimeout(pendingRef.current);
      pendingRef.current = null;
      sentRef.current = null;
    };
  }, [open, pushDraft]);

  // Escape closes expanded overlay preview cleanly
  useEffect(() => {
    if (!open || !expanded) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, expanded, onClose]);

  const pageOptions = useMemo(() => {
    const services = (sections.home_departments || []).map((d) => ({
      value: `/services/${encodeURIComponent(d.id)}`,
      label: d.name,
    }));
    const projects = (sections.projects || []).map((p) => ({
      value: `/projects/${encodeURIComponent(p.slug)}`,
      label: p.title,
    }));
    return { services, projects };
  }, [sections.home_departments, sections.projects]);

  // Ensure current previewUrl is always selectable in the dropdown
  const isKnownOption = useMemo(() => {
    if (previewUrl.startsWith("/preview/")) {
      return PREVIEW_SECTION_MAP.has(previewUrl.slice("/preview/".length));
    }
    const staticValues = new Set([
      "/",
      "/about",
      "/projects",
      "/kbp-modular-kitchen",
      "/contact",
    ]);
    if (staticValues.has(previewUrl)) return true;
    if (pageOptions.services.some((s) => s.value === previewUrl)) return true;
    if (pageOptions.projects.some((p) => p.value === previewUrl)) return true;
    return false;
  }, [previewUrl, pageOptions]);

  const externalLiveHref = useMemo(() => {
    if (previewUrl.startsWith("/preview/")) {
      const def = PREVIEW_SECTION_MAP.get(previewUrl.slice("/preview/".length));
      return def?.liveHref || liveHref || "/";
    }
    return previewUrl || liveHref || "/";
  }, [previewUrl, liveHref]);

  const isSectionOnly = previewUrl.startsWith("/preview/");

  const handleReload = () => {
    setStatus("loading");
    setReloadNonce((n) => n + 1);
  };

  if (!open) return null;

  // Compute iframe dimensions & CSS scale
  const availW = Math.max(240, stageSize.w);
  const availH = Math.max(240, stageSize.h);

  const targetW = VIEWPORT_DIMENSIONS[viewport].width;
  const fillDesktopUnscaled = expanded && viewport === "desktop";
  const scale = fillDesktopUnscaled
    ? 1
    : Math.min(1, availW / targetW);
  const scaledHeight =
    viewport === "mobile"
      ? VIEWPORT_DIMENSIONS.mobile.height ?? 844
      : viewport === "desktop"
        ? Math.min(900, Math.max(640, Math.round(availH / scale)))
        : Math.max(520, Math.round(availH / scale));

  const wrapperClass = expanded
    ? "fixed inset-0 z-[70] flex flex-col bg-zinc-950/95 backdrop-blur-md"
    : "fixed inset-0 z-[70] flex flex-col bg-zinc-950/95 backdrop-blur-md xl:static xl:inset-auto xl:z-20 xl:flex xl:h-screen xl:w-[clamp(480px,42vw,720px)] xl:shrink-0 xl:flex-col xl:border-l xl:border-zinc-800/80 xl:bg-zinc-950 xl:sticky xl:top-0";

  return (
    <aside
      aria-label="Live website preview"
      className={wrapperClass}
      data-lenis-prevent=""
    >
      {/* Preview Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-800/80 bg-zinc-950 px-3 py-2.5">
        <div className="flex min-w-0 items-center gap-2">
          <span role="status" className={`rounded-full border px-2 py-1 font-mono text-[10px] uppercase tracking-wider ${
            isLoaded ? "border-emerald-500/35 text-emerald-300" : "border-zinc-600 text-zinc-200"
          }`}>
            {isLoaded ? "Live" : status === "failed" ? "Offline" : "Loading"}
          </span>

          {dirtyCount > 0 ? (
            <span className="hidden shrink-0 rounded-full border border-amber-500/35 bg-amber-500/10 px-2 py-0.5 text-[10.5px] font-medium text-amber-300 sm:inline-block">
              Draft · {dirtyCount} unsaved
            </span>
          ) : (
            <span className="hidden shrink-0 text-[10.5px] text-zinc-500 sm:inline-block">
              Synced
            </span>
          )}
        </div>

        <div className="flex items-center gap-1">
          {/* Viewport Switcher */}
          <div
            role="group"
            aria-label="Preview screen size"
            className="flex items-center rounded-lg border border-zinc-800 bg-zinc-900/70 p-0.5"
          >
            {(
              [
                { id: "desktop", icon: Monitor, title: "Desktop (1280px)" },
                { id: "tablet", icon: Tablet, title: "Tablet (768px)" },
                { id: "mobile", icon: Smartphone, title: "Mobile (390px)" },
              ] as const
            ).map(({ id, icon: Icon, title }) => (
              <button
                key={id}
                type="button"
                title={title}
                aria-label={title}
                aria-pressed={viewport === id}
                onClick={() => handleViewportChange(id)}
                className={`rounded-md p-1.5 transition ${
                  viewport === id
                    ? "admin-primary-btn bg-white text-zinc-950"
                    : "text-zinc-400 hover:text-zinc-100"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={handleReload}
            title="Reload preview"
            aria-label="Reload preview"
            className="rounded-lg border border-zinc-800 p-1.5 text-zinc-400 transition hover:border-zinc-600 hover:text-zinc-100"
          >
            <RefreshCw className="h-3.5 w-3.5" />
          </button>

          <a
            href={externalLiveHref}
            target="_blank"
            rel="noopener noreferrer"
            title="Open live page in new tab"
            aria-label="Open live page in new tab"
            className="rounded-lg border border-zinc-800 p-1.5 text-zinc-400 transition hover:border-zinc-600 hover:text-zinc-100"
          >
            <ExternalLink className="h-3.5 w-3.5" />
          </a>

          <button
            type="button"
            onClick={onToggleExpand}
            title={expanded ? "Dock side by side" : "Expand full preview"}
            aria-label={expanded ? "Dock side by side" : "Expand full preview"}
            className="hidden rounded-lg border border-zinc-800 p-1.5 text-zinc-400 transition hover:border-zinc-600 hover:text-zinc-100 xl:inline-flex"
          >
            {expanded ? (
              <Minimize2 className="h-3.5 w-3.5" />
            ) : (
              <Maximize2 className="h-3.5 w-3.5" />
            )}
          </button>

          <button
            type="button"
            onClick={onClose}
            title="Close preview"
            aria-label="Close preview"
            className="rounded-lg border border-zinc-800 p-1.5 text-zinc-400 transition hover:border-red-500/40 hover:text-red-300"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Page / Section Selector Bar */}
      <div className="flex items-center gap-2 border-b border-zinc-800/80 bg-zinc-900/40 px-3 py-2">
        <label
          htmlFor="admin-preview-url"
          className="shrink-0 font-mono text-[10px] uppercase tracking-wider text-zinc-500"
        >
          {isSectionOnly ? "Section" : "Page"}
        </label>
        <select
          id="admin-preview-url"
          value={previewUrl}
          onChange={(e) => {
            setStatus("loading");
            setPreviewUrl(e.target.value);
          }}
          className="min-w-0 flex-1 rounded-lg border border-zinc-800 bg-zinc-950 px-2.5 py-1.5 text-xs text-zinc-100 focus:border-zinc-500 focus:outline-none"
        >
          {!isKnownOption ? (
            <option value={previewUrl}>{previewUrl}</option>
          ) : null}
          {PREVIEW_GROUPS.map((group) => (
            <optgroup key={group} label={`Section Only · ${group}`}>
              {PREVIEW_SECTIONS.filter((s) => s.group === group).map((s) => (
                <option key={s.id} value={`/preview/${s.id}`}>
                  {s.label}
                </option>
              ))}
            </optgroup>
          ))}
          <optgroup label="Full Pages (Optional)">
            <option value="/">Full Home (/)</option>
            <option value="/about">Full About (/about)</option>
            <option value="/projects">Full Projects (/projects)</option>
            <option value="/kbp-modular-kitchen">
              Full Modular Furniture (/kbp-modular-kitchen)
            </option>
            <option value="/contact">Full Contact (/contact)</option>
          </optgroup>
          {pageOptions.services.length > 0 ? (
            <optgroup label="Service Pages">
              {pageOptions.services.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.label}
                </option>
              ))}
            </optgroup>
          ) : null}
          {pageOptions.projects.length > 0 ? (
            <optgroup label="Project Detail Pages">
              {pageOptions.projects.map((p) => (
                <option key={p.value} value={p.value}>
                  {p.label}
                </option>
              ))}
            </optgroup>
          ) : null}
        </select>

        {previewUrl !== safeDefault ? (
          <button
            type="button"
            onClick={() => {
              setStatus("loading");
              setPreviewUrl(safeDefault);
            }}
            className="shrink-0 rounded-lg border border-zinc-800 px-2 py-1 text-[10.5px] text-zinc-300 transition hover:border-zinc-600 hover:text-white"
            title={`Jump to ${safeDefault}`}
          >
            Match section
          </button>
        ) : null}
      </div>

      {/* Live Preview Stage */}
      <div
        ref={stageRef}
        className={`relative flex min-h-0 flex-1 items-start justify-center overflow-auto bg-zinc-900/60 ${
          fillDesktopUnscaled ? "p-0" : "p-3"
        }`}
      >
        {status === "failed" ? (
          <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-zinc-950 p-4 text-center text-sm text-zinc-200">
            <p role="alert">Preview did not respond. Your edits are still in the editor.</p>
            <button type="button" className="rounded border border-zinc-500 px-4 py-2" onClick={handleReload}>
              Retry preview
            </button>
          </div>
        ) : !isLoaded ? (
          <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center bg-zinc-950/60">
            <span className="rounded-full border border-zinc-800 bg-zinc-900 px-3 py-1.5 font-mono text-[10px] uppercase tracking-widest text-zinc-300">
              Loading live preview...
            </span>
          </div>
        ) : null}

        <div
          className={fillDesktopUnscaled
            ? "h-full w-full overflow-hidden"
            : "relative shrink-0 overflow-hidden rounded-xl bg-white shadow-2xl"}
          style={fillDesktopUnscaled ? undefined : {
            width: Math.round(targetW * scale),
            height: Math.round(scaledHeight * scale),
          }}
        >
          <iframe
            key={`${previewUrl}-${reloadNonce}`}
            ref={iframeRef}
            src={previewUrl}
            title="Live site preview"
            onLoad={() => {
              if (sentRef.current && sentRef.current.doc !== iframeRef.current?.contentDocument) setStatus("loading");
              iframeRef.current?.contentWindow?.postMessage(
                { type: "kbp-preview-ping" }, window.location.origin
              );
            }}
            style={fillDesktopUnscaled ? undefined : {
              width: targetW,
              height: scaledHeight,
              transform: `scale(${scale})`,
              transformOrigin: "top left",
            }}
            className="block h-full w-full border-0 bg-white"
          />
        </div>
      </div>

      {/* Bottom Hint Bar */}
      <div className="flex items-center justify-between gap-2 border-t border-zinc-800/80 bg-zinc-950 px-3 py-1.5 text-[10.5px] text-zinc-500">
        <span>
          Edits preview immediately here before saving · Click{" "}
          <strong className="font-medium text-zinc-300">Save Changes</strong> to
          publish live.
        </span>
        <span className="shrink-0 font-mono text-[10px] uppercase tracking-wider">
          {fillDesktopUnscaled
            ? "100%"
            : `${targetW}px · ${Math.round(scale * 100)}%`}
        </span>
      </div>
    </aside>
  );
}
