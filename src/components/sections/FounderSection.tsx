"use client";

import { useEffect, useRef, useState } from "react";
import { useRevealScope } from "@/lib/reveal";
import { useHpad } from "@/components/providers/HpadProvider";

export function FounderSection() {
  const { cms } = useHpad();
  const targetStr = cms.homeStats.figureNumber;
  const parsedNum = Number(targetStr);
  const isNumeric = Number.isFinite(parsedNum) && targetStr.trim() !== "";
  const [countVal, setCountVal] = useState(targetStr);
  const sectionRef = useRef<HTMLElement | null>(null);
  const numRef = useRef<HTMLSpanElement | null>(null);

  useRevealScope(sectionRef);

  useEffect(() => {
    setCountVal(targetStr);
    if (!isNumeric) return;
    const el = numRef.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setCountVal(targetStr);
      return;
    }
    let raf = 0;
    const decimals = targetStr.includes(".") ? targetStr.split(".")[1]?.length ?? 1 : 0;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const dur = 1600;
        const step = () => {
          const k = Math.min(1, (performance.now() - start) / dur);
          const e = 1 - Math.pow(1 - k, 4);
          setCountVal((parsedNum * e).toFixed(decimals));
          if (k < 1) raf = requestAnimationFrame(step);
        };
        raf = requestAnimationFrame(step);
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.12 }
    );
    io.observe(el);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, [isNumeric, parsedNum, targetStr]);

  return (
    <section
      ref={sectionRef}
      className="band"
      id="studio"
      data-theme="photo"
      data-studio="design"
      data-chapter="studio"
    >
      <figure className="band-img">
        <img
          src={cms.homeStats.image}
          sizes="100vw"
          width={2752}
          height={1536}
          alt={cms.homeStats.imageAlt}
          decoding="async"
          loading="lazy"
        />
      </figure>
      <div className="band-words">
        <p className="band-num">
          <span ref={numRef}>{isNumeric ? countVal : targetStr}</span>
          {cms.homeStats.figureSuffix}
        </p>
        <p className="label rv">{cms.homeStats.caption}</p>
      </div>
    </section>
  );
}
