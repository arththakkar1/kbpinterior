"use client";

import { useState } from "react";
import Link from "next/link";
import { Copy } from "lucide-react";
import type {
  ProjectsBeforeAfterItem,
  ProjectsBeforeAfterTabKey,
  ProjectsPageCmsData,
} from "@/lib/cms-defaults";
import {
  AddButton,
  CollapsibleItem,
  EmptyState,
  Field,
  MediaUploadInput,
  MobileAspectSelect,
  SectionCard,
  moveItem,
} from "../ui";

const TABS: {
  id: ProjectsBeforeAfterTabKey;
  label: string;
  shortLabel: string;
  hint: string;
}[] = [
  {
    id: "all",
    label: "All Projects",
    shortLabel: "All",
    hint: "Shown on /projects when the “All Projects” tab is selected.",
  },
  {
    id: "residential",
    label: "Residential",
    shortLabel: "Residence",
    hint: "Shown on /projects when the “Residential” tab is selected.",
  },
  {
    id: "commercial",
    label: "Commercial",
    shortLabel: "Commercial",
    hint: "Shown on /projects when the “Commercial” tab is selected.",
  },
  {
    id: "hospitality",
    label: "Hospitality",
    shortLabel: "Hospitality",
    hint: "Shown on /projects when the “Hospitality” tab is selected.",
  },
  {
    id: "retail",
    label: "Retail & Showroom",
    shortLabel: "Retail & Showroom",
    hint: "Shown on /projects when the “Retail & Showroom” tab is selected.",
  },
];

