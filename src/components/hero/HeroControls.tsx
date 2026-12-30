"use client";

import Link from "next/link";
import { useHpad } from "@/components/providers/HpadProvider";
import { useCms } from "@/components/providers/CmsProvider";
import { RollText } from "@/components/ui/RollText";

export function HeroControls() {
  const { cms } = useCms();
  const heroCopy = cms.home_hero;
  const { scrollToTarget } = useHpad();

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

    </>
  );
}
