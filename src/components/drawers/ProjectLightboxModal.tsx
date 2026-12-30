"use client";

import { useKitchenViewer } from "./useKitchenViewer";

import { useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { X, ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import type { KitchenLayoutType, KitchenStylePlate } from "@/data/kitchenData";

interface ProjectLightboxModalProps {
  project: KitchenStylePlate | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  onRequestLayout: (layout: KitchenLayoutType) => void;
}

const ARCH_EASE = [0.22, 1, 0.36, 1] as const;

export function ProjectLightboxModal({
  project,
  onClose,
  onPrev,
  onNext,
  onRequestLayout,
}: ProjectLightboxModalProps) {
  const { dialog, swipe } = useKitchenViewer(!!project, onPrev, onNext);

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [project, onClose, onPrev, onNext]);

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8"
          ref={dialog}
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} specification preview`}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.32, ease: ARCH_EASE }}
            onClick={onClose}
            className="fixed inset-0 bg-[#141414]/65 backdrop-blur-sm"
          />

          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.98 }}
            transition={{ duration: 0.4, ease: ARCH_EASE }}
            data-lenis-prevent=""
            className="relative z-10 grid max-h-[90dvh] w-full max-w-5xl grid-cols-1 overflow-y-auto border border-neutral-200 bg-[#FAF9F6] text-[#141414] shadow-2xl lg:grid-cols-12"
          >
            {/* Visual Plate */}
            <div {...swipe} className="relative bg-neutral-100 lg:col-span-7">
              <div className="aspect-[4/4.3] h-full w-full lg:aspect-auto">
                <img
                  src={project.image}
                  alt={project.alt}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            {/* Configuration Specs */}
            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
              <div>
                <div className="flex items-start justify-between gap-4 border-b border-neutral-200 pb-5">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#8A7E72]">
                      {project.code}
                    </p>
                    <h3 className="mt-1.5 text-2xl font-normal tracking-tight text-[#141414]">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-xs text-[#6E6E6B]">
                      {project.systemName}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close kitchen configuration preview"
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-neutral-200 bg-white text-[#141414] transition-colors hover:border-[#141414]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <p className="mt-5 text-sm leading-relaxed text-[#6E6E6B]">
                  {project.description}
                </p>

                <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-neutral-200 pt-5">
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#6E6E6B]">
                      Layout
                    </dt>
                    <dd className="mt-1 text-sm font-medium text-[#141414]">
                      {project.layoutUsed}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#6E6E6B]">
                      Minimum space
                    </dt>
                    <dd className="mt-1 text-sm font-medium text-[#141414]">
                      {project.footprint}
                    </dd>
                  </div>
                </dl>

                {/* Available Surfaces */}
                <div className="mt-6 border-t border-neutral-200 pt-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#6E6E6B]">
                    Recommended finishes
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {project.palette.map((tag) => (
                      <span
                        key={tag}
                        className="border border-neutral-200 bg-white px-3 py-1 font-mono text-[11px] text-[#2C353D]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Production Specs */}
                <div className="mt-6 space-y-2 border-t border-neutral-200 pt-5 text-xs">
                  <div className="flex justify-between gap-4">
                    <span className="font-mono uppercase tracking-[0.12em] text-[#6E6E6B]">
                      Cabinet body
                    </span>
                    <span className="text-right text-[#141414]">
                      {project.carcassSpec}
                    </span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="font-mono uppercase tracking-[0.12em] text-[#6E6E6B]">
                      Hardware
                    </span>
                    <span className="text-right text-[#141414]">
                      {project.hardwareSpec}
                    </span>
                  </div>
                </div>

                <div className="mt-6">
                  <button
                    type="button"
                    onClick={() => onRequestLayout(project.layoutUsed)}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#141414] px-5 py-3 font-mono text-[11px] uppercase tracking-[0.15em] text-[#FAF9F6] transition-opacity hover:opacity-90"
                  >
                    Enquire about {project.layoutUsed} layout
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              {/* Navigation Footer */}
              <div className="mt-8 flex items-center justify-between border-t border-neutral-200 pt-5">
                <button
                  type="button"
                  onClick={onPrev}
                  className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#6E6E6B] transition-colors hover:text-[#141414]"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  Previous photo
                </button>
                <button
                  type="button"
                  onClick={onNext}
                  className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#6E6E6B] transition-colors hover:text-[#141414]"
                >
                  Next photo
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
