"use client";

import { useEffect, useState } from "react";
import { KITCHEN_NAV_LINKS } from "@/data/kitchenData";
import { cn } from "@/lib/utils";

interface KitchenNavbarProps {
  onAnchorClick: (href: string) => void;
}

export function KitchenNavbar({ onAnchorClick }: KitchenNavbarProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
        scrolled
          ? "border-b border-neutral-200 bg-[#FAF9F6]/88 text-[#141414] backdrop-blur-md"
          : "border-b border-white/10 bg-transparent text-[#FAF9F6]"
      )}
    >
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-5 sm:h-20 sm:px-8 lg:px-12">
        {/* Wordmark */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            onAnchorClick("#hero");
          }}
          className="inline-flex items-baseline gap-2.5 tracking-[0.18em]"
        >
          <span className="text-base font-medium uppercase">KBP</span>
          <span
            className={cn(
              "hidden font-mono text-[10px] uppercase tracking-[0.18em] sm:inline",
              scrolled ? "text-[#6E6E6B]" : "text-white/70"
            )}
          >
            Modular Kitchens
          </span>
        </a>

        {/* Anchor Links */}
        <nav
          aria-label="Modular Kitchens Sections"
          className="hidden items-center gap-8 md:flex lg:gap-10"
        >
          {KITCHEN_NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                onAnchorClick(link.href);
              }}
              className={cn(
                "text-[13px] tracking-[0.04em] transition-opacity hover:opacity-100",
                scrolled ? "text-[#141414]/75" : "text-white/80"
              )}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right CTA Pill */}
        <a
          href="#consultation"
          onClick={(e) => {
            e.preventDefault();
            onAnchorClick("#consultation");
          }}
          className={cn(
            "inline-flex items-center rounded-full px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] transition-all duration-300 sm:px-5 sm:py-2.5",
            scrolled
              ? "border border-[#141414] bg-[#141414] text-[#FAF9F6] hover:bg-[#2C353D] hover:border-[#2C353D]"
              : "border border-white/40 bg-white/10 text-white backdrop-blur-sm hover:bg-white hover:text-[#141414]"
          )}
        >
          Book Consultation
        </a>
      </div>
    </header>
  );
}
