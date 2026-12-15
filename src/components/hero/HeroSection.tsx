"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { HERO_CONFIG } from "@/lib/site-data";
import { DrawingReveal } from "./DrawingReveal";
import { HeroControls } from "./HeroControls";

gsap.registerPlugin(ScrollTrigger);

export function HeroSection() {
  const heroRef = useRef<HTMLElement | null>(null);
  const mediaRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const hero = heroRef.current;
    const media = mediaRef.current;
    if (!hero || !media) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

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
      <DrawingReveal heroRef={heroRef} mediaRef={mediaRef} />

      <h1 className="hero-words">
        <span className="sr">{HERO_CONFIG.srHeading} </span>
        <span className="hw hw-1">{HERO_CONFIG.line1}</span>{" "}
        <span className="hw hw-2">{HERO_CONFIG.line2}</span>
      </h1>

      <p className="hero-hint label" aria-hidden="true">
        {HERO_CONFIG.touchHint}
      </p>

      <HeroControls />
    </section>
  );
}
