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
import { usePathname, useRouter } from "next/navigation";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { EnquiryTab, VisitPlaceId } from "@/lib/site-data";
import { soundEngine } from "@/lib/sound-engine";
import {
  ProjectTransitionOverlay,
  type ActiveProjectTransition,
  type ProjectExpandOrigin,
} from "@/components/navigation/ProjectTransitionOverlay";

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

export interface ProjectTransitionMeta {
  slug: string;
  title: string;
  code: string;
  subtitle?: string;
  coverImage: string;
  href?: string;
  direction?: "forward" | "back";
  useHistoryBack?: boolean;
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
  scrollToTop: (stayOnPage?: boolean) => void;
  navigateToProject: (
    meta: ProjectTransitionMeta,
    sourceEl?: HTMLElement | null
  ) => void;
  isProjectTransitioning: boolean;
}

const HpadContext = createContext<HpadContextValue | null>(null);

export function useHpad(): HpadContextValue {
  const ctx = useContext(HpadContext);
  if (!ctx) throw new Error("useHpad must be used within HpadProvider");
  return ctx;
}

export function HpadProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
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
    scope: "Space Planning & Design",
    about: "",
  });
  const [deptDrawer, setDeptDrawer] = useState<DeptDrawerState>({
    id: null,
    originRect: null,
  });
  const [projectTransition, setProjectTransition] =
    useState<ActiveProjectTransition | null>(null);

  const lenisRef = useRef<Lenis | null>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const transitionIdRef = useRef(0);
  const transitionNavStartedRef = useRef<number>(0);
  const transitionExpandDoneRef = useRef<number>(0);
  const originCacheRef = useRef<Record<string, ProjectExpandOrigin>>({});
  const transitionFailSafeRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const useHistoryBackRef = useRef(false);
  const pendingRestoreScrollRef = useRef<number | null>(null);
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
    const restoreY = pendingRestoreScrollRef.current;
    if (restoreY !== null) {
      pendingRestoreScrollRef.current = null;
      if (lenisRef.current) {
        lenisRef.current.scrollTo(restoreY, { immediate: true, force: true });
      }
      window.scrollTo(0, restoreY);
      ScrollTrigger.refresh();
    }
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
      scope?: string,
      about = ""
    ) => {
      const resolvedScope =
        scope ??
        (tab === "turnkey" ? "Full Turnkey Package" : "Space Planning & Design");
      if (stateRef.current.menuOpen) setMenuOpen(false);
      if (stateRef.current.gated) enterOxygen();
      stateRef.current.enquiryOpen = true;
      setEnquiry({ open: true, tab, place, scope: resolvedScope, about });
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
      if (typeof selectorOrEl === "string" && selectorOrEl.startsWith("#")) {
        const el = document.querySelector<HTMLElement>(selectorOrEl);
        if (!el) {
          router.push(selectorOrEl === "#top" ? "/" : `/${selectorOrEl}`);
          return;
        }
      }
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
    [enterOxygen, router, setMenuOpen]
  );

  const scrollToTop = useCallback(
    (stayOnPage = false) => {
      if (stateRef.current.menuOpen) setMenuOpen(false);
      if (!stayOnPage && pathname !== "/") {
        router.push("/");
        return;
      }
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { duration: 1.4 });
      } else {
        window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
      }
    },
    [pathname, router, setMenuOpen]
  );

  const navigateToProject = useCallback(
    (meta: ProjectTransitionMeta, sourceEl?: HTMLElement | null) => {
      const targetHref = meta.href || `/projects/${meta.slug}`;
      if (stateRef.current.menuOpen) setMenuOpen(false);
      if (stateRef.current.enquiryOpen) closeEnquiry();
      if (stateRef.current.deptOpen) closeDeptDrawer();
      if (stateRef.current.gated) enterOxygen();

      if (pathname === targetHref) {
        scrollToTop();
        return;
      }

      soundEngine.play("click", { vol: 0.42 });
      router.prefetch(targetHref);

      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce) {
        if (meta.useHistoryBack && window.history.length > 1) {
          router.back();
        } else {
          router.push(targetHref, { scroll: false });
        }
        return;
      }

      let origin: ProjectExpandOrigin | null = null;
      if (meta.direction !== "back" && sourceEl) {
        const imgEl = sourceEl.querySelector<HTMLElement>("img") ?? sourceEl;
        const rect = imgEl.getBoundingClientRect();
        if (rect.width > 24 && rect.height > 24) {
          origin = {
            top: rect.top,
            right: window.innerWidth - rect.right,
            bottom: window.innerHeight - rect.bottom,
            left: rect.left,
          };
          originCacheRef.current[meta.slug] = origin;
        }
      } else if (meta.direction === "back" && meta.slug) {
        origin = originCacheRef.current[meta.slug] ?? null;
      }

      const id = ++transitionIdRef.current;
      transitionNavStartedRef.current = 0;
      transitionExpandDoneRef.current = 0;
      if (transitionFailSafeRef.current) {
        clearTimeout(transitionFailSafeRef.current);
      }
      transitionFailSafeRef.current = setTimeout(() => {
        setProjectTransition((curr) => (curr && curr.id === id ? null : curr));
      }, 2800);

      lenisRef.current?.stop();
      useHistoryBackRef.current = Boolean(meta.useHistoryBack);
      setProjectTransition({
        id,
        href: targetHref,
        slug: meta.slug,
        title: meta.title,
        code: meta.code,
        subtitle: meta.subtitle,
        coverImage: meta.coverImage,
        direction: meta.direction ?? "forward",
        useHistoryBack: meta.useHistoryBack,
        fromPathname: pathname,
        phase: "entering",
        origin,
      });
    },
    [closeDeptDrawer, closeEnquiry, enterOxygen, pathname, router, scrollToTop, setMenuOpen]
  );

  const handleTransitionStartNavigate = useCallback(
    (href: string, id: number) => {
      if (transitionIdRef.current !== id) return;
      if (transitionNavStartedRef.current === id) return;
      transitionNavStartedRef.current = id;
      if (useHistoryBackRef.current && window.history.length > 1) {
        router.back();
      } else {
        router.push(href, { scroll: false });
      }
    },
    [router]
  );

  const handleTransitionExpandReady = useCallback(
    (id: number) => {
      if (transitionIdRef.current !== id) return;
      transitionExpandDoneRef.current = id;
      setProjectTransition((curr) => {
        if (!curr || curr.id !== id || curr.phase !== "entering") return curr;
        const arrived = curr.useHistoryBack
          ? window.location.pathname !== curr.fromPathname
          : window.location.pathname === curr.href;
        if (arrived) {
          return { ...curr, phase: "exiting" };
        }
        return curr;
      });
    },
    []
  );

  const handleTransitionFinish = useCallback((id: number) => {
    if (transitionFailSafeRef.current) {
      clearTimeout(transitionFailSafeRef.current);
      transitionFailSafeRef.current = null;
    }
    setProjectTransition((curr) => (curr && curr.id === id ? null : curr));
    const s = stateRef.current;
    if (!s.menuOpen && !s.enquiryOpen && !s.deptOpen && !s.gated) {
      lenisRef.current?.start();
    }
    ScrollTrigger.refresh();
    const restoreY = pendingRestoreScrollRef.current;
    if (restoreY !== null) {
      pendingRestoreScrollRef.current = null;
      if (lenisRef.current) {
        lenisRef.current.scrollTo(restoreY, { immediate: true, force: true });
      }
      window.scrollTo(0, restoreY);
      ScrollTrigger.refresh();
    }
  }, []);

  useEffect(() => {
    if (!projectTransition || projectTransition.phase !== "entering") return;
    const arrived = projectTransition.useHistoryBack
      ? pathname !== projectTransition.fromPathname
      : pathname === projectTransition.href;
    if (!arrived) return;
    if (transitionExpandDoneRef.current !== projectTransition.id) return;

    let raf2 = 0;
    const raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => {
        setProjectTransition((curr) =>
          curr && curr.id === projectTransition.id && curr.phase === "entering"
            ? { ...curr, phase: "exiting" }
            : curr
        );
      });
    });

    return () => {
      cancelAnimationFrame(raf1);
      if (raf2) cancelAnimationFrame(raf2);
    };
  }, [pathname, projectTransition]);

  useEffect(() => {
    if (pathname !== "/" && stateRef.current.gated) {
      enterOxygen();
    }
    if (lenisRef.current) {
      if (
        !stateRef.current.gated &&
        !stateRef.current.menuOpen &&
        !stateRef.current.enquiryOpen &&
        !stateRef.current.deptOpen
      ) {
        lenisRef.current.start();
      }
    }
    let restoredScroll = false;
    try {
      const target = sessionStorage.getItem("kbp-project-return-target");
      if (pathname === "/" && target === "selected-projects") {
        const rawY = sessionStorage.getItem("kbp-selected-projects-scroll");
        sessionStorage.removeItem("kbp-project-return-target");
        sessionStorage.removeItem("kbp-selected-projects-scroll");
        const savedY = rawY ? Number(rawY) : NaN;
        if (Number.isFinite(savedY) && savedY >= 0) {
          pendingRestoreScrollRef.current = savedY;
        }
      } else if (pathname === "/projects" && target === "projects-archive") {
        const rawY = sessionStorage.getItem("kbp-projects-archive-scroll");
        sessionStorage.removeItem("kbp-project-return-target");
        sessionStorage.removeItem("kbp-projects-archive-scroll");
        const savedY = rawY ? Number(rawY) : NaN;
        if (Number.isFinite(savedY) && savedY >= 0) {
          pendingRestoreScrollRef.current = savedY;
        }
      } else if (pathname === "/" || pathname === "/projects") {
        pendingRestoreScrollRef.current = null;
      }
    } catch {
      // ignore
    }

    const activeRestoreY = pendingRestoreScrollRef.current;
    let restoreTimer: ReturnType<typeof setTimeout> | null = null;
    let clearFallbackTimer: ReturnType<typeof setTimeout> | null = null;
    if ((pathname === "/" || pathname === "/projects") && activeRestoreY !== null) {
      restoredScroll = true;
      const applyScroll = () => {
        ScrollTrigger.refresh();
        if (lenisRef.current) {
          lenisRef.current.scrollTo(activeRestoreY, { immediate: true, force: true });
        }
        window.scrollTo(0, activeRestoreY);
        ScrollTrigger.update();
      };
      requestAnimationFrame(applyScroll);
      restoreTimer = setTimeout(applyScroll, 160);
      clearFallbackTimer = setTimeout(() => {
        pendingRestoreScrollRef.current = null;
      }, 2200);
    }
    let hashTimer1: ReturnType<typeof setTimeout> | null = null;
    let hashTimer2: ReturnType<typeof setTimeout> | null = null;
    if (!restoredScroll) {
      const targetHash = window.location.hash;
      window.scrollTo(0, 0);
      if (targetHash && targetHash !== "#top") {
        const jumpToHash = () => {
          ScrollTrigger.refresh();
          const el = document.querySelector<HTMLElement>(targetHash);
          if (!el) return;
          if (lenisRef.current) {
            lenisRef.current.scrollTo(el, { offset: 0, duration: 1.2 });
          } else {
            const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
          }
        };
        hashTimer1 = setTimeout(jumpToHash, 180);
        hashTimer2 = setTimeout(jumpToHash, 450);
      }
    }
    window.dispatchEvent(new Event("hrun:update"));
    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => {
      cancelAnimationFrame(id);
      if (restoreTimer) clearTimeout(restoreTimer);
      if (clearFallbackTimer) clearTimeout(clearFallbackTimer);
      if (hashTimer1) clearTimeout(hashTimer1);
      if (hashTimer2) clearTimeout(hashTimer2);
    };
  }, [pathname, enterOxygen]);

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
        window.location.pathname !== "/" ||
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
      const scopeParam = q.get("scope") || "Space Planning & Design";
      const aboutParam = q.get("about") || "";
      setTimeout(() => openEnquiry(tabParam, placeParam, scopeParam, aboutParam), 450);
    }

    setSoundOn(soundEngine.isWanted());
    const unsubSound = soundEngine.subscribe((on) => setSoundOn(on));
    soundEngine.loadManifest();
    if (soundEngine.isWanted()) {
      soundEngine.unlock();
    }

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
      if (transitionFailSafeRef.current) {
        clearTimeout(transitionFailSafeRef.current);
        transitionFailSafeRef.current = null;
      }
      unsubSound();
      ro?.disconnect();
      window.removeEventListener("scroll", onScroll);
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
        navigateToProject,
        isProjectTransitioning: projectTransition?.phase === "entering",
      }}
    >
      {children}
      <ProjectTransitionOverlay
        transition={projectTransition}
        onStartNavigate={handleTransitionStartNavigate}
        onExpandReady={handleTransitionExpandReady}
        onFinishTransition={handleTransitionFinish}
      />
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
