"use client";

import Image from "next/image";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { useCms } from "@/components/providers/CmsProvider";
import { mobileAspectAttrs } from "@/lib/mobile-aspect";
import {
  type KitchenLayoutType,
  type KitchenSystem,
} from "@/data/kitchenData";
import {
  EditorialReveal,
  HairlineDivider,
} from "@/components/animations/EditorialMotion";
import { cn } from "@/lib/utils";

interface KitchenCollectionsSectionProps {
  onSelectSystem: (system: KitchenSystem) => void;
}

const FILTER_OPTIONS: ("All" | KitchenLayoutType)[] = [
  "All",
  "Island",
  "L-Shape",
  "Parallel",
  "U-Shape",
  "G-Shape",
];

const ARCH_EASE = [0.22, 1, 0.36, 1] as const;

export function KitchenCollectionsSection({
  onSelectSystem,
}: KitchenCollectionsSectionProps) {
  const { cms } = useCms();
  const kitchen = cms.modular_kitchen_page;
  const [filter, setFilter] = useState<"All" | KitchenLayoutType>("All");
  const railRef = useRef<HTMLDivElement>(null);

  const visibleSystems =
    filter === "All"
      ? kitchen.collections
      : kitchen.collections.filter((s) => s.category === filter);

  const nudgeRail = (dir: -1 | 1) => {
    const rail = railRef.current;
    if (!rail) return;
    rail.scrollBy({
      left: dir * Math.min(rail.clientWidth * 0.72, 520),
      behavior: "smooth",
    });
  };

  return (
    <section
      id="collections"
      data-theme="paper"
      className="bg-white py-20 text-[#141414] sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <HairlineDivider className="mb-12 sm:mb-16" />

        {/* Section Header + Filter Pills */}
        <EditorialReveal className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#6C6055]">
              {kitchen.collectionsTag}
            </p>
            <h2 className="mt-3 text-3xl font-light tracking-[-0.02em] text-[#141414] sm:text-4xl">
              {kitchen.collectionsHeading}
            </h2>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <div
              role="group"
              aria-label="Filter kitchen layouts"
              className="flex flex-wrap items-center gap-2"
            >
              {FILTER_OPTIONS.map((opt) => {
                const isActive = filter === opt;
                return (
                  <button
                    key={opt}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setFilter(opt)}
                    className={cn(
                      "rounded-full border px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors",
                      isActive
                        ? "border-[#141414] bg-[#141414] text-[#FAF9F6]"
                        : "border-neutral-200 bg-[#FAF9F6] text-[#6E6E6B] hover:border-[#141414] hover:text-[#141414]"
                    )}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>

            {visibleSystems.length > 2 && (
              <div className="hidden items-center gap-2 lg:flex">
                <button
                  type="button"
                  onClick={() => nudgeRail(-1)}
                  aria-label="Scroll collections left"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-neutral-200 text-[#141414] transition-colors hover:border-[#141414]"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => nudgeRail(1)}
                  aria-label="Scroll collections right"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-neutral-200 text-[#141414] transition-colors hover:border-[#141414]"
                >
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            )}
          </div>
        </EditorialReveal>

        {/* Horizontal Architectural Track / Responsive Grid */}
        <div
          ref={railRef}
          className={cn(
            "mt-12 flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
            visibleSystems.length <= 2 && "lg:grid lg:grid-cols-2 lg:overflow-visible"
          )}
        >
          <AnimatePresence mode="popLayout">
            {visibleSystems.map((system, idx) => (
              <motion.button
                type="button"
                key={`${system.id}-${idx}`}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.42, ease: ARCH_EASE }}
                onClick={() => onSelectSystem(system)}
                className={cn(
                  "group flex text-left focus-visible:outline-2 focus-visible:-outline-offset-2 shrink-0 cursor-pointer flex-col border border-neutral-200 bg-[#FAF9F6] transition-colors hover:border-[#8A7E72] snap-start",
                  visibleSystems.length > 2
                    ? "w-[86vw] sm:w-[440px] lg:w-[460px]"
                    : "w-full"
                )}
              >
                <div
                  className="relative aspect-[4/4.3] w-full overflow-hidden bg-neutral-100"
                  {...mobileAspectAttrs(system.mobileAspect)}
                >
                  {system.image ? (
                    <Image width={1600} height={1067} sizes="(max-width: 640px) 86vw, 460px"
                      src={system.image}
                      alt={system.alt}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                    />
                  ) : null}
                  <span className="absolute left-4 top-4 border border-white/25 bg-[#141414]/75 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-white backdrop-blur-sm">
                    {system.category}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#6C6055]">
                        {system.code}
                      </p>
                      <span className="font-mono text-[10px] text-[#6E6E6B]">
                        {system.footprint}
                      </span>
                    </div>

                    <h3 className="mt-2.5 text-2xl font-normal tracking-tight text-[#141414]">
                      {system.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#6E6E6B]">
                      {system.tagline}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-neutral-200 pt-4">
                    <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#141414]">
                      {(system.gallery || []).filter(Boolean).length} photos · View specs
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-[#6C6055] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#141414]" />
                  </div>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
