"use client";

import Image, { getImageProps } from "next/image";

import { useEffect, useRef, useState } from "react";
import { useRevealScope } from "@/lib/reveal";
import { mobileAspectAttrs } from "@/lib/mobile-aspect";
import { useCms } from "@/components/providers/CmsProvider";

export function FounderSection() {
  const { cms } = useCms();
  const stats = cms.home_stats;
  const targetStr = stats.number || "1.4";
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
      <figure className="band-img" {...mobileAspectAttrs(stats.mobileAspect)}>
        {stats.mobileImage ? (
          (() => {
            const altText =
              stats.imageAlt ||
              "KBP Interior Projects — completed courtyard and interior execution.";
            const desktopSrc =
              stats.image || "/images/sections/stats-courtyard-banner-hd.webp";
            const {
              props: { srcSet: mobileSrcSet },
            } = getImageProps({
              src: stats.mobileImage,
              alt: altText,
              width: 1080,
              height: 1920,
              quality: 90,
              sizes: "(max-width: 767px) 100vw, 1px",
            });
            const { props: desktopProps } = getImageProps({
              src: desktopSrc,
              alt: altText,
              width: 2752,
              height: 1536,
              quality: 90,
              sizes: "(max-width: 767px) 320vw, max(100vw, 180svh, 790px)",
            });
            return (
              <picture>
                <source
                  media="(max-width: 767px) and (orientation: portrait)"
                  srcSet={mobileSrcSet}
                />
                <img
                  {...desktopProps}
                  alt={altText}
                  decoding="async"
                  loading="lazy"
                />
              </picture>
            );
          })()
        ) : (
          <Image
            src={stats.image || "/images/sections/stats-courtyard-banner-hd.webp"}
            sizes="(max-width: 767px) 320vw, max(100vw, 180svh, 790px)"
            quality={90}
            width={2752}
            height={1536}
            alt={stats.imageAlt || "KBP Interior Projects — completed courtyard and interior execution."}
            decoding="async"
            loading="lazy"
          />
        )}
      </figure>
      <div className="band-words">
        <p className="band-num">
          <span ref={numRef}>{isNumeric ? countVal : targetStr}</span>
          {stats.suffix || "M+"}
        </p>
        <p className="label rv">{stats.label}</p>
      </div>
    </section>
  );
}
