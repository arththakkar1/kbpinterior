"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { EnquiryTab, VisitPlaceId } from "@/lib/site-data";
import { soundEngine } from "@/lib/sound-engine";

gsap.registerPlugin(ScrollTrigger);

export interface EnquiryContextState {
  open: boolean;
  tab: EnquiryTab;
  place: VisitPlaceId;
  scope: string;
  about: string;
}

export interface DeptDrawerState {
  id: string | null;
  originRect: { top: number; right: number; bottom: number; left: number } | null;
}

interface HpadContextValue {
  gated: boolean;
  entered: boolean;
  enterOxygen: (fromSoundBtn?: boolean) => void;
  menuOpen: boolean;
  setMenuOpen: (open: boolean) => void;
  enquiry: EnquiryContextState;
  openEnquiry: (
    tab?: EnquiryTab,
    place?: VisitPlaceId,
    scope?: string,
    about?: string
  ) => void;
  closeEnquiry: () => void;
  deptDrawer: DeptDrawerState;
  openDeptDrawer: (id: string, sourceEl?: HTMLElement | null) => void;
  closeDeptDrawer: () => void;
  soundOn: boolean;
  toggleSound: () => void;
  showToast: (msg: string) => void;
  scrollToTarget: (selectorOrEl: string | HTMLElement | null) => void;
  scrollToTop: () => void;
}

const HpadContext = createContext<HpadContextValue | null>(null);

export function useHpad(): HpadContextValue {
  const ctx = useContext(HpadContext);
  if (!ctx) throw new Error("useHpad must be used within HpadProvider");
  return ctx;
}

