"use client";

import { APP_API } from "@/lib/app-api";
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Calendar,
  ChevronDown,
  ChevronRight,
  Clock,
  Download,
  FileSpreadsheet,
  FileText,
  Inbox,
  Mail,
  MapPin,
  Phone,
  RefreshCw,
  Search,
  Trash2,
  X,
} from "lucide-react";
import type {
  InquiryFormType,
  InquiryRecord,
  InquiryStatus,
} from "@/lib/pb";
import { useAdmin } from "../AdminContext";
import { ConfirmDeleteButton, EmptyState, SectionCard } from "../ui";

const FORM_TYPE_LABELS: Record<InquiryFormType, string> = {
  contact: "Contact Form",
  design: "Project Enquiry",
  turnkey: "Turnkey Brief",
  visit: "Visit Request",
  kitchen: "Modular Furniture",
};

const FORM_FILTERS: ("all" | InquiryFormType)[] = [
  "all",
  "contact",
  "design",
  "turnkey",
  "visit",
  "kitchen",
];

const STATUS_FILTERS: ("all" | InquiryStatus)[] = [
  "all",
  "new",
  "contacted",
  "closed",
];

const STATUS_BADGE: Record<InquiryStatus, string> = {
  new: "border-amber-500/40 bg-amber-500/15 text-amber-300",
  contacted: "border-zinc-600 bg-zinc-800 text-zinc-200",
  closed: "border-emerald-500/40 bg-emerald-500/15 text-emerald-200",
};

type BulkDeleteScope =
  | "before7d"
  | "before30d"
  | "before90d"
  | "beforeCustom"
  | "all";

const BULK_DELETE_OPTIONS: { id: BulkDeleteScope; label: string; desc: string }[] = [
  { id: "before7d", label: "Before 7 Days", desc: "Delete submissions older than 7 days" },
  { id: "before30d", label: "Before 1 Month", desc: "Delete submissions older than 30 days" },
  { id: "before90d", label: "Before 3 Months", desc: "Delete submissions older than 90 days" },
  { id: "beforeCustom", label: "Before Custom Date", desc: "Delete submissions before a chosen date" },
  { id: "all", label: "All Time", desc: "Permanently delete every matching submission" },
];

function computeDeleteCutoff(
  scope: BulkDeleteScope,
  customBeforeDate: string
): { beforeIso?: string; label: string } {
  if (scope === "all") return { label: "All Time" };
  const now = new Date();
  if (scope === "before7d") {
    return {
      beforeIso: new Date(now.getTime() - 7 * 86400_000).toISOString(),
      label: "Before 7 days",
    };
  }
  if (scope === "before30d") {
    return {
      beforeIso: new Date(now.getTime() - 30 * 86400_000).toISOString(),
      label: "Before 30 days",
    };
  }
  if (scope === "before90d") {
    return {
      beforeIso: new Date(now.getTime() - 90 * 86400_000).toISOString(),
      label: "Before 90 days",
    };
  }
  if (customBeforeDate) {
    const [y, m, d] = customBeforeDate.split("-").map(Number);
    if (y && m && d) {
      return {
        beforeIso: new Date(y, m - 1, d, 0, 0, 0, 0).toISOString(),
        label: `Before ${customBeforeDate}`,
      };
    }
  }
  return { label: "Select date" };
}

type ExportFormat = "csv" | "xlsx";
type TimeRangePreset =
  | "all"
  | "today"
  | "7d"
  | "30d"
  | "90d"
  | "month"
  | "custom";

const TIME_RANGE_OPTIONS: { id: TimeRangePreset; label: string }[] = [
  { id: "all", label: "All Time" },
  { id: "today", label: "Today" },
  { id: "7d", label: "Last 7 Days" },
  { id: "30d", label: "Last 30 Days" },
  { id: "90d", label: "Last 90 Days" },
  { id: "month", label: "This Month" },
  { id: "custom", label: "Custom Range" },
];

