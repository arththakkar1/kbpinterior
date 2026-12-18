"use client";

import { useEffect, useState, type FormEvent } from "react";
import { ArrowUp, ArrowUpRight, CheckCircle2 } from "lucide-react";
import {
  CONSULTATION_INFO,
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
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [projectType, setProjectType] = useState(
    CONSULTATION_INFO.projectTypes[0]
  );
  const [layoutPref, setLayoutPref] =
    useState<KitchenLayoutType>(preferredLayout);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setLayoutPref(preferredLayout);
  }, [preferredLayout]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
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
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#8A7E72]">
                  {CONSULTATION_INFO.kicker}
                </p>
                <h2 className="mt-4 text-3xl font-light tracking-[-0.02em] leading-[1.15] text-[#141414] sm:text-4xl">
                  {CONSULTATION_INFO.heading}
                </h2>
                <p className="mt-5 text-sm leading-relaxed text-[#6E6E6B]">
                  {CONSULTATION_INFO.subcopy}
                </p>
              </div>

              <div className="mt-10 space-y-6 border-t border-neutral-200 pt-8 text-sm">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#6E6E6B]">
                    Experience Showroom
                  </p>
                  <p className="mt-1.5 font-medium text-[#141414]">
                    {CONSULTATION_INFO.showroomName}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#6E6E6B]">
                    {CONSULTATION_INFO.address}
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#6E6E6B]">
                      Visiting Hours
                    </p>
                    <p className="mt-1 text-xs text-[#141414]">
                      {CONSULTATION_INFO.hours}
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#6E6E6B]">
                      Direct Desk
                    </p>
                    <a
                      href={`mailto:${CONSULTATION_INFO.email}`}
                      className="mt-1 block text-xs text-[#141414] underline decoration-neutral-300 underline-offset-4 hover:decoration-[#141414]"
                    >
                      {CONSULTATION_INFO.email}
                    </a>
                    <a
                      href={`tel:${CONSULTATION_INFO.phone.replace(/[^+\d]/g, "")}`}
                      className="mt-1 block text-xs text-[#141414]"
                    >
                      {CONSULTATION_INFO.phone}
                    </a>
                  </div>
                </div>
              </div>
            </EditorialReveal>

            {/* Right Minimal Consultation Form */}
            <div className="border border-neutral-200 bg-[#FAF9F6] p-6 sm:p-10 lg:col-span-7">
              {submitted ? (
                <div className="flex h-full flex-col justify-center py-8" role="status">
                  <CheckCircle2 className="h-8 w-8 text-[#8A7E72]" />
                  <h3 className="mt-4 text-2xl font-light text-[#141414]">
                    Consultation brief logged.
                  </h3>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-[#6E6E6B]">
                    Thank you, {name}. Our modular kitchen planning team will
                    reach out via <span className="text-[#141414]">{contact}</span>{" "}
                    regarding your <span className="text-[#141414]">{layoutPref}</span>{" "}
                    configuration brief.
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
                    Submit Another Brief
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="flex items-center justify-between border-b border-neutral-200 pb-4">
                    <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#6E6E6B]">
                      Book Private Studio Visit
                    </span>
                    <span className="font-mono text-[10px] text-[#8A7E72]">
                      RESIDENTIAL &amp; TRADE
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
                        type="text"
                        required
                        placeholder="Full name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="mt-2 w-full border border-neutral-200 bg-white px-4 py-3 text-sm text-[#141414] placeholder:text-[#6E6E6B]/60 focus:border-[#141414] focus:outline-none"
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
                        placeholder="+91 98250 00000 or email"
                        value={contact}
                        onChange={(e) => setContact(e.target.value)}
                        className="mt-2 w-full border border-neutral-200 bg-white px-4 py-3 text-sm text-[#141414] placeholder:text-[#6E6E6B]/60 focus:border-[#141414] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="kitchen-type"
                        className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#6E6E6B]"
                      >
                        Project Type
                      </label>
                      <select
                        id="kitchen-type"
                        value={projectType}
                        onChange={(e) => setProjectType(e.target.value)}
                        className="mt-2 w-full border border-neutral-200 bg-white px-4 py-3 text-sm text-[#141414] focus:border-[#141414] focus:outline-none"
                      >
                        {CONSULTATION_INFO.projectTypes.map((type) => (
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
                        Layout Preference
                      </label>
                      <select
                        id="kitchen-layout"
                        value={layoutPref}
                        onChange={(e) =>
                          setLayoutPref(e.target.value as KitchenLayoutType)
                        }
                        className="mt-2 w-full border border-neutral-200 bg-white px-4 py-3 text-sm text-[#141414] focus:border-[#141414] focus:outline-none"
                      >
                        {CONSULTATION_INFO.layoutPreferences.map((layout) => (
                          <option key={layout} value={layout}>
                            {layout}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#141414] px-6 py-4 font-mono text-xs uppercase tracking-[0.16em] text-[#FAF9F6] transition-opacity hover:opacity-90 sm:w-auto sm:px-10"
                    >
                      Request Consultation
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
              KBP Modular Kitchens
            </p>
            <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#6E6E6B]">
              Architectural Millwork Division · Est. 1971 · Ahmedabad
            </p>
          </div>

          <nav className="flex flex-wrap items-center gap-6 text-xs text-[#6E6E6B]">
            {KITCHEN_NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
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
