"use client";

import { useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import gsap from "gsap";
import { useCms } from "@/components/providers/CmsProvider";
import { useHpad } from "@/components/providers/HpadProvider";
import { useBackgroundAudio } from "@/components/providers/BackgroundAudioProvider";
import { HopText } from "@/components/ui/HopText";
import styles from "./NavigationMenu.module.css";

export function NavigationMenu() {
  const { cms } = useCms();
  const nav = cms.site_navigation;
  const menuLinks = nav.menuLinks || [];
  const menuEmail = nav.menuEmail || cms.footer_contact.email;
  const pathname = usePathname();
  const router = useRouter();
  const {
    menuOpen,
    setMenuOpen,
    openEnquiry,
    scrollToTarget,
    scrollToTop,
  } = useHpad();
  const { soundOn, userMuted, toggleSound } = useBackgroundAudio();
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
    <div ref={menuRef} className="menu" id="menu" data-lenis-prevent="" aria-hidden={!menuOpen}>
      <nav ref={navRef} className={styles.nav} aria-label="Menu">
        {menuLinks.map((item, idx) => {
          const isExternal = item.href.startsWith("http");
          const isCurrent =
            item.href === "/"
              ? pathname === "/"
              : !isExternal && !item.enquiryTab && pathname === item.href;

          return (
            <a
              key={item.label}
              href={item.href}
              className={styles.link}
              aria-label={item.label}
              aria-current={isCurrent ? "page" : undefined}
              target={isExternal ? "_blank" : undefined}
              rel={isExternal ? "noopener noreferrer" : undefined}
              onClick={(e) => {
                if (item.enquiryTab) {
                  e.preventDefault();
                  setMenuOpen(false);
                  openEnquiry(item.enquiryTab);
                } else if (item.href === "/") {
                  e.preventDefault();
                  setMenuOpen(false);
                  try {
                    sessionStorage.removeItem("kbp-project-return-target");
                  } catch {
                    // ignore
                  }
                  if (pathname === "/") scrollToTop();
                  else router.push("/");
                } else if (!isExternal && item.href.startsWith("#")) {
                  e.preventDefault();
                  setMenuOpen(false);
                  scrollToTarget(item.href);
                } else if (!isExternal && item.href.startsWith("/")) {
                  e.preventDefault();
                  setMenuOpen(false);
                  try {
                    sessionStorage.removeItem("kbp-project-return-target");
                  } catch {
                    // ignore
                  }
                  router.push(item.href);
                }
              }}
            >
              <span className={styles.linkLeft}>
                <span className={styles.num} aria-hidden="true">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span className={styles.labelWrap}>
                  <HopText text={item.label} />
                </span>
              </span>
              <span className={styles.arrow} aria-hidden="true">
                <svg
                  width="100%"
                  height="100%"
                  viewBox="0 0 12 12"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M2.5 9.5L9.5 2.5M9.5 2.5H4M9.5 2.5V8"
                    stroke="currentColor"
                    strokeWidth="0.9"
                    strokeLinecap="square"
                  />
                </svg>
              </span>
            </a>
          );
        })}
      </nav>

      <div ref={footRef} className="menu-foot">
        <a className="label" href={`mailto:${menuEmail}`}>
          {menuEmail}
        </a>
        <button
          className="label menu-sound"
          type="button"
          aria-pressed={soundOn}
          data-sound-toggle=""
          data-sound-control=""
          onClick={toggleSound}
        >
          Sound{" "}
          <span className="menu-sound-state">
            {soundOn ? "on" : userMuted ? "off" : "tap"}
          </span>
        </button>
      </div>
    </div>
  );
}
