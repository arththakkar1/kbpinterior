"use client";

import { useEffect, useState } from "react";
import { MENU_LINKS } from "@/lib/site-data";
import { useHpad } from "@/components/providers/HpadProvider";
import { HopText } from "@/components/ui/HopText";

export function NavigationMenu() {
  const { menuOpen, setMenuOpen, openEnquiry, scrollToTarget, soundOn, toggleSound } =
    useHpad();
  const [hiddenAttr, setHiddenAttr] = useState(true);

  useEffect(() => {
    if (menuOpen) {
      setHiddenAttr(false);
    } else {
      const t = setTimeout(() => setHiddenAttr(true), 850);
      return () => clearTimeout(t);
    }
  }, [menuOpen]);

  return (
    <div className="menu" id="menu" hidden={hiddenAttr}>
      <nav className="menu-nav" aria-label="Menu">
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
                }
              }}
            >
              <HopText text={item.label} />
            </a>
          );
        })}
      </nav>

      <div className="menu-foot">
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
