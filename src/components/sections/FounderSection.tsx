"use client";

import { useEffect, useRef, useState } from "react";
import { useRevealScope } from "@/lib/reveal";

export function FounderSection() {
  const [countVal, setCountVal] = useState("1.4");
  const sectionRef = useRef<HTMLElement | null>(null);
  const numRef = useRef<HTMLSpanElement | null>(null);

  useRevealScope(sectionRef);

  useEffect(() => {
    const el = numRef.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setCountVal("1.4");
      return;
    }
    let raf = 0;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const dur = 2000;
        const step = () => {
          const k = Math.min(1, (performance.now() - start) / dur);
          const e = 1 - Math.pow(1 - k, 4);
          setCountVal((1.4 * e).toFixed(1));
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
  }, []);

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
          src="/assets/img/states_image.png"
          sizes="100vw"
          width={2752}
          height={1536}
          alt="Covered architectural pavilion with dark steel columns, terracotta flooring, lounge seating, and dining area opening onto a lawn."
          decoding="async"
          loading="lazy"
        />
      </figure>
      <div className="band-words">
        <p className="band-num">
          <span ref={numRef}>{countVal}</span>M+
        </p>
        <p className="label rv">
          Sq. ft. turnkey interiors executed since 1971 · Ahmedabad &amp; Pan-India
        </p>
      </div>
    </section>
  );
}
