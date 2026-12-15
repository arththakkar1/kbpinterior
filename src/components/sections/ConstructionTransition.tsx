"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRevealScope } from "@/lib/reveal";
import { useHpad } from "@/components/providers/HpadProvider";
import { RollText } from "@/components/ui/RollText";
import { MaskedLines } from "@/components/ui/MaskedLines";
import { ParallaxFrame } from "@/components/animations/ParallaxFrame";
import { soundEngine } from "@/lib/sound-engine";

gsap.registerPlugin(ScrollTrigger);

export function ConstructionTransition() {
  const { openEnquiry } = useHpad();
  const interludeRef = useRef<HTMLElement | null>(null);
  const runRef = useRef<HTMLElement | null>(null);
  const pinRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const marksRef = useRef<HTMLDivElement | null>(null);
  const mFromRef = useRef<HTMLDivElement | null>(null);
  const mToRef = useRef<HTMLDivElement | null>(null);

  useRevealScope(interludeRef);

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
        if (prevIdx !== undefined) {
          soundEngine.play(p?.classList.contains("hp-to") ? "chime" : "whoosh", {
            vol: 0.42,
            gap: 250,
          });
        }
        prevIdx = idx;
      }

      panels.forEach((p, i) => {
        const d = (i * w + off) / w;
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

    return () => {
      io.disconnect();
      window.removeEventListener("resize", fit);
      tw.scrollTrigger?.kill();
      tw.kill();
      markFade.scrollTrigger?.kill();
      markFade.kill();
    };
  }, []);

  return (
    <>
      <section
        ref={interludeRef}
        className="interlude"
        data-theme="photo"
        data-studio="realty"
        data-bed="hpar"
        aria-label="Places we design and build"
      >
        <figure className="interlude-img">
          <ParallaxFrame speed={0.1}>
            <img
              src="/assets/img/mf-lake-house-1080.webp"
              srcSet="/assets/img/mf-lake-house-1080.webp 1080w, /assets/img/mf-lake-house-1600.webp 1600w"
              sizes="100vw"
              width={1080}
              height={720}
              alt="The lake house at Monkey Forest lit at blue hour, mirrored in the lake, the forest around it."
              decoding="async"
              loading="lazy"
              style={{ objectPosition: "66% 50%" }}
            />
          </ParallaxFrame>
        </figure>
        <div className="interlude-words wrap">
          <MaskedLines text="Places we design and build." />
          <div className="interlude-actions rv">
            <button
              className="btn btn-fill"
              type="button"
              aria-label="Book a visit"
              onClick={() => openEnquiry("visit", "studio")}
            >
              <RollText text="Book a visit" />
            </button>
            <a
              className="btn btn-line"
              href="https://hpad.co.in/realty/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open KBP Realty"
            >
              <RollText text="Open KBP Realty" />
            </a>
          </div>
        </div>
      </section>

      <section
        ref={runRef}
        className="hrun hrun-construction"
        data-hrun=""
        aria-label="KBP Construction"
      >
        <div ref={pinRef} className="hrun-pin">
          <div ref={trackRef} className="hrun-track">
            <div
              className="hpanel hp-from is-in"
              data-theme="hpar"
              data-studio="realty"
              data-bed="hpar"
              aria-hidden="true"
            >
              <p className="hp-line">
                KBP Interior and <span>Realty</span>
              </p>
            </div>
            <div
              className="hpanel hp-to"
              data-theme="hpac"
              data-studio="construction"
            >
              <p className="hp-line">
                KBP Interior and <span>Construction</span>
              </p>
              <p className="hp-sub label">
                Turnkey interiors — from planning to final handover
              </p>
              <a
                className="hp-link label"
                href="https://hpad.co.in/construction/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Open KBP Construction
              </a>
            </div>
          </div>

          <div ref={marksRef} className="hrun-marks" aria-hidden="true">
            <div ref={mFromRef} className="hm hm-from">
              <img
                className="hm-mark"
                src="/assets/logos/kbp-red-white.png"
                alt=""
                width={360}
                height={386}
              />
            </div>
            <div ref={mToRef} className="hm hm-to">
              <img
                className="hm-mark"
                src="/assets/logos/kbp-original.png"
                alt=""
                width={360}
                height={386}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
