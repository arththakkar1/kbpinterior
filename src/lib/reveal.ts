"use client";

import { useEffect, type RefObject } from "react";

export function observeReveals(root: ParentNode | null): () => void {
  if (!root || typeof window === "undefined") return () => {};
  const els = Array.from(root.querySelectorAll<HTMLElement>(".rv"));
  if (!els.length) return () => {};

  const remaining = new Set(els);

  const reveal = (el: HTMLElement) => {
    el.setAttribute("data-rv", "1");
    el.classList.add("is-rv");
    remaining.delete(el);
  };

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const target = entry.target as HTMLElement;
        reveal(target);
        io.unobserve(target);
      });
    },
    { rootMargin: "0px 0px -6% 0px" }
  );

  const checkVisible = () => {
    const vh = window.innerHeight;
    remaining.forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.width === 0 && r.height === 0) return;
      if (r.top < vh * 0.96 && r.bottom > -40) {
        reveal(el);
        io.unobserve(el);
      }
    });
  };

  els.forEach((el) => io.observe(el));

  const raf = requestAnimationFrame(checkVisible);
  const onScroll = () => {
    if (!remaining.size) return;
    checkVisible();
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });

  return () => {
    cancelAnimationFrame(raf);
    io.disconnect();
    window.removeEventListener("scroll", onScroll);
    window.removeEventListener("resize", onScroll);
  };
}

export function useRevealScope(ref: RefObject<HTMLElement | null>) {
  useEffect(() => observeReveals(ref.current), [ref]);
}
