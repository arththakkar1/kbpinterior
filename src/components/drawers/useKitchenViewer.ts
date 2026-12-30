import { useEffect, useRef, type TouchEvent } from "react";

export function useKitchenViewer(open: boolean, previous: () => void, next: () => void) {
  const dialog = useRef<HTMLDivElement>(null);
  const start = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const node = dialog.current;
    if (!open || !node) return;
    const opener = document.activeElement;
    const overflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    node.querySelector("button")?.focus({ preventScroll: true });
    const trap = (event: KeyboardEvent) => {
      if (event.key !== "Tab") return;
      const buttons = node.querySelectorAll<HTMLButtonElement>("button:not(:disabled)");
      const first = buttons[0];
      const last = buttons[buttons.length - 1];
      if (!first) return;
      if (!node.contains(document.activeElement) ||
          document.activeElement === (event.shiftKey ? first : last)) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
      }
    };
    document.addEventListener("keydown", trap);
    return () => {
      document.removeEventListener("keydown", trap);
      document.documentElement.style.overflow = overflow;
      if (opener instanceof HTMLElement) opener.focus({ preventScroll: true });
    };
  }, [open]);

  const swipe = {
    onTouchStart(event: TouchEvent) {
      const touch = event.touches[0];
      start.current = event.touches.length === 1 ? { x: touch.clientX, y: touch.clientY } : null;
    },
    onTouchCancel() { start.current = null; },
    onTouchEnd(event: TouchEvent) {
      const origin = start.current;
      start.current = null;
      if (!origin || event.touches.length) return;
      const point = event.changedTouches[0];
      const dx = point.clientX - origin.x;
      if (Math.abs(dx) > Math.max(48, Math.abs(point.clientY - origin.y) * 1.5)) {
        if (dx < 0) next();
        else previous();
      }
    },
  };
  return { dialog, swipe };
}
