"use client";

import { useRef } from "react";
import { useRevealScope } from "@/lib/reveal";
import { mobileAspectAttrs } from "@/lib/mobile-aspect";
import { useCms } from "@/components/providers/CmsProvider";
import { useHpad } from "@/components/providers/HpadProvider";
import { RollText } from "@/components/ui/RollText";
import { MaskedLines } from "@/components/ui/MaskedLines";
import { ParallaxFrame } from "@/components/animations/ParallaxFrame";

export function FinalEnquirySection() {
  const { cms } = useCms();
  const enq = cms.home_enquiry;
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
      <figure className="begin-img" {...mobileAspectAttrs(enq.mobileAspect)}>
        <ParallaxFrame speed={0.08}>
          <picture>
            {enq.mobileImage ? (
              <source
                media="(max-width: 767px) and (orientation: portrait)"
                srcSet={enq.mobileImage}
              />
            ) : null}
            <img
              src={enq.image || "/images/sections/enquiry-garden-facade-1600.webp"}
              sizes="100vw"
              width={1600}
              height={893}
              alt={enq.imageAlt}
              decoding="async"
              loading="lazy"
            />
          </picture>
        </ParallaxFrame>
      </figure>

      <div className="begin-words wrap">
        <MaskedLines text={enq.headline} />
        <div className="begin-actions rv">
          <button
            className="btn btn-fill"
            type="button"
            aria-label={enq.ctaLabel}
            onClick={() => openEnquiry("design")}
          >
            <RollText text={enq.ctaLabel} />
          </button>
        </div>
      </div>

      <p className="begin-cap label">{enq.caption}</p>
    </section>
  );
}
