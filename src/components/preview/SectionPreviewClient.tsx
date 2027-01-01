"use client";

import { useEffect, type CSSProperties } from "react";
import { Header } from "@/components/navigation/Header";
import { NavigationMenu } from "@/components/navigation/NavigationMenu";
import { Footer } from "@/components/footer/Footer";
import { HeroSection } from "@/components/hero/HeroSection";
import { FounderSection } from "@/components/sections/FounderSection";
import { DepartmentsSection } from "@/components/sections/DepartmentsSection";
import { SelectedProjects } from "@/components/sections/SelectedProjects";
import { ConstructionTransition } from "@/components/sections/ConstructionTransition";
import { ConstructionBeforeAfter } from "@/components/sections/ConstructionSection";
import { TurnkeySection } from "@/components/sections/TurnkeySection";
import { InfiniteLogoCarousel } from "@/components/sections/InfiniteLogoCarousel";
import { ClientsSection } from "@/components/sections/ClientsSection";
import { FinalEnquirySection } from "@/components/sections/FinalEnquirySection";
import { AboutPageClient } from "@/components/about/AboutPageClient";
import { ProjectsPageClient } from "@/components/projects/ProjectsPageClient";
import { ContactPageClient } from "@/components/contact/ContactPageClient";
import { KitchenHeroSection } from "@/components/sections/KitchenHeroSection";
import { KitchenPhilosophySection } from "@/components/sections/KitchenPhilosophySection";
import { KitchenCollectionsSection } from "@/components/sections/KitchenCollectionsSection";
import { KitchenMaterialsSection } from "@/components/sections/KitchenMaterialsSection";
import { KitchenProjectsSection } from "@/components/sections/KitchenProjectsSection";
import { KitchenDownloadsSection } from "@/components/sections/KitchenDownloadsSection";
import { KitchenConsultationFooter } from "@/components/sections/KitchenConsultationFooter";
import { useCms } from "@/components/providers/CmsProvider";
import { PREVIEW_SECTION_MAP } from "./sections";
import styles from "./SectionPreview.module.css";

const noop = () => {};

function SongPreview() {
  const { cms } = useCms();
  const song = cms.song;
  return (
    <div className={styles.darkStage}>
      <div className={styles.songCard}>
        <span className={styles.songKicker}>Global · Background Audio</span>
        <h1 className={styles.songTitle}>{song.title || "Untitled track"}</h1>
        <p className={styles.songMeta}>{song.src || "No audio file configured"}</p>
        {song.src ? (
          <audio
            key={song.src}
            className={styles.songPlayer}
            controls
            preload="metadata"
            src={song.src}
          />
        ) : (
          <p className={styles.songMeta}>
            Upload or enter an audio file URL to preview playback.
          </p>
        )}
      </div>
    </div>
  );
}

export function SectionPreviewClient({ section }: { section: string }) {
  const def = PREVIEW_SECTION_MAP.get(section);

  useEffect(() => {
    const html = document.documentElement;
    const prevTheme = html.getAttribute("data-theme");
    const prevHero = html.getAttribute("data-hero");

    if (def) {
      html.setAttribute("data-theme", def.theme);
    }
    if (section === "home-hero") {
      html.setAttribute("data-hero", "static");
    }

    return () => {
      if (prevTheme) html.setAttribute("data-theme", prevTheme);
      if (prevHero) html.setAttribute("data-hero", prevHero);
    };
  }, [section, def]);

  let content: React.ReactNode = null;

  switch (section) {
    case "global-song":
      content = <SongPreview />;
      break;
    case "global-footer":
      content = (
        <div className={styles.footerStage}>
          <Footer />
        </div>
      );
      break;
    case "global-navigation":
      content = (
        <div className={styles.navBackdrop}>
          <Header />
          <NavigationMenu />
          <div className={styles.navNote}>
            <strong>Header &amp; Menu Preview.</strong> Hover the KBP logo to
            inspect the dropdown, or click the <strong>Menu</strong> icon in the
            top-right corner to inspect the full navigation overlay and links.
          </div>
        </div>
      );
      break;

    case "home-hero":
      content = <HeroSection skipIntro />;
      break;
    case "home-stats":
      content = <FounderSection />;
      break;
    case "home-departments":
      content = <DepartmentsSection previewStatic />;
      break;
    case "home-selected-projects":
      content = <SelectedProjects />;
      break;
    case "home-transition":
      content = <ConstructionTransition previewStatic />;
      break;
    case "home-before-after":
      content = <ConstructionBeforeAfter previewStatic />;
      break;
    case "home-turnkey":
      content = (
        <section
          className={`hpac ${styles.turnkeyWrap}`}
          data-theme="hpac"
          data-studio="construction"
        >
          <TurnkeySection />
        </section>
      );
      break;
    case "home-clients":
      content = (
        <div className={styles.lightStage}>
          <ClientsSection />
        </div>
      );
      break;
    case "home-enquiry":
      content = <FinalEnquirySection />;
      break;

    case "about-hero":
      content = <AboutPageClient onlySection="hero" />;
      break;
    case "about-heritage":
      content = <AboutPageClient onlySection="heritage" />;
      break;
    case "about-founder":
      content = <AboutPageClient onlySection="founder" />;
      break;
    case "about-sectors":
      content = <AboutPageClient onlySection="sectors" />;
      break;
    case "about-methodology":
      content = <AboutPageClient onlySection="methodology" />;
      break;
    case "about-trusted":
      content = (
        <div className={styles.lightStage}>
          <InfiniteLogoCarousel />
        </div>
      );
      break;
    case "about-manufacturing":
      content = <AboutPageClient onlySection="manufacturing" />;
      break;

    case "projects-hero":
      content = <ProjectsPageClient onlySection="hero" />;
      break;
    case "projects-archive":
      content = <ProjectsPageClient onlySection="archive" />;
      break;
    case "projects-before-after":
      content = <ProjectsPageClient onlySection="before-after" />;
      break;

    case "kitchen-hero":
      content = (
        <div className={styles.kitchenShell} style={{ "--sans": "var(--font-inter), ui-sans-serif, system-ui, sans-serif" } as CSSProperties}>
          <KitchenHeroSection onExploreClick={noop} />
        </div>
      );
      break;
    case "kitchen-philosophy":
      content = (
        <div className={styles.kitchenShell}>
          <KitchenPhilosophySection />
        </div>
      );
      break;
    case "kitchen-collections":
      content = (
        <div className={styles.kitchenShell}>
          <KitchenCollectionsSection onSelectSystem={noop} />
        </div>
      );
      break;
    case "kitchen-materials":
      content = (
        <div className={styles.kitchenShell}>
          <KitchenMaterialsSection />
        </div>
      );
      break;
    case "kitchen-services":
      content = (
        <div className={styles.kitchenShell}>
          <KitchenProjectsSection onSelectProject={noop} />
        </div>
      );
      break;
    case "kitchen-downloads":
      content = (
        <div className={styles.kitchenShell}>
          <KitchenDownloadsSection />
        </div>
      );
      break;
    case "kitchen-consultation":
      content = (
        <div className={styles.kitchenShell}>
          <KitchenConsultationFooter
            preferredLayout="Island"
            onAnchorClick={noop}
          />
        </div>
      );
      break;

    case "contact":
      content = <ContactPageClient />;
      break;

    default:
      content = null;
  }

  return (
    <div
      className={`kbp-preview-shell ${styles.shell}`}
      data-preview-section={section}
    >
      {content}
    </div>
  );
}
