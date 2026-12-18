"use client";

import { useCallback, useState, type CSSProperties } from "react";
import {
  ALL_KITCHEN_PLATES,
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
  const [selectedSystem, setSelectedSystem] = useState<KitchenSystem | null>(
    null
  );
  const [activeStyleIdx, setActiveStyleIdx] = useState<number | null>(null);
  const [preferredLayout, setPreferredLayout] =
    useState<KitchenLayoutType>("Island");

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

    if (lenis) {
      lenis.scrollTo(target, { offset: 0, duration: 1.15 });
    } else {
      const reduce = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      target.scrollIntoView({
        behavior: reduce ? "auto" : "smooth",
        block: "start",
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
    const idx = ALL_KITCHEN_PLATES.findIndex((p) => p.id === plate.id);
    setActiveStyleIdx(idx >= 0 ? idx : 0);
  }, []);

  const activeStylePlate =
    activeStyleIdx !== null ? ALL_KITCHEN_PLATES[activeStyleIdx] : null;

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
      className="min-h-screen bg-[#FAF9F6] text-[#141414] antialiased selection:bg-[#141414] selection:text-[#FAF9F6]"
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
              : (idx - 1 + ALL_KITCHEN_PLATES.length) %
                ALL_KITCHEN_PLATES.length
          )
        }
        onNext={() =>
          setActiveStyleIdx((idx) =>
            idx === null ? 0 : (idx + 1) % ALL_KITCHEN_PLATES.length
          )
        }
        onRequestLayout={handleRequestLayout}
      />
    </div>
  );
}
