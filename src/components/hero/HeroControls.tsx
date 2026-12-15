"use client";

import { useEffect, useState } from "react";
import { HERO_CONFIG } from "@/lib/site-data";
import { useHpad } from "@/components/providers/HpadProvider";
import { RollText } from "@/components/ui/RollText";

export function HeroControls() {
  const { gated, enterOxygen, scrollToTarget } = useHpad();
  const [isDue, setIsDue] = useState(false);

  useEffect(() => {
    if (!gated) return;
    const t = setTimeout(() => setIsDue(true), 9000);
    return () => clearTimeout(t);
  }, [gated]);

  return (
    <>
      <div className="hero-cap">
        <p className="hero-intro">{HERO_CONFIG.intro}</p>
        <a
          className="btn btn-fill hero-go"
          href="#work"
          aria-label={HERO_CONFIG.ctaLabel}
          onClick={(e) => {
            e.preventDefault();
            scrollToTarget("#work");
          }}
        >
          <RollText text={HERO_CONFIG.ctaLabel} />
        </a>
        <p className="label">{HERO_CONFIG.caption}</p>
      </div>

      <a
        className="hero-down"
        href="#studio"
        aria-label="Scroll down"
        onClick={(e) => {
          e.preventDefault();
          scrollToTarget("#studio");
        }}
      >
        <span className="hero-down-l label" aria-hidden="true">
          Scroll
        </span>
        <i />
      </a>

      {gated ? (
        <div className={`enter ${isDue ? "is-due" : ""}`} data-enter="">
          <button
            className="enter-go"
            type="button"
            onClick={() => enterOxygen(false)}
          >
            <span className="enter-bars" aria-hidden="true">
              <i />
              <i />
              <i />
              <i />
            </span>
            <span className="enter-l">Enter Oxygen</span>
          </button>
          <p className="enter-note label">Sound on</p>
        </div>
      ) : null}
    </>
  );
}
