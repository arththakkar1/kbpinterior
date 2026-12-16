"use client";

import { useEffect, useRef } from "react";
import { soundEngine } from "@/lib/sound-engine";

const DARK_THEMES = new Set([
  "hero",
  "photo",
  "purple",
  "hpar",
  "mf",
  "zen",
  "mod",
  "night",
]);

function isDarkAt(target: EventTarget | null): boolean {
  const el = target as HTMLElement | null;
  if (!el?.closest) return false;
  if (el.closest(".menu")) return true;
  const themed = el.closest("[data-theme]");
  const theme = themed?.getAttribute("data-theme") || "";
  return DARK_THEMES.has(theme);
}

export function CustomCursor() {
  const curRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const dotRef = useRef<HTMLDivElement | null>(null);
  const labelRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    // Tap rings only on desktop fine-pointer devices; touch phones keep lightweight audio feedback
    const onPointerDown = (e: PointerEvent) => {
      if (fine) {
        const s = document.createElement("span");
        s.className = `tap-ring${isDarkAt(e.target) ? " on-dark" : ""}`;
        s.style.left = `${e.clientX}px`;
        s.style.top = `${e.clientY}px`;
        document.body.appendChild(s);
        setTimeout(() => s.remove(), 750);
      }

      const target = e.target as HTMLElement | null;
      if (target?.closest('a, button, [role="tab"], label')) {
        soundEngine.play("click", { vol: 0.55 });
      }
    };
    document.addEventListener("pointerdown", onPointerDown, { passive: true });

    if (!fine) {
      return () => {
        document.removeEventListener("pointerdown", onPointerDown);
      };
    }

    const H = document.documentElement;
    H.classList.add("has-cur");
    const cur = curRef.current;
    const ring = ringRef.current;
    const dot = dotRef.current;
    const label = labelRef.current;
    if (!cur || !ring || !dot || !label) return;

    let mx = -200;
    let my = -200;
    let rx = -200;
    let ry = -200;
    let mode = "-";
    let moving = 0;
    let lastHit: EventTarget | null = null;

    const setMode = (m: string, text: string, dark: boolean) => {
      if (m !== mode) {
        cur.setAttribute("data-mode", m);
        if ((m === "link" || m === "view") && mode !== m) {
          soundEngine.play("hover", { vol: 0.3 });
        }
        mode = m;
      }
      if (label.textContent !== text) label.textContent = text;
      cur.classList.toggle("on-dark", dark);
    };

    const readTarget = (t: EventTarget | null) => {
      const el = t as HTMLElement | null;
      if (!el?.closest) return;
      const dark = isDarkAt(el);
      if (el.closest("input, textarea, select")) return setMode("text", "", dark);
      const custom = el.closest("[data-cursor]");
      if (custom) return setMode("view", custom.getAttribute("data-cursor") || "", dark);
      if (el.tagName === "CANVAS" && el.style.cursor === "pointer") {
        return setMode("view", "Open", dark);
      }
      if (el.closest(".dch-img, .world-img")) return setMode("view", "Open", dark);
      if (el.closest('a, button, [role="tab"], label, summary')) {
        return setMode("link", "", dark);
      }
      if (el.closest("section[data-hero]") && H.getAttribute("data-hero") === "ready") {
        return setMode("lens", "First, a drawing", true);
      }
      setMode("", "", dark);
    };

    const loop = () => {
      rx += (mx - rx) * 0.2;
      ry += (my - ry) * 0.2;
      ring.style.transform = `translate3d(${rx.toFixed(1)}px,${ry.toFixed(1)}px,0)`;
      if (Math.abs(mx - rx) + Math.abs(my - ry) > 0.2) {
        moving = requestAnimationFrame(loop);
      } else {
        moving = 0;
      }
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      mx = e.clientX;
      my = e.clientY;
      if (!cur.classList.contains("is-on")) {
        cur.classList.add("is-on");
        rx = mx;
        ry = my;
      }
      dot.style.transform = `translate3d(${mx}px,${my}px,0)`;
      if (e.target !== lastHit || mode === "view") {
        lastHit = e.target;
        readTarget(e.target);
      }
      if (!moving) moving = requestAnimationFrame(loop);
    };

    const onMouseOut = (e: MouseEvent) => {
      if (!e.relatedTarget) cur.classList.remove("is-on");
    };
    const onCurDown = () => cur.classList.add("is-down");
    const onCurUp = () => cur.classList.remove("is-down");
    const reread = () => {
      if (cur.classList.contains("is-on")) {
        lastHit = null;
        readTarget(document.elementFromPoint(mx, my));
      }
    };

    let rereadT = 0;
    const onScroll = () => {
      if (!rereadT) {
        rereadT = window.setTimeout(() => {
          rereadT = 0;
          reread();
        }, 120);
      }
    };

    document.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("mouseout", onMouseOut);
    document.addEventListener("pointerdown", onCurDown);
    document.addEventListener("pointerup", onCurUp);
    document.addEventListener("scroll", onScroll, { passive: true, capture: true });

    // Magnetic buttons + 3D image tilt
    const cleanups: (() => void)[] = [];
    document
      .querySelectorAll<HTMLElement>(
        ".btn, .hd-link, .hd-menu, .hd-sound, .hero-down, .ft-share"
      )
      .forEach((el) => {
        const pull = el.classList.contains("btn") ? 0.22 : 0.32;
        let x = 0;
        let y = 0;
        let tx = 0;
        let ty = 0;
        let raf = 0;
        let rect: DOMRect | null = null;
        const tick = () => {
          x += (tx - x) * 0.18;
          y += (ty - y) * 0.18;
          el.style.translate = `${x.toFixed(2)}px ${y.toFixed(2)}px`;
          raf =
            Math.abs(tx - x) + Math.abs(ty - y) > 0.08
              ? requestAnimationFrame(tick)
              : 0;
        };
        const enter = () => {
          rect = el.getBoundingClientRect();
        };
        const move = (e: PointerEvent) => {
          if (!rect) rect = el.getBoundingClientRect();
          tx = (e.clientX - (rect.left + rect.width / 2)) * pull;
          ty = (e.clientY - (rect.top + rect.height / 2)) * pull * 1.3;
          if (!raf) raf = requestAnimationFrame(tick);
        };
        const leave = () => {
          tx = 0;
          ty = 0;
          rect = null;
          if (!raf) raf = requestAnimationFrame(tick);
        };
        el.addEventListener("pointerenter", enter);
        el.addEventListener("pointermove", move);
        el.addEventListener("pointerleave", leave);
        cleanups.push(() => {
          if (raf) cancelAnimationFrame(raf);
          el.removeEventListener("pointerenter", enter);
          el.removeEventListener("pointermove", move);
          el.removeEventListener("pointerleave", leave);
        });
      });

    document.querySelectorAll<HTMLElement>(".dch-img").forEach((el) => {
      let rect: DOMRect | null = null;
      const enter = () => {
        rect = el.getBoundingClientRect();
        el.classList.add("is-tilt");
      };
      const move = (e: PointerEvent) => {
        if (!rect) rect = el.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width - 0.5;
        const py = (e.clientY - rect.top) / rect.height - 0.5;
        el.style.setProperty("--rx", `${(-py * 4.5).toFixed(2)}deg`);
        el.style.setProperty("--ry", `${(px * 5.5).toFixed(2)}deg`);
        el.style.setProperty("--gx", `${((px + 0.5) * 100).toFixed(1)}%`);
        el.style.setProperty("--gy", `${((py + 0.5) * 100).toFixed(1)}%`);
      };
      const leave = () => {
        rect = null;
        el.classList.remove("is-tilt");
        el.style.setProperty("--rx", "0deg");
        el.style.setProperty("--ry", "0deg");
      };
      el.addEventListener("pointerenter", enter);
      el.addEventListener("pointermove", move);
      el.addEventListener("pointerleave", leave);
      cleanups.push(() => {
        el.removeEventListener("pointerenter", enter);
        el.removeEventListener("pointermove", move);
        el.removeEventListener("pointerleave", leave);
      });
    });

    return () => {
      H.classList.remove("has-cur");
      if (moving) cancelAnimationFrame(moving);
      if (rereadT) clearTimeout(rereadT);
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("mouseout", onMouseOut);
      document.removeEventListener("pointerdown", onCurDown);
      document.removeEventListener("pointerup", onCurUp);
      document.removeEventListener("scroll", onScroll, { capture: true });
      cleanups.forEach((fn) => fn());
    };
  }, []);

  return (
    <div ref={curRef} className="cur" aria-hidden="true">
      <div ref={ringRef} className="cur-ring">
        <i className="cur-ring-in" />
        <span ref={labelRef} className="cur-label" />
      </div>
      <div ref={dotRef} className="cur-dot" />
    </div>
  );
}
