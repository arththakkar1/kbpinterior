"use client";

import { whatsappLink } from "@/lib/cms-defaults";

import { useEffect, useState, type FormEvent } from "react";
import { ArrowUp, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { useCms } from "@/components/providers/CmsProvider";
import { inquiryError } from "@/lib/inquiry-validation";
import { submitInquiry } from "@/lib/submit-inquiry";
import {
  KITCHEN_NAV_LINKS,
  type KitchenLayoutType,
} from "@/data/kitchenData";
import {
  EditorialReveal,
  HairlineDivider,
} from "@/components/animations/EditorialMotion";

interface KitchenConsultationFooterProps {
  preferredLayout: KitchenLayoutType;
  onAnchorClick: (href: string) => void;
}

export function KitchenConsultationFooter({
  preferredLayout,
  onAnchorClick,
}: KitchenConsultationFooterProps) {
  const { cms } = useCms();
  const info = cms.modular_kitchen_page.consultation;
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [projectType, setProjectType] = useState(
    info.projectTypes[0] || "New home / villa"
  );
  const [layoutPref, setLayoutPref] =
    useState<KitchenLayoutType>(preferredLayout);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setLayoutPref(preferredLayout);
  }, [preferredLayout]);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting) return;
    const trimmedContact = contact.trim();
    const isEmail = trimmedContact.includes("@");
    const error = inquiryError(name, isEmail ? trimmedContact : "", isEmail ? "" : trimmedContact);
    if (error) {
      setSubmitError(error);
      const field = e.currentTarget.querySelector<HTMLInputElement>(
        name.trim().length < 2 ? 'input[autocomplete="name"]' : '#kitchen-contact'
      );
      field?.focus();
      return;
    }
    setSubmitting(true);
    setSubmitError("");
    try {
      await submitInquiry({
        formType: "kitchen",
        name: name.trim(),
        email: isEmail ? trimmedContact : "",
        phone: isEmail ? "" : trimmedContact,
        subject: `${layoutPref} · ${projectType}`,
        message: `Project type: ${projectType} · Layout preference: ${layoutPref}`,
        details: {
          contact: trimmedContact,
          projectType,
          layoutPref,
        },
      });
      setSubmitted(true);
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : "Could not submit consultation request. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div id="consultation" data-theme="paper" className="bg-white text-[#141414]">
      <section className="py-20 sm:py-28 lg:py-32">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <HairlineDivider className="mb-12 sm:mb-16" />

          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Left Showroom Info */}
            <EditorialReveal className="flex flex-col justify-between lg:col-span-5">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#6C6055]">
                  {info.kicker}
                </p>
                <h2 className="mt-4 text-3xl font-light tracking-[-0.02em] leading-[1.15] text-[#141414] sm:text-4xl">
                  {info.heading}
                </h2>
                <p className="mt-5 text-sm leading-relaxed text-[#6E6E6B]">
                  {info.subcopy}
                </p>
              </div>

              <div className="mt-10 space-y-6 border-t border-neutral-200 pt-8 text-sm">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#6E6E6B]">
                    Showroom
                  </p>
                  <p className="mt-1.5 font-medium text-[#141414]">
                    {info.showroomName}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#6E6E6B]">
                    {info.address}
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#6E6E6B]">
                      Opening hours
                    </p>
                    <p className="mt-1 text-xs text-[#141414]">
                      {cms.footer_contact.hours}
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#6E6E6B]">
                      Direct contact
                    </p>
                    <a
                      href={`mailto:${cms.footer_contact.email}`}
                      className="mt-1 block text-xs text-[#141414] underline decoration-neutral-300 underline-offset-4 hover:decoration-[#141414]"
                    >
                      {cms.footer_contact.email}
                    </a>
                    <a
                      href={`tel:${cms.footer_contact.phone.replace(/[^+\d]/g, "")}`}
                      className="mt-1 block text-xs text-[#141414]"
                    >
                      {cms.footer_contact.phone}
                    </a>
                    {whatsappLink(cms.footer_contact) && (
                      <a className="inline-flex min-h-12 items-center text-sm underline underline-offset-4"
                        href={whatsappLink(cms.footer_contact)}>WhatsApp KBP ↗</a>
                    )}
                  </div>
                </div>
              </div>
            </EditorialReveal>

            {/* Right Minimal Consultation Form */}
            <div className="border border-neutral-200 bg-[#FAF9F6] p-6 sm:p-10 lg:col-span-7">
              {submitted ? (
                <div className="flex h-full flex-col justify-center py-8" role="status">
                  <CheckCircle2 className="h-8 w-8 text-[#6C6055]" />
                  <h3 className="mt-4 text-2xl font-light text-[#141414]">
                    Enquiry received.
                  </h3>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-[#6E6E6B]">
                    Thank you, {name}. Our modular furniture team will reach out
                    via <span className="text-[#141414]">{contact}</span>{" "}
                    regarding your <span className="text-[#141414]">{layoutPref}</span>{" "}
                    layout enquiry.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setName("");
                      setContact("");
                      setSubmitted(false);
                    }}
                    className="mt-8 w-fit border-b border-[#141414] pb-1 font-mono text-[11px] uppercase tracking-[0.16em] text-[#141414]"
                  >
                    Send another enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="flex items-center justify-between border-b border-neutral-200 pb-4">
                    <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#6E6E6B]">
                      Discuss your kitchen
                    </span>
                    <span className="font-mono text-[10px] text-[#6C6055]">
                      HOMES &amp; ARCHITECTS
                    </span>
                  </div>

                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="kitchen-name"
                        className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#6E6E6B]"
                      >
                        Name
                      </label>
                      <input
                        id="kitchen-name"
                        autoComplete="name"
                        type="text"
                        required
                        placeholder="Full name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="mt-2 w-full border border-neutral-200 bg-white px-4 py-3 text-base text-[#141414] placeholder:text-[#6E6E6B] focus:border-[#141414] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="kitchen-contact"
                        className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#6E6E6B]"
                      >
                        Phone / Email
                      </label>
                      <input
                        id="kitchen-contact"
                        type="text"
                        required
                        placeholder="Phone number or email"
                        value={contact}
                        onChange={(e) => setContact(e.target.value)}
                        className="mt-2 w-full border border-neutral-200 bg-white px-4 py-3 text-base text-[#141414] placeholder:text-[#6E6E6B] focus:border-[#141414] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="kitchen-type"
                        className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#6E6E6B]"
                      >
                        Project type
                      </label>
                      <select
                        id="kitchen-type"
                        value={projectType}
                        onChange={(e) => setProjectType(e.target.value)}
                        className="mt-2 w-full border border-neutral-200 bg-white px-4 py-3 text-base text-[#141414] focus:border-[#141414] focus:outline-none"
                      >
                        {info.projectTypes.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="kitchen-layout"
                        className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#6E6E6B]"
                      >
                        Kitchen layout
                      </label>
                      <select
                        id="kitchen-layout"
                        value={layoutPref}
                        onChange={(e) =>
                          setLayoutPref(e.target.value as KitchenLayoutType)
                        }
                        className="mt-2 w-full border border-neutral-200 bg-white px-4 py-3 text-base text-[#141414] focus:border-[#141414] focus:outline-none"
                      >
                        {info.layoutPreferences.map((layout) => (
                          <option key={layout} value={layout}>
                            {layout}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <p className="text-sm leading-relaxed text-neutral-700">KBP stores your details to respond to your kitchen enquiry. Please leave out sensitive information.</p>
                  {submitError ? (
                    <p role="alert" ref={(el) => { el?.scrollIntoView({ block: "nearest" }); }} className="text-sm text-red-800">
                      {submitError}
                    </p>
                  ) : null}

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#141414] px-6 py-4 font-mono text-xs uppercase tracking-[0.16em] text-[#FAF9F6] transition-opacity hover:opacity-90 disabled:opacity-60 sm:w-auto sm:px-10"
                    >
                      {submitting ? "Sending..." : "Send enquiry"}
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Clean Minimal Footer */}
      <footer className="border-t border-neutral-200 bg-[#FAF9F6] py-10 text-[#141414]">
        <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-6 px-5 sm:flex-row sm:items-center sm:px-8 lg:px-12">
          <div>
            <p className="text-sm font-medium tracking-[0.16em] uppercase">
              KBP Modular Furniture
            </p>
            <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#6E6E6B]">
              Modular Furniture Division · Est. 1974 · Ahmedabad
            </p>
          </div>

          <nav className="flex flex-wrap items-center gap-6 text-xs text-[#6E6E6B]">
            {KITCHEN_NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
    if (submitting) return;
                  onAnchorClick(link.href);
                }}
                className="transition-colors hover:text-[#141414]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => onAnchorClick("#hero")}
            className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#141414]"
          >
            Top
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </footer>
    </div>
  );
}
