"use client";

import { useCallback, useMemo, useState, type CSSProperties } from "react";
import { useCms } from "@/components/providers/CmsProvider";
import {
  type KitchenLayoutType,
  type KitchenStylePlate,
  type KitchenSystem,
} from "@/data/kitchenData";
import { KitchenNavbar } from "@/components/sections/KitchenNavbar";
import { KitchenHeroSection } from "@/components/sections/KitchenHeroSection";
import { KitchenPhilosophySection } from "@/components/sections/KitchenPhilosophySection";
import { KitchenCollectionsSection } from "@/components/sections/KitchenCollectionsSection";
import { KitchenMaterialsSection } from "@/components/sections/KitchenMaterialsSection";
import { KitchenProjectsSection } from "@/components/sections/KitchenProjectsSection";
import { KitchenDownloadsSection } from "@/components/sections/KitchenDownloadsSection";
import { KitchenConsultationFooter } from "@/components/sections/KitchenConsultationFooter";
import { CollectionQuickViewDrawer } from "@/components/drawers/CollectionQuickViewDrawer";
import { ProjectLightboxModal } from "@/components/drawers/ProjectLightboxModal";

export function KbpModularKitchenView() {
  const { cms } = useCms();
  const [selectedSystem, setSelectedSystem] = useState<KitchenSystem | null>(
    null
  );
  const [activeStyleIdx, setActiveStyleIdx] = useState<number | null>(null);
  const [preferredLayout, setPreferredLayout] =
    useState<KitchenLayoutType>("Island");

  const allPlates = useMemo<KitchenStylePlate[]>(() => {
    const shortMap: Record<KitchenLayoutType, string> = {
      Island: "ISL",
      "L-Shape": "LSH",
      Parallel: "PAR",
      "U-Shape": "USH",
      "G-Shape": "GSH",
    };
    return cms.modular_kitchen_page.collections.flatMap((system) => {
      const prefix = shortMap[system.category] || "KBP";
      return (system.gallery || []).map((imgSrc, idx) => {
        const num = String(idx + 1).padStart(2, "0");
        return {
          id: `${system.id}-style-${num}`,
          code: `${prefix}-${num} / ${system.category.toUpperCase()}`,
          title: `${system.category} Kitchen · Style ${num}`,
          layoutUsed: system.category,
          systemName: system.name,
          footprint: system.footprint,
          carcassSpec: system.carcassSpec,
          hardwareSpec: system.hardwareSpec,
          palette: system.recommendedFinishes,
          description: system.summary,
          image: imgSrc,
          alt: `${system.name} — ${system.category} modular kitchen configuration ${num}`,
        };
      });
    });
  }, [cms.modular_kitchen_page.collections]);

  const scrollToAnchor = useCallback((href: string) => {
    const id = href.replace(/^#/, "");
    const target = document.getElementById(id);
    if (!target) return;

    const lenis = (
      window as unknown as {
        __lenis?: {
          scrollTo: (
            el: HTMLElement | number,
            opts?: { offset?: number; duration?: number }
          ) => void;
        };
      }
    ).__lenis;

    const offset = document.querySelector("header")?.offsetHeight ?? 80;
    if (lenis) {
      lenis.scrollTo(target, { offset: -offset, duration: 0.7 });
    } else {
      const reduce = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      window.scrollTo({
        top: window.scrollY + target.getBoundingClientRect().top - offset,
        behavior: reduce ? "auto" : "smooth",

      });
    }
  }, []);

  const handleRequestLayout = useCallback(
    (layout: KitchenLayoutType) => {
      setPreferredLayout(layout);
      setSelectedSystem(null);
      setActiveStyleIdx(null);
      setTimeout(() => scrollToAnchor("#consultation"), 180);
    },
    [scrollToAnchor]
  );

  const handleSelectStylePlate = useCallback((plate: KitchenStylePlate) => {
    const idx = allPlates.findIndex((p) => p.id === plate.id);
    setActiveStyleIdx(idx >= 0 ? idx : 0);
  }, [allPlates]);

  const activeStylePlate =
    activeStyleIdx !== null ? allPlates[activeStyleIdx] : null;

  return (
    <div
      style={
        {
          fontFamily:
            "var(--font-inter), ui-sans-serif, system-ui, -apple-system, sans-serif",
          "--sans":
            "var(--font-inter), ui-sans-serif, system-ui, -apple-system, sans-serif",
        } as CSSProperties
      }
      className="kitchen-page min-h-screen bg-[#FAF9F6] text-[#141414] antialiased selection:bg-[#141414] selection:text-[#FAF9F6]"
    >
      <KitchenNavbar onAnchorClick={scrollToAnchor} />

      <main id="main">
        <KitchenHeroSection
          onExploreClick={() => scrollToAnchor("#collections")}
        />
        <KitchenPhilosophySection />
        <KitchenCollectionsSection
          onSelectSystem={(sys) => setSelectedSystem(sys)}
        />
        <KitchenMaterialsSection />
        <KitchenProjectsSection onSelectProject={handleSelectStylePlate} />
        <KitchenDownloadsSection />
        <KitchenConsultationFooter
          preferredLayout={preferredLayout}
          onAnchorClick={scrollToAnchor}
        />
      </main>

      <CollectionQuickViewDrawer
        system={selectedSystem}
        onClose={() => setSelectedSystem(null)}
        onRequestLayout={handleRequestLayout}
      />

      <ProjectLightboxModal
        project={activeStylePlate}
        onClose={() => setActiveStyleIdx(null)}
        onPrev={() =>
          setActiveStyleIdx((idx) =>
            idx === null
              ? 0
              : (idx - 1 + allPlates.length) % Math.max(1, allPlates.length)
          )
        }
        onNext={() =>
          setActiveStyleIdx((idx) =>
            idx === null ? 0 : (idx + 1) % Math.max(1, allPlates.length)
          )
        }
        onRequestLayout={handleRequestLayout}
      />
    </div>
  );
}
