"use client";

import { TURNKEY_STEPS } from "@/lib/site-data";
import { useHpad } from "@/components/providers/HpadProvider";
import { HpadPictogram } from "@/components/svg/HpadSymbols";
import { RollText } from "@/components/ui/RollText";

export function TurnkeySection() {
  const { openEnquiry } = useHpad();

  return (
    <div className="wrap hpac-foot">
      <ol className="steps">
        {TURNKEY_STEPS.map((step, index) => (
          <li
            key={step.id}
            className="rv"
            style={{ "--rvd": `${index * 0.08}s` } as React.CSSProperties}
          >
            <div className="step-art">
              <HpadPictogram id={`hpac-${step.id}`} delay={0.1} />
            </div>
            <p>{step.label}</p>
          </li>
        ))}
      </ol>

      <button
        className="btn btn-fill"
        type="button"
        aria-label="Start a turnkey project"
        onClick={() => openEnquiry("turnkey")}
      >
        <RollText text="Start a turnkey project" />
      </button>
    </div>
  );
}
