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
          href="/projects"
          data-cursor="Learn"
          tabIndex={-1}
          aria-hidden="true"
        >
          <img
            src="/images/departments/workshop-joinery-studio.webp"
            sizes="(max-width: 699px) 360px, (min-width: 900px) 52vw, 100vw"
            width={1344}
            height={756}
            alt=""
            decoding="async"
            loading="lazy"
          />
        </a>

        <div className="learn-words">
          <h2 className="learn-title" id="learn-title" aria-label="KBP Interior Projects">
            <HopText text="KBP Interior Projects" />
          </h2>
          <p className="learn-line rv">
            Custom joinery, MEP (Mechanical, Electrical and Plumbing), and turnkey interior execution in Ahmedabad.
          </p>
          <div className="learn-actions rv">
            <a
              className="btn btn-fill"
              href="/projects"
              aria-label="Explore our projects"
            >
              <RollText text="Explore our projects" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
