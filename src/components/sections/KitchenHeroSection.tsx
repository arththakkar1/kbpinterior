"use client";

import Image from "next/image";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { useCms } from "@/components/providers/CmsProvider";

if (typeof window !== "undefined") {
  gsap.registerPlugin(useGSAP, ScrollTrigger);
}

interface KitchenHeroSectionProps {
  onExploreClick: () => void;
}

const ARCH_EASE = [0.22, 1, 0.36, 1] as const;

export function KitchenHeroSection({ onExploreClick }: KitchenHeroSectionProps) {
  const { cms } = useCms();
  const kitchenHero = cms.modular_kitchen_page.hero;
  const sectionRef = useRef<HTMLElement>(null);
  const bgImgRef = useRef<HTMLImageElement>(null);

  useGSAP(
    () => {
      const section = sectionRef.current;
      const img = bgImgRef.current;
      if (!section || !img) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          img,
          { scale: 1.08, yPercent: -2 },
          {
            scale: 1.14,
            yPercent: 8,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="hero"
      ref={sectionRef}
      data-theme="night"
      className="relative flex min-h-screen w-full items-end overflow-hidden bg-[#141414] text-[#FAF9F6]"
    >
      {/* Full-bleed Parallax Image */}
      <div className="pointer-events-none absolute inset-0">
        <Image width={1600} height={1067} sizes="100vw" fetchPriority="high"
          ref={bgImgRef}
          src={kitchenHero.image}
          alt={kitchenHero.alt}
          loading="eager"
          decoding="async"
          className="h-full w-full object-cover will-change-transform"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#141414]/88 via-[#141414]/35 to-[#141414]/45"
        />
      </div>

      {/* Bottom-Left Editorial Content */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 pb-12 pt-32 sm:px-8 sm:pb-16 lg:px-12 lg:pb-20">
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: ARCH_EASE }}
              className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/75"
            >
              {kitchenHero.eyebrow}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.1, ease: ARCH_EASE }}
              className="mt-4 max-w-4xl text-4xl font-light tracking-[-0.025em] leading-[1.06] text-white sm:text-5xl md:text-6xl lg:text-[64px]"
            >
              <span className="block">{kitchenHero.headlineLine1}</span>
              <span className="block text-white/85">
                {kitchenHero.headlineLine2}
              </span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.22, ease: ARCH_EASE }}
              className="mt-8"
            >
              <button
                type="button"
                onClick={onExploreClick}
                className="group inline-flex items-center gap-3 border-b border-white/55 pb-2 font-mono text-xs uppercase tracking-[0.16em] text-white transition-colors hover:border-white"
              >
                <span>{kitchenHero.ctaLabel}</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1.5" />
              </button>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.28, ease: ARCH_EASE }}
            className="lg:col-span-4 lg:text-right"
          >
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#8A7E72]">
              {kitchenHero.code}
            </p>
            <p className="mt-2.5 max-w-sm text-sm leading-relaxed text-white/75 lg:ml-auto">
              {kitchenHero.subcopy}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
