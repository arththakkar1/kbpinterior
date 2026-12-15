"use client";

import { useRef, useState, type CSSProperties } from "react";
import { TURNKEY_DISCIPLINES } from "@/lib/site-data";
import { useRevealScope } from "@/lib/reveal";
import { useHpad } from "@/components/providers/HpadProvider";
import { RollText } from "@/components/ui/RollText";

export function TurnkeySection() {
  const { openEnquiry } = useHpad();
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [selectedScopes, setSelectedScopes] = useState<string[]>([]);

  useRevealScope(rootRef);

  const toggleScope = (title: string) => {
    setSelectedScopes((prev) =>
      prev.includes(title)
        ? prev.filter((item) => item !== title)
        : [...prev, title]
    );
  };

  const handleEnquire = () => {
    const scopeParam = selectedScopes.length
      ? selectedScopes.join(", ")
      : "Full Turnkey Package";
    openEnquiry("turnkey", "studio", scopeParam);
  };

  return (
    <div ref={rootRef} className="wrap hpac-foot" id="turnkey-scope">
      <div className="tk-split">
        <aside className="tk-aside rv">
          <p className="label tk-kicker">Turnkey Interior Scope · 01 — 08</p>
          <h3 className="tk-heading">
            Eight disciplines.
            <br />
            One handover.
          </h3>
          <p className="tk-lead">
            Every turnkey interior project integrates technical design, civil
            execution, MEP engineering, workshop carpentry, finishes,
            furnishings, hardware, and site handover under single-point
            accountability.
          </p>

          <div className="tk-aside-foot">
            <div className="tk-brief-status label">
              <span>
                {selectedScopes.length > 0
                  ? `${String(selectedScopes.length).padStart(
                      2,
                      "0"
                    )} / 08 disciplines in brief`
                  : "Scope: Full Turnkey (01–08)"}
              </span>
              {selectedScopes.length > 0 ? (
                <button
                  type="button"
                  className="tk-reset"
                  onClick={() => setSelectedScopes([])}
                >
                  Reset
                </button>
              ) : null}
            </div>

            <button
              className="btn btn-fill"
              type="button"
              aria-label="Start a turnkey project"
              onClick={handleEnquire}
            >
              <RollText text="Start a turnkey project" />
            </button>
          </div>
        </aside>

        <ol className="tk-ledger" aria-label="Turnkey interior project stages">
          {TURNKEY_DISCIPLINES.map((discipline, index) => {
            const isSelected = selectedScopes.includes(discipline.title);

            return (
              <li
                key={discipline.id}
                className={`tk-row rv ${isSelected ? "is-selected" : ""}`}
                style={{ "--rvd": `${(index % 4) * 0.05}s` } as CSSProperties}
              >
                <span className="tk-index" aria-hidden="true">
                  {discipline.number}
                </span>

                <div className="tk-body">
                  <div className="tk-row-head">
                    <h4 className="tk-title">{discipline.title}</h4>
                    <button
                      type="button"
                      className="tk-toggle label"
                      aria-pressed={isSelected}
                      aria-label={`${
                        isSelected ? "Remove" : "Include"
                      } ${discipline.title} in turnkey brief`}
                      onClick={() => toggleScope(discipline.title)}
                    >
                      <span className="tk-square" aria-hidden="true" />
                      <span>{isSelected ? "Included" : "Include"}</span>
                    </button>
                  </div>

                  <p className="tk-summary">{discipline.summary}</p>

                  <ul className="tk-specs">
                    {discipline.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
