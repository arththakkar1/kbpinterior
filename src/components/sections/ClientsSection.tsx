"use client";

import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
  type FocusEvent,
  type MouseEvent,
} from "react";
import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";
import {
  CLIENT_SECTORS,
  CLIENTS_HEADER,
  type ClientSector,
} from "@/lib/site-data";
import { MaskedLines } from "@/components/ui/MaskedLines";
import { soundEngine } from "@/lib/sound-engine";
import { useRevealScope } from "@/lib/reveal";
import styles from "./ClientsSection.module.css";

const emptySubscribe = () => () => {};

function useIsClient() {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}

interface ActivePreview {
  key: string;
  image: string;
}

interface PreviewState {
  open: boolean;
  item: ActivePreview | null;
}

function positionPopupElement(
  el: HTMLDivElement,
  x: number,
  y: number,
  tiltDeg: number
) {
  const card = el.firstElementChild as HTMLElement | null;
  const width = card?.offsetWidth || 300;
  const height = card?.offsetHeight || 225;
  const margin = 16;
  const halfW = width / 2;
  const clampedX = Math.max(
    margin + halfW,
    Math.min(window.innerWidth - margin - halfW, x)
  );
  const placeBelow = y - height - 22 < 72;
  const clampedY = Math.max(
    margin,
    Math.min(window.innerHeight - margin, y)
  );

  el.dataset.place = placeBelow ? "below" : "above";
  el.style.transform = `translate3d(${clampedX.toFixed(1)}px, ${clampedY.toFixed(
    1
  )}px, 0)`;
  el.style.setProperty("--tilt", `${tiltDeg.toFixed(2)}deg`);
}