function computeDateWindow(
  preset: TimeRangePreset,
  customFrom: string,
  customTo: string
): { fromIso?: string; toIso?: string; label: string } {
  const now = new Date();
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 0, 0, 0, 0);
  const endOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 23, 59, 59, 999);

  if (preset === "all") return { label: "All Time" };
  if (preset === "today") {
    return {
      fromIso: startOfToday.toISOString(),
      toIso: endOfToday.toISOString(),
      label: "Today",
    };
  }
  if (preset === "7d") {
    const start = new Date(startOfToday);
    start.setDate(start.getDate() - 6);
    return { fromIso: start.toISOString(), toIso: endOfToday.toISOString(), label: "Last 7 Days" };
  }
  if (preset === "30d") {
    const start = new Date(startOfToday);
    start.setDate(start.getDate() - 29);
    return { fromIso: start.toISOString(), toIso: endOfToday.toISOString(), label: "Last 30 Days" };
  }
  if (preset === "90d") {
    const start = new Date(startOfToday);
    start.setDate(start.getDate() - 89);
    return { fromIso: start.toISOString(), toIso: endOfToday.toISOString(), label: "Last 90 Days" };
  }
  if (preset === "month") {
    const start = new Date(now.getFullYear(), now.getMonth(), 1, 0, 0, 0, 0);
    return { fromIso: start.toISOString(), toIso: endOfToday.toISOString(), label: "This Month" };
  }

  // custom
  let fromIso: string | undefined;
  let toIso: string | undefined;
  if (customFrom) {
    const [y, m, d] = customFrom.split("-").map(Number);
    if (y && m && d) fromIso = new Date(y, m - 1, d, 0, 0, 0, 0).toISOString();
  }
  if (customTo) {
    const [y, m, d] = customTo.split("-").map(Number);
    if (y && m && d) toIso = new Date(y, m - 1, d, 23, 59, 59, 999).toISOString();
  }
  const label =
    customFrom && customTo
      ? `${customFrom} to ${customTo}`
      : customFrom
        ? `From ${customFrom}`
        : customTo
          ? `Until ${customTo}`
          : "Custom Range";
  return { fromIso, toIso, label };
}

