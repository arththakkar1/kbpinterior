"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { REALTY_WORLDS } from "@/lib/site-data";
import { useHpad } from "@/components/providers/HpadProvider";
import { RollText } from "@/components/ui/RollText";
import { soundEngine } from "@/lib/sound-engine";

gsap.registerPlugin(ScrollTrigger);

export function RealtySection() {
  const { openEnquiry } = useHpad();
  const runRef = useRef<HTMLElement | null>(null);
  const pinRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const marksRef = useRef<HTMLDivElement | null>(null);
  const mFromRef = useRef<HTMLDivElement | null>(null);
  const mToRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const run = runRef.current;
    const pin = pinRef.current;
    const track = trackRef.current;
    const marks = marksRef.current;
    const mFrom = mFromRef.current;
    const mTo = mToRef.current;
    if (!run || !pin || !track || !marks || !mFrom || !mTo) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      run.classList.add("is-v");
      return;
    }

    run.classList.add("is-h");
    const panels = Array.from(track.querySelectorAll<HTMLElement>(".hpanel"));
    const pics = panels.map((p) => p.querySelector<HTMLElement>(".world-img-in"));
    const n = panels.length;
    const total = 1.05 * (n - 1);
    const o = { x: 0 };
    let w = window.innerWidth;
    let live = false;
    let prevIdx: number | undefined;

    const tr = (v: string, unit: string) =>
      live ? `translate3d(${v}${unit},0,0)` : `translate(${v}${unit},0)`;

    const render = () => {
      const off = -o.x * w;
      track.style.transform = tr(off.toFixed(1), "px");

      const follow = Math.min(0, off + w);
      marks.style.transform = tr(follow.toFixed(1), "px");
      const b = Math.max(0, Math.min(w, w + off - follow));
      mFrom.style.clipPath = `inset(0 ${(w - b).toFixed(1)}px 0 0)`;
      mTo.style.clipPath = `inset(0 0 0 ${b.toFixed(1)}px)`;

      const idx = Math.round(o.x);
      if (idx !== prevIdx) {
        const p = panels[idx];
        const toRealty =
          p?.getAttribute("data-bed") === "hpar" && p.classList.contains("hp-to");
        if (prevIdx !== undefined && !toRealty) {
          soundEngine.play(p?.classList.contains("hp-to") ? "chime" : "whoosh", {
            vol: 0.42,
            gap: 250,
          });
        }
        prevIdx = idx;
      }

      panels.forEach((p, i) => {
        const d = (i * w + off) / w;
        const pic = pics[i];
        if (pic) pic.style.transform = tr((-d * 12).toFixed(2), "%");
        p.classList.toggle("is-in", Math.abs(d) < 0.32);
      });

      window.dispatchEvent(new CustomEvent("hrun:update"));
    };

    const fit = () => {
      w = window.innerWidth;
      render();
    };
    render();
    window.addEventListener("resize", fit);

    const io = new IntersectionObserver(
      (entries) => {
        live = Boolean(entries[0]?.isIntersecting);
        run.classList.toggle("is-live", live);
        render();
      },
      { rootMargin: "50% 0px 50% 0px" }
    );
    io.observe(run);

    const tw = gsap.to(o, {
      x: n - 1,
      ease: "none",
      onUpdate: render,
      scrollTrigger: {
        trigger: run,
        start: "top top",
        end: () => `+=${Math.round(window.innerHeight * total)}`,
        pin,
        scrub: 0.6,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onRefresh: fit,
      },
    });

    const markFade = gsap.fromTo(
      marks,
      { opacity: 0 },
      {
        opacity: 1,
        ease: "power2.in",
        scrollTrigger: {
          trigger: run,
          start: "top 72%",
          end: "top 38%",
          scrub: true,
        },
      }
    );

    const onFocusIn = (e: FocusEvent) => {
      const st = tw.scrollTrigger;
      const panel = (e.target as HTMLElement | null)?.closest(".hpanel");
      if (!st || !panel) return;
      const i = panels.indexOf(panel as HTMLElement);
      if (i < 0 || Math.abs(o.x - i) < 0.02) return;
      const at = i / Math.max(1, n - 1);
      const y = Math.round(st.start + (st.end - st.start) * at);
      const lenis = (window as unknown as {
        __lenis?: { scrollTo: (y: number, o: object) => void };
      }).__lenis;
      if (lenis) lenis.scrollTo(y, { duration: 0.9 });
      else window.scrollTo({ top: y, behavior: "smooth" });
    };
    run.addEventListener("focusin", onFocusIn);

    return () => {
      io.disconnect();
      window.removeEventListener("resize", fit);
      run.removeEventListener("focusin", onFocusIn);
      tw.scrollTrigger?.kill();
      tw.kill();
      markFade.scrollTrigger?.kill();
      markFade.kill();
    };
  }, []);

  return (
    <section
      ref={runRef}
      className="hrun hrun-realty"
      id="realty"
      data-hrun=""
      data-chapter="realty"
      aria-label="KBP Realty"
    >
      <div ref={pinRef} className="hrun-pin">
        <div ref={trackRef} className="hrun-track">
          <div
            className="hpanel hp-from is-in"
            data-theme="paper"
            data-studio="design"
            aria-hidden="true"
          >
            <p className="hp-line">
              KBP Interior and <span>Design</span>
            </p>
          </div>

          <div
            className="hpanel hp-to"
            data-theme="hpar"
            data-studio="realty"
            data-bed="hpar"
          >
            <p className="hp-line">
              KBP Interior and <span>Realty</span>
            </p>
            <p className="hp-sub label">Land, planned with the care of a drawing</p>
            <a
              className="hp-link label"
              href="https://hpad.co.in/realty/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Open KBP Realty
            </a>
          </div>

          {REALTY_WORLDS.map((world) => (
            <section
              key={world.id}
              className={`hpanel world world-${world.id}`}
              id={world.sectionId}
              data-theme={world.theme}
              data-studio="realty"
              data-bed="hpar"
              aria-label={world.name}
            >
              <figure className="world-img">
                <div className="world-img-in">
                  <img
                    src={world.image}
                    width={world.imageWidth}
                    height={world.imageHeight}
                    alt={world.imageAlt}
                    decoding="async"
                    loading="lazy"
                  />
                </div>
                {world.tag ? (
                  <figcaption className="world-tag">{world.tag}</figcaption>
                ) : null}
              </figure>

              <p className="world-eyebrow label">KBP Realty</p>

              <div className="world-card">
                <div className="world-logo">
                  {world.id === "mf" ? (
                    <>
                      <svg
                        className="mf-emblem"
                        role="img"
                        aria-label="Monkey Forest emblem"
                      >
                        <use href="#m-mf" />
                      </svg>
                      <svg
                        className="mf-word"
                        role="img"
                        aria-label="monkey forest"
                      >
                        <use href="#m-mf-word" />
                      </svg>
                    </>
                  ) : null}
                  {world.id === "zen" ? (
                    <svg className="zen-word" role="img" aria-label="A Note of Zen">
                      <use href="#m-zen" />
                    </svg>
                  ) : null}
                  {world.id === "mod" ? (
                    <svg
                      className="mod-lockup"
                      role="img"
                      aria-label="Museum of Dreams"
                    >
                      <use href="#m-mod" />
                    </svg>
                  ) : null}
                </div>

                <p className="world-line">{world.line}</p>

                <div className="world-actions">
                  <button
                    className="btn btn-fill"
                    type="button"
                    aria-label={world.ctaLabel}
                    onClick={() => openEnquiry("visit", world.id)}
                  >
                    <RollText text={world.ctaLabel} />
                  </button>
                  <a
                    className="btn btn-line"
                    href={world.exploreHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Explore"
                  >
                    <RollText text="Explore" />
                  </a>
                </div>
              </div>
            </section>
          ))}
        </div>

        <div ref={marksRef} className="hrun-marks" aria-hidden="true">
          <div ref={mFromRef} className="hm hm-from">
            <img
              className="hm-mark"
              src="/assets/logos/kbp-original.png"
              alt=""
              width={360}
              height={386}
            />
          </div>
          <div ref={mToRef} className="hm hm-to">
            <img
              className="hm-mark"
              src="/assets/logos/kbp-red-white.png"
              alt=""
              width={360}
              height={386}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