export function HpadProvider({ children }: { children: ReactNode }) {
  const [gated, setGated] = useState(true);
  const [entered, setEntered] = useState(false);
  const [menuOpen, setMenuOpenState] = useState(false);
  const [soundOn, setSoundOn] = useState(true);
  const [toastMsg, setToastMsg] = useState("");
  const [toastVisible, setToastVisible] = useState(false);
  const [enquiry, setEnquiry] = useState<EnquiryContextState>({
    open: false,
    tab: "design",
    place: "studio",
    scope: "Architecture",
    about: "",
  });
  const [deptDrawer, setDeptDrawer] = useState<DeptDrawerState>({
    id: null,
    originRect: null,
  });

  const lenisRef = useRef<Lenis | null>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const stateRef = useRef({ gated: true, menuOpen: false, enquiryOpen: false, deptOpen: false });
  stateRef.current = {
    gated,
    menuOpen,
    enquiryOpen: enquiry.open,
    deptOpen: deptDrawer.id !== null,
  };

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    setToastVisible(true);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToastVisible(false);
    }, 2200);
  }, []);

  const syncLenisLock = useCallback(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    const s = stateRef.current;
    if (s.gated || s.menuOpen || s.enquiryOpen || s.deptOpen) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, []);

  const setMenuOpen = useCallback((open: boolean) => {
    setMenuOpenState(open);
    stateRef.current.menuOpen = open;
    document.documentElement.classList.toggle("menu-open", open);
    if (lenisRef.current) {
      if (open) lenisRef.current.stop();
      else if (!stateRef.current.enquiryOpen && !stateRef.current.deptOpen && !stateRef.current.gated) {
        lenisRef.current.start();
      }
    }
  }, []);

  const enterOxygen = useCallback((fromSoundBtn = false) => {
    if (!stateRef.current.gated) return;
    stateRef.current.gated = false;
    try {
      sessionStorage.setItem("hpad-entered", "1");
    } catch {
      // ignore
    }
    setGated(false);
    setEntered(true);
    const H = document.documentElement;
    H.classList.remove("gated");
    H.classList.add("entered");
    if (lenisRef.current) lenisRef.current.start();
    if (!fromSoundBtn && soundEngine.isWanted() && !soundEngine.isRunning()) {
      soundEngine.unlock();
    }
    ScrollTrigger.refresh();
  }, []);

  const updateUrlParam = useCallback((key: string, val: string) => {
    try {
      const u = new URL(window.location.href);
      if (val) u.searchParams.set(key, val);
      else u.searchParams.delete(key);
      window.history.replaceState(window.history.state, "", u.pathname + u.search + u.hash);
    } catch {
      // ignore
    }
  }, []);

  const openEnquiry = useCallback(
    (
      tab: EnquiryTab = "design",
      place: VisitPlaceId = "studio",
      scope = "Architecture",
      about = ""
    ) => {
      if (stateRef.current.menuOpen) setMenuOpen(false);
      if (stateRef.current.gated) enterOxygen();
      stateRef.current.enquiryOpen = true;
      setEnquiry({ open: true, tab, place, scope, about });
      document.documentElement.classList.add("sheet-open");
      updateUrlParam("enquire", tab);
      updateUrlParam("about", about);
      if (lenisRef.current) lenisRef.current.stop();
    },
    [enterOxygen, setMenuOpen, updateUrlParam]
  );

  const closeEnquiry = useCallback(() => {
    stateRef.current.enquiryOpen = false;
    setEnquiry((prev) => ({ ...prev, open: false }));
    document.documentElement.classList.remove("sheet-open");
    updateUrlParam("enquire", "");
    updateUrlParam("about", "");
    if (lenisRef.current && !stateRef.current.menuOpen && !stateRef.current.deptOpen && !stateRef.current.gated) {
      lenisRef.current.start();
    }
  }, [updateUrlParam]);

  const openDeptDrawer = useCallback((id: string, sourceEl?: HTMLElement | null) => {
    const imgEl = sourceEl?.querySelector<HTMLElement>(".dch-img") || sourceEl;
    const rect = imgEl?.getBoundingClientRect();
    stateRef.current.deptOpen = true;
    document.documentElement.classList.add("dview-open");
    if (lenisRef.current) lenisRef.current.stop();
    setDeptDrawer({
      id,
      originRect: rect
        ? {
            top: rect.top,
            right: window.innerWidth - rect.right,
            bottom: window.innerHeight - rect.bottom,
            left: rect.left,
          }
        : null,
    });
  }, []);

  const closeDeptDrawer = useCallback(() => {
    stateRef.current.deptOpen = false;
    document.documentElement.classList.remove("dview-open");
    setDeptDrawer({ id: null, originRect: null });
    if (lenisRef.current && !stateRef.current.menuOpen && !stateRef.current.enquiryOpen && !stateRef.current.gated) {
      lenisRef.current.start();
    }
  }, []);

  const toggleSound = useCallback(() => {
    if (stateRef.current.gated) {
      enterOxygen(true);
    }
    soundEngine.toggle();
    setSoundOn(soundEngine.isWanted());
  }, [enterOxygen]);

  const scrollToTarget = useCallback(
    (selectorOrEl: string | HTMLElement | null) => {
      if (stateRef.current.menuOpen) setMenuOpen(false);
      if (stateRef.current.gated) enterOxygen();
      const target =
        typeof selectorOrEl === "string"
          ? document.querySelector<HTMLElement>(selectorOrEl)
          : selectorOrEl;
      if (!target) return;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (lenisRef.current) {
        lenisRef.current.scrollTo(target, { offset: 0, duration: 1.6 });
      } else {
        target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
      }
      if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
    },
    [enterOxygen, setMenuOpen]
  );

  const scrollToTop = useCallback(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { duration: 1.6 });
    } else {
      window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    }
  }, []);

  useEffect(() => {
    const H = document.documentElement;
    H.classList.add("js");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (reduce) H.classList.add("no-anim");

    // Check if gate should be skipped (hash, search param, or already entered this session)
    let skipGate = false;
    try {
      const hs = window.location.hash;
      if (
        sessionStorage.getItem("hpad-entered") === "1" ||
        (hs && hs !== "#top") ||
        /[?&]enquire=/.test(window.location.search)
      ) {
        skipGate = true;
      }
    } catch {
      // ignore
    }

    if (skipGate) {
      stateRef.current.gated = false;
      setGated(false);
      setEntered(true);
      H.classList.remove("gated");
      H.classList.add("entered");
    } else {
      H.classList.add("gated");
      window.scrollTo(0, 0);
    }

    // Read URL query for direct modal opening
    const q = new URLSearchParams(window.location.search);
    const tabParam = q.get("enquire") as EnquiryTab | null;
    if (tabParam && ["design", "visit", "turnkey"].includes(tabParam)) {
      const placeParam = (q.get("place") as VisitPlaceId) || "studio";
      const scopeParam = q.get("scope") || "Architecture";
      const aboutParam = q.get("about") || "";
      setTimeout(() => openEnquiry(tabParam, placeParam, scopeParam, aboutParam), 450);
    }

    setSoundOn(soundEngine.isWanted());
    const unsubSound = soundEngine.subscribe((on) => setSoundOn(on));
    soundEngine.loadManifest();

    // Smooth scroll: strictly on desktop fine-pointer, never on mobile or reduced-motion
    ScrollTrigger.config({ ignoreMobileResize: true });
    let tickerCb: ((t: number) => void) | null = null;
    if (fine && !reduce) {
      const lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 0.95 });
      lenisRef.current = lenis;
      (window as unknown as { __lenis?: Lenis }).__lenis = lenis;
      if (stateRef.current.gated) lenis.stop();
      lenis.on("scroll", ScrollTrigger.update);
      tickerCb = (t: number) => lenis.raf(t * 1000);
      gsap.ticker.add(tickerCb);
      gsap.ticker.lagSmoothing(0);
    }

    // Probe active section theme/studio & audio bed
    let lastTheme = "";
    let lastStudio = "";
    let lastBed = "calm";
    const probe = () => {
      const els = document.elementsFromPoint(window.innerWidth / 2, 30);
      for (const el of els) {
        if (el.closest(".hd, .menu, .toast, .sheet")) continue;
        const sec = el.closest("[data-theme]");
        if (sec && sec !== H) {
          const th = sec.getAttribute("data-theme") || "paper";
          const st = sec.getAttribute("data-studio") || "design";
          if (th !== lastTheme) {
            H.setAttribute("data-theme", th);
            lastTheme = th;
          }
          if (st !== lastStudio) {
            H.setAttribute("data-studio", st);
            lastStudio = st;
          }
          break;
        }
      }

      const midEls = document.elementsFromPoint(window.innerWidth / 2, window.innerHeight / 2);
      for (const el of midEls) {
        const bedEl = el.closest("[data-bed]");
        if (bedEl) {
          const bed = bedEl.getAttribute("data-bed") || "calm";
          if (bed !== lastBed) {
            lastBed = bed;
            soundEngine.setBed(bed);
          }
          break;
        }
      }
    };

    let maxY = Math.max(1, H.scrollHeight - window.innerHeight);
    const measure = () => {
      maxY = Math.max(1, H.scrollHeight - window.innerHeight);
    };
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(measure) : null;
    ro?.observe(document.body);

    let lastSY = window.scrollY;
    const tuck = () => {
      const y = window.scrollY;
      const down = y > lastSY + 2;
      const up = y < lastSY - 2;
      document.body.style.setProperty("--prog", Math.min(1, y / maxY).toFixed(4));
      lastSY = y;
      const keep =
        y < 140 ||
        stateRef.current.menuOpen ||
        stateRef.current.enquiryOpen ||
        stateRef.current.deptOpen;
      if (keep || up) H.classList.remove("hd-hide");
      else if (down) H.classList.add("hd-hide");
    };

    let probeT = 0;
    let probeAt = 0;
    const probeSoon = () => {
      if (probeT) return;
      probeT = window.setTimeout(() => {
        probeT = 0;
        probeAt = performance.now();
        probe();
      }, Math.max(0, 120 - (performance.now() - probeAt)));
    };

    let rafTick = false;
    const onScroll = () => {
      if (!rafTick) {
        rafTick = true;
        requestAnimationFrame(() => {
          rafTick = false;
          probeSoon();
          tuck();
        });
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", () => {
      measure();
      probe();
    });
    probe();

    // Observe .rv elements and also reveal any entering/passed viewport on scroll
    const rvEls = Array.from(document.querySelectorAll<HTMLElement>(".rv"));
    const rvSet = new Set(rvEls);
    const checkRv = () => {
      const vh = window.innerHeight;
      rvSet.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top < vh * 0.96 && r.bottom > -40) {
          el.classList.add("is-rv");
          rvSet.delete(el);
        }
      });
    };

    const rvIO = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const target = entry.target as HTMLElement;
          target.classList.add("is-rv");
          rvSet.delete(target);
          rvIO.unobserve(target);
        });
      },
      { rootMargin: "0px 0px -6% 0px" }
    );
    rvEls.forEach((el) => rvIO.observe(el));
    requestAnimationFrame(checkRv);

    const onScrollWithRv = () => {
      onScroll();
      checkRv();
    };
    window.removeEventListener("scroll", onScroll);
    window.addEventListener("scroll", onScrollWithRv, { passive: true });

    // Escape handler
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (stateRef.current.enquiryOpen) {
        closeEnquiry();
        e.preventDefault();
      } else if (stateRef.current.deptOpen) {
        closeDeptDrawer();
        e.preventDefault();
      } else if (stateRef.current.menuOpen) {
        setMenuOpen(false);
        e.preventDefault();
      }
    };
    document.addEventListener("keydown", onKeyDown);

    // Unlock audio on first valid user gesture outside the gate
    const onFirstGesture = (e: Event) => {
      if (e.type === "pointerdown" && (e as PointerEvent).pointerType !== "mouse") return;
      if (e.type === "pointerup" && (e as PointerEvent).pointerType === "mouse") return;
      const target = e.target as HTMLElement | null;
      if (target?.closest(".hd-sound, [data-sound-toggle]")) return;
      if (stateRef.current.gated && !target?.closest(".enter-go, .skip, .hero-down")) return;
      if (soundEngine.isWanted() && !soundEngine.isRunning()) {
        soundEngine.unlock();
      }
    };
    ["pointerdown", "pointerup", "keydown", "touchend"].forEach((ev) =>
      document.addEventListener(ev, onFirstGesture, { passive: true, capture: true })
    );

    const onHrunUpdate = () => probeSoon();
    window.addEventListener("hrun:update", onHrunUpdate);

    return () => {
      unsubSound();
      ro?.disconnect();
      rvIO.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("scroll", onScrollWithRv);
      window.removeEventListener("hrun:update", onHrunUpdate);
      document.removeEventListener("keydown", onKeyDown);
      ["pointerdown", "pointerup", "keydown", "touchend"].forEach((ev) =>
        document.removeEventListener(ev, onFirstGesture, { capture: true })
      );
      if (tickerCb) gsap.ticker.remove(tickerCb);
      lenisRef.current?.destroy();
      lenisRef.current = null;
    };
  }, [closeDeptDrawer, closeEnquiry, openEnquiry, setMenuOpen, syncLenisLock]);

  return (
    <HpadContext.Provider
      value={{
        gated,
        entered,
        enterOxygen,
        menuOpen,
        setMenuOpen,
        enquiry,
        openEnquiry,
        closeEnquiry,
        deptDrawer,
        openDeptDrawer,
        closeDeptDrawer,
        soundOn,
        toggleSound,
        showToast,
        scrollToTarget,
        scrollToTop,
      }}
    >
      {children}
      <div
        className={`toast ${toastVisible ? "is-on" : ""}`}
        role="status"
        aria-live="polite"
        hidden={!toastVisible && !toastMsg}
      >
        {toastMsg}
      </div>
    </HpadContext.Provider>
  );
}