function formatDateTime(iso: string): string {
  if (!iso) return "Just now";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function InquiriesEditor() {
  const { authenticated, notify, setNewInquiriesCount } = useAdmin();
  const [items, setItems] = useState<InquiryRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [formFilter, setFormFilter] = useState<"all" | InquiryFormType>("all");
  const [statusFilter, setStatusFilter] = useState<"all" | InquiryStatus>("all");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const PAGE_SIZE = 25;
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [exportOpen, setExportOpen] = useState(false);
  const [exportFormat, setExportFormat] = useState<ExportFormat>("xlsx");
  const [timePreset, setTimePreset] = useState<TimeRangePreset>("30d");
  const [customFrom, setCustomFrom] = useState("");
  const [customTo, setCustomTo] = useState("");
  const [applyPageFilters, setApplyPageFilters] = useState(true);
  const [exporting, setExporting] = useState(false);

  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deleteScope, setDeleteScope] = useState<BulkDeleteScope>("before30d");
  const [customBeforeDate, setCustomBeforeDate] = useState("");
  const [deleteRespectFilters, setDeleteRespectFilters] = useState(false);
  const [deleteConfirmText, setDeleteConfirmText] = useState("");
  const [deletingBulk, setDeletingBulk] = useState(false);
  const [deleteCutoff, setDeleteCutoff] = useState<{
    beforeIso?: string;
    label: string;
  }>({ label: "Before 30 days" });

  const deletePreviewCount = useMemo(() => {
    if (!deleteOpen) return 0;
    const base = deleteRespectFilters
      ? items.filter((item) => {
          if (formFilter !== "all" && item.formType !== formFilter) return false;
          if (statusFilter !== "all" && item.status !== statusFilter) return false;
          return true;
        })
      : items;
    if (deleteScope === "all") return base.length;
    if (!deleteCutoff.beforeIso) return 0;
    const cutoffMs = Date.parse(deleteCutoff.beforeIso);
    return base.filter((item) => {
      const t = Date.parse(item.submittedAt || "");
      return !Number.isNaN(t) && t < cutoffMs;
    }).length;
  }, [
    deleteOpen,
    deleteRespectFilters,
    deleteScope,
    deleteCutoff,
    items,
    formFilter,
    statusFilter,
  ]);

  const handleBulkDelete = async () => {
    if (deleteScope === "beforeCustom" && !customBeforeDate) {
      notify("Please select a cutoff date", true);
      return;
    }
    if (deleteConfirmText.trim().toUpperCase() !== "DELETE") {
      notify('Type "DELETE" to confirm bulk deletion', true);
      return;
    }

    const activeCutoff = computeDeleteCutoff(deleteScope, customBeforeDate);
    setDeletingBulk(true);
    try {
      const res = await fetch(`${APP_API}/admin/inquiries/bulk`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          scope: deleteScope,
          beforeIso: activeCutoff.beforeIso,
          formType: deleteRespectFilters ? formFilter : "all",
          status: deleteRespectFilters ? statusFilter : "all",
        }),
      });
      const json = (await res.json()) as {
        deletedCount?: number;
        failedCount?: number;
        error?: string;
      };
      if (!res.ok) throw new Error(json.error || "Bulk delete failed");

      setDeleteOpen(false);
      setDeleteConfirmText("");
      setExpandedId(null);
      setPage(1);
      await loadInquiries();
      notify(
        `Deleted ${json.deletedCount ?? 0} submission${(json.deletedCount ?? 0) === 1 ? "" : "s"}${
          json.failedCount ? ` (${json.failedCount} failed)` : ""
        }`
      );
    } catch (err) {
      notify(err instanceof Error ? err.message : "Bulk delete failed", true);
    } finally {
      setDeletingBulk(false);
    }
  };

  const loadInquiries = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch(`${APP_API}/admin/inquiries`, { cache: "no-store" });
      if (!res.ok) throw new Error("Failed to load submissions");
      const json = (await res.json()) as { items?: InquiryRecord[] };
      const list = json.items || [];
      setItems(list);
    } catch {
      notify("Could not load form submissions", true);
    } finally {
      setLoading(false);
    }
  }, [notify]);

  useEffect(() => {
    if (authenticated !== true) return;
    void loadInquiries();
  }, [authenticated, loadInquiries]);

  const counts = useMemo(
    () => ({
      total: items.length,
      new: items.filter((i) => i.status === "new").length,
      contacted: items.filter((i) => i.status === "contacted").length,
      closed: items.filter((i) => i.status === "closed").length,
    }),
    [items]
  );

  useEffect(() => {
    if (authenticated !== true || loading) return;
    setNewInquiriesCount(counts.new);
  }, [authenticated, loading, counts.new, setNewInquiriesCount]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      if (formFilter !== "all" && item.formType !== formFilter) return false;
      if (statusFilter !== "all" && item.status !== statusFilter) return false;
      if (!q) return true;
      const haystack = [
        item.name,
        item.email,
        item.phone,
        item.city,
        item.subject,
        item.message,
        item.formType,
        JSON.stringify(item.details || {}),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [items, formFilter, statusFilter, query]);

  useEffect(() => {
    setPage(1);
  }, [formFilter, statusFilter, query]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageStart = (safePage - 1) * PAGE_SIZE;
  const paginatedItems = filtered.slice(pageStart, pageStart + PAGE_SIZE);

  const handleStatusChange = async (id: string, nextStatus: InquiryStatus) => {
    setUpdatingId(id);
    try {
      const res = await fetch(`${APP_API}/admin/inquiries/${encodeURIComponent(id)}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: nextStatus }),
      });
      if (!res.ok) throw new Error("Update failed");
      setItems((prev) =>
        prev.map((i) => (i.id === id ? { ...i, status: nextStatus } : i))
      );
      notify(`Marked as ${nextStatus}`);
    } catch {
      notify("Failed to update status", true);
    } finally {
      setUpdatingId(null);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      const res = await fetch(`${APP_API}/admin/inquiries/${encodeURIComponent(id)}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Delete failed");
      setItems((prev) => prev.filter((i) => i.id !== id));
      if (expandedId === id) setExpandedId(null);
      notify("Deleted submission");
    } catch {
      notify("Failed to delete submission", true);
    }
  };

  const [exportWindow, setExportWindow] = useState<{
    fromIso?: string;
    toIso?: string;
    label: string;
  }>({ label: "Last 30 Days" });

  const exportPreviewCount = useMemo(() => {
    if (!exportOpen) return 0;
    const base = applyPageFilters ? filtered : items;
    const fromMs = exportWindow.fromIso ? Date.parse(exportWindow.fromIso) : NaN;
    const toMs = exportWindow.toIso ? Date.parse(exportWindow.toIso) : NaN;
    return base.filter((item) => {
      const t = Date.parse(item.submittedAt || "");
      if (!Number.isNaN(fromMs) && (Number.isNaN(t) || t < fromMs)) return false;
      if (!Number.isNaN(toMs) && (Number.isNaN(t) || t > toMs)) return false;
      return true;
    }).length;
  }, [exportOpen, applyPageFilters, filtered, items, exportWindow]);

  const handleDownloadExport = async () => {
    if (timePreset === "custom" && customFrom && customTo && customFrom > customTo) {
      notify("Start date cannot be after end date", true);
      return;
    }

    const activeWindow = computeDateWindow(timePreset, customFrom, customTo);
    setExporting(true);
    try {
      const params = new URLSearchParams({
        format: exportFormat,
        rangeLabel: activeWindow.label,
      });
      if (activeWindow.fromIso) params.set("from", activeWindow.fromIso);
      if (activeWindow.toIso) params.set("to", activeWindow.toIso);
      if (applyPageFilters) {
        if (formFilter !== "all") params.set("formType", formFilter);
        if (statusFilter !== "all") params.set("status", statusFilter);
        if (query.trim()) params.set("q", query.trim());
      }

      const res = await fetch(`${APP_API}/admin/inquiries/export?${params.toString()}`, {
        cache: "no-store",
      });
      if (!res.ok) {
        const errText = await res.text();
        let msg = "Failed to export submissions";
        try {
          msg = (JSON.parse(errText) as { error?: string }).error || msg;
        } catch {
          // keep fallback
        }
        throw new Error(msg);
      }

      const blob = await res.blob();
      const cd = res.headers.get("content-disposition") || "";
      const fileMatch = cd.match(/filename="([^"]+)"/);
      const filename =
        fileMatch?.[1] || `kbp-inquiries.${exportFormat}`;

      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);

      setExportOpen(false);
      notify(
        `Exported ${exportPreviewCount} submission${exportPreviewCount === 1 ? "" : "s"} as ${exportFormat.toUpperCase()}`
      );
    } catch (err) {
      notify(err instanceof Error ? err.message : "Export failed", true);
    } finally {
      setExporting(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Live Clickable Status Counters */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { label: "Total", value: counts.total, status: "all" as const },
          { label: "New", value: counts.new, status: "new" as const },
          { label: "Contacted", value: counts.contacted, status: "contacted" as const },
          { label: "Closed", value: counts.closed, status: "closed" as const },
        ].map((stat) => {
          const active = statusFilter === stat.status;
          return (
            <button
              key={stat.label}
              type="button"
              onClick={() => setStatusFilter(stat.status)}
              className={`admin-card-surface rounded-xl border px-4 py-3.5 text-left transition ${
                active
                  ? "border-amber-500/50 bg-zinc-900"
                  : "border-zinc-800/80 bg-zinc-900/50 hover:border-zinc-600"
              }`}
            >
              <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                {stat.label}
              </p>
              <p className="mt-1 text-2xl font-semibold text-white">
                {stat.value}
              </p>
            </button>
          );
        })}
      </div>

      <SectionCard
        title="Form Submissions & Enquiries"
        description="Every submission from Contact, Project Enquiry, Turnkey Brief, Visit Request, and Modular Furniture consultation forms is stored in PocketBase."
        action={
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setExportWindow(computeDateWindow(timePreset, customFrom, customTo));
                setExportOpen(true);
              }}
              disabled={items.length === 0}
              className="admin-primary-btn inline-flex items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 text-xs font-semibold text-zinc-950 transition hover:bg-zinc-200 disabled:opacity-40"
            >
              <Download className="h-3.5 w-3.5" /> Export CSV / XLSX
            </button>
            <button
              type="button"
              onClick={() => {
                setDeleteCutoff(computeDeleteCutoff(deleteScope, customBeforeDate));
                setDeleteConfirmText("");
                setDeleteOpen(true);
              }}
              disabled={items.length === 0}
              className="inline-flex items-center gap-1.5 rounded-lg border border-red-500/40 bg-red-500/10 px-3 py-1.5 text-xs font-medium text-red-300 transition hover:bg-red-500/20 disabled:opacity-40"
            >
              <Trash2 className="h-3.5 w-3.5" /> Bulk Delete
            </button>
            <button
              type="button"
              onClick={() => void loadInquiries()}
              className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-1.5 text-xs text-zinc-100 transition hover:bg-zinc-700"
            >
              <RefreshCw className="h-3.5 w-3.5" /> Refresh
            </button>
          </div>
        }
      >
        {/* Search & Filters */}
        <div className="space-y-3 rounded-xl border border-zinc-800 bg-zinc-950/60 p-4">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by name, phone, email, city, message..."
              className="w-full rounded-lg border border-zinc-800 bg-zinc-950 py-2 pl-9 pr-3 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-zinc-500 focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5">
              {FORM_FILTERS.map((ft) => (
                <button
                  key={ft}
                  type="button"
                  onClick={() => setFormFilter(ft)}
                  className={`rounded-full border px-3 py-1 text-[11px] font-medium transition ${
                    formFilter === ft
                      ? "admin-primary-btn border-white bg-white text-zinc-950"
                      : "border-zinc-800 text-zinc-400 hover:border-zinc-600 hover:text-zinc-100"
                  }`}
                >
                  {ft === "all" ? "All Forms" : FORM_TYPE_LABELS[ft]}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {STATUS_FILTERS.map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setStatusFilter(st)}
                  className={`rounded-full border px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider transition ${
                    statusFilter === st
                      ? "border-amber-500/50 bg-amber-500/15 text-amber-300"
                      : "border-zinc-800 text-zinc-500 hover:border-zinc-600 hover:text-zinc-200"
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Submission List */}
        {loading ? (
          <p className="py-12 text-center text-xs text-zinc-400">
            Loading form submissions...
          </p>
        ) : filtered.length === 0 ? (
          <EmptyState
            title="No form submissions found"
            description={
              items.length === 0
                ? "Submissions from any website form will appear here automatically."
                : "Try clearing your search or switching filters."
            }
          />
        ) : (
          <div className="space-y-3">
            {paginatedItems.map((item) => {
              const isOpen = expandedId === item.id;
              const detailEntries = Object.entries(item.details || {}).filter(
                ([, v]) =>
                  Array.isArray(v)
                    ? v.length > 0
                    : v !== "" && v !== null && v !== undefined
              );

              return (
                <div
                  key={item.id}
                  className={`overflow-hidden rounded-xl border transition-colors ${
                    isOpen
                      ? "border-zinc-600 bg-zinc-900/75"
                      : "border-zinc-800/90 bg-zinc-900/45 hover:border-zinc-700"
                  }`}
                >
                  <div className="flex flex-wrap items-center gap-3 px-4 py-3.5">
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedId((curr) =>
                          curr === item.id ? null : item.id
                        )
                      }
                      className="flex min-w-0 flex-1 items-center gap-3 text-left"
                    >
                      {isOpen ? (
                        <ChevronDown className="h-4 w-4 shrink-0 text-zinc-300" />
                      ) : (
                        <ChevronRight className="h-4 w-4 shrink-0 text-zinc-400" />
                      )}

                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="truncate text-sm font-semibold text-zinc-100">
                            {item.name}
                          </span>
                          <span className="rounded border border-zinc-700 bg-zinc-800 px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-zinc-300">
                            {FORM_TYPE_LABELS[item.formType] || item.formType}
                          </span>
                          <span
                            className={`rounded-full border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider ${
                              STATUS_BADGE[item.status] || STATUS_BADGE.new
                            }`}
                          >
                            {item.status}
                          </span>
                        </div>
                        <p className="mt-1 truncate text-xs text-zinc-400">
                          {[
                            item.phone,
                            item.email,
                            item.city,
                            item.subject,
                          ]
                            .filter(Boolean)
                            .join(" · ") || "No extra summary"}
                        </p>
                      </div>
                    </button>

                    <div className="flex items-center gap-2">
                      <span className="hidden items-center gap-1 font-mono text-[10px] text-zinc-500 sm:inline-flex">
                        <Clock className="h-3 w-3" />
                        {formatDateTime(item.submittedAt)}
                      </span>
                      <select
                        value={item.status}
                        disabled={updatingId === item.id}
                        aria-label={`Status for ${item.name}`}
                        onChange={(e) =>
                          void handleStatusChange(
                            item.id,
                            e.target.value as InquiryStatus
                          )
                        }
                        className="rounded-lg border border-zinc-800 bg-zinc-950 px-2.5 py-1 text-xs text-zinc-200 focus:border-zinc-500 focus:outline-none"
                      >
                        <option value="new">New</option>
                        <option value="contacted">Contacted</option>
                        <option value="closed">Closed</option>
                      </select>
                      <ConfirmDeleteButton
                        onConfirm={() => void handleDelete(item.id)}
                      />
                    </div>
                  </div>

                  {isOpen ? (
                    <div className="space-y-4 border-t border-zinc-800/80 bg-zinc-950/50 p-4 sm:p-5">
                      <div className="grid grid-cols-1 gap-3 text-xs sm:grid-cols-3">
                        {item.phone ? (
                          <a
                            href={`tel:${item.phone.replace(/[^+\d]/g, "")}`}
                            className="inline-flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900/50 px-3 py-2 text-zinc-200 hover:border-zinc-600"
                          >
                            <Phone className="h-3.5 w-3.5 text-zinc-400" />
                            <span className="truncate">{item.phone}</span>
                          </a>
                        ) : null}
                        {item.email ? (
                          <a
                            href={`mailto:${item.email}`}
                            className="inline-flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900/50 px-3 py-2 text-zinc-200 hover:border-zinc-600"
                          >
                            <Mail className="h-3.5 w-3.5 text-zinc-400" />
                            <span className="truncate">{item.email}</span>
                          </a>
                        ) : null}
                        {item.city ? (
                          <div className="inline-flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900/50 px-3 py-2 text-zinc-300">
                            <MapPin className="h-3.5 w-3.5 text-zinc-400" />
                            <span className="truncate">{item.city}</span>
                          </div>
                        ) : null}
                      </div>

                      {item.message ? (
                        <div className="space-y-1.5">
                          <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                            Message / Notes
                          </p>
                          <p className="whitespace-pre-wrap rounded-lg border border-zinc-800 bg-zinc-900/40 p-3.5 text-sm leading-relaxed text-zinc-200">
                            {item.message}
                          </p>
                        </div>
                      ) : null}

                      {detailEntries.length > 0 ? (
                        <div className="space-y-1.5">
                          <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                            Form Details
                          </p>
                          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                            {detailEntries.map(([key, value]) => (
                              <div
                                key={key}
                                className="rounded-lg border border-zinc-800 bg-zinc-900/40 px-3 py-2 text-xs"
                              >
                                <span className="block font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                                  {key}
                                </span>
                                <span className="mt-0.5 block text-zinc-200">
                                  {Array.isArray(value)
                                    ? value.join(", ")
                                    : String(value)}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      ) : null}

                      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-zinc-800/80 pt-3 font-mono text-[10px] text-zinc-500">
                        <span className="inline-flex items-center gap-1.5">
                          <Inbox className="h-3 w-3" />
                          Source: {item.sourcePage || "/"}
                        </span>
                        <span>ID: {item.id} · {formatDateTime(item.submittedAt)}</span>
                      </div>
                    </div>
                  ) : null}
                </div>
              );
            })}

            {filtered.length > PAGE_SIZE ? (
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-zinc-800/80 pt-4 text-xs">
                <span className="font-mono text-[11px] text-zinc-400">
                  Showing {pageStart + 1}–{Math.min(pageStart + PAGE_SIZE, filtered.length)} of {filtered.length}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={safePage <= 1}
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                    className="rounded-lg border border-zinc-800 px-3 py-1.5 text-xs text-zinc-300 transition hover:border-zinc-600 disabled:opacity-40"
                  >
                    Previous
                  </button>
                  <span className="font-mono text-[11px] text-zinc-400">
                    Page {safePage} / {totalPages}
                  </span>
                  <button
                    type="button"
                    disabled={safePage >= totalPages}
                    onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                    className="rounded-lg border border-zinc-800 px-3 py-1.5 text-xs text-zinc-300 transition hover:border-zinc-600 disabled:opacity-40"
                  >
                    Next
                  </button>
                </div>
              </div>
            ) : null}
          </div>
        )}
      </SectionCard>

      {/* Export Modal (CSV / XLSX Table + Time Range Picker) */}
      {exportOpen ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs"
          onClick={() => !exporting && setExportOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="export-modal-title"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg space-y-5 rounded-2xl border border-zinc-800 bg-zinc-950 p-6 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3
                  id="export-modal-title"
                  className="text-base font-semibold text-white"
                >
                  Export Form Submissions
                </h3>
                <p className="mt-1 text-xs text-zinc-400">
                  Choose file format and time range for your customer data export.
                </p>
              </div>
              <button
                type="button"
                aria-label="Close export modal"
                onClick={() => setExportOpen(false)}
                className="rounded-lg p-1.5 text-zinc-400 hover:bg-zinc-800 hover:text-zinc-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Format Selection */}
            <div className="space-y-2">
              <label className="block font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                Export Format
              </label>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => setExportFormat("xlsx")}
                  className={`flex items-start gap-3 rounded-xl border p-3.5 text-left transition ${
                    exportFormat === "xlsx"
                      ? "border-white bg-zinc-900 text-white"
                      : "border-zinc-800 bg-zinc-900/40 text-zinc-300 hover:border-zinc-600"
                  }`}
                >
                  <FileSpreadsheet className="mt-0.5 h-5 w-5 shrink-0" />
                  <div>
                    <p className="text-xs font-semibold">Excel Table (.xlsx)</p>
                    <p className="mt-0.5 text-[11px] text-zinc-400">
                      Styled table, AutoFilter, colors &amp; Summary sheet
                    </p>
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => setExportFormat("csv")}
                  className={`flex items-start gap-3 rounded-xl border p-3.5 text-left transition ${
                    exportFormat === "csv"
                      ? "border-white bg-zinc-900 text-white"
                      : "border-zinc-800 bg-zinc-900/40 text-zinc-300 hover:border-zinc-600"
                  }`}
                >
                  <FileText className="mt-0.5 h-5 w-5 shrink-0" />
                  <div>
                    <p className="text-xs font-semibold">CSV (.csv)</p>
                    <p className="mt-0.5 text-[11px] text-zinc-400">
                      Lightweight spreadsheet file (UTF-8)
                    </p>
                  </div>
                </button>
              </div>
            </div>

            {/* Time Range Picker */}
            <div className="space-y-2.5">
              <label className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                <Calendar className="h-3.5 w-3.5" /> Time Range
              </label>
              <div className="flex flex-wrap gap-1.5">
                {TIME_RANGE_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      setTimePreset(opt.id);
                      setExportWindow(computeDateWindow(opt.id, customFrom, customTo));
                    }}
                    className={`rounded-full border px-3 py-1.5 text-[11px] font-medium transition ${
                      timePreset === opt.id
                        ? "admin-primary-btn border-white bg-white text-zinc-950"
                        : "border-zinc-800 text-zinc-300 hover:border-zinc-600"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              {timePreset === "custom" ? (
                <div className="grid grid-cols-1 gap-3 pt-1 sm:grid-cols-2">
                  <div className="space-y-1">
                    <label
                      htmlFor="export-from-date"
                      className="block text-[11px] text-zinc-400"
                    >
                      From Date
                    </label>
                    <input
                      id="export-from-date"
                      type="date"
                      value={customFrom}
                      onChange={(e) => {
                        const val = e.target.value;
                        setCustomFrom(val);
                        setExportWindow(computeDateWindow("custom", val, customTo));
                      }}
                      className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 text-xs text-zinc-100 focus:border-zinc-500 focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label
                      htmlFor="export-to-date"
                      className="block text-[11px] text-zinc-400"
                    >
                      To Date
                    </label>
                    <input
                      id="export-to-date"
                      type="date"
                      value={customTo}
                      onChange={(e) => {
                        const val = e.target.value;
                        setCustomTo(val);
                        setExportWindow(computeDateWindow("custom", customFrom, val));
                      }}
                      className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 text-xs text-zinc-100 focus:border-zinc-500 focus:outline-none"
                    />
                  </div>
                </div>
              ) : null}
            </div>

            {/* Active filters toggle */}
            <label className="flex cursor-pointer items-center justify-between rounded-xl border border-zinc-800 bg-zinc-900/40 px-4 py-3 text-xs">
              <div>
                <p className="font-medium text-zinc-200">
                  Apply active page filters
                </p>
                <p className="text-[11px] text-zinc-400">
                  Include only the currently selected form type, status &amp; search
                </p>
              </div>
              <input
                type="checkbox"
                checked={applyPageFilters}
                onChange={(e) => setApplyPageFilters(e.target.checked)}
                className="h-4 w-4 accent-white"
              />
            </label>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-zinc-800 pt-4">
              <span className="font-mono text-[11px] text-zinc-400">
                {exportPreviewCount} matching submission
                {exportPreviewCount === 1 ? "" : "s"} · {exportWindow.label}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setExportOpen(false)}
                  disabled={exporting}
                  className="rounded-lg border border-zinc-800 px-3.5 py-2 text-xs text-zinc-300 hover:bg-zinc-900 disabled:opacity-50"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => void handleDownloadExport()}
                  disabled={exporting}
                  className="admin-primary-btn inline-flex items-center gap-1.5 rounded-lg bg-white px-4 py-2 text-xs font-semibold text-zinc-950 transition hover:bg-zinc-200 disabled:opacity-50"
                >
                  <Download className="h-3.5 w-3.5" />
                  {exporting
                    ? "Generating..."
                    : `Download ${exportFormat.toUpperCase()}`}
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {/* Bulk Delete Modal */}
      {deleteOpen ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs"
          onClick={() => !deletingBulk && setDeleteOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="bulk-delete-title"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg space-y-5 rounded-2xl border border-zinc-800 bg-zinc-950 p-6 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3
                  id="bulk-delete-title"
                  className="text-base font-semibold text-white"
                >
                  Bulk Delete Submissions
                </h3>
                <p className="mt-1 text-xs text-zinc-400">
                  Permanently remove old or all form inquiries from PocketBase.
                  This action cannot be undone.
                </p>
              </div>
              <button
                type="button"
                aria-label="Close delete modal"
                onClick={() => !deletingBulk && setDeleteOpen(false)}
                className="rounded-lg p-1.5 text-zinc-400 hover:bg-zinc-800 hover:text-zinc-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-2">
              <label className="block font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                Delete Range
              </label>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {BULK_DELETE_OPTIONS.map((opt) => {
                  const selected = deleteScope === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => {
                        setDeleteScope(opt.id);
                        setDeleteCutoff(computeDeleteCutoff(opt.id, customBeforeDate));
                      }}
                      className={`rounded-xl border p-3 text-left transition ${
                        opt.id === "all" ? "sm:col-span-2" : ""
                      } ${
                        selected
                          ? "border-red-500/60 bg-red-500/10 text-red-200"
                          : "border-zinc-800 bg-zinc-900/40 text-zinc-300 hover:border-zinc-600"
                      }`}
                    >
                      <p className="text-xs font-semibold">{opt.label}</p>
                      <p className="mt-0.5 text-[11px] opacity-75">
                        {opt.desc}
                      </p>
                    </button>
                  );
                })}
              </div>

              {deleteScope === "beforeCustom" ? (
                <div className="space-y-1 pt-1">
                  <label
                    htmlFor="bulk-delete-date"
                    className="block text-[11px] text-zinc-400"
                  >
                    Delete all submissions before:
                  </label>
                  <input
                    id="bulk-delete-date"
                    type="date"
                    value={customBeforeDate}
                    onChange={(e) => {
                      const val = e.target.value;
                      setCustomBeforeDate(val);
                      setDeleteCutoff(computeDeleteCutoff("beforeCustom", val));
                    }}
                    className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 text-xs text-zinc-100 focus:border-zinc-500 focus:outline-none"
                  />
                </div>
              ) : null}
            </div>

            <label className="flex cursor-pointer items-center justify-between rounded-xl border border-zinc-800 bg-zinc-900/40 px-4 py-3 text-xs">
              <div>
                <p className="font-medium text-zinc-200">
                  Apply active Form Type &amp; Status filters
                </p>
                <p className="text-[11px] text-zinc-400">
                  Only delete rows matching current Form ({formFilter}) &amp; Status ({statusFilter})
                </p>
              </div>
              <input
                type="checkbox"
                checked={deleteRespectFilters}
                onChange={(e) => setDeleteRespectFilters(e.target.checked)}
                className="h-4 w-4 accent-red-500"
              />
            </label>

            <div className="space-y-2 rounded-xl border border-red-500/30 bg-red-500/10 p-4">
              <p className="text-xs font-medium text-red-200">
                {deletePreviewCount} submission
                {deletePreviewCount === 1 ? "" : "s"} ({deleteCutoff.label})
                will be permanently deleted.
              </p>
              <label
                htmlFor="bulk-delete-confirm"
                className="block text-[11px] text-red-300"
              >
                Type <span className="font-mono font-bold">DELETE</span> to unlock:
              </label>
              <input
                id="bulk-delete-confirm"
                type="text"
                autoComplete="off"
                placeholder="Type DELETE"
                value={deleteConfirmText}
                onChange={(e) => setDeleteConfirmText(e.target.value)}
                className="w-full rounded-lg border border-red-500/40 bg-zinc-950 px-3 py-2 font-mono text-xs text-zinc-100 placeholder:text-zinc-500 focus:border-red-400 focus:outline-none"
              />
            </div>

            <div className="flex items-center justify-end gap-2 border-t border-zinc-800 pt-4">
              <button
                type="button"
                onClick={() => setDeleteOpen(false)}
                disabled={deletingBulk}
                className="rounded-lg border border-zinc-800 px-3.5 py-2 text-xs text-zinc-300 hover:bg-zinc-900 disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => void handleBulkDelete()}
                disabled={
                  deletingBulk ||
                  deletePreviewCount === 0 ||
                  deleteConfirmText.trim().toUpperCase() !== "DELETE"
                }
                className="inline-flex items-center gap-1.5 rounded-lg bg-red-600 px-4 py-2 text-xs font-semibold text-[#ffffff] transition hover:bg-red-500 disabled:opacity-40"
              >
                <Trash2 className="h-3.5 w-3.5" />
                {deletingBulk
                  ? "Deleting..."
                  : `Permanently Delete (${deletePreviewCount})`}
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
