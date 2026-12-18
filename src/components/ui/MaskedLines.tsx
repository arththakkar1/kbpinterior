"use client";

import { useEffect, useRef, useState } from "react";

interface MaskedLinesProps {
  text: string;
  className?: string;
}

export function MaskedLines({ text, className = "h2" }: MaskedLinesProps) {
  const hostRef = useRef<HTMLHeadingElement | null>(null);
  const [lines, setLines] = useState<string[] | null>(null);
  const [isIn, setIsIn] = useState(false);

  useEffect(() => {
    const el = hostRef.current;
    if (!el) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setIsIn(true);
      return;
    }

    const computeLines = () => {
      const paragraphs = text
        .split("\n")
        .map((p) => p.replace(/\s+/g, " ").trim())
        .filter(Boolean);
      if (!paragraphs.length) return;

      // Measure word line breaks using a temporary off-flow mirror with identical typography
      const measure = document.createElement("div");
      const cs = getComputedStyle(el);
      measure.style.position = "absolute";
      measure.style.visibility = "hidden";
      measure.style.pointerEvents = "none";
      measure.style.width = `${el.clientWidth}px`;
      measure.style.fontFamily = cs.fontFamily;
      measure.style.fontSize = cs.fontSize;
      measure.style.fontWeight = cs.fontWeight;
      measure.style.lineHeight = cs.lineHeight;
      measure.style.letterSpacing = cs.letterSpacing;
      measure.style.textTransform = cs.textTransform;
      document.body.appendChild(measure);

      const allLines: string[] = [];
      for (const para of paragraphs) {
        const words = para.split(" ").filter(Boolean);
        measure.innerHTML = words.map((w) => `<span>${w}</span>`).join(" ");
        const nextLines: string[][] = [];
        let top: number | null = null;
        measure.querySelectorAll("span").forEach((span) => {
          const t = span.offsetTop;
          if (top === null || Math.abs(t - top) > 4) {
            nextLines.push([]);
            top = t;
          }
          nextLines[nextLines.length - 1].push(span.textContent || "");
        });
        allLines.push(...nextLines.map((l) => l.join(" ")));
      }
      measure.remove();
      setLines(allLines);
    };

    let lastWidth = window.innerWidth;
    let resizeTimer = 0;

    (document.fonts?.ready ?? Promise.resolve()).then(() => {
      computeLines();
    });

    const onResize = () => {
      if (Math.abs(window.innerWidth - lastWidth) < 2) return;
      lastWidth = window.innerWidth;
      clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(computeLines, 200);
    };
    window.addEventListener("resize", onResize);

    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setIsIn(true);
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.12 }
    );
    io.observe(el);

    return () => {
      clearTimeout(resizeTimer);
      window.removeEventListener("resize", onResize);
      io.disconnect();
    };
  }, [text]);

  return (
    <h2
      ref={hostRef}
      className={`${className} ${isIn ? "is-in" : ""}`}
      data-lines=""
    >
      {lines
        ? lines.map((line, i) => (
            <span key={`${i}-${line}`} className="line">
              <span>{line}</span>
            </span>
          ))
        : text}
    </h2>
  );
}
