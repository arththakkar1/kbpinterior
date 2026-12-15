"use client";

import { memo, useEffect, useRef } from "react";
import gsap from "gsap";
import { HPAD_PICTOGRAMS, HPAD_SPRITE_INNER } from "./svg-data";

export const HpadSprite = memo(function HpadSprite() {
  return (
    <svg
      className="sprite"
      aria-hidden="true"
      focusable="false"
      style={{ position: "absolute", width: 0, height: 0, overflow: "hidden" }}
      dangerouslySetInnerHTML={{ __html: HPAD_SPRITE_INNER }}
    />
  );
});

interface HpadPictogramProps {
  id: string;
  active?: boolean;
  delay?: number;
}

export function HpadPictogram({ id, active, delay = 0.1 }: HpadPictogramProps) {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const drawnRef = useRef(false);
  const againAtRef = useRef(0);
  const spec = HPAD_PICTOGRAMS[id];

  const animateDraw = (customDelay: number) => {
    const svg = svgRef.current;
    if (!svg || drawnRef.current) return;
    drawnRef.current = true;
    const plates = Array.from(svg.querySelectorAll<SVGElement>(".hk-pl"));
    const masks = Array.from(svg.querySelectorAll<SVGPathElement>("mask path"));
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      plates.forEach((p) => {
        p.style.opacity = "1";
      });
      masks.forEach((m) => m.setAttribute("stroke-dashoffset", "0"));
      return;
    }
    const tl = gsap.timeline({ delay: customDelay });
    if (plates.length) {
      tl.fromTo(
        plates,
        { opacity: 0, scale: 0.9, transformOrigin: "50% 80%" },
        {
          opacity: 1,
          scale: 1,
          duration: 0.55,
          stagger: 0.09,
          ease: "power2.out",
        },
        0
      );
    }
    if (masks.length) {
      tl.fromTo(
        masks,
        { strokeDashoffset: 1 },
        {
          strokeDashoffset: 0,
          duration: 0.5,
          stagger: 0.11,
          ease: "power1.inOut",
        },
        plates.length ? 0.3 : 0
      );
    }
  };

  useEffect(() => {
    if (active) {
      animateDraw(delay);
    }
  }, [active, delay]);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg || active !== undefined) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          animateDraw(delay);
          io.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    io.observe(svg);
    return () => io.disconnect();
  }, [active, delay]);

  if (!spec) return null;

  return (
    <svg
      ref={svgRef}
      xmlns="http://www.w3.org/2000/svg"
      viewBox={spec.viewBox}
      className="hk"
      id={id}
      role="img"
      aria-label={spec.ariaLabel}
      overflow="visible"
      onPointerEnter={() => {
        const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (!fine || reduce || !drawnRef.current) return;
        const now = performance.now();
        if (againAtRef.current > now) return;
        againAtRef.current = now + 1800;
        drawnRef.current = false;
        animateDraw(0);
      }}
      dangerouslySetInnerHTML={{ __html: spec.inner }}
    />
  );
}
