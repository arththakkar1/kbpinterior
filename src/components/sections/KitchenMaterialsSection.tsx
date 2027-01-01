"use client";

import Image from "next/image";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useCms } from "@/components/providers/CmsProvider";
import { mobileAspectAttrs } from "@/lib/mobile-aspect";
import { type MaterialSwatch } from "@/data/kitchenData";
import {
  EditorialReveal,
  HairlineDivider,
} from "@/components/animations/EditorialMotion";
import { cn } from "@/lib/utils";

const ARCH_EASE = [0.22, 1, 0.36, 1] as const;

export function KitchenMaterialsSection() {
  const { cms } = useCms();
  const kitchen = cms.modular_kitchen_page;
  const swatches = kitchen.materials || [];
  const [activeId, setActiveId] = useState<string>(swatches[0]?.id || "");
  const activeSwatch: MaterialSwatch | undefined =
    swatches.find((s) => s.id === activeId) ?? swatches[0];
  if (!activeSwatch) return null;

  return (
    <section
      id="materials"
      data-theme="paper"
      className="bg-[#FAF9F6] py-20 text-[#141414] sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <HairlineDivider className="mb-12 sm:mb-16" />

        <EditorialReveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#6C6055]">
              {kitchen.materialsTag}
            </p>
            <h2 className="mt-3 text-3xl font-light tracking-[-0.02em] text-[#141414] sm:text-4xl">
              {kitchen.materialsHeading}
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#6E6E6B]">
            {kitchen.materialsLead}
          </p>
        </EditorialReveal>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left Tactile Swatch List */}
          <div className="divide-y divide-neutral-200 border-y border-neutral-200 lg:col-span-5">
            {swatches.map((swatch, idx) => {
              const isSelected = activeSwatch.id === swatch.id;
              return (
                <button
                  key={`${swatch.id}-${idx}`}
                  type="button"
                  onMouseEnter={() => setActiveId(swatch.id)}
                  onFocus={() => setActiveId(swatch.id)}
                  onClick={() => setActiveId(swatch.id)}
                  className={cn(
                    "group flex w-full items-center justify-between gap-4 py-5 text-left transition-colors",
                    isSelected ? "bg-white px-4 -mx-4 sm:mx-0 sm:px-5" : "hover:bg-white/60"
                  )}
                >
                  <div className="flex items-center gap-4">
                    {/* Swatch Block */}
                    <span
                      aria-hidden="true"
                      className={cn(
                        "relative h-12 w-12 shrink-0 overflow-hidden border transition-transform duration-300",
                        isSelected
                          ? "scale-105 border-[#141414]"
                          : "border-neutral-300 group-hover:scale-105"
                      )}
                      style={{
                        background: `linear-gradient(135deg, ${swatch.finishHex} 0%, ${swatch.secondaryHex} 100%)`,
                      }}
                    />
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#6C6055]">
                        {swatch.code}
                      </p>
                      <p className="mt-0.5 text-base font-normal text-[#141414]">
                        {swatch.name}
                      </p>
                      <p className="text-xs text-[#6E6E6B]">{swatch.category}</p>
                    </div>
                  </div>

                  <span
                    className={cn(
                      "font-mono text-[10px] uppercase tracking-[0.14em] transition-colors",
                      isSelected ? "text-[#141414]" : "text-[#6E6E6B]"
                    )}
                  >
                    {swatch.thickness.split(" ")[0]} {swatch.thickness.split(" ")[1]}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right Live Macro Preview & Durability Specs */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSwatch.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.36, ease: ARCH_EASE }}
                className="border border-neutral-200 bg-white"
              >
                <div
                  className="relative aspect-[4/4.2] w-full overflow-hidden bg-neutral-100"
                  {...mobileAspectAttrs(activeSwatch.mobileAspect)}
                >
                  {activeSwatch.image ? (
                    <Image width={1600} height={1067} sizes="(max-width: 767px) 100vw, 50vw"
                      src={activeSwatch.image}
                      alt={activeSwatch.alt}
                      className="h-full w-full object-cover"
                    />
                  ) : null}
                  <div className="absolute bottom-4 left-4 border border-white/25 bg-[#141414]/80 px-3.5 py-2 text-white backdrop-blur-sm">
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#D8D4CC]">
                      {activeSwatch.code}
                    </p>
                    <p className="mt-0.5 text-sm font-normal">
                      {activeSwatch.grainNote}
                    </p>
                  </div>
                </div>

                <div className="space-y-6 p-6 sm:p-8">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-neutral-200 pb-4">
                    <div>
                      <h3 className="text-xl font-normal text-[#141414]">
                        {activeSwatch.name}
                      </h3>
                      <p className="mt-1 text-xs text-[#6E6E6B]">
                        Origin: {activeSwatch.origin}
                      </p>
                    </div>
                    <span className="font-mono text-xs text-[#2C353D]">
                      Thickness: {activeSwatch.thickness}
                    </span>
                  </div>

                  {/* Durability Matrix */}
                  <dl className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div className="border border-neutral-200 bg-[#FAF9F6] p-3.5">
                      <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#6E6E6B]">
                        Scratch resistance
                      </dt>
                      <dd className="mt-1 text-xs font-medium text-[#141414]">
                        {activeSwatch.resistance.scratch}
                      </dd>
                    </div>
                    <div className="border border-neutral-200 bg-[#FAF9F6] p-3.5">
                      <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#6E6E6B]">
                        Heat resistance
                      </dt>
                      <dd className="mt-1 text-xs font-medium text-[#141414]">
                        {activeSwatch.resistance.heat}
                      </dd>
                    </div>
                    <div className="border border-neutral-200 bg-[#FAF9F6] p-3.5">
                      <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#6E6E6B]">
                        Moisture resistance
                      </dt>
                      <dd className="mt-1 text-xs font-medium text-[#141414]">
                        {activeSwatch.resistance.moisture}
                      </dd>
                    </div>
                  </dl>

                  <p className="text-xs leading-relaxed text-[#6E6E6B]">
                    <span className="font-mono uppercase tracking-[0.12em] text-[#141414]">
                      Care guide:{" "}
                    </span>
                    {activeSwatch.careNote}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
