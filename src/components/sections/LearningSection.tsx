"use client";

import { useRef } from "react";
import { useRevealScope } from "@/lib/reveal";
import { HopText } from "@/components/ui/HopText";
import { RollText } from "@/components/ui/RollText";

export function LearningSection() {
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
          href="https://hpad.co.in/learning"
          target="_blank"
          rel="noopener noreferrer"
          data-cursor="Learn"
          tabIndex={-1}
          aria-hidden="true"
        >
          <img
            src="/assets/img/learn-studio-1080.webp"
            srcSet="/assets/img/learn-studio-1080.webp 1080w, /assets/img/learn-studio-1600.webp 1600w"
            sizes="(max-width: 699px) 360px, (min-width: 900px) 52vw, 100vw"
            width={1080}
            height={540}
            alt=""
            decoding="async"
            loading="lazy"
          />
        </a>

        <div className="learn-words">
          <h2 className="learn-title" id="learn-title" aria-label="KBP Learning">
            <HopText text="KBP Learning" />
          </h2>
          <p className="learn-line rv">Learn at KBP Interior for free. For students only.</p>
          <div className="learn-actions rv">
            <a
              className="btn btn-fill"
              href="https://hpad.co.in/learning"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open KBP Learning"
            >
              <RollText text="Open KBP Learning" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
