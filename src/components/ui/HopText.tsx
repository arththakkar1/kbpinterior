"use client";

import { useEffect, useRef } from "react";
import { soundEngine } from "@/lib/sound-engine";

interface HopTextProps {
  text: string;
}

export function HopText({ text }: HopTextProps) {
  const containerRef = useRef<HTMLSpanElement | null>(null);
  const words = text.trim().split(/\s+/);

  useEffect(() => {
    const root = containerRef.current?.parentElement;
    if (!root) return;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;

    const letters = Array.from(root.querySelectorAll<HTMLElement>(".hop"));
    let raf = 0;
    let lastEvent: PointerEvent | null = null;

    const apply = () => {
      raf = 0;
      if (!lastEvent) return;
      const radius = Math.max(70, parseFloat(getComputedStyle(root).fontSize) * 1.15);
      for (const el of letters) {
        const b = el.getBoundingClientRect();
        const cx = b.left + b.width / 2;
        const cy = b.top + b.height / 2;
        const d = Math.hypot(lastEvent.clientX - cx, lastEvent.clientY - cy);
        const kRaw = Math.max(0, 1 - d / radius);
        const k = kRaw * kRaw;
        el.style.transform =
          k > 0.01
            ? `translateY(${(-k * 0.2).toFixed(3)}em) rotate(${(((cx - lastEvent.clientX) / radius) * 9 * k).toFixed(2)}deg)`
            : "";
      }
    };

    const onMove = (e: PointerEvent) => {
      lastEvent = e;
      if (!raf) raf = requestAnimationFrame(apply);
    };
    const onEnter = () => soundEngine.play("hover", { vol: 0.25 });
    const onLeave = () => {
      for (const el of letters) el.style.transform = "";
    };

    root.addEventListener("pointermove", onMove);
    root.addEventListener("pointerenter", onEnter);
    root.addEventListener("pointerleave", onLeave);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      root.removeEventListener("pointermove", onMove);
      root.removeEventListener("pointerenter", onEnter);
      root.removeEventListener("pointerleave", onLeave);
    };
  }, [text]);

  return (
    <span ref={containerRef} aria-hidden="true">
      {words.map((word, wIdx) => (
        <span key={`${word}-${wIdx}`}>
          {wIdx > 0 ? " " : null}
          <span className="hop-w">
            {Array.from(word).map((char, cIdx) => (
              <span key={`${cIdx}-${char}`} className="hop">
                {char}
              </span>
            ))}
          </span>
        </span>
      ))}
    </span>
  );
}
