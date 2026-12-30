"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { KITCHEN_NAV_LINKS } from "@/data/kitchenData";
import { cn } from "@/lib/utils";

interface KitchenNavbarProps {
  onAnchorClick: (href: string) => void;
}

export function KitchenNavbar({ onAnchorClick }: KitchenNavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [dropOpen, setDropOpen] = useState(false);

  const logoRef = useRef<HTMLDivElement | null>(null);
  const shutTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const setDrop = (next: boolean) => {
    if (shutTimerRef.current) clearTimeout(shutTimerRef.current);
    setDropOpen(next);
  };

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (shutTimerRef.current) clearTimeout(shutTimerRef.current);
    };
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
        {/* Wordmark + Site Switcher Dropdown */}
        <div
          ref={logoRef}
          className="relative"
          onPointerEnter={(e) => {
            if (e.pointerType === "mouse") setDrop(true);
          }}
          onPointerLeave={() => {
            shutTimerRef.current = setTimeout(() => setDrop(false), 180);
          }}
          onFocus={() => setDrop(true)}
          onBlur={(e) => {
            if (!logoRef.current?.contains(e.relatedTarget as Node | null)) {
              setDrop(false);
            }
          }}
        >
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              setDrop(false);
              onAnchorClick("#hero");
            }}
            className="inline-flex min-h-11 min-w-11 items-center gap-2.5 py-2 tracking-[0.18em]"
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

          <nav
            aria-label="KBP Interior Projects sites"
            className={cn(
              "absolute -left-3 top-[calc(100%+6px)] grid min-w-[248px] gap-0.5 rounded-2xl border p-2 shadow-[0_14px_40px_rgba(18,18,20,0.16)] backdrop-blur-md transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
              scrolled
                ? "border-neutral-200 bg-[#FAF9F6]/95 text-[#141414]"
                : "border-white/15 bg-[#141414]/82 text-[#FAF9F6]",
              dropOpen
                ? "visible translate-y-0 opacity-100"
                : "invisible -translate-y-2.5 opacity-0 pointer-events-none"
            )}
          >
            <Link
              href="/"
              onClick={() => setDrop(false)}
              className={cn(
                "group flex items-center justify-between gap-4 rounded-[10px] px-3 py-2.5 transition-colors duration-200",
                scrolled ? "hover:bg-[#141414]/8" : "hover:bg-white/12"
              )}
            >
              <span className="text-[15px] font-medium uppercase tracking-[0.04em] transition-transform duration-300 group-hover:translate-x-[3px]">
                KBP
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] opacity-72">
                Website
              </span>
            </Link>
            <Link
              href="/kbp-modular-kitchen"
              onClick={(e) => {
                e.preventDefault();
                setDrop(false);
                onAnchorClick("#hero");
              }}
              className={cn(
                "group flex items-center justify-between gap-4 rounded-[10px] px-3 py-2.5 transition-colors duration-200",
                scrolled ? "hover:bg-[#141414]/8" : "hover:bg-white/12"
              )}
            >
              <span className="text-[15px] font-medium uppercase tracking-[0.04em] transition-transform duration-300 group-hover:translate-x-[3px]">
                KBP
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] opacity-72">
                Modular Kitchen
              </span>
            </Link>
          </nav>
        </div>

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
            "inline-flex min-h-11 items-center rounded-full px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] transition-all duration-300 sm:px-5 sm:py-2.5",
            scrolled
              ? "border border-[#141414] bg-[#141414] text-[#FAF9F6] hover:bg-[#2C353D] hover:border-[#2C353D]"
              : "border border-white/40 bg-white/10 text-white backdrop-blur-sm hover:bg-white hover:text-[#141414]"
          )}
        >
          Book a visit
        </a>
      </div>
    </header>
  );
}
