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
import {
  CLIENTS_HEADER,
  CLIENT_SECTORS,
  type ClientEntry,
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
  const width = card?.offsetWidth || 272;
  const height = card?.offsetHeight || 204;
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
    client: ClientEntry,
    sector: ClientSector,
    x: number,
    y: number,
    mode: "mouse" | "focus" | "touch"
  ) => {
    const key = `${sector.id}:${client.name}`;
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
        image: client.image,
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
    client: ClientEntry,
    sector: ClientSector,
    e: MouseEvent<HTMLButtonElement>
  ) => {
    if (Date.now() - lastTouchTimeRef.current < 600) return;
    openForCoords(client, sector, e.clientX, e.clientY, "mouse");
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
    client: ClientEntry,
    sector: ClientSector,
    e: FocusEvent<HTMLButtonElement>
  ) => {
    if (!e.currentTarget.matches(":focus-visible")) return;
    const { x, y } = getArrowCoords(e.currentTarget);
    openForCoords(client, sector, x, y, "focus");
  };

  const handleTouchStart = () => {
    lastTouchTimeRef.current = Date.now();
  };

  const handleClick = (
    client: ClientEntry,
    sector: ClientSector,
    e: MouseEvent<HTMLButtonElement>
  ) => {
    const isCoarse = window.matchMedia("(hover: none)").matches;
    if (!isCoarse) return;
    const key = `${sector.id}:${client.name}`;
    if (preview.open && preview.item?.key === key) {
      closePreview();
      return;
    }
    const { x, y } = getArrowCoords(e.currentTarget);
    openForCoords(client, sector, x, y, "touch");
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

        <div
          className={styles.grid}
          onMouseLeave={() => {
            if (inputModeRef.current === "mouse") closePreview();
          }}
        >
          {CLIENT_SECTORS.map((sector, index) => (
            <article
              key={sector.id}
              className={`${styles.group} rv`}
              style={{ "--rvd": `${(index % 2) * 0.08}s` } as CSSProperties}
            >
              <div className={styles.groupHead}>
                <div className={styles.groupTitleWrap}>
                  <span className={`${styles.num} label`}>{sector.number}</span>
                  <h3 className={`${styles.sector} label`}>{sector.title}</h3>
                </div>
                <span className={`${styles.count} label`} aria-hidden="true">
                  {String(sector.clients.length).padStart(2, "0")}
                </span>
              </div>

              <ul className={styles.list}>
                {sector.clients.map((client) => {
                  const key = `${sector.id}:${client.name}`;
                  const isActive = activeKey === key;

                  return (
                    <li key={client.name} className={styles.item}>
                      <button
                        type="button"
                        className={`${styles.row} ${
                          isActive ? styles.rowActive : ""
                        }`}
                        onTouchStart={handleTouchStart}
                        onMouseEnter={(e) => handleMouseEnter(client, sector, e)}
                        onMouseMove={handleMouseMove}
                        onMouseLeave={handleMouseLeave}
                        onFocus={(e) => handleFocus(client, sector, e)}
                        onBlur={closePreview}
                        onClick={(e) => handleClick(client, sector, e)}
                      >
                        <span className={styles.name}>{client.name}</span>
                        <span className={styles.arrow} aria-hidden="true">
                          <svg
                            width="11"
                            height="11"
                            viewBox="0 0 12 12"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              d="M2.5 9.5L9.5 2.5M9.5 2.5H4M9.5 2.5V8"
                              stroke="currentColor"
                              strokeWidth="1.25"
                              strokeLinecap="square"
                            />
                          </svg>
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </article>
          ))}
        </div>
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
