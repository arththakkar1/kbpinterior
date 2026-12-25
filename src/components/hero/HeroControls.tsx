"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useHpad } from "@/components/providers/HpadProvider";
import { useBackgroundAudio } from "@/components/providers/BackgroundAudioProvider";
import { useCms } from "@/components/providers/CmsProvider";
import { RollText } from "@/components/ui/RollText";

export function HeroControls() {
  const { cms } = useCms();
  const heroCopy = cms.home_hero;
  const { gated, enterOxygen, scrollToTarget } = useHpad();
  const { soundOn, userMuted, play } = useBackgroundAudio();
  const [isDue, setIsDue] = useState(false);

  useEffect(() => {
    if (!gated) return;
    const t = setTimeout(() => setIsDue(true), 9000);
    return () => clearTimeout(t);
  }, [gated]);

  return (
    <>
      <div className="hero-cap">
        <p className="hero-intro">{heroCopy.intro}</p>
        <Link
          className="btn btn-fill hero-go"
          href={heroCopy.ctaHref || "/projects"}
          aria-label={heroCopy.ctaLabel}
        >
          <RollText text={heroCopy.ctaLabel} />
        </Link>
        <p className="label">{heroCopy.caption}</p>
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
          {heroCopy.scrollLabel || "Scroll"}
        </span>
        <i />
      </a>

      {gated ? (
        <div className={`enter ${isDue ? "is-due" : ""}`} data-enter="">
          <button
            className="enter-go"
            type="button"
            onClick={() => {
              if (!userMuted) void play();
              enterOxygen();
            }}
          >
            <span className="enter-bars" aria-hidden="true">
              <i />
              <i />
              <i />
              <i />
            </span>
            <span className="enter-l">{heroCopy.enterButtonLabel || "Explore KBP"}</span>
          </button>
          <p className="enter-note label">
            {soundOn
              ? heroCopy.enterSoundOn || "Sound on"
              : userMuted
                ? heroCopy.enterSoundOff || "Sound off"
                : heroCopy.enterSoundTap || "Enter with sound"}
          </p>
        </div>
      ) : null}
    </>
  );
}
