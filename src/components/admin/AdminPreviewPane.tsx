"use client";

import { useState } from "react";
import type {
  AdminCmsState,
  AdminSectionId,
  AdminSectionMeta,
} from "@/lib/admin-cms-data";
import styles from "./AdminPage.module.css";

interface AdminPreviewPaneProps {
  cms: AdminCmsState;
  section: AdminSectionMeta;
  selectedDeptIdx: number;
  selectedProjectIdx: number;
  selectedLegacyIdx: number;
  selectedBaIdx: number;
  hiddenOnMobile?: boolean;
}

export function AdminPreviewPane({
  cms,
  section,
  selectedDeptIdx,
  selectedProjectIdx,
  selectedLegacyIdx,
  selectedBaIdx,
  hiddenOnMobile,
}: AdminPreviewPaneProps) {
  const [previewMode, setPreviewMode] = useState<"visual" | "live">("visual");
  const [viewport, setViewport] = useState<"desktop" | "mobile">("desktop");
  const [wiperPct, setWiperPct] = useState(52);

  const iframeRoute =
    section.id === "projects-catalog" && cms.projectsCatalog[selectedProjectIdx]
      ? `/projects/${cms.projectsCatalog[selectedProjectIdx].slug}`
      : section.route;

  return (
    <aside
      className={`${styles.previewPane} ${
        hiddenOnMobile ? styles.hiddenOnMobile : ""
      }`}
      aria-label="Live preview studio"
    >
      <div className={styles.previewBar}>
        <div className={styles.previewModeGroup}>
          <button
            type="button"
            className={styles.pillTab}
            aria-pressed={previewMode === "visual"}
            onClick={() => setPreviewMode("visual")}
          >
            Section Preview
          </button>
          <button
            type="button"
            className={styles.pillTab}
            aria-pressed={previewMode === "live"}
            onClick={() => setPreviewMode("live")}
          >
            Live Route Frame
          </button>
        </div>

        <div className={styles.previewModeGroup}>
          <button
            type="button"
            className={styles.pillTab}
            aria-pressed={viewport === "desktop"}
            onClick={() => setViewport("desktop")}
          >
            Desktop
          </button>
          <button
            type="button"
            className={styles.pillTab}
            aria-pressed={viewport === "mobile"}
            onClick={() => setViewport("mobile")}
          >
            Mobile
          </button>
          <a
            href={iframeRoute}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.pillTab}
          >
            Open ↗
          </a>
        </div>
      </div>

      <div className={styles.previewBody} data-lenis-prevent="">
        {previewMode === "live" ? (
          <div
            className={`${styles.iframeWrap} ${
              viewport === "mobile" ? styles.previewMobile : ""
            }`}
          >
            <iframe
              key={iframeRoute}
              src={iframeRoute}
              title={`Live route preview: ${iframeRoute}`}
              className={styles.iframe}
            />
          </div>
        ) : (
          <div
            className={`${styles.previewCanvas} ${
              viewport === "mobile" ? styles.previewMobile : ""
            }`}
          >
            {renderSectionVisualPreview({
              cms,
              sectionId: section.id,
              selectedDeptIdx,
              selectedProjectIdx,
              selectedLegacyIdx,
              selectedBaIdx,
              wiperPct,
              setWiperPct,
            })}
          </div>
        )}
      </div>
    </aside>
  );
}

