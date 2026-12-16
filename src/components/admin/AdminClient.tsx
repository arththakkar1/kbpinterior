"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { publishCmsAction, resetCmsAction } from "@/app/admin/actions";
import { logoutAction } from "@/app/admin/login/actions";
import { useHpad } from "@/components/providers/HpadProvider";
import {
  ADMIN_PAGE_GROUPS,
  ADMIN_SECTIONS,
  INITIAL_CMS_STATE,
  type AdminCmsState,
  type AdminSectionId,
} from "@/lib/admin-cms-data";
import { AdminPreviewPane } from "./AdminPreviewPane";
import styles from "./AdminPage.module.css";

const STORAGE_KEY = "kbp_admin_cms_draft_v1";

function cloneInitial(): AdminCmsState {
  return JSON.parse(JSON.stringify(INITIAL_CMS_STATE)) as AdminCmsState;
}

export function AdminClient({ username = "admin" }: { username?: string }) {
  const { setCms: setGlobalCms } = useHpad();
  const [cms, setCms] = useState<AdminCmsState>(cloneInitial);
  const [activeId, setActiveId] = useState<AdminSectionId>("home-hero");
  const [query, setQuery] = useState("");
  const [mobilePane, setMobilePane] = useState<"sections" | "editor" | "preview">("editor");
  const [statusMsg, setStatusMsg] = useState("");
  const [saving, setSaving] = useState(false);

  // Sub-item selectors shared with Live Visual Preview
  const [selectedDeptIdx, setSelectedDeptIdx] = useState(0);
  const [selectedProjectIdx, setSelectedProjectIdx] = useState(0);
  const [selectedLegacyIdx, setSelectedLegacyIdx] = useState(0);
  const [selectedBaIdx, setSelectedBaIdx] = useState(0);

  useEffect(() => {
    let active = true;
    fetch("/api/cms", { cache: "no-store" })
      .then((res) => (res.ok ? (res.json() as Promise<Partial<AdminCmsState>>) : null))
      .then((serverData) => {
        if (!active) return;
        let merged = serverData ? { ...cloneInitial(), ...serverData } : cloneInitial();
        try {
          const saved = window.localStorage.getItem(STORAGE_KEY);
          if (saved) {
            merged = { ...merged, ...(JSON.parse(saved) as Partial<AdminCmsState>) };
          }
        } catch {
          // ignore
        }
        setCms(merged);
      })
      .catch(() => {
        try {
          const saved = window.localStorage.getItem(STORAGE_KEY);
          if (saved && active) {
            setCms((prev) => ({ ...prev, ...(JSON.parse(saved) as Partial<AdminCmsState>) }));
          }
        } catch {
          // ignore
        }
      });
    return () => {
      active = false;
    };
  }, []);

  const flashStatus = (msg: string) => {
    setStatusMsg(msg);
    window.setTimeout(() => setStatusMsg(""), 2600);
  };

  const broadcastCms = (nextState: AdminCmsState) => {
    setGlobalCms(nextState);
    if (typeof BroadcastChannel !== "undefined") {
      const bc = new BroadcastChannel("kbp-cms-sync");
      bc.postMessage(nextState);
      bc.close();
    }
  };

  const saveDraft = async () => {
    setSaving(true);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cms));
    } catch {
      // ignore storage quota
    }
    const res = await publishCmsAction(cms);
    setSaving(false);
    broadcastCms(cms);
    if (res.ok) {
      flashStatus("Published live to website");
    } else {
      flashStatus(res.error ? `Local saved (${res.error})` : "Saved locally");
    }
  };

  const resetAll = async () => {
    const fresh = cloneInitial();
    window.localStorage.removeItem(STORAGE_KEY);
    await resetCmsAction();
    setCms(fresh);
    broadcastCms(fresh);
    flashStatus("Reset to production defaults");
  };

  const exportJson = () => {
    const blob = new Blob([JSON.stringify(cms, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "kbp-interior-cms-content.json";
    a.click();
    URL.revokeObjectURL(url);
    flashStatus("Exported JSON");
  };

  const filteredSections = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return ADMIN_SECTIONS;
    return ADMIN_SECTIONS.filter(
      (s) =>
        s.title.toLowerCase().includes(q) ||
        s.subtitle.toLowerCase().includes(q) ||
        s.pageLabel.toLowerCase().includes(q) ||
        s.route.toLowerCase().includes(q)
    );
  }, [query]);

  const activeSection =
    ADMIN_SECTIONS.find((s) => s.id === activeId) ?? ADMIN_SECTIONS[0];

  return (
    <div className={styles.shell}>
      <header className={styles.topbar}>
        <div className={styles.brandGroup}>
          <span className={styles.brandDot} aria-hidden="true" />
          <h1 className={styles.brandTitle}>KBP Studio CMS</h1>
          <span className={styles.brandBadge}>
            {ADMIN_SECTIONS.length} Sections · All Pages
          </span>
          {statusMsg ? (
            <span className={styles.statusToast} role="status">
              {statusMsg}
            </span>
          ) : null}
        </div>

        <div className={styles.topbarActions}>
          <Link href="/" className={styles.btnGhost}>
            ← Public Site
          </Link>
          <button type="button" className={styles.btnDanger} onClick={resetAll}>
            Reset
          </button>
          <button type="button" className={styles.btnGhost} onClick={exportJson}>
            Export JSON
          </button>
          <button
            type="button"
            disabled={saving}
            className={styles.btnPrimary}
            onClick={saveDraft}
          >
            {saving ? "Publishing..." : "Save & Publish"}
          </button>
          <form action={logoutAction}>
            <button type="submit" className={styles.btnGhost}>
              Sign Out ({username})
            </button>
          </form>
        </div>
      </header>

      <div className={styles.mobileTabs} role="tablist" aria-label="Workspace view">
        {(
          [
            { id: "sections", label: "Pages (24)" },
            { id: "editor", label: "Edit Content" },
            { id: "preview", label: "Preview" },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            className={styles.mobileTabBtn}
            aria-pressed={mobilePane === tab.id}
            onClick={() => setMobilePane(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className={styles.workspace}>
        {/* Left Navigation Tree */}
        <nav
          aria-label="All page sections"
          data-lenis-prevent=""
          className={`${styles.sidebar} ${
            mobilePane !== "sections" ? styles.hiddenOnMobile : ""
          }`}
        >
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter pages or sections..."
            aria-label="Filter pages or sections"
            className={styles.searchInput}
          />

          {ADMIN_PAGE_GROUPS.map((group) => {
            const items = filteredSections.filter((s) => s.pageGroup === group.id);
            if (!items.length) return null;
            return (
              <div key={group.id} className={styles.groupBlock}>
                <div className={styles.groupHead}>
                  <span>{group.label}</span>
                  <span>{String(items.length).padStart(2, "0")}</span>
                </div>
                <div className={styles.sectionList}>
                  {items.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      className={styles.navItem}
                      aria-current={activeId === item.id ? "true" : undefined}
                      onClick={() => {
                        setActiveId(item.id);
                        setMobilePane("editor");
                      }}
                    >
                      <span className={styles.navItemTitle}>{item.title}</span>
                      <span className={styles.navItemRoute}>{item.route}</span>
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </nav>

        {/* Center Inspector Form */}
        <main
          data-lenis-prevent=""
          className={`${styles.editor} ${
            mobilePane !== "editor" ? styles.hiddenOnMobile : ""
          }`}
        >
          <div className={styles.editorHeader}>
            <div>
              <span className={styles.editorBreadcrumb}>
                {activeSection.pageLabel} · {activeSection.route}
              </span>
              <h2 className={styles.editorTitle}>{activeSection.title}</h2>
              <p className={styles.editorSub}>{activeSection.subtitle}</p>
            </div>
            <a
              href={activeSection.route}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.smallBtn}
            >
              Visit Live {activeSection.route} ↗
            </a>
          </div>

          {renderSectionEditor({
            cms,
            setCms,
            sectionId: activeSection.id,
            selectedDeptIdx,
            setSelectedDeptIdx,
            selectedProjectIdx,
            setSelectedProjectIdx,
            selectedLegacyIdx,
            setSelectedLegacyIdx,
            selectedBaIdx,
            setSelectedBaIdx,
          })}
        </main>

        {/* Right Live Visual & Route Preview */}
        <AdminPreviewPane
          cms={cms}
          section={activeSection}
          selectedDeptIdx={selectedDeptIdx}
          selectedProjectIdx={selectedProjectIdx}
          selectedLegacyIdx={selectedLegacyIdx}
          selectedBaIdx={selectedBaIdx}
          hiddenOnMobile={mobilePane !== "preview"}
        />
      </div>
    </div>
  );
}

/* -------------------- Reusable Editor Field Controls -------------------- */

function TextField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (val: string) => void;
}) {
  return (
    <label className={styles.field}>
      <span className={styles.fieldLabel}>{label}</span>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={styles.input}
      />
    </label>
  );
}

function TextAreaField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (val: string) => void;
}) {
  return (
    <label className={styles.field}>
      <span className={styles.fieldLabel}>{label}</span>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={styles.textarea}
      />
    </label>
  );
}

function ImageField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (val: string) => void;
}) {
  return (
    <label className={styles.field}>
      <span className={styles.fieldLabel}>{label}</span>
      <div className={styles.imageRow}>
        <img src={value} alt="" className={styles.thumb} />
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={styles.input}
        />
      </div>
    </label>
  );
}

/* -------------------- Section-Specific Form Renderers -------------------- */

function renderSectionEditor({
  cms,
  setCms,
  sectionId,
  selectedDeptIdx,
  setSelectedDeptIdx,
  selectedProjectIdx,
  setSelectedProjectIdx,
  selectedLegacyIdx,
  setSelectedLegacyIdx,
  selectedBaIdx,
  setSelectedBaIdx,
}: {
  cms: AdminCmsState;
  setCms: React.Dispatch<React.SetStateAction<AdminCmsState>>;
  sectionId: AdminSectionId;
  selectedDeptIdx: number;
  setSelectedDeptIdx: (i: number) => void;
  selectedProjectIdx: number;
  setSelectedProjectIdx: (i: number) => void;
  selectedLegacyIdx: number;
  setSelectedLegacyIdx: (i: number) => void;
  selectedBaIdx: number;
  setSelectedBaIdx: (i: number) => void;
}) {
  switch (sectionId) {
    case "global-nav":
      return (
        <>
          <div className={styles.cardBox}>
            <div className={styles.cardBoxHeader}>
              <span className={styles.cardBoxTitle}>Header &amp; Footer Branding</span>
            </div>
            <div className={styles.grid2}>
              <TextField
                label="Brand Wordmark"
                value={cms.globalNav.brandName}
                onChange={(v) =>
                  setCms((s) => ({ ...s, globalNav: { ...s.globalNav, brandName: v } }))
                }
              />
              <TextField
                label="Header CTA Button"
                value={cms.globalNav.headerCtaLabel}
                onChange={(v) =>
                  setCms((s) => ({
                    ...s,
                    globalNav: { ...s.globalNav, headerCtaLabel: v },
                  }))
                }
              />
            </div>
            <TextField
              label="Footer Tagline"
              value={cms.globalNav.footerTagline}
              onChange={(v) =>
                setCms((s) => ({ ...s, globalNav: { ...s.globalNav, footerTagline: v } }))
              }
            />
            <ImageField
              label="Footer Watercolour Artwork"
              value={cms.globalNav.footerArtwork}
              onChange={(v) =>
                setCms((s) => ({ ...s, globalNav: { ...s.globalNav, footerArtwork: v } }))
              }
            />
          </div>

          <div className={styles.cardBox}>
            <div className={styles.cardBoxHeader}>
              <span className={styles.cardBoxTitle}>Navigation Links</span>
            </div>
            {cms.globalNav.menuLinks.map((link, idx) => (
              <div key={idx} className={styles.grid2}>
                <TextField
                  label={`Item ${idx + 1} Label`}
                  value={link.label}
                  onChange={(v) =>
                    setCms((s) => {
                      const next = [...s.globalNav.menuLinks];
                      next[idx] = { ...next[idx], label: v };
                      return { ...s, globalNav: { ...s.globalNav, menuLinks: next } };
                    })
                  }
                />
                <TextField
                  label={`Item ${idx + 1} Route`}
                  value={link.href}
                  onChange={(v) =>
                    setCms((s) => {
                      const next = [...s.globalNav.menuLinks];
                      next[idx] = { ...next[idx], href: v };
                      return { ...s, globalNav: { ...s.globalNav, menuLinks: next } };
                    })
                  }
                />
              </div>
            ))}
          </div>
        </>
      );

    case "home-hero":
      return (
        <div className={styles.cardBox}>
          <div className={styles.grid2}>
            <TextField
              label="Display Line 1"
              value={cms.homeHero.line1}
              onChange={(v) =>
                setCms((s) => ({ ...s, homeHero: { ...s.homeHero, line1: v } }))
              }
            />
            <TextField
              label="Display Line 2 (Italic)"
              value={cms.homeHero.line2}
              onChange={(v) =>
                setCms((s) => ({ ...s, homeHero: { ...s.homeHero, line2: v } }))
              }
            />
            <TextField
              label="Primary CTA Label"
              value={cms.homeHero.ctaLabel}
              onChange={(v) =>
                setCms((s) => ({ ...s, homeHero: { ...s.homeHero, ctaLabel: v } }))
              }
            />
            <TextField
              label="Touch Hint"
              value={cms.homeHero.touchHint}
              onChange={(v) =>
                setCms((s) => ({ ...s, homeHero: { ...s.homeHero, touchHint: v } }))
              }
            />
          </div>
          <TextAreaField
            label="Hero Introduction Copy"
            value={cms.homeHero.intro}
            onChange={(v) =>
              setCms((s) => ({ ...s, homeHero: { ...s.homeHero, intro: v } }))
            }
          />
          <ImageField
            label="Hero Dusk Pavilion Image"
            value={cms.homeHero.photo}
            onChange={(v) =>
              setCms((s) => ({ ...s, homeHero: { ...s.homeHero, photo: v } }))
            }
          />
        </div>
      );

    case "home-stats":
      return (
        <div className={styles.cardBox}>
          <div className={styles.grid2}>
            <TextField
              label="Headline Number"
              value={cms.homeStats.figureNumber}
              onChange={(v) =>
                setCms((s) => ({
                  ...s,
                  homeStats: { ...s.homeStats, figureNumber: v },
                }))
              }
            />
            <TextField
              label="Suffix"
              value={cms.homeStats.figureSuffix}
              onChange={(v) =>
                setCms((s) => ({
                  ...s,
                  homeStats: { ...s.homeStats, figureSuffix: v },
                }))
              }
            />
          </div>
          <TextAreaField
            label="Subtitle Caption"
            value={cms.homeStats.caption}
            onChange={(v) =>
              setCms((s) => ({ ...s, homeStats: { ...s.homeStats, caption: v } }))
            }
          />
          <ImageField
            label="Full-Bleed Studio Photograph"
            value={cms.homeStats.image}
            onChange={(v) =>
              setCms((s) => ({ ...s, homeStats: { ...s.homeStats, image: v } }))
            }
          />
        </div>
      );

    case "home-departments": {
      const dept = cms.homeDepartments[selectedDeptIdx] ?? cms.homeDepartments[0];
      return (
        <>
          <div className={styles.pillTabs}>
            {cms.homeDepartments.map((d, i) => (
              <button
                key={d.id}
                type="button"
                className={styles.pillTab}
                aria-pressed={selectedDeptIdx === i}
                onClick={() => setSelectedDeptIdx(i)}
              >
                {d.number.slice(0, 2)} · {d.name.split(" ")[0]}
              </button>
            ))}
          </div>

          <div className={styles.cardBox}>
            <div className={styles.grid2}>
              <TextField
                label="Department Name"
                value={dept.name}
                onChange={(v) =>
                  setCms((s) => {
                    const next = [...s.homeDepartments];
                    next[selectedDeptIdx] = { ...dept, name: v };
                    return { ...s, homeDepartments: next };
                  })
                }
              />
              <TextField
                label="Index Code"
                value={dept.number}
                onChange={(v) =>
                  setCms((s) => {
                    const next = [...s.homeDepartments];
                    next[selectedDeptIdx] = { ...dept, number: v };
                    return { ...s, homeDepartments: next };
                  })
                }
              />
            </div>
            <TextAreaField
              label="Chapter Summary"
              value={dept.description}
              onChange={(v) =>
                setCms((s) => {
                  const next = [...s.homeDepartments];
                  next[selectedDeptIdx] = { ...dept, description: v };
                  return { ...s, homeDepartments: next };
                })
              }
            />
            <ImageField
              label="Chapter Cover Plate"
              value={dept.image}
              onChange={(v) =>
                setCms((s) => {
                  const next = [...s.homeDepartments];
                  next[selectedDeptIdx] = { ...dept, image: v };
                  return { ...s, homeDepartments: next };
                })
              }
            />
            <TextAreaField
              label="Drawer Deliverables (one per line)"
              value={(dept.scopeItems ?? []).join("\n")}
              onChange={(v) =>
                setCms((s) => {
                  const next = [...s.homeDepartments];
                  next[selectedDeptIdx] = {
                    ...dept,
                    scopeItems: v.split("\n").filter((x) => x.trim().length > 0),
                  };
                  return { ...s, homeDepartments: next };
                })
              }
            />
          </div>
        </>
      );
    }

    case "home-selected-projects":
      return (
        <>
          <div className={styles.cardBox}>
            <div className={styles.grid2}>
              <TextField
                label="Section Eyebrow"
                value={cms.homeSelectedProjects.sectionLabel}
                onChange={(v) =>
                  setCms((s) => ({
                    ...s,
                    homeSelectedProjects: {
                      ...s.homeSelectedProjects,
                      sectionLabel: v,
                    },
                  }))
                }
              />
              <TextField
                label="Archive Button Label"
                value={cms.homeSelectedProjects.ctaLabel}
                onChange={(v) =>
                  setCms((s) => ({
                    ...s,
                    homeSelectedProjects: { ...s.homeSelectedProjects, ctaLabel: v },
                  }))
                }
              />
            </div>
          </div>

          {cms.homeSelectedProjects.items.map((item, idx) => (
            <div key={item.slug} className={styles.cardBox}>
              <div className={styles.grid2}>
                <TextField
                  label="Project Title"
                  value={item.name}
                  onChange={(v) =>
                    setCms((s) => {
                      const next = [...s.homeSelectedProjects.items];
                      next[idx] = { ...item, name: v };
                      return {
                        ...s,
                        homeSelectedProjects: {
                          ...s.homeSelectedProjects,
                          items: next,
                        },
                      };
                    })
                  }
                />
                <TextField
                  label="Code"
                  value={item.code}
                  onChange={(v) =>
                    setCms((s) => {
                      const next = [...s.homeSelectedProjects.items];
                      next[idx] = { ...item, code: v };
                      return {
                        ...s,
                        homeSelectedProjects: {
                          ...s.homeSelectedProjects,
                          items: next,
                        },
                      };
                    })
                  }
                />
              </div>
              <ImageField
                label="Card Image"
                value={item.image}
                onChange={(v) =>
                  setCms((s) => {
                    const next = [...s.homeSelectedProjects.items];
                    next[idx] = { ...item, image: v };
                    return {
                      ...s,
                      homeSelectedProjects: {
                        ...s.homeSelectedProjects,
                        items: next,
                      },
                    };
                  })
                }
              />
            </div>
          ))}
        </>
      );

    case "home-learning":
      return (
        <div className={styles.cardBox}>
          <div className={styles.grid2}>
            <TextField
              label="Section Heading"
              value={cms.homeLearning.title}
              onChange={(v) =>
                setCms((s) => ({ ...s, homeLearning: { ...s.homeLearning, title: v } }))
              }
            />
            <TextField
              label="Button Label"
              value={cms.homeLearning.ctaLabel}
              onChange={(v) =>
                setCms((s) => ({
                  ...s,
                  homeLearning: { ...s.homeLearning, ctaLabel: v },
                }))
              }
            />
          </div>
          <TextField
            label="Subhead Line"
            value={cms.homeLearning.line}
            onChange={(v) =>
              setCms((s) => ({ ...s, homeLearning: { ...s.homeLearning, line: v } }))
            }
          />
          <TextField
            label="External Portal URL"
            value={cms.homeLearning.href}
            onChange={(v) =>
              setCms((s) => ({ ...s, homeLearning: { ...s.homeLearning, href: v } }))
            }
          />
          <ImageField
            label="Learning Studio Photograph"
            value={cms.homeLearning.image}
            onChange={(v) =>
              setCms((s) => ({ ...s, homeLearning: { ...s.homeLearning, image: v } }))
            }
          />
        </div>
      );

    case "home-realty":
      return (
        <>
          <div className={styles.cardBox}>
            <TextField
              label="Section Label"
              value={cms.homeRealty.sectionLabel}
              onChange={(v) =>
                setCms((s) => ({
                  ...s,
                  homeRealty: { ...s.homeRealty, sectionLabel: v },
                }))
              }
            />
          </div>
          {cms.homeRealty.items.map((w, idx) => (
            <div key={w.id} className={styles.cardBox}>
              <div className={styles.grid2}>
                <TextField
                  label="World Title"
                  value={w.name}
                  onChange={(v) =>
                    setCms((s) => {
                      const next = [...s.homeRealty.items];
                      next[idx] = { ...w, name: v };
                      return { ...s, homeRealty: { ...s.homeRealty, items: next } };
                    })
                  }
                />
                <TextField
                  label="CTA Label"
                  value={w.ctaLabel}
                  onChange={(v) =>
                    setCms((s) => {
                      const next = [...s.homeRealty.items];
                      next[idx] = { ...w, ctaLabel: v };
                      return { ...s, homeRealty: { ...s.homeRealty, items: next } };
                    })
                  }
                />
              </div>
              <TextField
                label="Poetic Line"
                value={w.line}
                onChange={(v) =>
                  setCms((s) => {
                    const next = [...s.homeRealty.items];
                    next[idx] = { ...w, line: v };
                    return { ...s, homeRealty: { ...s.homeRealty, items: next } };
                  })
                }
              />
              <ImageField
                label="Feature Photograph"
                value={w.image}
                onChange={(v) =>
                  setCms((s) => {
                    const next = [...s.homeRealty.items];
                    next[idx] = { ...w, image: v };
                    return { ...s, homeRealty: { ...s.homeRealty, items: next } };
                  })
                }
              />
            </div>
          ))}
        </>
      );

    case "home-transition":
      return (
        <div className={styles.cardBox}>
          <TextField
            label="Chapter Kicker"
            value={cms.homeTransition.kicker}
            onChange={(v) =>
              setCms((s) => ({
                ...s,
                homeTransition: { ...s.homeTransition, kicker: v },
              }))
            }
          />
          <div className={styles.grid2}>
            <TextField
              label="Heading Line 1"
              value={cms.homeTransition.headingLine1}
              onChange={(v) =>
                setCms((s) => ({
                  ...s,
                  homeTransition: { ...s.homeTransition, headingLine1: v },
                }))
              }
            />
            <TextField
              label="Heading Line 2"
              value={cms.homeTransition.headingLine2}
              onChange={(v) =>
                setCms((s) => ({
                  ...s,
                  homeTransition: { ...s.homeTransition, headingLine2: v },
                }))
              }
            />
            <ImageField
              label="From Frame (Shell)"
              value={cms.homeTransition.imageBefore}
              onChange={(v) =>
                setCms((s) => ({
                  ...s,
                  homeTransition: { ...s.homeTransition, imageBefore: v },
                }))
              }
            />
            <ImageField
              label="To Frame (Handover)"
              value={cms.homeTransition.imageAfter}
              onChange={(v) =>
                setCms((s) => ({
                  ...s,
                  homeTransition: { ...s.homeTransition, imageAfter: v },
                }))
              }
            />
          </div>
        </div>
      );

    case "home-before-after":
      return (
        <>
          <div className={styles.pillTabs}>
            {cms.homeBeforeAfter.pairs.map((p, i) => (
              <button
                key={p.id}
                type="button"
                className={styles.pillTab}
                aria-pressed={selectedBaIdx === i}
                onClick={() => setSelectedBaIdx(i)}
              >
                Pair 0{i + 1}
              </button>
            ))}
          </div>
          {(() => {
            const pair =
              cms.homeBeforeAfter.pairs[selectedBaIdx] ??
              cms.homeBeforeAfter.pairs[0];
            return (
              <div className={styles.cardBox}>
                <ImageField
                  label="Before Image (On Site)"
                  value={pair.beforeSrc}
                  onChange={(v) =>
                    setCms((s) => {
                      const next = [...s.homeBeforeAfter.pairs];
                      next[selectedBaIdx] = { ...pair, beforeSrc: v };
                      return {
                        ...s,
                        homeBeforeAfter: { ...s.homeBeforeAfter, pairs: next },
                      };
                    })
                  }
                />
                <TextField
                  label="Before Caption"
                  value={pair.beforeAlt}
                  onChange={(v) =>
                    setCms((s) => {
                      const next = [...s.homeBeforeAfter.pairs];
                      next[selectedBaIdx] = { ...pair, beforeAlt: v };
                      return {
                        ...s,
                        homeBeforeAfter: { ...s.homeBeforeAfter, pairs: next },
                      };
                    })
                  }
                />
                <ImageField
                  label="After Image (Handed Over)"
                  value={pair.afterSrc}
                  onChange={(v) =>
                    setCms((s) => {
                      const next = [...s.homeBeforeAfter.pairs];
                      next[selectedBaIdx] = { ...pair, afterSrc: v };
                      return {
                        ...s,
                        homeBeforeAfter: { ...s.homeBeforeAfter, pairs: next },
                      };
                    })
                  }
                />
                <TextField
                  label="After Caption"
                  value={pair.afterAlt}
                  onChange={(v) =>
                    setCms((s) => {
                      const next = [...s.homeBeforeAfter.pairs];
                      next[selectedBaIdx] = { ...pair, afterAlt: v };
                      return {
                        ...s,
                        homeBeforeAfter: { ...s.homeBeforeAfter, pairs: next },
                      };
                    })
                  }
                />
              </div>
            );
          })()}
        </>
      );

    case "home-turnkey":
      return (
        <>
          <div className={styles.cardBox}>
            <div className={styles.grid2}>
              <TextField
                label="Eyebrow"
                value={cms.homeTurnkey.eyebrow}
                onChange={(v) =>
                  setCms((s) => ({
                    ...s,
                    homeTurnkey: { ...s.homeTurnkey, eyebrow: v },
                  }))
                }
              />
              <TextField
                label="Section Heading"
                value={cms.homeTurnkey.title}
                onChange={(v) =>
                  setCms((s) => ({
                    ...s,
                    homeTurnkey: { ...s.homeTurnkey, title: v },
                  }))
                }
              />
            </div>
          </div>

          {cms.homeTurnkey.disciplines.map((d, idx) => (
            <div key={d.id} className={styles.cardBox}>
              <TextField
                label={`${d.number} · Discipline Title`}
                value={d.title}
                onChange={(v) =>
                  setCms((s) => {
                    const next = [...s.homeTurnkey.disciplines];
                    next[idx] = { ...d, title: v };
                    return {
                      ...s,
                      homeTurnkey: { ...s.homeTurnkey, disciplines: next },
                    };
                  })
                }
              />
              <TextAreaField
                label="Scope Pills (comma-separated)"
                value={d.items.join(", ")}
                onChange={(v) =>
                  setCms((s) => {
                    const next = [...s.homeTurnkey.disciplines];
                    next[idx] = {
                      ...d,
                      items: v
                        .split(",")
                        .map((x) => x.trim())
                        .filter(Boolean),
                    };
                    return {
                      ...s,
                      homeTurnkey: { ...s.homeTurnkey, disciplines: next },
                    };
                  })
                }
              />
            </div>
          ))}
        </>
      );

    case "home-clients":
      return (
        <>
          <div className={styles.cardBox}>
            <TextField
              label="Kicker"
              value={cms.homeClients.kicker}
              onChange={(v) =>
                setCms((s) => ({
                  ...s,
                  homeClients: { ...s.homeClients, kicker: v },
                }))
              }
            />
            <TextField
              label="Heading"
              value={cms.homeClients.title}
              onChange={(v) =>
                setCms((s) => ({
                  ...s,
                  homeClients: { ...s.homeClients, title: v },
                }))
              }
            />
            <TextAreaField
              label="Subtitle"
              value={cms.homeClients.subtitle}
              onChange={(v) =>
                setCms((s) => ({
                  ...s,
                  homeClients: { ...s.homeClients, subtitle: v },
                }))
              }
            />
          </div>

          {cms.homeClients.sectors.map((sec, idx) => (
            <div key={sec.id} className={styles.cardBox}>
              <div className={styles.grid2}>
                <TextField
                  label="Sector Number"
                  value={sec.number}
                  onChange={(v) =>
                    setCms((s) => {
                      const next = [...s.homeClients.sectors];
                      next[idx] = { ...sec, number: v };
                      return {
                        ...s,
                        homeClients: { ...s.homeClients, sectors: next },
                      };
                    })
                  }
                />
                <TextField
                  label="Sector Title"
                  value={sec.title}
                  onChange={(v) =>
                    setCms((s) => {
                      const next = [...s.homeClients.sectors];
                      next[idx] = { ...sec, title: v };
                      return {
                        ...s,
                        homeClients: { ...s.homeClients, sectors: next },
                      };
                    })
                  }
                />
              </div>
              <ImageField
                label="Arrow Hover Photo Plate"
                value={sec.image}
                onChange={(v) =>
                  setCms((s) => {
                    const next = [...s.homeClients.sectors];
                    next[idx] = { ...sec, image: v };
                    return {
                      ...s,
                      homeClients: { ...s.homeClients, sectors: next },
                    };
                  })
                }
              />
            </div>
          ))}
        </>
      );

    case "home-final-cta":
      return (
        <div className={styles.cardBox}>
          <TextField
            label="Headline"
            value={cms.homeFinalCta.headline}
            onChange={(v) =>
              setCms((s) => ({
                ...s,
                homeFinalCta: { ...s.homeFinalCta, headline: v },
              }))
            }
          />
          <div className={styles.grid2}>
            <TextField
              label="Primary CTA"
              value={cms.homeFinalCta.primaryCta}
              onChange={(v) =>
                setCms((s) => ({
                  ...s,
                  homeFinalCta: { ...s.homeFinalCta, primaryCta: v },
                }))
              }
            />
            <TextField
              label="Secondary CTA"
              value={cms.homeFinalCta.secondaryCta}
              onChange={(v) =>
                setCms((s) => ({
                  ...s,
                  homeFinalCta: { ...s.homeFinalCta, secondaryCta: v },
                }))
              }
            />
            <TextField
              label="Tertiary CTA"
              value={cms.homeFinalCta.tertiaryCta}
              onChange={(v) =>
                setCms((s) => ({
                  ...s,
                  homeFinalCta: { ...s.homeFinalCta, tertiaryCta: v },
                }))
              }
            />
            <TextField
              label="Photo Caption"
              value={cms.homeFinalCta.caption}
              onChange={(v) =>
                setCms((s) => ({
                  ...s,
                  homeFinalCta: { ...s.homeFinalCta, caption: v },
                }))
              }
            />
          </div>
          <ImageField
            label="Background Photograph"
            value={cms.homeFinalCta.image}
            onChange={(v) =>
              setCms((s) => ({
                ...s,
                homeFinalCta: { ...s.homeFinalCta, image: v },
              }))
            }
          />
        </div>
      );

    case "about-hero":
      return (
        <div className={styles.cardBox}>
          <TextField
            label="Overline"
            value={cms.aboutHero.overline}
            onChange={(v) =>
              setCms((s) => ({ ...s, aboutHero: { ...s.aboutHero, overline: v } }))
            }
          />
          <div className={styles.grid2}>
            <TextField
              label="Title Main Text"
              value={cms.aboutHero.titleLine1}
              onChange={(v) =>
                setCms((s) => ({
                  ...s,
                  aboutHero: { ...s.aboutHero, titleLine1: v },
                }))
              }
            />
            <TextField
              label="Year Accent"
              value={cms.aboutHero.titleAccent}
              onChange={(v) =>
                setCms((s) => ({
                  ...s,
                  aboutHero: { ...s.aboutHero, titleAccent: v },
                }))
              }
            />
          </div>
          <TextAreaField
            label="Summary"
            value={cms.aboutHero.summary}
            onChange={(v) =>
              setCms((s) => ({ ...s, aboutHero: { ...s.aboutHero, summary: v } }))
            }
          />
          <ImageField
            label="Hero Backdrop Image"
            value={cms.aboutHero.bgImage}
            onChange={(v) =>
              setCms((s) => ({ ...s, aboutHero: { ...s.aboutHero, bgImage: v } }))
            }
          />
        </div>
      );

    case "about-legacy": {
      const ch = cms.aboutLegacy.chapters[selectedLegacyIdx] ?? cms.aboutLegacy.chapters[0];
      return (
        <>
          <div className={styles.pillTabs}>
            {cms.aboutLegacy.chapters.map((c, i) => (
              <button
                key={c.tab}
                type="button"
                className={styles.pillTab}
                aria-pressed={selectedLegacyIdx === i}
                onClick={() => setSelectedLegacyIdx(i)}
              >
                {c.tab}
              </button>
            ))}
          </div>
          <div className={styles.cardBox}>
            <div className={styles.grid2}>
              <TextField
                label="Kicker"
                value={ch.kicker}
                onChange={(v) =>
                  setCms((s) => {
                    const next = [...s.aboutLegacy.chapters];
                    next[selectedLegacyIdx] = { ...ch, kicker: v };
                    return { ...s, aboutLegacy: { chapters: next } };
                  })
                }
              />
              <TextField
                label="Headline Stat"
                value={ch.stat}
                onChange={(v) =>
                  setCms((s) => {
                    const next = [...s.aboutLegacy.chapters];
                    next[selectedLegacyIdx] = { ...ch, stat: v };
                    return { ...s, aboutLegacy: { chapters: next } };
                  })
                }
              />
            </div>
            <TextField
              label="Chapter Title"
              value={ch.title}
              onChange={(v) =>
                setCms((s) => {
                  const next = [...s.aboutLegacy.chapters];
                  next[selectedLegacyIdx] = { ...ch, title: v };
                  return { ...s, aboutLegacy: { chapters: next } };
                })
              }
            />
            <TextAreaField
              label="Narrative Copy"
              value={ch.copy}
              onChange={(v) =>
                setCms((s) => {
                  const next = [...s.aboutLegacy.chapters];
                  next[selectedLegacyIdx] = { ...ch, copy: v };
                  return { ...s, aboutLegacy: { chapters: next } };
                })
              }
            />
            <ImageField
              label="Chapter Visual Plate"
              value={ch.src}
              onChange={(v) =>
                setCms((s) => {
                  const next = [...s.aboutLegacy.chapters];
                  next[selectedLegacyIdx] = { ...ch, src: v };
                  return { ...s, aboutLegacy: { chapters: next } };
                })
              }
            />
          </div>
        </>
      );
    }

    case "about-founder":
      return (
        <>
          <div className={styles.cardBox}>
            <div className={styles.grid2}>
              <TextField
                label="Founder Name"
                value={cms.aboutFounder.name}
                onChange={(v) =>
                  setCms((s) => ({
                    ...s,
                    aboutFounder: { ...s.aboutFounder, name: v },
                  }))
                }
              />
              <TextField
                label="Role"
                value={cms.aboutFounder.role}
                onChange={(v) =>
                  setCms((s) => ({
                    ...s,
                    aboutFounder: { ...s.aboutFounder, role: v },
                  }))
                }
              />
            </div>
            <TextAreaField
              label="Editorial Quote"
              value={cms.aboutFounder.quote}
              onChange={(v) =>
                setCms((s) => ({
                  ...s,
                  aboutFounder: { ...s.aboutFounder, quote: v },
                }))
              }
            />
            <TextAreaField
              label="Biography"
              value={cms.aboutFounder.bio}
              onChange={(v) =>
                setCms((s) => ({
                  ...s,
                  aboutFounder: { ...s.aboutFounder, bio: v },
                }))
              }
            />
            <ImageField
              label="Portrait / Workshop Plate"
              value={cms.aboutFounder.portraitImage}
              onChange={(v) =>
                setCms((s) => ({
                  ...s,
                  aboutFounder: { ...s.aboutFounder, portraitImage: v },
                }))
              }
            />
          </div>
          {cms.aboutFounder.pillars.map((p, idx) => (
            <div key={p.num} className={styles.cardBox}>
              <TextField
                label={`Pillar ${p.num} Title`}
                value={p.title}
                onChange={(v) =>
                  setCms((s) => {
                    const next = [...s.aboutFounder.pillars];
                    next[idx] = { ...p, title: v };
                    return {
                      ...s,
                      aboutFounder: { ...s.aboutFounder, pillars: next },
                    };
                  })
                }
              />
              <TextAreaField
                label="Detail Copy"
                value={p.detail}
                onChange={(v) =>
                  setCms((s) => {
                    const next = [...s.aboutFounder.pillars];
                    next[idx] = { ...p, detail: v };
                    return {
                      ...s,
                      aboutFounder: { ...s.aboutFounder, pillars: next },
                    };
                  })
                }
              />
            </div>
          ))}
        </>
      );

    case "about-sectors":
      return (
        <>
          <div className={styles.cardBox}>
            <div className={styles.grid2}>
              <TextField
                label="Carousel Label"
                value={cms.aboutSectors.label}
                onChange={(v) =>
                  setCms((s) => ({
                    ...s,
                    aboutSectors: { ...s.aboutSectors, label: v },
                  }))
                }
              />
              <TextField
                label="Bottom CTA Label"
                value={cms.aboutSectors.ctaLabel}
                onChange={(v) =>
                  setCms((s) => ({
                    ...s,
                    aboutSectors: { ...s.aboutSectors, ctaLabel: v },
                  }))
                }
              />
            </div>
          </div>
          {cms.aboutSectors.cards.map((c, idx) => (
            <div key={c.id} className={styles.cardBox}>
              <div className={styles.grid2}>
                <TextField
                  label={`Card ${c.code} Title`}
                  value={c.name}
                  onChange={(v) =>
                    setCms((s) => {
                      const next = [...s.aboutSectors.cards];
                      next[idx] = { ...c, name: v };
                      return {
                        ...s,
                        aboutSectors: { ...s.aboutSectors, cards: next },
                      };
                    })
                  }
                />
                <TextField
                  label="Index Code"
                  value={c.code}
                  onChange={(v) =>
                    setCms((s) => {
                      const next = [...s.aboutSectors.cards];
                      next[idx] = { ...c, code: v };
                      return {
                        ...s,
                        aboutSectors: { ...s.aboutSectors, cards: next },
                      };
                    })
                  }
                />
              </div>
              <ImageField
                label="Card Image"
                value={c.image}
                onChange={(v) =>
                  setCms((s) => {
                    const next = [...s.aboutSectors.cards];
                    next[idx] = { ...c, image: v };
                    return {
                      ...s,
                      aboutSectors: { ...s.aboutSectors, cards: next },
                    };
                  })
                }
              />
            </div>
          ))}
        </>
      );

    case "about-methodology":
      return (
        <>
          <div className={styles.cardBox}>
            <TextField
              label="Section Heading"
              value={cms.aboutMethodology.heading}
              onChange={(v) =>
                setCms((s) => ({
                  ...s,
                  aboutMethodology: { ...s.aboutMethodology, heading: v },
                }))
              }
            />
            <TextAreaField
              label="Intro Copy"
              value={cms.aboutMethodology.intro}
              onChange={(v) =>
                setCms((s) => ({
                  ...s,
                  aboutMethodology: { ...s.aboutMethodology, intro: v },
                }))
              }
            />
          </div>
          {cms.aboutMethodology.stages.map((st, idx) => (
            <div key={st.num} className={styles.cardBox}>
              <TextField
                label={`Stage ${st.num} Title`}
                value={st.title}
                onChange={(v) =>
                  setCms((s) => {
                    const next = [...s.aboutMethodology.stages];
                    next[idx] = { ...st, title: v };
                    return {
                      ...s,
                      aboutMethodology: { ...s.aboutMethodology, stages: next },
                    };
                  })
                }
              />
              <TextAreaField
                label="Stage Description"
                value={st.copy}
                onChange={(v) =>
                  setCms((s) => {
                    const next = [...s.aboutMethodology.stages];
                    next[idx] = { ...st, copy: v };
                    return {
                      ...s,
                      aboutMethodology: { ...s.aboutMethodology, stages: next },
                    };
                  })
                }
              />
            </div>
          ))}
        </>
      );

    case "about-factories":
      return (
        <div className={styles.cardBox}>
          <TextField
            label="Heading"
            value={cms.aboutFactories.heading}
            onChange={(v) =>
              setCms((s) => ({
                ...s,
                aboutFactories: { ...s.aboutFactories, heading: v },
              }))
            }
          />
          <TextAreaField
            label="Paragraph 1"
            value={cms.aboutFactories.copy1}
            onChange={(v) =>
              setCms((s) => ({
                ...s,
                aboutFactories: { ...s.aboutFactories, copy1: v },
              }))
            }
          />
          <TextAreaField
            label="Paragraph 2"
            value={cms.aboutFactories.copy2}
            onChange={(v) =>
              setCms((s) => ({
                ...s,
                aboutFactories: { ...s.aboutFactories, copy2: v },
              }))
            }
          />
          <div className={styles.grid2}>
            <ImageField
              label="Main Factory Photo"
              value={cms.aboutFactories.mainImage}
              onChange={(v) =>
                setCms((s) => ({
                  ...s,
                  aboutFactories: { ...s.aboutFactories, mainImage: v },
                }))
              }
            />
            <ImageField
              label="Inset Workshop Photo"
              value={cms.aboutFactories.insetImage}
              onChange={(v) =>
                setCms((s) => ({
                  ...s,
                  aboutFactories: { ...s.aboutFactories, insetImage: v },
                }))
              }
            />
          </div>
        </div>
      );

    case "about-locations":
      return (
        <>
          {cms.aboutLocations.cards.map((loc, idx) => (
            <div key={idx} className={styles.cardBox}>
              <TextField
                label="Block Title"
                value={loc.title}
                onChange={(v) =>
                  setCms((s) => {
                    const next = [...s.aboutLocations.cards];
                    next[idx] = { ...loc, title: v };
                    return {
                      ...s,
                      aboutLocations: { ...s.aboutLocations, cards: next },
                    };
                  })
                }
              />
              <TextAreaField
                label="Details"
                value={loc.copy}
                onChange={(v) =>
                  setCms((s) => {
                    const next = [...s.aboutLocations.cards];
                    next[idx] = { ...loc, copy: v };
                    return {
                      ...s,
                      aboutLocations: { ...s.aboutLocations, cards: next },
                    };
                  })
                }
              />
            </div>
          ))}
          <div className={styles.cardBox}>
            <TextField
              label="Closing Invitation Headline"
              value={cms.aboutLocations.closingTitle}
              onChange={(v) =>
                setCms((s) => ({
                  ...s,
                  aboutLocations: { ...s.aboutLocations, closingTitle: v },
                }))
              }
            />
          </div>
        </>
      );

    case "projects-hero":
      return (
        <div className={styles.cardBox}>
          <div className={styles.grid2}>
            <TextField
              label="Title Line 1"
              value={cms.projectsHero.titleLine1}
              onChange={(v) =>
                setCms((s) => ({
                  ...s,
                  projectsHero: { ...s.projectsHero, titleLine1: v },
                }))
              }
            />
            <TextField
              label="Italic Line"
              value={cms.projectsHero.titleItalic}
              onChange={(v) =>
                setCms((s) => ({
                  ...s,
                  projectsHero: { ...s.projectsHero, titleItalic: v },
                }))
              }
            />
            <TextField
              label="Title Final Word"
              value={cms.projectsHero.titleLine2}
              onChange={(v) =>
                setCms((s) => ({
                  ...s,
                  projectsHero: { ...s.projectsHero, titleLine2: v },
                }))
              }
            />
            <TextField
              label="Overline"
              value={cms.projectsHero.overline}
              onChange={(v) =>
                setCms((s) => ({
                  ...s,
                  projectsHero: { ...s.projectsHero, overline: v },
                }))
              }
            />
          </div>
          <TextAreaField
            label="Archive Summary"
            value={cms.projectsHero.summary}
            onChange={(v) =>
              setCms((s) => ({
                ...s,
                projectsHero: { ...s.projectsHero, summary: v },
              }))
            }
          />
          <ImageField
            label="Hero Pavilion Image"
            value={cms.projectsHero.bgImage}
            onChange={(v) =>
              setCms((s) => ({
                ...s,
                projectsHero: { ...s.projectsHero, bgImage: v },
              }))
            }
          />
        </div>
      );

    case "projects-catalog": {
      const proj = cms.projectsCatalog[selectedProjectIdx] ?? cms.projectsCatalog[0];
      return (
        <>
          <div className={styles.pillTabs}>
            {cms.projectsCatalog.map((p, idx) => (
              <button
                key={p.slug}
                type="button"
                className={styles.pillTab}
                aria-pressed={selectedProjectIdx === idx}
                onClick={() => setSelectedProjectIdx(idx)}
              >
                {p.code} · {p.title.split(" ")[0]}
              </button>
            ))}
          </div>

          <div className={styles.cardBox}>
            <div className={styles.grid2}>
              <TextField
                label="Commission Title"
                value={proj.title}
                onChange={(v) =>
                  setCms((s) => {
                    const next = [...s.projectsCatalog];
                    next[selectedProjectIdx] = { ...proj, title: v };
                    return { ...s, projectsCatalog: next };
                  })
                }
              />
              <TextField
                label="Code"
                value={proj.code}
                onChange={(v) =>
                  setCms((s) => {
                    const next = [...s.projectsCatalog];
                    next[selectedProjectIdx] = { ...proj, code: v };
                    return { ...s, projectsCatalog: next };
                  })
                }
              />
              <TextField
                label="Location"
                value={proj.location}
                onChange={(v) =>
                  setCms((s) => {
                    const next = [...s.projectsCatalog];
                    next[selectedProjectIdx] = { ...proj, location: v };
                    return { ...s, projectsCatalog: next };
                  })
                }
              />
              <TextField
                label="Built Area"
                value={proj.area}
                onChange={(v) =>
                  setCms((s) => {
                    const next = [...s.projectsCatalog];
                    next[selectedProjectIdx] = { ...proj, area: v };
                    return { ...s, projectsCatalog: next };
                  })
                }
              />
            </div>
            <ImageField
              label="Cover Image"
              value={proj.coverImage}
              onChange={(v) =>
                setCms((s) => {
                  const next = [...s.projectsCatalog];
                  next[selectedProjectIdx] = { ...proj, coverImage: v };
                  return { ...s, projectsCatalog: next };
                })
              }
            />
            <TextAreaField
              label="Summary"
              value={proj.summary}
              onChange={(v) =>
                setCms((s) => {
                  const next = [...s.projectsCatalog];
                  next[selectedProjectIdx] = { ...proj, summary: v };
                  return { ...s, projectsCatalog: next };
                })
              }
            />
            <TextAreaField
              label="Turnkey Execution Brief"
              value={proj.brief}
              onChange={(v) =>
                setCms((s) => {
                  const next = [...s.projectsCatalog];
                  next[selectedProjectIdx] = { ...proj, brief: v };
                  return { ...s, projectsCatalog: next };
                })
              }
            />
          </div>

          <div className={styles.cardBox}>
            <div className={styles.cardBoxHeader}>
              <span className={styles.cardBoxTitle}>
                Bento Gallery Plates ({proj.gallery.length})
              </span>
            </div>
            {proj.gallery.map((plate, gIdx) => (
              <div key={gIdx} className={styles.grid2}>
                <ImageField
                  label={`Plate ${gIdx + 1} Photo`}
                  value={plate.src}
                  onChange={(v) =>
                    setCms((s) => {
                      const next = [...s.projectsCatalog];
                      const nextGallery = [...proj.gallery];
                      nextGallery[gIdx] = { ...plate, src: v };
                      next[selectedProjectIdx] = { ...proj, gallery: nextGallery };
                      return { ...s, projectsCatalog: next };
                    })
                  }
                />
                <TextField
                  label={`Plate ${gIdx + 1} Caption`}
                  value={plate.caption}
                  onChange={(v) =>
                    setCms((s) => {
                      const next = [...s.projectsCatalog];
                      const nextGallery = [...proj.gallery];
                      nextGallery[gIdx] = { ...plate, caption: v };
                      next[selectedProjectIdx] = { ...proj, gallery: nextGallery };
                      return { ...s, projectsCatalog: next };
                    })
                  }
                />
              </div>
            ))}
          </div>
        </>
      );
    }

    case "projects-curtain":
      return (
        <div className={styles.cardBox}>
          <TextField
            label="Chapter Tag"
            value={cms.projectsCurtain.chapterTag}
            onChange={(v) =>
              setCms((s) => ({
                ...s,
                projectsCurtain: { ...s.projectsCurtain, chapterTag: v },
              }))
            }
          />
          <TextField
            label="Headline"
            value={cms.projectsCurtain.title}
            onChange={(v) =>
              setCms((s) => ({
                ...s,
                projectsCurtain: { ...s.projectsCurtain, title: v },
              }))
            }
          />
          <TextAreaField
            label="Copy"
            value={cms.projectsCurtain.copy}
            onChange={(v) =>
              setCms((s) => ({
                ...s,
                projectsCurtain: { ...s.projectsCurtain, copy: v },
              }))
            }
          />
          <TextField
            label="Closing Band Headline"
            value={cms.projectsCurtain.closingTitle}
            onChange={(v) =>
              setCms((s) => ({
                ...s,
                projectsCurtain: { ...s.projectsCurtain, closingTitle: v },
              }))
            }
          />
        </div>
      );

    case "contact-page":
      return (
        <div className={styles.cardBox}>
          <div className={styles.grid2}>
            <TextField
              label="Eyebrow"
              value={cms.contactPage.eyebrow}
              onChange={(v) =>
                setCms((s) => ({
                  ...s,
                  contactPage: { ...s.contactPage, eyebrow: v },
                }))
              }
            />
            <TextField
              label="Page Heading"
              value={cms.contactPage.title}
              onChange={(v) =>
                setCms((s) => ({
                  ...s,
                  contactPage: { ...s.contactPage, title: v },
                }))
              }
            />
          </div>
          <TextAreaField
            label="Lead Copy"
            value={cms.contactPage.lead}
            onChange={(v) =>
              setCms((s) => ({
                ...s,
                contactPage: { ...s.contactPage, lead: v },
              }))
            }
          />
          <TextAreaField
            label="Studio Address"
            value={cms.contactPage.studioAddress}
            onChange={(v) =>
              setCms((s) => ({
                ...s,
                contactPage: { ...s.contactPage, studioAddress: v },
              }))
            }
          />
          <div className={styles.grid2}>
            <TextField
              label="Contact Email"
              value={cms.contactPage.email}
              onChange={(v) =>
                setCms((s) => ({
                  ...s,
                  contactPage: { ...s.contactPage, email: v },
                }))
              }
            />
            <TextField
              label="Contact Phone"
              value={cms.contactPage.phone}
              onChange={(v) =>
                setCms((s) => ({
                  ...s,
                  contactPage: { ...s.contactPage, phone: v },
                }))
              }
            />
          </div>
        </div>
      );

    case "contact-form":
      return (
        <div className={styles.cardBox}>
          <div className={styles.grid2}>
            <TextField
              label="Modal Heading"
              value={cms.contactForm.modalTitle}
              onChange={(v) =>
                setCms((s) => ({
                  ...s,
                  contactForm: { ...s.contactForm, modalTitle: v },
                }))
              }
            />
            <TextField
              label="Submit Button Text"
              value={cms.contactForm.submitLabel}
              onChange={(v) =>
                setCms((s) => ({
                  ...s,
                  contactForm: { ...s.contactForm, submitLabel: v },
                }))
              }
            />
          </div>
          <TextField
            label="Domain Options (comma-separated)"
            value={cms.contactForm.domains.join(", ")}
            onChange={(v) =>
              setCms((s) => ({
                ...s,
                contactForm: {
                  ...s.contactForm,
                  domains: v
                    .split(",")
                    .map((x) => x.trim())
                    .filter(Boolean),
                },
              }))
            }
          />
          <TextField
            label="Modal Footer Note"
            value={cms.contactForm.modalFooterNote}
            onChange={(v) =>
              setCms((s) => ({
                ...s,
                contactForm: { ...s.contactForm, modalFooterNote: v },
              }))
            }
          />
        </div>
      );
  }
}
