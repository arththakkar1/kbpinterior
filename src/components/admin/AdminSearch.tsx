"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  ArrowRight,
  FileText,
  FolderKanban,
  Search,
  X,
} from "lucide-react";
import type { CmsData } from "@/lib/cms-defaults";
import { useAdmin } from "./AdminContext";

export interface AdminSearchPageItem {
  href: string;
  title: string;
  breadcrumb: string;
}

interface ContentMatch {
  id: string;
  href: string;
  section: string;
  label: string;
  value: string;
  projectSlug?: string;
}

type MatchMode = "all" | "any";

const MAX_INITIAL_RESULTS = 80;

function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function humanizeKey(key: string): string {
  return key
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .replace(/[_-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/^\w/, (c) => c.toUpperCase());
}

function routeForCmsPath(
  topKey: string,
  segments: string[],
  rootObject: unknown
): { href: string; section: string; projectSlug?: string } {
  const first = segments[0] || "";

  switch (topKey) {
    case "song":
      return { href: "/admin/global/song", section: "Global · Song" };
    case "footer_contact":
      return { href: "/admin/global/footer", section: "Global · Footer" };
    case "site_navigation":
      return {
        href: "/admin/global/navigation",
        section: "Global · Navigation",
      };
    case "site_seo":
      return { href: "/admin/global", section: "Global · SEO" };
    case "home_hero":
      return { href: "/admin/home/hero", section: "Home · Hero" };
    case "home_stats":
      return { href: "/admin/home/stats", section: "Home · Stats Band" };
    case "home_copy":
      return { href: "/admin/home/departments", section: "Home · Copy" };
    case "home_departments":
      return {
        href: "/admin/home/departments",
        section: "Home · Departments",
      };
    case "home_selected_projects":
      return {
        href: "/admin/home/selected-projects",
        section: "Home · Selected Projects",
      };
    case "home_transition":
      return {
        href: "/admin/home/transition",
        section: "Home · Interlude & Handoff",
      };
    case "home_before_after":
      return {
        href: "/admin/home/before-after",
        section: "Home · Before & After",
      };
    case "home_turnkey":
      return {
        href: "/admin/home/turnkey",
        section: "Home · Turnkey Scope",
      };
    case "home_clients":
      return { href: "/admin/home/clients", section: "Home · Clients" };
    case "home_enquiry":
      return { href: "/admin/home/enquiry", section: "Home · Final Enquiry" };
    case "projects_page":
      if (first === "beforeAfterByTab")
        return {
          href: "/admin/projects/before-after",
          section: "Projects · Before & After",
        };
      return { href: "/admin/projects/hero", section: "Projects · Page Copy" };
    case "projects": {
      const idx = Number(first);
      const proj =
        Array.isArray(rootObject) && Number.isInteger(idx)
          ? (rootObject[idx] as { slug?: string; title?: string } | undefined)
          : undefined;
      const slug = typeof proj?.slug === "string" ? proj.slug : undefined;
      return {
        href: slug
          ? `/admin/projects/archive?project=${encodeURIComponent(slug)}`
          : "/admin/projects/archive",
        section: proj?.title
          ? `Project · ${proj.title}`
          : "Projects · Archive",
        projectSlug: slug,
      };
    }
    case "contact_page":
      return { href: "/admin/contact", section: "Contact Page" };
    case "about_page": {
      if (first === "hero")
        return { href: "/admin/about/hero", section: "About · Hero" };
      if (first === "heritageTag" || first === "chapters")
        return { href: "/admin/about/heritage", section: "About · Heritage" };
      if (first === "founder")
        return { href: "/admin/about/founder", section: "About · Leadership" };
      if (first === "sectorsSection")
        return { href: "/admin/about/sectors", section: "About · 7 Sectors" };
      if (first === "methodology")
        return {
          href: "/admin/about/methodology",
          section: "About · Methodology",
        };
      if (first === "trustedCompanies")
        return { href: "/admin/about/trusted", section: "About · Trusted By" };
      if (first === "manufacturing" || first === "closing")
        return {
          href: "/admin/about/manufacturing",
          section: "About · Manufacturing",
        };
      return { href: "/admin/about", section: "About Page" };
    }
    case "modular_kitchen_page": {
      if (first === "hero")
        return {
          href: "/admin/modular-kitchen/hero",
          section: "Kitchens · Hero",
        };
      if (first.startsWith("philosophy"))
        return {
          href: "/admin/modular-kitchen/philosophy",
          section: "Kitchens · Philosophy",
        };
      if (first.startsWith("collections") || first.startsWith("catalogue"))
        return {
          href: "/admin/modular-kitchen/collections",
          section: "Kitchens · Collections",
        };
      if (first.startsWith("materials"))
        return {
          href: "/admin/modular-kitchen/materials",
          section: "Kitchens · Materials",
        };
      if (first.startsWith("services"))
        return {
          href: "/admin/modular-kitchen/services",
          section: "Kitchens · Services",
        };
      if (first.startsWith("downloads"))
        return {
          href: "/admin/modular-kitchen/downloads",
          section: "Kitchens · Downloads",
        };
      if (first === "consultation")
        return {
          href: "/admin/modular-kitchen/consultation",
          section: "Kitchens · Consultation",
        };
      return { href: "/admin/modular-kitchen", section: "Modular Furniture" };
    }
    default:
      return { href: "/admin", section: humanizeKey(topKey) };
  }
}

function buildContentIndex(sections: CmsData): ContentMatch[] {
  const entries: ContentMatch[] = [];

  const visit = (
    topKey: string,
    rootValue: unknown,
    node: unknown,
    segments: string[],
    labelParts: string[]
  ) => {
    if (typeof node === "string") {
      const trimmed = node.trim();
      if (!trimmed || trimmed.startsWith("data:")) return;
      const route = routeForCmsPath(topKey, segments, rootValue);
      entries.push({
        id: `${topKey}:${segments.join(".")}`,
        href: route.href,
        section: route.section,
        label: labelParts.join(" → ") || humanizeKey(topKey),
        value: trimmed,
        projectSlug: route.projectSlug,
      });
      return;
    }

    if (typeof node === "number") {
      const route = routeForCmsPath(topKey, segments, rootValue);
      entries.push({
        id: `${topKey}:${segments.join(".")}`,
        href: route.href,
        section: route.section,
        label: labelParts.join(" → ") || humanizeKey(topKey),
        value: String(node),
        projectSlug: route.projectSlug,
      });
      return;
    }

    if (Array.isArray(node)) {
      node.forEach((item, idx) => {
        const obj =
          item && typeof item === "object"
            ? (item as Record<string, unknown>)
            : null;
        const friendly =
          (typeof obj?.title === "string" && obj.title.trim()) ||
          (typeof obj?.name === "string" && obj.name.trim()) ||
          (typeof obj?.label === "string" && obj.label.trim()) ||
          (typeof obj?.caption === "string" && obj.caption.trim()) ||
          (typeof obj?.tab === "string" && obj.tab.trim()) ||
          `#${idx + 1}`;
        visit(
          topKey,
          rootValue,
          item,
          [...segments, String(idx)],
          [...labelParts, friendly]
        );
      });
      return;
    }

    if (node && typeof node === "object") {
      for (const [key, val] of Object.entries(node as Record<string, unknown>)) {
        if (key === "id" || key === "span" || key === "aspect") continue;
        visit(
          topKey,
          rootValue,
          val,
          [...segments, key],
          [...labelParts, humanizeKey(key)]
        );
      }
    }
  };

  for (const [topKey, topVal] of Object.entries(sections)) {
    visit(topKey, topVal, topVal, [], []);
  }

  return entries;
}

function makeSnippet(text: string, words: string[]): string {
  if (text.length <= 150) return text;
  const lower = text.toLowerCase();
  let firstPos = -1;
  for (const w of words) {
    const idx = lower.indexOf(w);
    if (idx !== -1 && (firstPos === -1 || idx < firstPos)) firstPos = idx;
  }
  if (firstPos <= 45) return `${text.slice(0, 150).trim()}…`;
  const start = Math.max(0, firstPos - 45);
  const end = Math.min(text.length, start + 150);
  return `${start > 0 ? "…" : ""}${text.slice(start, end).trim()}${end < text.length ? "…" : ""}`;
}

function HighlightedText({
  text,
  words,
  wholeWord,
}: {
  text: string;
  words: string[];
  wholeWord: boolean;
}) {
  if (words.length === 0) return <>{text}</>;
  const pattern = words
    .map((w) => (wholeWord ? `\\b${escapeRegex(w)}\\b` : escapeRegex(w)))
    .join("|");
  const regex = new RegExp(`(${pattern})`, "gi");
  const parts = text.split(regex);
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <mark
            key={i}
            className="admin-search-mark rounded px-0.5 font-medium"
          >
            {part}
          </mark>
        ) : (
          <span key={i}>{part}</span>
        )
      )}
    </>
  );
}

