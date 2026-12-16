"use client";

import { useRef } from "react";
import { useRevealScope } from "@/lib/reveal";
import { useHpad } from "@/components/providers/HpadProvider";
import { RollText } from "@/components/ui/RollText";
import { MaskedLines } from "@/components/ui/MaskedLines";
import { ParallaxFrame } from "@/components/animations/ParallaxFrame";

export function FinalEnquirySection() {
  const { openEnquiry, cms } = useHpad();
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
            src={cms.homeFinalCta.image}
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
        <MaskedLines text={cms.homeFinalCta.headline} />
        <div className="begin-actions rv">
          <button
            className="btn btn-fill"
            type="button"
            aria-label={cms.homeFinalCta.primaryCta}
            onClick={() => openEnquiry("design")}
          >
            <RollText text={cms.homeFinalCta.primaryCta} />
          </button>
          <button
            className="btn btn-line"
            type="button"
            aria-label={cms.homeFinalCta.secondaryCta}
            onClick={() => openEnquiry("visit")}
          >
            <RollText text={cms.homeFinalCta.secondaryCta} />
          </button>
          <button
            className="btn btn-line"
            type="button"
            aria-label={cms.homeFinalCta.tertiaryCta}
            onClick={() => openEnquiry("turnkey")}
          >
            <RollText text={cms.homeFinalCta.tertiaryCta} />
          </button>
        </div>
      </div>

      <p className="begin-cap label">{cms.homeFinalCta.caption}</p>
    </section>
  );
}
