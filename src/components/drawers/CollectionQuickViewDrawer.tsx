"use client";

import { useKitchenViewer } from "./useKitchenViewer";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { X, ArrowUpRight, ArrowLeft, ArrowRight, Check } from "lucide-react";
import type { KitchenLayoutType, KitchenSystem } from "@/data/kitchenData";

interface CollectionQuickViewDrawerProps {
  system: KitchenSystem | null;
  onClose: () => void;
  onRequestLayout: (layout: KitchenLayoutType) => void;
}

const ARCH_EASE = [0.22, 1, 0.36, 1] as const;

export function CollectionQuickViewDrawer({
  system,
  onClose,
  onRequestLayout,
}: CollectionQuickViewDrawerProps) {
  const [plateIdx, setPlateIdx] = useState(0);
  const count = system?.gallery.length || 1;
  const { dialog, swipe } = useKitchenViewer(
    !!system,
    () => setPlateIdx(i => (i + count - 1) % count),
    () => setPlateIdx(i => (i + 1) % count)
  );

  useEffect(() => {
    setPlateIdx(0);
  }, [system?.id]);

  useEffect(() => {
    if (!system) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") {
        setPlateIdx((i) => (i - 1 + system.gallery.length) % system.gallery.length);
      }
      if (e.key === "ArrowRight") {
        setPlateIdx((i) => (i + 1) % system.gallery.length);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [system, onClose]);

  const activePlate = system
    ? system.gallery[plateIdx] ?? system.image
    : null;

  return (
    <AnimatePresence>
      {system && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          ref={dialog}
          role="dialog"
          aria-modal="true"
          aria-label={`${system.name} specifications`}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: ARCH_EASE }}
            onClick={onClose}
            className="fixed inset-0 bg-[#141414]/40 backdrop-blur-[2px]"
          />

          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.48, ease: ARCH_EASE }}
            data-lenis-prevent=""
            className="relative z-10 flex h-full w-full max-w-[600px] flex-col overflow-y-auto border-l border-neutral-200 bg-[#FAF9F6] text-[#141414] shadow-2xl"
          >
            {/* Header Bar */}
            <div className="sticky top-0 z-20 flex items-center justify-between border-b border-neutral-200 bg-[#FAF9F6]/95 px-6 py-5 backdrop-blur-md sm:px-8">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#8A7E72]">
                  {system.code} · {system.category}
                </p>
                <h3 className="mt-1 text-xl font-normal tracking-tight text-[#141414]">
                  {system.name}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close system specifications"
                className="flex h-12 w-12 items-center justify-center rounded-full border border-neutral-200 bg-white text-[#141414] transition-colors hover:border-[#141414]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 space-y-8 p-6 sm:p-8">
              <div>
                <div {...swipe} className="relative aspect-[4/4.3] w-full overflow-hidden border border-neutral-200 bg-neutral-100">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={activePlate}
                      src={activePlate ?? system.image}
                      alt={`${system.name} plate ${plateIdx + 1}`}
                      initial={{ opacity: 0.45 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0.45 }}
                      transition={{ duration: 0.25, ease: ARCH_EASE }}
                      className="h-full w-full object-cover"
                    />
                  </AnimatePresence>

                  {/* Counter + Controls */}
                  <div className="absolute inset-x-3 bottom-3 flex items-center justify-between">
                    <span className="border border-white/25 bg-[#141414]/80 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-white backdrop-blur-sm">
                      Photo {String(plateIdx + 1).padStart(2, "0")} /{" "}
                      {String(system.gallery.length).padStart(2, "0")}
                    </span>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        aria-label="Previous kitchen photo"
                        onClick={() =>
                          setPlateIdx(
                            (i) =>
                              (i - 1 + system.gallery.length) %
                              system.gallery.length
                          )
                        }
                        className="flex h-12 w-12 items-center justify-center rounded-full border border-white/30 bg-[#141414]/75 text-white backdrop-blur-sm transition-colors hover:bg-[#141414]"
                      >
                        <ArrowLeft className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        aria-label="Next kitchen photo"
                        onClick={() =>
                          setPlateIdx((i) => (i + 1) % system.gallery.length)
                        }
                        className="flex h-12 w-12 items-center justify-center rounded-full border border-white/30 bg-[#141414]/75 text-white backdrop-blur-sm transition-colors hover:bg-[#141414]"
                      >
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* 10-Plate Thumbnail Selector Strip */}
                <div className="mt-3 grid grid-cols-5 gap-2 sm:grid-cols-10">
                  {system.gallery.map((imgSrc, idx) => (
                    <button
                      key={imgSrc}
                      type="button"
                      onClick={() => setPlateIdx(idx)}
                      aria-label={`View ${system.name} design ${idx + 1}`}
                      className={`aspect-square overflow-hidden border transition-all ${
                        idx === plateIdx
                          ? "border-[#141414] ring-1 ring-[#141414]"
                          : "border-neutral-200 opacity-65 hover:opacity-100"
                      }`}
                    >
                      <img
                        src={imgSrc}
                        alt=""
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-lg leading-relaxed text-[#141414]">
                  {system.tagline}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#6E6E6B]">
                  {system.summary}
                </p>
              </div>

              {/* Technical Parameters */}
              <div className="border-t border-neutral-200 pt-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#6E6E6B]">
                  Technical specifications
                </p>
                <dl className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="border border-neutral-200 bg-white p-4">
                    <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#6E6E6B]">
                      Minimum space
                    </dt>
                    <dd className="mt-1.5 text-sm font-medium text-[#141414]">
                      {system.footprint}
                    </dd>
                  </div>
                  <div className="border border-neutral-200 bg-white p-4">
                    <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#6E6E6B]">
                      Counter height
                    </dt>
                    <dd className="mt-1.5 text-sm font-medium text-[#141414]">
                      {system.counterHeight}
                    </dd>
                  </div>
                  <div className="border border-neutral-200 bg-white p-4 sm:col-span-2">
                    <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#6E6E6B]">
                      Cabinet body material
                    </dt>
                    <dd className="mt-1.5 text-sm text-[#141414]">
                      {system.carcassSpec}
                    </dd>
                  </div>
                  <div className="border border-neutral-200 bg-white p-4 sm:col-span-2">
                    <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#6E6E6B]">
                      Hardware and lighting
                    </dt>
                    <dd className="mt-1.5 text-sm text-[#141414]">
                      {system.hardwareSpec}
                    </dd>
                  </div>
                </dl>
              </div>

              {/* Valcucine-style Ergonomic Highlights */}
              <div className="border-t border-neutral-200 pt-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#6E6E6B]">
                  Daily use highlights
                </p>
                <ul className="mt-4 divide-y divide-neutral-200 border border-neutral-200 bg-white">
                  {system.ergonomics.map((item) => (
                    <li key={item.label} className="p-4">
                      <div className="flex items-start gap-3">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#8A7E72]/40 text-[#8A7E72]">
                          <Check className="h-3 w-3" />
                        </span>
                        <div>
                          <p className="text-sm font-medium text-[#141414]">
                            {item.label}
                          </p>
                          <p className="mt-1 text-xs leading-relaxed text-[#6E6E6B]">
                            {item.detail}
                          </p>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Recommended Finishes */}
              <div className="border-t border-neutral-200 pt-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#6E6E6B]">
                  Recommended finishes
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {system.recommendedFinishes.map((finish) => (
                    <span
                      key={finish}
                      className="border border-neutral-200 bg-white px-3.5 py-1.5 font-mono text-[11px] tracking-[0.06em] text-[#2C353D]"
                    >
                      {finish}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer CTA */}
            <div className="sticky bottom-0 z-20 border-t border-neutral-200 bg-[#FAF9F6] px-6 py-5 sm:px-8">
              <button
                type="button"
                onClick={() => onRequestLayout(system.category)}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#141414] px-6 py-3.5 font-mono text-xs uppercase tracking-[0.16em] text-[#FAF9F6] transition-opacity hover:opacity-90"
              >
                Enquire about {system.category} layout
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
