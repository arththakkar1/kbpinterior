"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useCms } from "@/components/providers/CmsProvider";
import { mobileAspectAttrs } from "@/lib/mobile-aspect";
import { observeReveals } from "@/lib/reveal";
import { MaskedLines } from "@/components/ui/MaskedLines";

gsap.registerPlugin(ScrollTrigger);

export function ConstructionBeforeAfter({
  children,
  previewStatic = false,
}: {
  children?: React.ReactNode;
  previewStatic?: boolean;
}) {
  const { cms } = useCms();
  const pairsData = cms.home_before_after;
  const headRef = useRef<HTMLDivElement | null>(null);
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const pinRef = useRef<HTMLDivElement | null>(null);
  const capsRef = useRef<HTMLParagraphElement | null>(null);

  useEffect(() => {
    const cleanHeadReveal = observeReveals(headRef.current);
    const cleanWrapReveal = observeReveals(wrapRef.current);
    const wrap = wrapRef.current;
    const pin = pinRef.current;
    const caps = capsRef.current;
    if (!wrap || !pin || !caps) {
      return () => {
        cleanHeadReveal();
        cleanWrapReveal();
      };
    }

    const pairs = Array.from(wrap.querySelectorAll<HTMLElement>(".ba-pair"));
    const stage = wrap.querySelector<HTMLElement>(".ba-stage");
    if (pairs.length === 0 || !stage) {
      return () => {
        cleanHeadReveal();
        cleanWrapReveal();
      };
    }
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || previewStatic) {
      wrap.classList.add("no-pin");
      return () => {
        cleanHeadReveal();
        cleanWrapReveal();
      };
    }
    wrap.classList.remove("no-pin");

    const mm = gsap.matchMedia();
    const WIDE = "(min-width: 900px) and (min-aspect-ratio: 1/1)";
    let phase: number | undefined;

    mm.add({ wide: WIDE, narrow: `not all and ${WIDE}` }, (ctx) => {
      const wide = Boolean(ctx.conditions?.wide);
      const isRail = wide && pairs.length > 3;
      const step = wide ? 1.15 : 1.5;
      const tl = gsap.timeline({ defaults: { ease: "none" } });

      gsap.set(stage, { x: 0 });
      pairs.forEach((p, idx) => {
        gsap.set(p, { opacity: wide ? 1 : idx === 0 ? 1 : 0 });
      });

      const computeRailX = (index: number) => {
        if (!isRail || index < 3) return 0;
        const firstRect = pairs[0].getBoundingClientRect();
        const targetRect = pairs[index - 2].getBoundingClientRect();
        return -(targetRect.left - firstRect.left);
      };

      pairs.forEach((pair, i) => {
        const after = pair.querySelector<HTMLElement>(".ba-after");
        const edge = pair.querySelector<HTMLElement>(".ba-edge");
        if (!after || !edge) return;
        const t0 = i * step;
        gsap.set(after, { clipPath: "inset(100% 0 0 0)" });
        if (!wide && i > 0) {
          tl.to(pairs[i - 1], { opacity: 0, duration: 0.25 }, t0 - 0.25).to(
            pair,
            { opacity: 1, duration: 0.25 },
            t0 - 0.25
          );
        } else if (isRail && i >= 3) {
          tl.to(
            stage,
            {
              x: () => computeRailX(i),
              duration: 0.38,
              ease: "power2.inOut",
            },
            t0 - 0.35
          );
        }
        tl.set(edge, { opacity: 1 }, t0 + 0.05)
          .to(
            after,
            { clipPath: "inset(0% 0 0 0)", duration: 0.95, ease: "power1.inOut" },
            t0 + 0.1
          )
          .to(edge, { top: "0%", duration: 0.95, ease: "power1.inOut" }, t0 + 0.1)
          .set(edge, { opacity: 0 }, t0 + 1.05);
      });

      tl.to({}, { duration: 0.5 });

      const scrollMultiplier = Math.max(
        wide ? 2.4 : 2.8,
        pairs.length * (wide ? 0.9 : 1.15)
      );

      const st = ScrollTrigger.create({
        trigger: wrap,
        start: "top top",
        end: () => `+=${Math.round(window.innerHeight * scrollMultiplier)}`,
        pin,
        scrub: 0.5,
        animation: tl,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const at = self.progress * tl.duration();
          const cur = Math.min(pairs.length - 1, Math.floor(at / step));
          const done = pairs.map((_, i) => at > i * step + 0.6);
          if (wide) {
            pairs.forEach((p, i) => p.classList.toggle("is-after", done[i]));
          } else {
            caps.classList.toggle("is-after", done[cur]);
          }
          const nextPhase = wide
            ? done.filter(Boolean).length
            : cur * 2 + (done[cur] ? 1 : 0);
          if (nextPhase !== phase) {
            phase = nextPhase;
          }
        },
      });

      return () => {
        st.kill();
        tl.kill();
        gsap.set(stage, { clearProps: "transform" });
        pairs.forEach((p) => p.classList.remove("is-after"));
        caps.classList.remove("is-after");
        phase = undefined;
      };
    });

    return () => {
      cleanHeadReveal();
      cleanWrapReveal();
      mm.revert();
    };
  }, [pairsData, previewStatic]);

  const isRail = pairsData.length > 3;
  const countClass =
    pairsData.length === 1
      ? "is-one"
      : pairsData.length === 2
        ? "is-two"
        : "";

  return (
    <section
      className="hpac"
      id="construction"
      data-theme="hpac"
      data-studio="construction"
      data-chapter="construction"
    >
      <div ref={headRef} className="wrap hpac-head">
        <img
          className="hpac-mark"
          src={cms.home_copy.beforeAfterMark || "/images/logos/kbp-original.png"}
          alt="KBP Interior Projects Construction"
          width={526}
          height={224}
        />
        <MaskedLines
          text={
            cms.home_copy.beforeAfterHeadline ||
            "Same four walls.\nCompletely different story."
          }
        />
        <p className="label rv">
          <span className="nw">{cms.home_copy.beforeAfterSubLeft}</span>{" "}
          &nbsp;/&nbsp;{" "}
          <span className="nw">{cms.home_copy.beforeAfterSubRight}</span>
        </p>
      </div>

      {pairsData.length > 0 ? (
        <div ref={wrapRef} className="ba" data-ba="">
          <div ref={pinRef} className="ba-pin">
            <div className={`ba-stage-viewport ${countClass}`}>
              <div className={`ba-stage ${isRail ? "is-rail" : ""}`}>
                {pairsData.map((pair, idx) => (
                  <figure
                    key={`${pair.id}-${idx}`}
                    className={`ba-pair ${idx === 0 ? "is-on" : ""}`}
                  >
                    <div className="ba-frame" {...mobileAspectAttrs(pair.mobileAspect)}>
                      <div className="ba-before">
                        {pair.beforeSrc ? (
                          <img
                            src={pair.beforeSrc}
                            width={960}
                            height={1280}
                            alt={pair.beforeAlt}
                            decoding="async"
                            loading="lazy"
                          />
                        ) : (
                          <div className="ba-empty">
                            {cms.home_copy.beforeLabel || "On site"}
                          </div>
                        )}
                      </div>
                      <div className="ba-after">
                        {pair.afterSrc ? (
                          <img
                            src={pair.afterSrc}
                            width={1080}
                            height={1920}
                            alt={pair.afterAlt}
                            decoding="async"
                            loading="lazy"
                          />
                        ) : (
                          <div className="ba-empty">
                            {cms.home_copy.afterLabel || "Handed over"}
                          </div>
                        )}
                      </div>
                      <i className="ba-edge" aria-hidden="true" />
                    </div>
                    <figcaption className="ba-cap label rv">
                      <span className="ba-cap-before">
                        {cms.home_copy.beforeLabel || "On site"}
                      </span>
                      <span className="ba-cap-after">
                        {cms.home_copy.afterLabel || "Handed over"}
                      </span>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>

            <p ref={capsRef} className="ba-caps label">
              <span className="ba-cap-before">
                {cms.home_copy.beforeLabel || "On site"}
              </span>
              <span className="ba-cap-after">
                {cms.home_copy.afterLabel || "Handed over"}
              </span>
            </p>
          </div>
        </div>
      ) : null}

      {children}
    </section>
  );
}
