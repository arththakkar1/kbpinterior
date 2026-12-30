"use client";

import { ArrowUpRight } from "lucide-react";
import { useCms } from "@/components/providers/CmsProvider";
import {
  EditorialReveal,
  HairlineDivider,
} from "@/components/animations/EditorialMotion";

export function KitchenDownloadsSection() {
  const { cms } = useCms();
  const kitchen = cms.modular_kitchen_page;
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
              {kitchen.downloadsTag}
            </p>
            <h2 className="mt-3 text-3xl font-light tracking-[-0.02em] text-[#141414]">
              {kitchen.downloadsHeading}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#6E6E6B]">
              {kitchen.downloadsLead}
            </p>
          </EditorialReveal>

          <div className="divide-y divide-neutral-200 border-y border-neutral-200 lg:col-span-8">
            {kitchen.downloads.map((doc, idx) => {
              const title = doc.title.replace(/ PDF$/i, "");
              const subject = encodeURIComponent("Request for " + title);
              const body = encodeURIComponent("Please send me the latest " + title + " (" + doc.code + ").");
              return (
                <a
                  key={`${doc.id}-${idx}`}
                  href={`mailto:${kitchen.consultation.email}?subject=${subject}&body=${body}`}
                  className="group flex w-full flex-col justify-between gap-4 py-6 text-left transition-colors hover:bg-white/70 sm:flex-row sm:items-center sm:px-4"
                >
                  <div className="max-w-xl">
                    <div className="flex flex-wrap items-center gap-3 font-mono text-[10px] uppercase tracking-[0.16em] text-[#8A7E72]">
                      <span>{doc.code}</span>
                      <span className="text-neutral-300">/</span>
                      <span>{doc.updated}</span>
                    </div>
                    <h3 className="mt-1.5 text-xl font-normal text-[#141414]">
                      {title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#6E6E6B]">
                      {doc.subtitle}
                    </p>
                  </div>

                  <div className="flex items-center gap-4 self-start sm:self-center">
                    <span className="text-sm font-medium text-[#141414]">
                      Request by email
                    </span>
                    <span className="flex h-10 w-10 items-center justify-center rounded-full border border-neutral-200 bg-white text-[#141414] transition-all duration-300 group-hover:border-[#141414] group-hover:bg-[#141414] group-hover:text-white">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
