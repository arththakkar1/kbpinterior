"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Volume2, VolumeX } from "lucide-react";
import { useBackgroundAudio } from "@/components/providers/BackgroundAudioProvider";
import { KITCHEN_NAV_LINKS } from "@/data/kitchenData";
import { cn } from "@/lib/utils";

interface KitchenNavbarProps {
  onAnchorClick: (href: string) => void;
}

export function KitchenNavbar({ onAnchorClick }: KitchenNavbarProps) {
  const { soundOn, soundLabel, toggleSound } = useBackgroundAudio();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);
  const lastPointerTypeRef = useRef<string>("mouse");

  useEffect(() => {
    if (!menuOpen) return;
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButton.current?.focus();
      }
    };
    const dismiss = (event: Event) => {
      if (!header.current?.contains(event.target as Node)) setMenuOpen(false);
    };
    document.addEventListener("keydown", escape);
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    return () => {
      document.removeEventListener("keydown", escape);
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
    };
  }, [menuOpen]);

  const [scrolled, setScrolled] = useState(false);
  const [dropOpen, setDropOpen] = useState(false);

  const logoRef = useRef<HTMLDivElement | null>(null);
  const shutTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const setDrop = (next: boolean) => {
    if (shutTimerRef.current) clearTimeout(shutTimerRef.current);
    setDropOpen(next);
  };

  useEffect(() => {
    if (!dropOpen) return;
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setDrop(false);
    };
    const dismiss = (event: PointerEvent) => {
      if (!logoRef.current?.contains(event.target as Node | null)) {
        setDrop(false);
      }
    };
    document.addEventListener("keydown", escape);
    document.addEventListener("pointerdown", dismiss);
    return () => {
      document.removeEventListener("keydown", escape);
      document.removeEventListener("pointerdown", dismiss);
    };
  }, [dropOpen]);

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
    <header ref={header}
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
          onPointerDown={(e) => {
            lastPointerTypeRef.current = e.pointerType;
          }}
          onPointerEnter={(e) => {
            if (e.pointerType === "mouse") setDrop(true);
          }}
          onPointerLeave={(e) => {
            if (e.pointerType === "mouse") {
              shutTimerRef.current = setTimeout(() => setDrop(false), 180);
            }
          }}
          onFocus={() => {
            if (lastPointerTypeRef.current !== "touch") setDrop(true);
          }}
          onBlur={(e) => {
            if (!logoRef.current?.contains(e.relatedTarget as Node | null)) {
              setDrop(false);
            }
          }}
        >
          <a
            href="#hero"
            aria-expanded={dropOpen}
            aria-haspopup="menu"
            aria-label="KBP Modular Furniture, switch site or back to top"
            onClick={(e) => {
              e.preventDefault();
              const isTouchOrMobile =
                lastPointerTypeRef.current === "touch" ||
                window.matchMedia(
                  "(hover: none), (pointer: coarse), (max-width: 1023px)"
                ).matches;
              if (isTouchOrMobile) {
                setMenuOpen(false);
                setDrop(!dropOpen);
                return;
              }
              setDrop(false);
              setMenuOpen(false);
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
              Modular Furniture
            </span>
          </a>

          <nav
            aria-label="KBP Interior Projects sites"
            className={cn(
              "absolute left-0 top-[calc(100%+6px)] z-50 grid min-w-[min(248px,calc(100vw-32px))] gap-0.5 rounded-2xl border p-2 shadow-[0_14px_40px_rgba(18,18,20,0.22)] backdrop-blur-md transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] sm:-left-3",
              scrolled
                ? "border-neutral-200 bg-[#FAF9F6]/98 text-[#141414]"
                : "border-white/15 bg-[#141414]/92 text-[#FAF9F6]",
              dropOpen
                ? "visible translate-y-0 opacity-100 pointer-events-auto"
                : "invisible -translate-y-2.5 opacity-0 pointer-events-none"
            )}
          >
            <Link
              href="/"
              onClick={() => setDrop(false)}
              className={cn(
                "group flex min-h-11 items-center justify-between gap-4 rounded-[10px] px-3 py-2.5 transition-colors duration-200",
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
                setMenuOpen(false);
                onAnchorClick("#hero");
              }}
              className={cn(
                "group flex min-h-11 items-center justify-between gap-4 rounded-[10px] px-3 py-2.5 transition-colors duration-200",
                scrolled ? "hover:bg-[#141414]/8" : "hover:bg-white/12"
              )}
            >
              <span className="text-[15px] font-medium uppercase tracking-[0.04em] transition-transform duration-300 group-hover:translate-x-[3px]">
                KBP
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] opacity-72">
                Modular Furniture
              </span>
            </Link>
          </nav>
        </div>

        {/* Anchor Links */}
        <nav
          aria-label="Modular Furniture Sections"
          className="hidden items-center gap-8 lg:flex lg:gap-10"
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

        {/* Right Controls: Sound Toggle + CTA Pill + Mobile Menu */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
          <button
            type="button"
            onClick={toggleSound}
            aria-pressed={soundOn}
            aria-label={soundLabel}
            title={soundLabel}
            className={cn(
              "inline-flex h-10 w-10 items-center justify-center rounded-full border transition-all duration-300 sm:h-11 sm:w-11",
              scrolled
                ? "border-[#141414]/20 bg-transparent text-[#141414] hover:border-[#141414] hover:bg-[#141414]/8"
                : "border-white/30 bg-white/10 text-white backdrop-blur-sm hover:border-white hover:bg-white hover:text-[#141414]"
            )}
          >
            {soundOn ? (
              <Volume2 className="h-4 w-4" aria-hidden="true" />
            ) : (
              <VolumeX className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <a
            href="#consultation"
            onClick={(e) => {
              e.preventDefault();
              setMenuOpen(false);
              onAnchorClick("#consultation");
            }}
            className={cn(
              "inline-flex min-h-10 items-center rounded-full px-3 py-2 font-mono text-[10px] uppercase tracking-[0.12em] transition-all duration-300 sm:min-h-11 sm:px-5 sm:py-2.5 sm:text-[11px] sm:tracking-[0.14em]",
              scrolled
                ? "border border-[#141414] bg-[#141414] text-[#FAF9F6] hover:bg-[#2C353D] hover:border-[#2C353D]"
                : "border border-white/40 bg-white/10 text-white backdrop-blur-sm hover:bg-white hover:text-[#141414]"
            )}
          >
            Book a visit
          </a>

          <button
            ref={menuButton}
            type="button"
            aria-expanded={menuOpen}
            aria-controls="kitchen-links"
            className="min-h-11 min-w-11 px-1 text-sm font-medium lg:hidden"
            onClick={() => { setDrop(false); setMenuOpen(!menuOpen); }}
          >
            {menuOpen ? "Close" : "Menu"}
          </button>
        </div>
      </div>
      <nav id="kitchen-links" aria-label="Kitchen sections" hidden={!menuOpen}
        className="absolute inset-x-0 top-full max-h-[calc(100dvh-90px)] overflow-y-auto bg-[#FAF9F6] px-6 py-3 text-[#141414] shadow-lg lg:hidden">
        {KITCHEN_NAV_LINKS.map(link => (
          <a key={link.href} href={link.href}
            className="flex min-h-12 items-center border-b border-neutral-200"
            onClick={(event) => {
              event.preventDefault();
              setMenuOpen(false);
              menuButton.current?.focus({ preventScroll: true });
              onAnchorClick(link.href);
            }}>
            {link.href === "#downloads" ? "Guides" : link.label}
          </a>
        ))}
        <Link className="flex min-h-12 items-center font-medium" href="/">← Back to KBP Interior</Link>
      </nav>
    </header>
  );
}
