"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import gsap from "gsap";
import { MENU_LINKS } from "@/lib/site-data";
import { useHpad } from "@/components/providers/HpadProvider";
import { HopText } from "@/components/ui/HopText";

export function NavigationMenu() {
  const router = useRouter();
  const { menuOpen, setMenuOpen, openEnquiry, scrollToTarget, soundOn, toggleSound } =
    useHpad();
  const menuRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const footRef = useRef<HTMLDivElement>(null);
  const hasMountedRef = useRef(false);

  useEffect(() => {
    const menu = menuRef.current;
    const nav = navRef.current;
    const foot = footRef.current;
    if (!menu || !nav || !foot) return;

    const links = Array.from(nav.querySelectorAll<HTMLElement>("a"));
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      gsap.set(menu, {
        "--menu-r": "0vmax",
        visibility: "hidden",
        pointerEvents: "none",
      });
      return;
    }

    gsap.killTweensOf([menu, ...links, foot]);

    if (menuOpen) {
      gsap.set(menu, {
        visibility: "visible",
        pointerEvents: "auto",
      });

      if (reduced) {
        gsap.set(menu, { "--menu-r": "150vmax" });
        gsap.set(links, { clearProps: "opacity,transform" });
        gsap.set(foot, { clearProps: "opacity,transform" });
        return;
      }

      gsap.to(menu, {
        "--menu-r": "150vmax",
        duration: 0.85,
        ease: "power3.inOut",
      });

      gsap.fromTo(
        links,
        { y: 22, opacity: 0 },
        {
          y: 0,
          opacity: 0.9,
          duration: 0.55,
          stagger: 0.045,
          delay: 0.16,
          ease: "power3.out",
          clearProps: "opacity,transform",
        }
      );

      gsap.fromTo(
        foot,
        { y: 12, opacity: 0 },
        {
          y: 0,
          opacity: 0.6,
          duration: 0.45,
          delay: 0.32,
          ease: "power3.out",
          clearProps: "opacity,transform",
        }
      );
    } else {
      if (reduced) {
        gsap.set(menu, {
          "--menu-r": "0vmax",
          visibility: "hidden",
          pointerEvents: "none",
        });
        return;
      }

      gsap.to(menu, {
        "--menu-r": "0vmax",
        duration: 0.85,
        ease: "power3.inOut",
        onComplete: () => {
          gsap.set(menu, {
            visibility: "hidden",
            pointerEvents: "none",
          });
        },
      });
    }
  }, [menuOpen]);

  return (
    <div ref={menuRef} className="menu" id="menu" aria-hidden={!menuOpen}>
      <nav ref={navRef} className="menu-nav" aria-label="Menu">
        {MENU_LINKS.map((item) => {
          const isExternal = item.href.startsWith("http");
          return (
            <a
              key={item.label}
              href={item.href}
              aria-label={item.label}
              target={isExternal ? "_blank" : undefined}
              rel={isExternal ? "noopener noreferrer" : undefined}
              onClick={(e) => {
                if (item.enquiryTab) {
                  e.preventDefault();
                  setMenuOpen(false);
                  openEnquiry(item.enquiryTab);
                } else if (!isExternal && item.href.startsWith("#")) {
                  e.preventDefault();
                  setMenuOpen(false);
                  scrollToTarget(item.href);
                } else if (!isExternal && item.href.startsWith("/")) {
                  e.preventDefault();
                  setMenuOpen(false);
                  router.push(item.href);
                }
              }}
            >
              <HopText text={item.label} />
            </a>
          );
        })}
      </nav>

      <div ref={footRef} className="menu-foot">
        <a className="label" href="mailto:sales@kbpinterior.com">
          sales@kbpinterior.com
        </a>
        <button
          className="label menu-sound"
          type="button"
          aria-pressed={soundOn}
          data-sound-toggle=""
          onClick={toggleSound}
        >
          Sound <span className="menu-sound-state">{soundOn ? "on" : "off"}</span>
        </button>
      </div>
    </div>
  );
}
