"use client";

import { useRef } from "react";
import { useRevealScope } from "@/lib/reveal";
import { useHpad } from "@/components/providers/HpadProvider";
import { HopText } from "@/components/ui/HopText";
import { RollText } from "@/components/ui/RollText";

export function LearningSection() {
  const { cms } = useHpad();
  const sectionRef = useRef<HTMLElement | null>(null);
  useRevealScope(sectionRef);

  return (
    <section
      ref={sectionRef}
      className="learn"
      id="learning"
      data-theme="paper"
      data-studio="design"
      data-chapter="learning"
      aria-labelledby="learn-title"
    >
      <div className="learn-in wrap">
        <a
          className="learn-art"
          href={cms.homeLearning.href}
          target="_blank"
          rel="noopener noreferrer"
          data-cursor="Learn"
          tabIndex={-1}
          aria-hidden="true"
        >
          <img
            src={cms.homeLearning.image}
            sizes="(max-width: 699px) 360px, (min-width: 900px) 52vw, 100vw"
            width={1080}
            height={540}
            alt=""
            decoding="async"
            loading="lazy"
          />
        </a>

        <div className="learn-words">
          <h2 className="learn-title" id="learn-title" aria-label={cms.homeLearning.title}>
            <HopText text={cms.homeLearning.title} />
          </h2>
          <p className="learn-line rv">{cms.homeLearning.line}</p>
          <div className="learn-actions rv">
            <a
              className="btn btn-fill"
              href={cms.homeLearning.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={cms.homeLearning.ctaLabel}
            >
              <RollText text={cms.homeLearning.ctaLabel} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
