"use client";

import { useEffect, useRef, useState } from "react";

export function FounderSection() {
  const [countVal, setCountVal] = useState("3,000");
  const numRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const el = numRef.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setCountVal((3000).toLocaleString("en-IN"));
      return;
    }
    let raf = 0;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const dur = 2200;
        const step = () => {
          const k = Math.min(1, (performance.now() - start) / dur);
          const e = 1 - Math.pow(1 - k, 4);
          setCountVal(Math.round(3000 * e).toLocaleString("en-IN"));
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
          <span ref={numRef}>{countVal}</span>+
        </p>
        <p className="label rv">Projects since 1989</p>
      </div>
    </section>
  );
}
