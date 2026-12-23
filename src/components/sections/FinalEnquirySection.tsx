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
            src="/images/sections/enquiry-garden-facade-1600.webp"
            sizes="(max-width: 699px) 360px, 100vw"
            width={1080}
            height={1621}
            alt="KBP Interior studio pavilion and garden facade."
            decoding="async"
            loading="lazy"
          />
        </ParallaxFrame>
      </figure>

      <div className="begin-words wrap">
        <MaskedLines text="Built with permanence." />
        <div className="begin-actions rv">
          <button
            className="btn btn-fill"
            type="button"
            aria-label="Start a project"
            onClick={() => openEnquiry("design")}
          >
            <RollText text="Start a project" />
          </button>
        </div>
      </div>

      <p className="begin-cap label">Build your next space</p>
    </section>
  );
}
