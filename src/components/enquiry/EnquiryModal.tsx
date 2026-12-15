"use client";

import { useEffect, useRef, useState } from "react";
import type { EnquiryTab } from "@/lib/site-data";
import { useHpad } from "@/components/providers/HpadProvider";
import { DesignForm, type ConfirmationPayload } from "./DesignForm";
import { VisitForm } from "./VisitForm";
import { TurnkeyForm } from "./TurnkeyForm";

const TABS: { id: EnquiryTab; label: string }[] = [
  { id: "design", label: "Design" },
  { id: "visit", label: "Visit" },
  { id: "turnkey", label: "Turnkey" },
];

export function EnquiryModal() {
  const { enquiry, closeEnquiry } = useHpad();
  const [activeTab, setActiveTab] = useState<EnquiryTab>(enquiry.tab);
  const [isOpenVisual, setIsOpenVisual] = useState(false);
  const [hiddenAttr, setHiddenAttr] = useState(true);
  const [confirmation, setConfirmation] = useState<ConfirmationPayload | null>(
    null
  );

  const sheetRef = useRef<HTMLDivElement | null>(null);
  const sentRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setActiveTab(enquiry.tab);
    setConfirmation(null);
  }, [enquiry.tab, enquiry.open]);

  useEffect(() => {
    if (enquiry.open) {
      setHiddenAttr(false);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => setIsOpenVisual(true));
      });
      const t = setTimeout(() => {
        const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
        const firstInput = sheetRef.current?.querySelector<HTMLInputElement>(
          '.form:not([hidden]) input:not([type="radio"]):not([type="checkbox"])'
        );
        if (fine && firstInput) firstInput.focus();
        else sheetRef.current?.querySelector<HTMLButtonElement>(".sheet-close")?.focus();
      }, 450);
      return () => clearTimeout(t);
    } else {
      setIsOpenVisual(false);
      const t = setTimeout(() => setHiddenAttr(true), 650);
      return () => clearTimeout(t);
    }
  }, [enquiry.open]);

  useEffect(() => {
    if (confirmation) {
      sentRef.current?.focus();
    }
  }, [confirmation]);

  // Focus trap inside modal
  useEffect(() => {
    if (!enquiry.open) return;
    const sheet = sheetRef.current;
    if (!sheet) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Tab") return;
      const focusable = Array.from(
        sheet.querySelectorAll<HTMLElement>(
          'button, input, textarea, a[href], [tabindex="0"]'
        )
      ).filter((el) => el.offsetParent !== null && !el.hasAttribute("disabled"));
      if (!focusable.length) return;
      if (e.shiftKey && document.activeElement === focusable[0]) {
        e.preventDefault();
        focusable[focusable.length - 1].focus();
      } else if (
        !e.shiftKey &&
        document.activeElement === focusable[focusable.length - 1]
      ) {
        e.preventDefault();
        focusable[0].focus();
      }
    };
    sheet.addEventListener("keydown", onKeyDown);
    return () => sheet.removeEventListener("keydown", onKeyDown);
  }, [enquiry.open]);

  const handleTabKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    idx: number
  ) => {
    const dir = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!dir) return;
    const next = TABS[(idx + dir + TABS.length) % TABS.length];
    setActiveTab(next.id);
    setConfirmation(null);
    document.getElementById(`tab-${next.id}`)?.focus();
  };

  return (
    <div
      ref={sheetRef}
      className={`sheet ${isOpenVisual ? "is-open" : ""}`}
      id="sheet"
      role="dialog"
      aria-modal="true"
      aria-labelledby="sheet-title"
      hidden={hiddenAttr}
    >
      <div className="sheet-scrim" onClick={closeEnquiry} />

      <div className="sheet-panel" data-lenis-prevent="">
        <div className="sheet-top">
          <h2 className="label" id="sheet-title">
            Begin
          </h2>
          <button
            className="sheet-close label"
            type="button"
            onClick={closeEnquiry}
          >
            Close
          </button>
        </div>

        <div
          className="tabs"
          role="tablist"
          aria-label="What would you like to do?"
          hidden={Boolean(confirmation)}
        >
          {TABS.map((t, i) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              id={`tab-${t.id}`}
              aria-controls={`form-${t.id}`}
              aria-selected={activeTab === t.id}
              tabIndex={activeTab === t.id ? 0 : -1}
              onClick={() => {
                setActiveTab(t.id);
                setConfirmation(null);
              }}
              onKeyDown={(e) => handleTabKeyDown(e, i)}
            >
              {t.label}
            </button>
          ))}
        </div>

        {enquiry.about ? (
          <p className="sheet-about label">About {enquiry.about}</p>
        ) : null}

        {!confirmation ? (
          <>
            <DesignForm
              active={activeTab === "design"}
              initialScope={enquiry.scope}
              about={enquiry.about}
              onSubmitted={setConfirmation}
            />
            <VisitForm
              active={activeTab === "visit"}
              initialPlace={enquiry.place}
              about={enquiry.about}
              onSubmitted={setConfirmation}
            />
            <TurnkeyForm
              active={activeTab === "turnkey"}
              initialScope={enquiry.tab === "turnkey" ? enquiry.scope : ""}
              about={enquiry.about}
              onSubmitted={setConfirmation}
            />
          </>
        ) : (
          <div
            ref={sentRef}
            className="sent"
            tabIndex={-1}
            aria-live="polite"
          >
            <p className="h3 sent-title">
              Almost there, {confirmation.firstName}.
            </p>
            <p className="sent-text">
              {confirmation.via === "whatsapp"
                ? `Your note is ready in WhatsApp. It reaches ${confirmation.destinationLabel} only when you press send there.`
                : "Your note is ready in your email app. It reaches us only when you press send there."}
            </p>
            <button
              className="label sent-again"
              type="button"
              onClick={() => setConfirmation(null)}
            >
              Back to the form
            </button>
          </div>
        )}

        <p className="sheet-foot label">
          sales@kbpinterior.com &nbsp;/&nbsp; Oxygen, Telav, Ahmedabad
        </p>
      </div>
    </div>
  );
}
