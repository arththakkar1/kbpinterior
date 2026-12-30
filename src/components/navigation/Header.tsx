"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useCms } from "@/components/providers/CmsProvider";
import { useHpad } from "@/components/providers/HpadProvider";
import { useBackgroundAudio } from "@/components/providers/BackgroundAudioProvider";
import { RollText } from "@/components/ui/RollText";

export function Header() {
  const { cms } = useCms();
  const nav = cms.site_navigation;
  const {
    menuOpen,
    setMenuOpen,
    openEnquiry,
    scrollToTop,
  } = useHpad();
  const { soundOn, soundLabel, toggleSound } = useBackgroundAudio();

  const [dropOpen, setDropOpen] = useState(false);
  const [symWave, setSymWave] = useState(false);
  const [nudge, setNudge] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  const logoRef = useRef<HTMLDivElement | null>(null);
  const shutTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const menuBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    setHydrated(true);
  }, []);

  const setDrop = (next: boolean) => {
    if (shutTimerRef.current) clearTimeout(shutTimerRef.current);
    setDropOpen(next);
  };

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const interval = setInterval(() => {
      if (
        document.documentElement.classList.contains("menu-open") ||
        menuBtnRef.current?.matches(":hover") ||
        document.hidden
      ) {
        return;
      }
      setNudge(false);
      requestAnimationFrame(() => setNudge(true));
      setTimeout(() => setNudge(false), 1100);
    }, 7000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header
      className="hd"
      data-hd=""
    >
      <div
        ref={logoRef}
        className={`hd-logo ${dropOpen ? "is-open" : ""}`}
        onPointerEnter={(e) => {
          if (e.pointerType === "mouse") setDrop(true);
        }}
        onPointerLeave={() => {
          shutTimerRef.current = setTimeout(() => setDrop(false), 180);
        }}
        onFocus={() => setDrop(true)}
        onBlur={(e) => {
          if (!logoRef.current?.contains(e.relatedTarget as Node | null)) {
            setDrop(false);
          }
        }}
      >
        <a
          className="hd-brand"
          href="#top"
          aria-label="KBP Interior Projects, back to the top"
          onClick={(e) => {
            e.preventDefault();
            scrollToTop();
          }}
        >
          <span className="hd-kbp" aria-hidden="true">
            <img
              className="hd-kbp-img hd-kbp-dark"
              src={nav.logoDark || "/images/logos/kbp-mark-dark.png"}
              alt=""
              width={40}
              height={39}
            />
            <img
              className="hd-kbp-img hd-kbp-light"
              src={nav.logoLight || "/images/logos/kbp-mark-light.png"}
              alt=""
              width={40}
              height={39}
            />
          </span>
          <span className="hd-brand-sep" aria-hidden="true" />
          <span className="hd-brand-text">{nav.brandText || "KBP Interior Projects"}</span>
        </a>

        <nav className="hd-drop" aria-label="KBP Interior Projects websites">
          {(nav.siteSwitcher || []).map((item, idx) => (
            <Link
              key={`${item.href}-${idx}`}
              href={item.href || "/"}
              onClick={() => setDrop(false)}
            >
              <span className="hd-drop-brand" aria-hidden="true">
                {item.shortBrand}
              </span>
              <span className="label">{item.label}</span>
            </Link>
          ))}
        </nav>
      </div>

      <div className="hd-cta">
        <button
          className="hd-sound"
          type="button"
          data-sound-control=""
          aria-pressed={soundOn}
          aria-label={soundLabel}
          data-label={soundLabel}
          data-hydrated={hydrated ? "true" : undefined}
          onClick={toggleSound}
        >
          <i suppressHydrationWarning />
          <i suppressHydrationWarning />
          <i suppressHydrationWarning />
          <i suppressHydrationWarning />
        </button>

        <a
          className="hd-link"
          href="#enquire"
          aria-label={nav.headerCtaLabel || "Enquire"}
          onPointerEnter={() => setSymWave(true)}
          onPointerLeave={() => setSymWave(false)}
          onClick={(e) => {
            e.preventDefault();
            openEnquiry("design");
          }}
        >
          <RollText text={nav.headerCtaLabel || "Enquire"} />
        </a>

        <button
          ref={menuBtnRef}
          className={`hd-menu ${symWave ? "is-sym" : ""} ${nudge ? "is-nudge" : ""}`}
          type="button"
          aria-expanded={menuOpen}
          aria-controls="menu"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span className="hd-menu-lines" aria-hidden="true" />
          <span className="sr hd-menu-label">{menuOpen ? "Close" : "Menu"}</span>
        </button>
      </div>
    </header>
  );
}