function renderSectionVisualPreview({
  cms,
  sectionId,
  selectedDeptIdx,
  selectedProjectIdx,
  selectedLegacyIdx,
  selectedBaIdx,
  wiperPct,
  setWiperPct,
}: {
  cms: AdminCmsState;
  sectionId: AdminSectionId;
  selectedDeptIdx: number;
  selectedProjectIdx: number;
  selectedLegacyIdx: number;
  selectedBaIdx: number;
  wiperPct: number;
  setWiperPct: (v: number) => void;
}) {
  switch (sectionId) {
    case "global-nav":
      return (
        <div className={styles.pvDark}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              paddingBottom: 14,
              borderBottom: "1px solid rgba(245,242,236,0.16)",
            }}
          >
            <span style={{ fontFamily: "var(--mono)", fontSize: "0.7rem", letterSpacing: "0.14em" }}>
              {cms.globalNav.brandName}
            </span>
            <span
              style={{
                fontFamily: "var(--mono)",
                fontSize: "0.64rem",
                padding: "4px 12px",
                border: "1px solid rgba(245,242,236,0.35)",
                borderRadius: 999,
              }}
            >
              {cms.globalNav.headerCtaLabel}
            </span>
          </div>
          <div style={{ display: "grid", gap: 6, paddingBlock: 10 }}>
            {cms.globalNav.menuLinks.map((m) => (
              <div
                key={m.label}
                style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}
              >
                <span className={styles.pvH2}>{m.label}</span>
                <span className={styles.pvKicker}>{m.href}</span>
              </div>
            ))}
          </div>
          <div
            style={{
              borderTop: "1px solid rgba(245,242,236,0.14)",
              paddingTop: 12,
              display: "flex",
              gap: 12,
              alignItems: "center",
            }}
          >
            <img
              src={cms.globalNav.footerArtwork}
              alt=""
              style={{ width: 64, height: 42, objectFit: "cover", borderRadius: 4 }}
            />
            <span className={styles.pvCopy}>{cms.globalNav.footerTagline}</span>
          </div>
        </div>
      );

    case "home-hero":
      return (
        <div className={styles.pvPhoto}>
          <img src={cms.homeHero.photo} alt="" className={styles.pvBgImg} />
          <div className={styles.pvRel}>
            <span className={styles.pvKicker}>{cms.homeHero.srHeading}</span>
            <h3 className={styles.pvH2}>
              {cms.homeHero.line1}
              <br />
              <em>{cms.homeHero.line2}</em>
            </h3>
            <p className={styles.pvCopy}>{cms.homeHero.intro}</p>
          </div>
          <div className={styles.pvRel} style={{ paddingTop: 20 }}>
            <span className={styles.pvKicker}>
              {cms.homeHero.ctaLabel} ↗ · {cms.homeHero.touchHint}
            </span>
          </div>
        </div>
      );

    case "home-stats":
      return (
        <div className={styles.pvPhoto}>
          <img src={cms.homeStats.image} alt="" className={styles.pvBgImg} />
          <div className={styles.pvRel} style={{ margin: "auto 0" }}>
            <p
              style={{
                fontFamily: "var(--serif)",
                fontSize: "clamp(2.8rem, 5vw, 4.4rem)",
                lineHeight: 0.95,
                margin: 0,
              }}
            >
              {cms.homeStats.figureNumber}
              {cms.homeStats.figureSuffix}
            </p>
            <p className={styles.pvKicker}>{cms.homeStats.caption}</p>
          </div>
        </div>
      );

    case "home-departments": {
      const d = cms.homeDepartments[selectedDeptIdx] ?? cms.homeDepartments[0];
      return (
        <div className={styles.pvPaper}>
          <span className={styles.pvKicker}>
            Departments · {d.number}
          </span>
          <h3 className={styles.pvH2}>{d.name}</h3>
          <img src={d.image} alt={d.imageAlt} className={styles.pvImgBanner} />
          <p className={styles.pvCopy}>{d.description}</p>
          <div style={{ display: "grid", gap: 6 }}>
            {(d.scopeItems ?? []).map((item) => (
              <div key={item} style={{ fontSize: "0.8rem", opacity: 0.82 }}>
                • {item}
              </div>
            ))}
          </div>
        </div>
      );
    }

    case "home-selected-projects":
      return (
        <div className={styles.pvDark}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span className={styles.pvKicker}>{cms.homeSelectedProjects.sectionLabel}</span>
            <span className={styles.pvKicker}>{cms.homeSelectedProjects.ctaLabel} ↗</span>
          </div>
          <div className={styles.pvCardGrid}>
            {cms.homeSelectedProjects.items.map((item) => (
              <div key={item.slug} className={styles.pvMiniCard}>
                <img src={item.image} alt={item.alt} />
                <div className={styles.pvMiniMeta}>
                  <span className={styles.pvMiniTitle}>{item.name}</span>
                  <span className={styles.pvMiniSub}>{item.code}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      );

    case "home-learning":
      return (
        <div className={styles.pvPaper}>
          <img src={cms.homeLearning.image} alt="" className={styles.pvImgBanner} />
          <h3 className={styles.pvH2}>{cms.homeLearning.title}</h3>
          <p className={styles.pvCopy}>{cms.homeLearning.line}</p>
          <span className={styles.pvKicker}>
            [{cms.homeLearning.ctaLabel}] → {cms.homeLearning.href}
          </span>
        </div>
      );

    case "home-realty":
      return (
        <div className={styles.pvDark}>
          <span className={styles.pvKicker}>{cms.homeRealty.sectionLabel}</span>
          <div className={styles.pvCardGrid}>
            {cms.homeRealty.items.map((world) => (
              <div key={world.id} className={styles.pvMiniCard}>
                <img src={world.image} alt={world.imageAlt} />
                <div className={styles.pvMiniMeta}>
                  <span className={styles.pvMiniTitle}>{world.name}</span>
                  <span className={styles.pvMiniSub}>{world.line}</span>
                  <span className={styles.pvKicker}>{world.ctaLabel} ↗</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      );

    case "home-transition":
      return (
        <div className={styles.pvDark}>
          <span className={styles.pvKicker}>{cms.homeTransition.kicker}</span>
          <h3 className={styles.pvH2}>
            {cms.homeTransition.headingLine1} {cms.homeTransition.headingLine2}
          </h3>
          <div className={styles.grid2}>
            <div className={styles.pvMiniCard}>
              <img src={cms.homeTransition.imageBefore} alt="" />
              <div className={styles.pvMiniMeta}>
                <span className={styles.pvMiniTitle}>{cms.homeTransition.fromTitle}</span>
              </div>
            </div>
            <div className={styles.pvMiniCard}>
              <img src={cms.homeTransition.imageAfter} alt="" />
              <div className={styles.pvMiniMeta}>
                <span className={styles.pvMiniTitle}>{cms.homeTransition.toTitle}</span>
              </div>
            </div>
          </div>
        </div>
      );

    case "home-before-after":
    case "projects-curtain": {
      const pair = cms.homeBeforeAfter.pairs[selectedBaIdx] ?? cms.homeBeforeAfter.pairs[0];
      return (
        <div className={styles.pvDark}>
          <span className={styles.pvKicker}>
            {sectionId === "projects-curtain"
              ? cms.projectsCurtain.chapterTag
              : cms.homeBeforeAfter.kicker}
          </span>
          <h3 className={styles.pvH2}>
            {sectionId === "projects-curtain"
              ? cms.projectsCurtain.title
              : cms.homeBeforeAfter.title}
          </h3>
          <div
            style={{
              position: "relative",
              width: "100%",
              aspectRatio: "4 / 3",
              borderRadius: 8,
              overflow: "hidden",
            }}
          >
            <img
              src={pair.beforeSrc}
              alt={pair.beforeAlt}
              style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
            />
            <img
              src={pair.afterSrc}
              alt={pair.afterAlt}
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                objectFit: "cover",
                clipPath: `inset(0 0 0 ${wiperPct}%)`,
              }}
            />
          </div>
          <input
            type="range"
            min={5}
            max={95}
            value={wiperPct}
            aria-label="Preview slider position"
            onChange={(e) => setWiperPct(Number(e.target.value))}
          />
          {sectionId === "projects-curtain" && (
            <p className={styles.pvCopy}>{cms.projectsCurtain.copy}</p>
          )}
        </div>
      );
    }

    case "home-turnkey":
      return (
        <div className={styles.pvPaper}>
          <span className={styles.pvKicker}>{cms.homeTurnkey.eyebrow}</span>
          <h3 className={styles.pvH2}>{cms.homeTurnkey.title}</h3>
          <div style={{ display: "grid", gap: 8 }}>
            {cms.homeTurnkey.disciplines.map((d) => (
              <div
                key={d.id}
                style={{
                  borderBottom: "1px solid rgba(27,25,23,0.14)",
                  paddingBottom: 8,
                }}
              >
                <div style={{ display: "flex", gap: 10, fontWeight: 500, fontSize: "0.86rem" }}>
                  <span>{d.number}</span>
                  <span>{d.title}</span>
                </div>
                <div style={{ fontSize: "0.75rem", opacity: 0.72, marginTop: 2 }}>
                  {d.items.join(" · ")}
                </div>
              </div>
            ))}
          </div>
        </div>
      );

    case "home-clients":
      return (
        <div className={styles.pvDark}>
          <span className={styles.pvKicker}>{cms.homeClients.kicker}</span>
          <h3 className={styles.pvH2}>{cms.homeClients.title}</h3>
          <p className={styles.pvCopy}>{cms.homeClients.subtitle}</p>
          <div className={styles.pvCardGrid}>
            {cms.homeClients.sectors.map((s) => (
              <div key={s.id} className={styles.pvMiniCard}>
                <img src={s.image} alt="" />
                <div className={styles.pvMiniMeta}>
                  <span className={styles.pvMiniSub}>{s.number}</span>
                  <span className={styles.pvMiniTitle}>{s.title}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      );

    case "home-final-cta":
      return (
        <div className={styles.pvPhoto}>
          <img src={cms.homeFinalCta.image} alt="" className={styles.pvBgImg} />
          <div className={styles.pvRel} style={{ margin: "auto 0" }}>
            <h3 className={styles.pvH2}>{cms.homeFinalCta.headline}</h3>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              <span className={styles.pillTab} aria-pressed="true">
                {cms.homeFinalCta.primaryCta}
              </span>
              <span className={styles.pillTab}>{cms.homeFinalCta.secondaryCta}</span>
              <span className={styles.pillTab}>{cms.homeFinalCta.tertiaryCta}</span>
            </div>
          </div>
          <span className={`${styles.pvRel} ${styles.pvKicker}`}>{cms.homeFinalCta.caption}</span>
        </div>
      );

    case "about-hero":
      return (
        <div className={styles.pvPhoto}>
          <img src={cms.aboutHero.bgImage} alt="" className={styles.pvBgImg} />
          <div className={styles.pvRel}>
            <span className={styles.pvKicker}>{cms.aboutHero.overline}</span>
            <h3 className={styles.pvH2}>
              {cms.aboutHero.titleLine1}{" "}
              <em style={{ color: "#eb5757" }}>{cms.aboutHero.titleAccent}</em>
            </h3>
            <p className={styles.pvCopy}>{cms.aboutHero.summary}</p>
          </div>
          <div className={`${styles.pvRel} ${styles.pvMetricRow}`}>
            {cms.aboutHero.metrics.map((m) => (
              <div key={m.label}>
                <span className={styles.pvMetricNum}>{m.num}</span>
                <span className={styles.pvMetricLab}>{m.label}</span>
              </div>
            ))}
          </div>
        </div>
      );

    case "about-legacy": {
      const ch = cms.aboutLegacy.chapters[selectedLegacyIdx] ?? cms.aboutLegacy.chapters[0];
      return (
        <div className={styles.pvPaper}>
          <span className={styles.pvKicker}>{ch.kicker}</span>
          <h3 className={styles.pvH2}>{ch.title}</h3>
          <img src={ch.src} alt={ch.alt} className={styles.pvImgBanner} />
          <p className={styles.pvCopy}>{ch.copy}</p>
          <div className={styles.pvMetricRow}>
            <div>
              <span className={styles.pvMetricNum}>{ch.stat}</span>
              <span className={styles.pvMetricLab}>{ch.statDesc}</span>
            </div>
          </div>
        </div>
      );
    }

    case "about-founder":
      return (
        <div className={styles.pvPaper}>
          <span className={styles.pvKicker}>{cms.aboutFounder.kicker}</span>
          <div className={styles.grid2}>
            <img
              src={cms.aboutFounder.portraitImage}
              alt={cms.aboutFounder.name}
              style={{ width: "100%", aspectRatio: "4 / 5", objectFit: "cover", borderRadius: 8 }}
            />
            <div style={{ display: "grid", gap: 8, alignContent: "start" }}>
              <span className={styles.pvKicker}>{cms.aboutFounder.role}</span>
              <h3 className={styles.pvH2}>{cms.aboutFounder.name}</h3>
              <p className={styles.pvCopy}>“{cms.aboutFounder.quote}”</p>
              <p className={styles.pvCopy}>{cms.aboutFounder.bio}</p>
            </div>
          </div>
          <div className={styles.pvMetricRow}>
            {cms.aboutFounder.pillars.map((p) => (
              <div key={p.num}>
                <span className={styles.pvMiniTitle}>
                  {p.num} · {p.title}
                </span>
                <p className={styles.pvCopy} style={{ fontSize: "0.76rem" }}>
                  {p.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      );

    case "about-sectors":
      return (
        <div className={styles.pvDark}>
          <span className={styles.pvKicker}>{cms.aboutSectors.label}</span>
          <div className={styles.pvCardGrid}>
            {cms.aboutSectors.cards.map((c) => (
              <div
                key={c.id}
                style={{
                  position: "relative",
                  borderRadius: 8,
                  overflow: "hidden",
                  aspectRatio: "0.86",
                  display: "grid",
                  placeItems: "center",
                  padding: 12,
                  textAlign: "center",
                }}
              >
                <img
                  src={c.image}
                  alt={c.name}
                  style={{
                    position: "absolute",
                    inset: 0,
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background: "rgba(16,15,14,0.48)",
                  }}
                />
                <div style={{ position: "relative", zIndex: 2, color: "#f5f2ec" }}>
                  <div className={styles.pvKicker}>{c.code}</div>
                  <div style={{ fontSize: "0.82rem", fontWeight: 500, marginTop: 4 }}>
                    {c.name.toUpperCase()}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      );

    case "about-methodology":
      return (
        <div className={styles.pvPaper}>
          <span className={styles.pvKicker}>{cms.aboutMethodology.kicker}</span>
          <h3 className={styles.pvH2}>{cms.aboutMethodology.heading}</h3>
          <p className={styles.pvCopy}>{cms.aboutMethodology.intro}</p>
          <div className={styles.pvCardGrid}>
            {cms.aboutMethodology.stages.map((st) => (
              <div
                key={st.num}
                style={{
                  padding: 12,
                  border: "1px solid rgba(27,25,23,0.14)",
                  borderRadius: 6,
                }}
              >
                <span className={styles.pvKicker}>{st.num}</span>
                <div className={styles.pvMiniTitle}>{st.title}</div>
                <p className={styles.pvCopy} style={{ fontSize: "0.74rem", marginTop: 4 }}>
                  {st.copy}
                </p>
              </div>
            ))}
          </div>
        </div>
      );

    case "about-factories":
      return (
        <div className={styles.pvDark}>
          <span className={styles.pvKicker}>{cms.aboutFactories.kicker}</span>
          <h3 className={styles.pvH2}>{cms.aboutFactories.heading}</h3>
          <div className={styles.grid2}>
            <img src={cms.aboutFactories.mainImage} alt="" className={styles.pvImgBanner} />
            <img src={cms.aboutFactories.insetImage} alt="" className={styles.pvImgBanner} />
          </div>
          <p className={styles.pvCopy}>{cms.aboutFactories.copy1}</p>
          <div className={styles.pvMetricRow}>
            {cms.aboutFactories.specs.map((sp) => (
              <div key={sp.key}>
                <span className={styles.pvKicker}>{sp.key}</span>
                <p className={styles.pvCopy} style={{ fontSize: "0.76rem" }}>
                  {sp.val}
                </p>
              </div>
            ))}
          </div>
        </div>
      );

    case "about-locations":
      return (
        <div className={styles.pvDark}>
          <div className={styles.pvCardGrid}>
            {cms.aboutLocations.cards.map((loc) => (
              <div
                key={loc.title}
                style={{
                  padding: 12,
                  border: "1px solid rgba(245,242,236,0.14)",
                  borderRadius: 6,
                }}
              >
                <div className={styles.pvMiniTitle}>{loc.title}</div>
                <p className={styles.pvCopy} style={{ fontSize: "0.76rem", marginTop: 4 }}>
                  {loc.copy}
                </p>
              </div>
            ))}
          </div>
          <div style={{ paddingTop: 12, borderTop: "1px solid rgba(245,242,236,0.14)" }}>
            <h3 className={styles.pvH2}>{cms.aboutLocations.closingTitle}</h3>
            <span className={styles.pvKicker}>
              {cms.aboutLocations.closingPrimaryCta} ↗ · {cms.aboutLocations.closingPhone}
            </span>
          </div>
        </div>
      );

    case "projects-hero":
      return (
        <div className={styles.pvPhoto}>
          <img src={cms.projectsHero.bgImage} alt="" className={styles.pvBgImg} />
          <div className={styles.pvRel}>
            <span className={styles.pvKicker}>{cms.projectsHero.overline}</span>
            <h3 className={styles.pvH2}>
              {cms.projectsHero.titleLine1} <em>{cms.projectsHero.titleItalic}</em>{" "}
              {cms.projectsHero.titleLine2}
            </h3>
            <p className={styles.pvCopy}>{cms.projectsHero.summary}</p>
          </div>
          <div className={`${styles.pvRel} ${styles.pvMetricRow}`}>
            {cms.projectsHero.metrics.map((m) => (
              <div key={m.label}>
                <span className={styles.pvMetricNum}>{m.num}</span>
                <span className={styles.pvMetricLab}>{m.label}</span>
              </div>
            ))}
          </div>
        </div>
      );

    case "projects-catalog": {
      const proj = cms.projectsCatalog[selectedProjectIdx] ?? cms.projectsCatalog[0];
      return (
        <div className={styles.pvPaper}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span className={styles.pvKicker}>
              {proj.code} · {proj.sectorLabel} · {proj.location}
            </span>
            <span className={styles.pvKicker}>{proj.area}</span>
          </div>
          <h3 className={styles.pvH2}>{proj.title}</h3>
          <img src={proj.coverImage} alt={proj.coverAlt} className={styles.pvImgBanner} />
          <p className={styles.pvCopy}>{proj.summary}</p>
          <span className={styles.pvKicker}>
            Bento Plates ({proj.gallery.length})
          </span>
          <div className={styles.pvCardGrid}>
            {proj.gallery.map((plate, i) => (
              <div key={`${plate.src}-${i}`} className={styles.pvMiniCard}>
                <img src={plate.src} alt={plate.alt} />
                <div className={styles.pvMiniMeta}>
                  <span className={styles.pvMiniSub}>{plate.span.toUpperCase()} · {plate.tag}</span>
                  <span className={styles.pvMiniTitle}>{plate.caption}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    }

    case "contact-page":
      return (
        <div className={styles.pvDark}>
          <span className={styles.pvKicker}>{cms.contactPage.eyebrow}</span>
          <h3 className={styles.pvH2}>{cms.contactPage.title}</h3>
          <p className={styles.pvCopy}>{cms.contactPage.lead}</p>
          <div className={styles.pvMetricRow}>
            <div>
              <span className={styles.pvKicker}>Studio</span>
              <p className={styles.pvCopy} style={{ fontSize: "0.78rem" }}>
                {cms.contactPage.studioAddress}
              </p>
            </div>
            <div>
              <span className={styles.pvKicker}>Direct</span>
              <p className={styles.pvCopy} style={{ fontSize: "0.78rem" }}>
                {cms.contactPage.email} · {cms.contactPage.phone}
              </p>
            </div>
          </div>
        </div>
      );

    case "contact-form":
      return (
        <div className={styles.pvDark}>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <span className={styles.pvKicker}>{cms.contactForm.modalTitle}</span>
            <span className={styles.pvKicker}>6 Fields Active</span>
          </div>
          <div
            style={{
              background: "#191816",
              border: "1px solid rgba(245,242,236,0.16)",
              borderRadius: 10,
              padding: 16,
              display: "grid",
              gap: 10,
            }}
          >
            <div className={styles.grid2}>
              <div className={styles.input}>Name</div>
              <div className={styles.input}>Email</div>
              <div className={styles.input}>Phone number</div>
              <div className={styles.input}>City</div>
            </div>
            <div className={styles.input}>
              Domain: {cms.contactForm.domains.join(" / ")}
            </div>
            <div className={styles.input} style={{ minHeight: 56 }}>
              Message
            </div>
            <div
              style={{
                background: "#f5f2ec",
                color: "#121110",
                textAlign: "center",
                padding: "10px 14px",
                borderRadius: 999,
                fontFamily: "var(--mono)",
                fontSize: "0.66rem",
                letterSpacing: "0.14em",
                textTransform: "uppercase",
              }}
            >
              {cms.contactForm.submitLabel}
            </div>
          </div>
          <span className={styles.pvKicker}>{cms.contactForm.modalFooterNote}</span>
        </div>
      );
  }
}
