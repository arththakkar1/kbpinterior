"use client";

import Image from "next/image";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useCms } from "@/components/providers/CmsProvider";
import { mobileAspectAttrs } from "@/lib/mobile-aspect";
import {
  EditorialReveal,
  HairlineDivider,
} from "@/components/animations/EditorialMotion";
import { cn } from "@/lib/utils";

const ARCH_EASE = [0.22, 1, 0.36, 1] as const;

export function KitchenPhilosophySection() {
  const { cms } = useCms();
  const intro = cms.modular_kitchen_page.philosophyIntro;
  const tabs = cms.modular_kitchen_page.philosophyTabs || [];
  const [activeId, setActiveId] = useState(tabs[0]?.id || "");
  const activeTab = tabs.find((t) => t.id === activeId) ?? tabs[0];
  if (!activeTab) return null;

  return (
    <section
      id="philosophy"
      data-theme="paper"
      className="bg-[#FAF9F6] py-20 text-[#141414] sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <HairlineDivider className="mb-12 sm:mb-16" />

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Manifesto */}
          <EditorialReveal className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#6C6055]">
                {intro.kicker}
              </p>
              <h2 className="mt-4 text-3xl font-light tracking-[-0.02em] leading-[1.15] text-[#141414] sm:text-4xl">
                {intro.heading}
              </h2>
              <p className="mt-6 text-base leading-relaxed text-[#6E6E6B]">
                {intro.body}
              </p>
            </div>

            {/* Technical Specs Readout for Active Tab */}
            <div className="mt-10 border-t border-neutral-200 pt-6">
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#6E6E6B]">
                    Cabinet widths
                  </p>
                  <p className="mt-1 font-mono text-xs text-[#141414]">
                    {activeTab.moduleGrid}
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#6E6E6B]">
                    Countertop
                  </p>
                  <p className="mt-1 font-mono text-xs text-[#141414]">
                    {activeTab.worktopProfile}
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#6E6E6B]">
                    Door gap
                  </p>
                  <p className="mt-1 font-mono text-xs text-[#141414]">
                    {activeTab.revealGap}
                  </p>
                </div>
              </div>
            </div>
          </EditorialReveal>

          {/* Right Lifestyle Selector Tabs & Crossfade Stage */}
          <div className="lg:col-span-7">
            {/* SieMatic-style Minimal Hairline Tab Bar */}
            <div
              role="tablist"
              aria-label="Kitchen style options"
              className="flex flex-wrap border-b border-neutral-200"
            >
              {tabs.map((tab, idx) => {
                const isSelected = tab.id === activeTab.id;
                return (
                  <button
                    key={`${tab.id}-${idx}`}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveId(tab.id)}
                    className={cn(
                      "relative mr-6 pb-4 text-left transition-colors sm:mr-10",
                      isSelected
                        ? "text-[#141414]"
                        : "text-[#6E6E6B] hover:text-[#141414]"
                    )}
                  >
                    <span className="block font-mono text-[10px] tracking-[0.14em] text-[#6C6055]">
                      {tab.code.split(" / ")[0]}
                    </span>
                    <span className="mt-1 block text-base font-normal sm:text-lg">
                      {tab.label}
                    </span>

                    {isSelected && (
                      <motion.span
                        layoutId="philosophy-tab-underline"
                        transition={{ duration: 0.38, ease: ARCH_EASE }}
                        className="absolute inset-x-0 bottom-0 h-[1.5px] bg-[#141414]"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Crossfade Preview */}
            <div className="mt-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.42, ease: ARCH_EASE }}
                >
                  <div
                    className="aspect-[4/4.2] w-full overflow-hidden border border-neutral-200 bg-neutral-100"
                    {...mobileAspectAttrs(activeTab.mobileAspect)}
                  >
                    {activeTab.image ? (
                      <Image width={1600} height={1067} sizes="(max-width: 767px) 100vw, 50vw"
                        src={activeTab.image}
                        alt={activeTab.alt}
                        className="h-full w-full object-cover"
                      />
                    ) : null}
                  </div>

                  <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-12">
                    <div className="md:col-span-6">
                      <h3 className="text-xl font-normal leading-snug text-[#141414]">
                        {activeTab.headline}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#6E6E6B]">
                        {activeTab.summary}
                      </p>
                    </div>
                    <ul className="space-y-2.5 border-t border-neutral-200 pt-4 md:col-span-6 md:border-l md:border-t-0 md:pl-6 md:pt-0">
                      {activeTab.traits.map((trait, idx) => (
                        <li
                          key={`${trait}-${idx}`}
                          className="flex items-start gap-2.5 text-xs leading-relaxed text-[#2C353D]"
                        >
                          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#8A7E72]" />
                          <span>{trait}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