export function ClientsSection() {
  const router = useRouter();
  const isClient = useIsClient();
  const [preview, setPreview] = useState<PreviewState>({
    open: false,
    item: null,
  });

  const sectionRef = useRef<HTMLElement | null>(null);
  const popupRef = useRef<HTMLDivElement | null>(null);
  const targetRef = useRef({ x: 0, y: 0 });
  const currentRef = useRef({ x: 0, y: 0, rot: 0 });
  const rafRef = useRef<number>(0);
  const inputModeRef = useRef<"mouse" | "focus" | "touch">("mouse");
  const lastTouchTimeRef = useRef(0);
  const reducedMotionRef = useRef(false);

  useRevealScope(sectionRef);

  useEffect(() => {
    reducedMotionRef.current = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const syncRaf = () => {
    if (rafRef.current) return;

    const tick = () => {
      const el = popupRef.current;
      if (!el) {
        rafRef.current = 0;
        return;
      }

      if (reducedMotionRef.current) {
        currentRef.current.x = targetRef.current.x;
        currentRef.current.y = targetRef.current.y;
        currentRef.current.rot = 0;
        positionPopupElement(el, currentRef.current.x, currentRef.current.y, 0);
        rafRef.current = 0;
        return;
      }

      const dx = targetRef.current.x - currentRef.current.x;
      const dy = targetRef.current.y - currentRef.current.y;
      currentRef.current.x += dx * 0.22;
      currentRef.current.y += dy * 0.22;

      const targetRot = Math.max(-3.5, Math.min(3.5, dx * 0.09));
      currentRef.current.rot += (targetRot - currentRef.current.rot) * 0.18;

      positionPopupElement(
        el,
        currentRef.current.x,
        currentRef.current.y,
        currentRef.current.rot
      );

      if (
        Math.abs(dx) > 0.25 ||
        Math.abs(dy) > 0.25 ||
        Math.abs(currentRef.current.rot) > 0.04
      ) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        rafRef.current = 0;
      }
    };

    rafRef.current = requestAnimationFrame(tick);
  };

  useEffect(() => {
    if (!preview.open) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setPreview((prev) => (prev.open ? { ...prev, open: false } : prev));
      }
    };

    const onScroll = () => {
      if (inputModeRef.current !== "mouse") {
        setPreview((prev) => (prev.open ? { ...prev, open: false } : prev));
      }
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("scroll", onScroll);
    };
  }, [preview.open]);

  const openForCoords = (
    sector: ClientSector,
    x: number,
    y: number,
    mode: "mouse" | "focus" | "touch"
  ) => {
    const key = sector.id;
    const wasClosed = !preview.open;
    inputModeRef.current = mode;
    targetRef.current = { x, y };

    if (wasClosed || reducedMotionRef.current) {
      currentRef.current = { x, y, rot: 0 };
      if (popupRef.current) {
        positionPopupElement(popupRef.current, x, y, 0);
      }
    }

    if (preview.item?.key !== key || wasClosed) {
      soundEngine.play("hover", { vol: 0.18 });
    }

    setPreview({
      open: true,
      item: {
        key,
        image: sector.image,
      },
    });
    syncRaf();
  };

  const closePreview = () => {
    setPreview((prev) => (prev.open ? { ...prev, open: false } : prev));
  };

  const getArrowCoords = (btn: HTMLElement) => {
    const arrow = btn.querySelector<HTMLElement>(`.${styles.arrow}`);
    const rect = (arrow ?? btn).getBoundingClientRect();
    return {
      x: rect.left + rect.width / 2,
      y: rect.top,
    };
  };

  const handleMouseEnter = (
    sector: ClientSector,
    e: MouseEvent<HTMLButtonElement>
  ) => {
    if (Date.now() - lastTouchTimeRef.current < 600) return;
    openForCoords(sector, e.clientX, e.clientY, "mouse");
  };

  const handleMouseMove = (e: MouseEvent<HTMLButtonElement>) => {
    if (Date.now() - lastTouchTimeRef.current < 600) return;
    if (!preview.open) return;
    targetRef.current = { x: e.clientX, y: e.clientY };
    syncRaf();
  };

  const handleMouseLeave = () => {
    if (Date.now() - lastTouchTimeRef.current < 600) return;
    closePreview();
  };

  const handleFocus = (
    sector: ClientSector,
    e: FocusEvent<HTMLButtonElement>
  ) => {
    if (!e.currentTarget.matches(":focus-visible")) return;
    const { x, y } = getArrowCoords(e.currentTarget);
    openForCoords(sector, x, y, "focus");
  };

  const handleTouchStart = () => {
    lastTouchTimeRef.current = Date.now();
  };

  const handleClick = (sector: ClientSector) => {
    closePreview();
    soundEngine.play("click", { vol: 0.42 });
    try {
      sessionStorage.removeItem("kbp-project-return-target");
      sessionStorage.removeItem("kbp-projects-archive-scroll");
      sessionStorage.removeItem("kbp-projects-archive-sector");
    } catch {
      // ignore
    }
    router.push(`/projects?sector=${sector.sectorTab}#archive`);
  };

  const activeKey = preview.open ? preview.item?.key : null;

  return (
    <section
      ref={sectionRef}
      className={styles.section}
      id="clients"
      data-theme="night"
      data-studio="design"
      data-chapter="clients"
      aria-labelledby="clients-title"
    >
      <div className={`wrap ${styles.inner}`}>
        <div className={styles.head}>
          <p className={`label ${styles.kicker} rv`}>{CLIENTS_HEADER.kicker}</p>
          <MaskedLines text={CLIENTS_HEADER.title} className={`h2 ${styles.title}`} />
          <div className={styles.rule} aria-hidden="true" />
          <p className={`${styles.lead} rv`}>{CLIENTS_HEADER.subtitle}</p>
        </div>

        <ul
          className={styles.ledger}
          onMouseLeave={() => {
            if (inputModeRef.current === "mouse") closePreview();
          }}
        >
          {CLIENT_SECTORS.map((sector, index) => {
            const isActive = activeKey === sector.id;

            return (
              <li
                key={sector.id}
                className={`${styles.item} rv`}
                style={{ "--rvd": `${index * 0.06}s` } as CSSProperties}
              >
                <button
                  type="button"
                  className={`${styles.row} ${isActive ? styles.rowActive : ""}`}
                  onTouchStart={handleTouchStart}
                  onMouseEnter={(e) => handleMouseEnter(sector, e)}
                  onMouseMove={handleMouseMove}
                  onMouseLeave={handleMouseLeave}
                  onFocus={(e) => handleFocus(sector, e)}
                  onBlur={closePreview}
                  onClick={() => handleClick(sector)}
                >
                  <span className={styles.rowLeft}>
                    <span className={styles.num}>{sector.number}</span>
                    <span className={styles.sector}>{sector.title}</span>
                  </span>

                  <span className={styles.arrow} aria-hidden="true">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 12 12"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M2.5 9.5L9.5 2.5M9.5 2.5H4M9.5 2.5V8"
                        stroke="currentColor"
                        strokeWidth="1.05"
                        strokeLinecap="square"
                      />
                    </svg>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {isClient &&
        createPortal(
          <div
            ref={popupRef}
            className={`${styles.popup} ${
              preview.open ? styles.popupOpen : ""
            }`}
            data-place="above"
            aria-hidden="true"
          >
            {preview.item && (
              <div className={styles.popupAnchor}>
                <div className={styles.popupTilt}>
                  <div className={styles.popupCard}>
                    <img
                      key={preview.item.key}
                      src={preview.item.image}
                      alt=""
                      loading="eager"
                      decoding="async"
                      className={styles.popupImg}
                    />
                  </div>
                </div>
              </div>
            )}
          </div>,
          document.body
        )}
    </section>
  );
}
