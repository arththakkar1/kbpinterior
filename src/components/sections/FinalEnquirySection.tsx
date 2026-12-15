"use client";

import { useRef } from "react";
import { useRevealScope } from "@/lib/reveal";
import { useHpad } from "@/components/providers/HpadProvider";
import { RollText } from "@/components/ui/RollText";
import { MaskedLines } from "@/components/ui/MaskedLines";
import { ParallaxFrame } from "@/components/animations/ParallaxFrame";

export function FinalEnquirySection() {
  const { openEnquiry } = useHpad();
  const sectionRef = useRef<HTMLElement | null>(null);
  useRevealScope(sectionRef);

  return (
    <section
      ref={sectionRef}
      className="begin"
      id="enquire"
      data-theme="photo"
      data-studio="design"
      data-chapter="enquire"
    >
      <figure className="begin-img">
        <ParallaxFrame speed={0.08}>
          <img
            src="/assets/img/oxygen-garden-1080.webp"
            srcSet="/assets/img/oxygen-garden-1080.webp 1080w, /assets/img/oxygen-garden-1600.webp 1600w"
            sizes="(max-width: 699px) 360px, 100vw"
            width={1080}
            height={1621}
            alt="Oxygen, the studio: its curved roof and glass walls above the garden."
            decoding="async"
            loading="lazy"
          />
        </ParallaxFrame>
      </figure>

      <div className="begin-words wrap">
        <MaskedLines text="Begin with a conversation." />
        <div className="begin-actions rv">
          <button
            className="btn btn-fill"
            type="button"
            aria-label="Design a project"
            onClick={() => openEnquiry("design")}
          >
            <RollText text="Design a project" />
          </button>
          <button
            className="btn btn-line"
            type="button"
            aria-label="Visit a place"
            onClick={() => openEnquiry("visit")}
          >
            <RollText text="Visit a place" />
          </button>
          <button
            className="btn btn-line"
            type="button"
            aria-label="Build turnkey"
            onClick={() => openEnquiry("turnkey")}
          >
            <RollText text="Build turnkey" />
          </button>
        </div>
      </div>

      <p className="begin-cap label">Oxygen, our studio, Ahmedabad</p>
    </section>
  );
}
