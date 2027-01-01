"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useCms } from "@/components/providers/CmsProvider";
import { DrawingReveal } from "./DrawingReveal";
import { HeroControls } from "./HeroControls";

gsap.registerPlugin(ScrollTrigger);

export function HeroSection({ skipIntro = false }: { skipIntro?: boolean }) {
  const { cms } = useCms();
  const heroCopy = cms.home_hero;
  const heroRef = useRef<HTMLElement | null>(null);
  const mediaRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const hero = heroRef.current;
    const media = mediaRef.current;
    if (!hero || !media) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || window.matchMedia("(pointer: coarse), (max-width: 767px)").matches) return;

    const tween = gsap.to(media, {
      yPercent: 16,
      ease: "none",
      scrollTrigger: {
        trigger: hero,
        start: "top top",
        end: "bottom top",
        scrub: true,
        onUpdate: (self) => {
          window.dispatchEvent(new CustomEvent("hero:zoom", { detail: self.progress }));
        },
      },
    });

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  return (
    <section
      ref={heroRef}
      className="hero"
      id="top"
      data-hero=""
      data-theme="hero"
      data-studio="design"
    >
      <DrawingReveal heroRef={heroRef} mediaRef={mediaRef} skipIntro={skipIntro} />

      <h1 className="hero-words">
        <span className="sr">{heroCopy.srHeading} </span>
        <span className="hw hw-1">{heroCopy.line1}</span>{" "}
        <span className="hw hw-2">{heroCopy.line2}</span>
      </h1>

      <p className="hero-hint label" aria-hidden="true">
        {heroCopy.touchHint}
      </p>

      <HeroControls />
    </section>
  );
}
