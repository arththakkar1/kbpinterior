"use client";

import Link from "next/link";
import { ArrowRight, ExternalLink, type LucideIcon } from "lucide-react";
import type { CmsSectionKey } from "@/lib/cms-defaults";
import { useAdmin } from "./AdminContext";

export interface HubSectionCard {
  href: string;
  num: string;
  title: string;
  desc: string;
  icon: LucideIcon;
  keys?: CmsSectionKey[];
  countLabel?: string;
}

export function HubPage({
  eyebrow,
  title,
  description,
  liveHref,
  liveLabel = "Preview Live Page",
  items,
}: {
  eyebrow: string;
  title: string;
  description: string;
  liveHref?: string;
  liveLabel?: string;
  items: HubSectionCard[];
}) {
  const { dirtyKeys } = useAdmin();

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4 rounded-2xl border border-zinc-800/80 bg-zinc-900/40 p-6">
        <div className="max-w-2xl space-y-1.5">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-400">
            {eyebrow}
          </p>
          <h2 className="text-xl font-semibold tracking-tight text-white">
            {title}
          </h2>
          <p className="text-xs leading-relaxed text-zinc-400">{description}</p>
        </div>
        {liveHref ? (
          <a
            href={liveHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-800 bg-zinc-950 px-3.5 py-2 text-xs font-medium text-zinc-200 transition hover:border-zinc-600 hover:bg-zinc-900"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            {liveLabel}
          </a>
        ) : null}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {items.map((item) => {
          const Icon = item.icon;
          const isDirty = Boolean(item.keys?.some((k) => dirtyKeys.has(k)));
          return (
            <Link
              key={item.href}
              href={item.href}
              className="group relative flex items-start gap-4 rounded-xl border border-zinc-800/90 bg-zinc-900/40 p-5 transition hover:border-zinc-600 hover:bg-zinc-900/80"
            >
              <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-3 text-zinc-200 transition group-hover:border-zinc-700 group-hover:text-white">
                <Icon className="h-5 w-5" />
              </div>
              <div className="min-w-0 flex-1 space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-500">
                    Section {item.num}
                  </span>
                  {item.countLabel ? (
                    <span className="rounded-full border border-zinc-800 bg-zinc-950 px-2 py-0.5 font-mono text-[10px] text-zinc-400">
                      {item.countLabel}
                    </span>
                  ) : null}
                  {isDirty ? (
                    <span
                      className="h-2 w-2 rounded-full bg-amber-400"
                      title="Unsaved changes"
                    />
                  ) : null}
                </div>
                <h3 className="text-sm font-semibold text-white">
                  {item.title}
                </h3>
                <p className="text-xs leading-relaxed text-zinc-400">
                  {item.desc}
                </p>
              </div>
              <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-zinc-400 transition group-hover:translate-x-0.5 group-hover:text-white" />
            </Link>
          );
        })}
      </div>
    </div>
  );
}
