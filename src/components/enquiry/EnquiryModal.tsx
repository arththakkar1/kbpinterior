"use client";

import { useEffect, useRef, useState } from "react";
import { useCms } from "@/components/providers/CmsProvider";
import { useHpad } from "@/components/providers/HpadProvider";
import { ContactForm } from "@/components/contact/ContactForm";

export function EnquiryModal() {
  const { cms } = useCms();
  const nav = cms.site_navigation;
  const { enquiry, closeEnquiry } = useHpad();
  const [isOpenVisual, setIsOpenVisual] = useState(false);
  const [hiddenAttr, setHiddenAttr] = useState(true);

  const sheetRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (enquiry.open) {
      setHiddenAttr(false);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => setIsOpenVisual(true));
      });
      const t = setTimeout(() => {
        const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
        const firstInput = sheetRef.current?.querySelector<HTMLInputElement>(
          "form input"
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
    const viewport = window.visualViewport;
    const sheet = sheetRef.current;
    if (!enquiry.open || !viewport || !sheet) return;
    const resize = () => {
      sheet.style.setProperty("--sheet-height", viewport.height + "px");
      sheet.style.setProperty("--sheet-top", viewport.offsetTop + "px");
    };
    resize();
    viewport.addEventListener("resize", resize);
    viewport.addEventListener("scroll", resize);
    return () => {
      viewport.removeEventListener("resize", resize);
      viewport.removeEventListener("scroll", resize);
    };
  }, [enquiry.open]);

  // Focus trap inside modal
  useEffect(() => {
    if (!enquiry.open) return;
    const sheet = sheetRef.current;
    if (!sheet) return;
    const opener = document.activeElement;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Tab") return;
      const focusable = Array.from(
        sheet.querySelectorAll<HTMLElement>(
          'button, input, select, textarea, a[href], [tabindex="0"]'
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
    return () => {
      sheet.removeEventListener("keydown", onKeyDown);
      if (opener instanceof HTMLElement) opener.focus({ preventScroll: true });
    };
  }, [enquiry.open]);

  return (
    <div
      ref={sheetRef}
      className={`sheet ${isOpenVisual ? "is-open" : ""}`}
      id="sheet"
      data-theme="night"
      role="dialog"
      aria-modal="true"
      aria-labelledby="sheet-title"
      hidden={hiddenAttr}
    >
      <div className="sheet-scrim" onClick={closeEnquiry} />

      <div className="sheet-panel" data-lenis-prevent="">
        <div className="sheet-top">
          <h2 className="label" id="sheet-title">
            {nav.modalTitle || "Tell us about your project."}
          </h2>
          <button
            className="sheet-close label"
            type="button"
            onClick={closeEnquiry}
          >
            {nav.modalCloseLabel || "Close"}
          </button>
        </div>

        <ContactForm
          idPrefix="modal-contact"
        />

        <p className="sheet-foot label">
          {nav.modalFootText?.replaceAll("{email}", cms.footer_contact.email) || `${cms.footer_contact.email} / Shilaj Circle, Ahmedabad`}
        </p>
      </div>
    </div>
  );
}
