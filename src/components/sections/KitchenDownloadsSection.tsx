"use client";

import { useState } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import { TRADE_DOWNLOADS, type TradeDownloadItem } from "@/data/kitchenData";
import {
  EditorialReveal,
  HairlineDivider,
} from "@/components/animations/EditorialMotion";

export function KitchenDownloadsSection() {
  const [downloadedId, setDownloadedId] = useState<string | null>(null);

  const handleDownload = (doc: TradeDownloadItem) => {
    const content = [
      `KBP MODULAR KITCHENS — ${doc.title.toUpperCase()}`,
      `Document Code: ${doc.code}`,
      `Format: ${doc.format} | Revision: ${doc.updated}`,
      "",
      doc.subtitle,
      "",
      "Included Architectural Specifications:",
      ...doc.summaryNotes.map((n, idx) => `0${idx + 1}. ${n}`),
      "",
      "Showroom & Trade Desk:",
      "KBP x Hafele Kitchen Experience Studio",
      "Office 103, Swati Clover, Shilaj Circle, Ahmedabad - 380058",
      "kitchens@kbpinterior.com | +91 98250 00000",
    ].join("\n");

    try {
      const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `KBP-Modular-${doc.id}-Spec.txt`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    } catch {
      // ignore fallback in restricted viewers
    }

    setDownloadedId(doc.id);
    setTimeout(() => {
      setDownloadedId((curr) => (curr === doc.id ? null : curr));
    }, 3000);
  };

  return (
    <section
      id="downloads"
      data-theme="paper"
      className="bg-[#FAF9F6] py-20 text-[#141414] sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <HairlineDivider className="mb-12 sm:mb-16" />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <EditorialReveal className="lg:col-span-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#8A7E72]">
              05 · TRADE &amp; SPECIFICATIONS
            </p>
            <h2 className="mt-3 text-3xl font-light tracking-[-0.02em] text-[#141414]">
              Technical documentation for architects &amp; clients.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#6E6E6B]">
              Download verified specification sheets, material maintenance
              protocols, and pre-installation MEP schedules.
            </p>
          </EditorialReveal>

          <div className="divide-y divide-neutral-200 border-y border-neutral-200 lg:col-span-8">
            {TRADE_DOWNLOADS.map((doc) => {
              const isDownloaded = downloadedId === doc.id;
              return (
                <button
                  key={doc.id}
                  type="button"
                  onClick={() => handleDownload(doc)}
                  className="group flex w-full flex-col justify-between gap-4 py-6 text-left transition-colors hover:bg-white/70 sm:flex-row sm:items-center sm:px-4"
                >
                  <div className="max-w-xl">
                    <div className="flex flex-wrap items-center gap-3 font-mono text-[10px] uppercase tracking-[0.16em] text-[#8A7E72]">
                      <span>{doc.code}</span>
                      <span className="text-neutral-300">/</span>
                      <span>{doc.updated}</span>
                    </div>
                    <h3 className="mt-1.5 text-xl font-normal text-[#141414]">
                      {doc.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#6E6E6B]">
                      {doc.subtitle}
                    </p>
                  </div>

                  <div className="flex items-center gap-4 self-start sm:self-center">
                    <span className="font-mono text-[11px] text-[#6E6E6B]">
                      {doc.format} · {doc.size}
                    </span>
                    <span className="flex h-10 w-10 items-center justify-center rounded-full border border-neutral-200 bg-white text-[#141414] transition-all duration-300 group-hover:border-[#141414] group-hover:bg-[#141414] group-hover:text-white">
                      {isDownloaded ? (
                        <Check className="h-4 w-4 text-emerald-600 group-hover:text-white" />
                      ) : (
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      )}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
