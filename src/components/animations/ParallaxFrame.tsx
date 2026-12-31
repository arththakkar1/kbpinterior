"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface ParallaxFrameProps {
  speed?: number;
  children: ReactNode;
}

export function ParallaxFrame({ speed = 0.08, children }: ParallaxFrameProps) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const media = gsap.matchMedia();
    media.add("(min-width: 768px) and (pointer: fine)", () => {
      gsap.fromTo(
        el,
        { yPercent: -speed * 50 },
        {
          yPercent: speed * 50,
          ease: "none",
          scrollTrigger: {
            trigger: el.parentElement,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
            refreshPriority: -1,
          },
        }
      );
    });
    return () => media.revert();
  }, [speed]);

  return <div ref={ref}>{children}</div>;
}
