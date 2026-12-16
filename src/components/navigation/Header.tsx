"use client";

import { useEffect, useRef, useState } from "react";
import { useHpad } from "@/components/providers/HpadProvider";
import { RollText } from "@/components/ui/RollText";
import { soundEngine } from "@/lib/sound-engine";

export function Header() {
  const {
    menuOpen,
    setMenuOpen,
    openEnquiry,
    soundOn,
    toggleSound,
    scrollToTarget,
    scrollToTop,
    cms,
  } = useHpad();

  const [dropOpen, setDropOpen] = useState(false);
  const [peek, setPeek] = useState<"realty" | "construction" | null>(null);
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
    setDropOpen((prev) => {
      if (prev !== next) {
        if (!next) setPeek(null);
        soundEngine.play(next ? "open" : "close", { vol: 0.45 });
      }
      return next;
    });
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
      data-peek={peek ?? undefined}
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
          aria-label="KBP Interior, back to the top"
          onClick={(e) => {
            e.preventDefault();
            scrollToTop();
          }}
        >
          <span className="hd-kbp" aria-hidden="true">
            <img
              className="hd-kbp-img hd-kbp-dark"
              src="/assets/logos/kbp-mark-dark.png"
              alt=""
              width={40}
              height={39}
            />
            <img
              className="hd-kbp-img hd-kbp-light"
              src="/assets/logos/kbp-mark-light.png"
              alt=""
              width={40}
              height={39}
            />
          </span>
          <span className="hd-brand-sep" aria-hidden="true" />
          <span className="hd-brand-text">KBP Interior</span>
        </a>

        <nav className="hd-drop" aria-label="KBP Interior divisions">
          <a
            href="#realty"
            data-peek-at="realty"
            onPointerEnter={() => {
              setPeek("realty");
              soundEngine.play("hover", { vol: 0.4 });
            }}
            onPointerLeave={() => setPeek(null)}
            onFocus={() => setPeek("realty")}
            onClick={(e) => {
              e.preventDefault();
              setDrop(false);
              scrollToTarget("#realty");
            }}
          >
            <span className="hd-drop-brand" aria-hidden="true">
              KBP
            </span>
            <span className="label">Realty</span>
          </a>
          <a
            href="#construction"
            data-peek-at="construction"
            onPointerEnter={() => {
              setPeek("construction");
              soundEngine.play("hover", { vol: 0.4 });
            }}
            onPointerLeave={() => setPeek(null)}
            onFocus={() => setPeek("construction")}
            onClick={(e) => {
              e.preventDefault();
              setDrop(false);
              scrollToTarget("#construction");
            }}
          >
            <span className="hd-drop-brand" aria-hidden="true">
              KBP
            </span>
            <span className="label">Construction</span>
          </a>
        </nav>
      </div>

      <div className="hd-cta">
        <button
          className="hd-sound"
          type="button"
          aria-pressed={soundOn}
          aria-label="Sound"
          data-label={soundOn ? "Sound on" : "Sound off"}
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
          aria-label={cms.globalNav.headerCtaLabel}
          onPointerEnter={() => setSymWave(true)}
          onPointerLeave={() => setSymWave(false)}
          onClick={(e) => {
            e.preventDefault();
            openEnquiry("design");
          }}
        >
          <RollText text={cms.globalNav.headerCtaLabel} />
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