export function ProjectsBeforeAfterEditor({
  data,
  onChange,
}: {
  data: ProjectsPageCmsData;
  onChange: (next: ProjectsPageCmsData) => void;
}) {
  const [activeTab, setActiveTab] = useState<ProjectsBeforeAfterTabKey>("all");

  const byTab = data.beforeAfterByTab || {};
  const activeMeta = TABS.find((t) => t.id === activeTab) || TABS[0];
  const items: ProjectsBeforeAfterItem[] = byTab[activeTab] || [];

  const updateTabItems = (
    tab: ProjectsBeforeAfterTabKey,
    nextItems: ProjectsBeforeAfterItem[]
  ) => {
    onChange({
      ...data,
      beforeAfterByTab: {
        ...byTab,
        [tab]: nextItems,
      },
    });
  };

  const addPair = () => {
    const num = String(items.length + 1).padStart(2, "0");
    updateTabItems(activeTab, [
      ...items,
      {
        id: `${activeTab}-ba-${Date.now()}`,
        label: `${activeMeta.label} transformation ${num}`,
        beforeSrc: "",
        beforeAlt: "Before construction site view",
        afterSrc: "",
        afterAlt: "Completed handed-over view",
      },
    ]);
  };

  const copyFromAll = () => {
    const allItems = byTab.all || [];
    if (allItems.length === 0) return;
    updateTabItems(
      activeTab,
      allItems.map((item, i) => ({
        ...item,
        id: `${activeTab}-${item.id || `ba-${i + 1}`}-${Date.now()}`,
      }))
    );
  };

  return (
    <div className="space-y-6">
      <SectionCard
        title="Projects Page Before & After (By Sector Tab)"
        description="Manage a separate scroll-driven Before / After comparison section for each tab on /projects. Changes here do not affect the Home Page."
      >
        <p className="rounded-lg border border-zinc-800/80 bg-zinc-950/60 px-3.5 py-2.5 text-xs text-zinc-400">
          Need to edit the <strong className="text-zinc-200">Home Page</strong>{" "}
          Before &amp; After section instead? Go to{" "}
          <Link
            href="/admin/home/before-after"
            className="text-zinc-100 underline underline-offset-2 hover:text-white"
          >
            Home Page → Before &amp; After
          </Link>
          .
        </p>

        {/* Sector Tabs */}
        <div
          role="tablist"
          aria-label="Projects Before and After tabs"
          className="flex flex-wrap items-center gap-1.5 border-b border-zinc-800/80 pb-4"
        >
          {TABS.map((tab) => {
            const count = (byTab[tab.id] || []).length;
            const selected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium transition ${
                  selected
                    ? "admin-nav-active border-transparent bg-white text-zinc-950 shadow-sm"
                    : "border-zinc-800 bg-zinc-950/50 text-zinc-300 hover:border-zinc-600 hover:text-white"
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`rounded-full px-1.5 py-0.5 font-mono text-[10px] leading-none ${
                    selected
                      ? "bg-zinc-950/15 text-zinc-900"
                      : "bg-zinc-800 text-zinc-400"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Tab Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h4 className="text-sm font-semibold text-zinc-100">
              {activeMeta.label} ({items.length})
            </h4>
            <p className="text-xs text-zinc-400">{activeMeta.hint}</p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {activeTab !== "all" && (byTab.all || []).length > 0 && items.length === 0 ? (
              <button
                type="button"
                onClick={copyFromAll}
                className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-700 bg-zinc-800/80 px-3 py-1.5 text-xs font-medium text-zinc-100 transition hover:bg-zinc-700"
              >
                <Copy className="h-3.5 w-3.5" />
                Copy from All Projects
              </button>
            ) : null}
            <AddButton label={`Add to ${activeMeta.shortLabel}`} onClick={addPair} />
          </div>
        </div>

        {/* Active Tab Pairs */}
        {items.length === 0 ? (
          <EmptyState
            title={`No Before & After photos for ${activeMeta.label}`}
            description={`The Before & After section stays hidden on the “${activeMeta.label}” tab until you add a comparison pair here.`}
            actionLabel={`Add ${activeMeta.shortLabel} Comparison`}
            onAction={addPair}
          />
        ) : (
          <div className="space-y-3">
            {items.map((pair, idx) => (
              <CollapsibleItem
                key={`${activeTab}-${pair.id || idx}`}
                badge={String(idx + 1).padStart(2, "0")}
                title={pair.label || pair.id || `Comparison ${idx + 1}`}
                subtitle={pair.afterAlt || pair.beforeAlt}
                previewImage={pair.afterSrc || pair.beforeSrc}
                defaultOpen={idx === 0}
                onMoveUp={
                  idx > 0
                    ? () =>
                        updateTabItems(activeTab, moveItem(items, idx, idx - 1))
                    : undefined
                }
                onMoveDown={
                  idx < items.length - 1
                    ? () =>
                        updateTabItems(activeTab, moveItem(items, idx, idx + 1))
                    : undefined
                }
                onDuplicate={() => {
                  const next = [...items];
                  next.splice(idx + 1, 0, {
                    ...pair,
                    id: `${pair.id}-copy-${Date.now()}`,
                  });
                  updateTabItems(activeTab, next);
                }}
                onDelete={() =>
                  updateTabItems(
                    activeTab,
                    items.filter((_, i) => i !== idx)
                  )
                }
              >
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <Field
                    label="Tab Button Label"
                    value={pair.label || ""}
                    placeholder="e.g. Living room · Glass & stone"
                    onChange={(v) => {
                      const next = [...items];
                      next[idx] = { ...pair, label: v };
                      updateTabItems(activeTab, next);
                    }}
                  />
                  <Field
                    label="Identifier"
                    value={pair.id}
                    onChange={(v) => {
                      const next = [...items];
                      next[idx] = { ...pair, id: v };
                      updateTabItems(activeTab, next);
                    }}
                  />
                </div>
                <MobileAspectSelect
                  value={pair.mobileAspect}
                  defaultHint="Default (3:4)"
                  onChange={(v) => {
                    const next = [...items];
                    next[idx] = { ...pair, mobileAspect: v };
                    updateTabItems(activeTab, next);
                  }}
                />
                <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                  <div className="space-y-3 rounded-lg border border-zinc-800 bg-zinc-900/40 p-4">
                    <MediaUploadInput
                      label="Before Image (On Site)"
                      value={pair.beforeSrc}
                      onChange={(v) => {
                        const next = [...items];
                        next[idx] = { ...pair, beforeSrc: v };
                        updateTabItems(activeTab, next);
                      }}
                    />
                    <Field
                      label="Before Caption / Alt"
                      value={pair.beforeAlt}
                      onChange={(v) => {
                        const next = [...items];
                        next[idx] = { ...pair, beforeAlt: v };
                        updateTabItems(activeTab, next);
                      }}
                    />
                  </div>
                  <div className="space-y-3 rounded-lg border border-zinc-800 bg-zinc-900/40 p-4">
                    <MediaUploadInput
                      label="After Image (Handed Over)"
                      value={pair.afterSrc}
                      onChange={(v) => {
                        const next = [...items];
                        next[idx] = { ...pair, afterSrc: v };
                        updateTabItems(activeTab, next);
                      }}
                    />
                    <Field
                      label="After Caption / Alt"
                      value={pair.afterAlt}
                      onChange={(v) => {
                        const next = [...items];
                        next[idx] = { ...pair, afterAlt: v };
                        updateTabItems(activeTab, next);
                      }}
                    />
                  </div>
                </div>
              </CollapsibleItem>
            ))}
          </div>
        )}
      </SectionCard>
    </div>
  );
}
