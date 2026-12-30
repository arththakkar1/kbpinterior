"use client";

import { useRef, type CSSProperties } from "react";
import { useRevealScope } from "@/lib/reveal";
import { useCms } from "@/components/providers/CmsProvider";
import { useHpad } from "@/components/providers/HpadProvider";
import { RollText } from "@/components/ui/RollText";

export function TurnkeySection() {
  const { cms } = useCms();
  const turnkey = cms.home_turnkey;
  const disciplines = turnkey.disciplines || [];
  const totalStr = String(disciplines.length).padStart(2, "0");
  const { openEnquiry } = useHpad();
  const rootRef = useRef<HTMLDivElement | null>(null);

  useRevealScope(rootRef);

  const handleEnquire = () => {
    openEnquiry("turnkey", "studio", "Full Turnkey Package");
  };

  return (
    <div ref={rootRef} className="wrap hpac-foot" id="turnkey-scope">
      <div className="tk-split">
        <aside className="tk-aside rv">
          <p className="label tk-kicker">{turnkey.kicker}</p>
          <h3 className="tk-heading">{turnkey.heading}</h3>
          <p className="tk-lead">{turnkey.lead}</p>

          <div className="tk-aside-foot">
            <div className="tk-brief-status label">
              <span>
                {turnkey.defaultStatus || `Scope: Full turnkey (01–${totalStr})`}
              </span>
            </div>

            <button
              className="btn btn-fill"
              type="button"
              aria-label={turnkey.ctaLabel}
              onClick={handleEnquire}
            >
              <RollText text={turnkey.ctaLabel} />
            </button>
          </div>
        </aside>

        <ol className="tk-ledger" aria-label="Turnkey interior execution steps">
          {disciplines.map((discipline, index) => (
            <li
              key={`${discipline.id}-${index}`}
              className="tk-row rv"
              style={{ "--rvd": `${(index % 4) * 0.05}s` } as CSSProperties}
            >
              <span className="tk-index" aria-hidden="true">
                {discipline.number}
              </span>

              <div className="tk-body">
                <div className="tk-row-head">
                  <h4 className="tk-title">{discipline.title}</h4>
                </div>

                <p className="tk-summary">{discipline.summary}</p>

                <ul className="tk-specs">
                  {(discipline.items || []).map((item, itemIdx) => (
                    <li key={`${item}-${itemIdx}`}>{item}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