export function AdminSearchTrigger({
  onClick,
  fullWidth = false,
}: {
  onClick: () => void;
  fullWidth?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900/70 px-3 py-2 text-xs text-zinc-400 transition hover:border-zinc-600 hover:text-zinc-100 ${
        fullWidth ? "w-full justify-between" : "justify-between sm:min-w-[200px]"
      }`}
      aria-label="Search admin panel"
    >
      <span className="flex items-center gap-2 truncate">
        <Search className="h-3.5 w-3.5 shrink-0" />
        <span className="truncate">Search every word…</span>
      </span>
      <kbd className="hidden rounded border border-zinc-700 bg-zinc-950 px-1.5 py-0.5 font-mono text-[10px] text-zinc-400 sm:inline-block">
        ⌘K
      </kbd>
    </button>
  );
}

export function AdminSearchModal({
  open,
  onClose,
  pages,
}: {
  open: boolean;
  onClose: () => void;
  pages: AdminSearchPageItem[];
}) {
  const { sections } = useAdmin();
  const router = useRouter();
  const pathname = usePathname();
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [mode, setMode] = useState<MatchMode>("all");
  const [wholeWord, setWholeWord] = useState(false);
  const [showAll, setShowAll] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const contentIndex = useMemo(() => buildContentIndex(sections), [sections]);

  useEffect(() => {
    if (open) {
      setShowAll(false);
      setActiveIndex(0);
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [open]);

  const words = useMemo(
    () =>
      Array.from(
        new Set(
          query
            .trim()
            .toLowerCase()
            .split(/\s+/)
            .filter(Boolean)
        )
      ),
    [query]
  );

  const matchesWord = useMemo(() => {
    if (!wholeWord) {
      return (haystack: string, word: string) => haystack.includes(word);
    }
    const cache = new Map<string, RegExp>();
    return (haystack: string, word: string) => {
      let rx = cache.get(word);
      if (!rx) {
        rx = new RegExp(`\\b${escapeRegex(word)}\\b`, "i");
        cache.set(word, rx);
      }
      return rx.test(haystack);
    };
  }, [wholeWord]);

  const matchedPages = useMemo(() => {
    if (words.length === 0) return pages.slice(0, 8);
    return pages.filter((p) => {
      const hay = `${p.title} ${p.breadcrumb} ${p.href}`.toLowerCase();
      return mode === "all"
        ? words.every((w) => matchesWord(hay, w))
        : words.some((w) => matchesWord(hay, w));
    });
  }, [pages, words, mode, matchesWord]);

  const matchedContent = useMemo(() => {
    if (words.length === 0) return [];
    const results: ContentMatch[] = [];
    for (const item of contentIndex) {
      const hay = `${item.section} ${item.label} ${item.value}`.toLowerCase();
      const ok =
        mode === "all"
          ? words.every((w) => matchesWord(hay, w))
          : words.some((w) => matchesWord(hay, w));
      if (ok) results.push(item);
    }
    return results;
  }, [contentIndex, words, mode, matchesWord]);

  const visibleContent = showAll
    ? matchedContent
    : matchedContent.slice(0, MAX_INITIAL_RESULTS);

  const flatTargets = useMemo(
    () => [
      ...matchedPages.map((p) => ({
        href: p.href,
        projectSlug: undefined as string | undefined,
      })),
      ...visibleContent.map((c) => ({
        href: c.href,
        projectSlug: c.projectSlug,
      })),
    ],
    [matchedPages, visibleContent]
  );

  useEffect(() => {
    setActiveIndex(0);
  }, [query, mode, wholeWord]);

  if (!open) return null;

  const navigate = (href: string, projectSlug?: string) => {
    onClose();
    if (projectSlug && pathname === "/admin/projects/archive") {
      window.dispatchEvent(
        new CustomEvent("kbp-admin:open-project", {
          detail: { slug: projectSlug },
        })
      );
      return;
    }
    router.push(href);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      e.preventDefault();
      onClose();
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) =>
        flatTargets.length > 0 ? (prev + 1) % flatTargets.length : 0
      );
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) =>
        flatTargets.length > 0
          ? (prev - 1 + flatTargets.length) % flatTargets.length
          : 0
      );
    } else if (e.key === "Enter" && flatTargets[activeIndex]) {
      e.preventDefault();
      const target = flatTargets[activeIndex];
      navigate(target.href, target.projectSlug);
    }
  };

  return (
    <div
      className="admin-search-modal fixed inset-0 z-[100] flex items-start justify-center bg-black/70 p-4 pt-[10vh] backdrop-blur-sm"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      onKeyDown={handleKeyDown}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Search admin panel and all website content"
        className="flex max-h-[78vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950 shadow-2xl"
      >
        {/* Search Input Header */}
        <div className="flex items-center gap-3 border-b border-zinc-800/80 px-4 py-3.5">
          <Search className="h-4 w-4 shrink-0 text-zinc-400" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search pages, projects, headings, addresses, or any word…"
            className="w-full bg-transparent text-sm text-zinc-100 placeholder:text-zinc-500 focus:outline-none"
          />
          {query ? (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="rounded-md p-1 text-zinc-400 hover:bg-zinc-800 hover:text-zinc-100"
              aria-label="Clear search"
            >
              <X className="h-4 w-4" />
            </button>
          ) : null}
          <button
            type="button"
            onClick={onClose}
            className="rounded-md border border-zinc-800 px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-zinc-400 hover:bg-zinc-900 hover:text-zinc-100"
          >
            Esc
          </button>
        </div>

        {/* Search Mode Controls */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-800/80 bg-zinc-900/40 px-4 py-2 text-[11px]">
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setMode("all")}
              className={`rounded-md border px-2.5 py-1 font-medium transition ${
                mode === "all"
                  ? "admin-nav-active border-transparent bg-white text-zinc-950"
                  : "border-zinc-800 text-zinc-400 hover:text-zinc-100"
              }`}
            >
              All words
            </button>
            <button
              type="button"
              onClick={() => setMode("any")}
              className={`rounded-md border px-2.5 py-1 font-medium transition ${
                mode === "any"
                  ? "admin-nav-active border-transparent bg-white text-zinc-950"
                  : "border-zinc-800 text-zinc-400 hover:text-zinc-100"
              }`}
            >
              Any word
            </button>
            <button
              type="button"
              onClick={() => setWholeWord((v) => !v)}
              className={`rounded-md border px-2.5 py-1 font-medium transition ${
                wholeWord
                  ? "border-amber-500/50 bg-amber-500/15 text-amber-300"
                  : "border-zinc-800 text-zinc-400 hover:text-zinc-100"
              }`}
            >
              Exact word
            </button>
          </div>
          <span className="font-mono text-[10px] text-zinc-400">
            {words.length === 0
              ? `${contentIndex.length} searchable text fields`
              : `${matchedPages.length} pages · ${matchedContent.length} matches`}
          </span>
        </div>

        {/* Results */}
        <div
          data-lenis-prevent=""
          className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-2.5"
        >
          {matchedPages.length === 0 && matchedContent.length === 0 ? (
            <div className="px-4 py-12 text-center">
              <p className="text-sm font-medium text-zinc-200">
                No matches for “{query}”
              </p>
              <p className="mt-1 text-xs text-zinc-500">
                Try switching to “Any word” or disabling “Exact word”.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {matchedPages.length > 0 ? (
                <div>
                  <p className="px-2.5 pb-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-500">
                    Admin Pages ({matchedPages.length})
                  </p>
                  <div className="space-y-0.5">
                    {matchedPages.map((p, idx) => {
                      const active = idx === activeIndex;
                      return (
                        <button
                          key={p.href}
                          type="button"
                          onMouseEnter={() => setActiveIndex(idx)}
                          onClick={() => navigate(p.href)}
                          className={`flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2 text-left transition ${
                            active
                              ? "bg-zinc-800/90 text-white"
                              : "text-zinc-300 hover:bg-zinc-900"
                          }`}
                        >
                          <div className="flex min-w-0 items-center gap-2.5">
                            <FileText className="h-3.5 w-3.5 shrink-0 text-zinc-400" />
                            <div className="min-w-0">
                              <span className="block truncate text-xs font-medium">
                                <HighlightedText
                                  text={p.title}
                                  words={words}
                                  wholeWord={wholeWord}
                                />
                              </span>
                              <span className="block truncate text-[11px] text-zinc-500">
                                {p.breadcrumb}
                              </span>
                            </div>
                          </div>
                          <ArrowRight className="h-3.5 w-3.5 shrink-0 opacity-60" />
                        </button>
                      );
                    })}
                  </div>
                </div>
              ) : null}

              {visibleContent.length > 0 ? (
                <div>
                  <p className="px-2.5 pb-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-500">
                    Matching Words Across Website ({matchedContent.length})
                  </p>
                  <div className="space-y-1">
                    {visibleContent.map((item, i) => {
                      const idx = matchedPages.length + i;
                      const active = idx === activeIndex;
                      return (
                        <button
                          key={`${item.id}-${i}`}
                          type="button"
                          onMouseEnter={() => setActiveIndex(idx)}
                          onClick={() => navigate(item.href, item.projectSlug)}
                          className={`flex w-full items-start justify-between gap-3 rounded-lg border px-3 py-2.5 text-left transition ${
                            active
                              ? "border-zinc-700 bg-zinc-800/80 text-white"
                              : "border-transparent text-zinc-300 hover:bg-zinc-900"
                          }`}
                        >
                          <div className="flex min-w-0 items-start gap-2.5">
                            <FolderKanban className="mt-0.5 h-3.5 w-3.5 shrink-0 text-zinc-400" />
                            <div className="min-w-0 space-y-0.5">
                              <div className="flex flex-wrap items-center gap-1.5">
                                <span className="rounded bg-zinc-800 px-1.5 py-0.5 font-mono text-[10px] text-zinc-300">
                                  {item.section}
                                </span>
                                <span className="truncate text-[11px] text-zinc-500">
                                  {item.label}
                                </span>
                              </div>
                              <p className="text-xs leading-relaxed text-zinc-200">
                                <HighlightedText
                                  text={makeSnippet(item.value, words)}
                                  words={words}
                                  wholeWord={wholeWord}
                                />
                              </p>
                            </div>
                          </div>
                          <ArrowRight className="mt-1 h-3.5 w-3.5 shrink-0 opacity-60" />
                        </button>
                      );
                    })}
                  </div>

                  {matchedContent.length > MAX_INITIAL_RESULTS && !showAll ? (
                    <button
                      type="button"
                      onClick={() => setShowAll(true)}
                      className="mt-2 w-full rounded-lg border border-zinc-800 bg-zinc-900/60 px-3 py-2 text-xs font-medium text-zinc-200 transition hover:bg-zinc-800"
                    >
                      Show all {matchedContent.length} matches
                    </button>
                  ) : null}
                </div>
              ) : null}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
