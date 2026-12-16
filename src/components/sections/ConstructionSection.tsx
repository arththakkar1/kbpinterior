"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useHpad } from "@/components/providers/HpadProvider";
import { observeReveals } from "@/lib/reveal";
import { MaskedLines } from "@/components/ui/MaskedLines";
import { soundEngine } from "@/lib/sound-engine";

gsap.registerPlugin(ScrollTrigger);

export function ConstructionBeforeAfter({
  children,
}: {
  children?: React.ReactNode;
}) {
  const { cms } = useHpad();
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
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      wrap.classList.add("no-pin");
      return;
    }

    const mm = gsap.matchMedia();
    const WIDE = "(min-width: 900px) and (min-aspect-ratio: 1/1)";
    let phase: number | undefined;

    mm.add({ wide: WIDE, narrow: `not all and ${WIDE}` }, (ctx) => {
      const wide = Boolean(ctx.conditions?.wide);
      const step = wide ? 1.15 : 1.5;
      const tl = gsap.timeline({ defaults: { ease: "none" } });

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

      const st = ScrollTrigger.create({
        trigger: wrap,
        start: "top top",
        end: () => `+=${Math.round(window.innerHeight * (wide ? 2.6 : 3.4))}`,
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
            if (phase !== undefined) {
              soundEngine.play("paper", { vol: 0.35, gap: 300 });
            }
            phase = nextPhase;
          }
        },
      });

      return () => {
        st.kill();
        tl.kill();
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
  }, []);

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
          src="/assets/logos/kbp-original.png"
          alt="KBP Interior Construction"
          width={116}
          height={124}
        />
        <MaskedLines text={cms.homeBeforeAfter.title} />
        <p className="label rv">
          <span className="nw">Eight integrated disciplines</span> &nbsp;/&nbsp;{" "}
          <span className="nw">From space planning to final handover</span>
        </p>
      </div>

      <div ref={wrapRef} className="ba" data-ba="">
        <div ref={pinRef} className="ba-pin">
          <div className="ba-stage">
            {cms.homeBeforeAfter.pairs.map((pair, idx) => (
              <figure
                key={pair.id}
                className={`ba-pair ${idx === 0 ? "is-on" : ""}`}
              >
                <div className="ba-frame">
                  <div className="ba-before">
                    <img
                      src={pair.beforeSrc}
                      width={960}
                      height={1280}
                      alt={pair.beforeAlt}
                      decoding="async"
                      loading="lazy"
                    />
                  </div>
                  <div className="ba-after">
                    <img
                      src={pair.afterSrc}
                      width={1080}
                      height={1920}
                      alt={pair.afterAlt}
                      decoding="async"
                      loading="lazy"
                    />
                  </div>
                  <i className="ba-edge" aria-hidden="true" />
                </div>
                <figcaption className="ba-cap label rv">
                  <span className="ba-cap-before">On site</span>
                  <span className="ba-cap-after">Handed over</span>
                </figcaption>
              </figure>
            ))}
          </div>

          <p ref={capsRef} className="ba-caps label">
            <span className="ba-cap-before">On site</span>
            <span className="ba-cap-after">Handed over</span>
          </p>
        </div>
      </div>

      {children}
    </section>
  );
}
