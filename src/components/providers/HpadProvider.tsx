"use client";

import { useNativeControls } from "@/components/providers/useNativeControls";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { EnquiryTab, VisitPlaceId } from "@/lib/site-data";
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

function positionPage(lenis: Lenis | null, target: HTMLElement | null, savedY?: number | null) {
  // The spacer stays in document flow even when GSAP pins a section to the screen.
  const box = target?.parentElement?.classList.contains("pin-spacer") ? target.parentElement : target;
  const margin = target ? parseFloat(getComputedStyle(target).scrollMarginTop) || 0 : 0;
  const y = savedY ?? (box ? Math.max(0, window.scrollY + box.getBoundingClientRect().top - margin) : 0);
  if (lenis) {
    lenis.resize();
    lenis.scrollTo(y, { immediate: true, force: true });
  } else if (Math.abs(window.scrollY - y) > 0.5) {
    window.scrollTo({ top: y, behavior: "instant" });
  }
}

function getScrollKey(pathname: string, search = ""): string {
  if (!search) return pathname;
  const params = new URLSearchParams(search);
  params.delete("enquire");
  params.delete("about");
  const clean = params.toString();
  return clean ? `${pathname}?${clean}` : pathname;
}

const SCROLL_STORE_KEY = "kbp-scroll-positions";

function readScrollStore(): Record<string, number> {
  try {
    const raw = sessionStorage.getItem(SCROLL_STORE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

function writeScrollStore(store: Record<string, number>) {
  try {
    sessionStorage.setItem(SCROLL_STORE_KEY, JSON.stringify(store));
  } catch {
    // Storage can be unavailable in private browsing.
  }
}

export function HpadProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const nativeControls = useNativeControls();
  const router = useRouter();
  const [menuOpen, setMenuOpenState] = useState(false);
  const [toastMsg, setToastMsg] = useState("");
  const [toastVisible, setToastVisible] = useState(false);
  const [enquiry, setEnquiry] = useState<EnquiryContextState>({
    open: false,
    tab: "design",
    place: "studio",
    scope: "Site preparation & scheduling",
    about: "",
  });
  const [deptDrawer, setDeptDrawer] = useState<DeptDrawerState>({
    id: null,
    originRect: null,
  });
  const [projectTransition, setProjectTransition] =
    useState<ActiveProjectTransition | null>(null);

  const previousPath = useRef<string | null>(null);
  const previousScrollKeyRef = useRef<string | null>(null);
  const scrollStoreRef = useRef<Record<string, number>>({});
  const saveLockUntilRef = useRef<number>(0);
  const isPopNavigationRef = useRef(false);
  const lastPopBaseKeyRef = useRef<string>("");
  const lenisRef = useRef<Lenis | null>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const transitionIdRef = useRef(0);
  const transitionNavStartedRef = useRef<number>(0);
  const transitionExpandDoneRef = useRef<number>(0);
  const originCacheRef = useRef<Record<string, ProjectExpandOrigin>>({});
  const transitionFailSafeRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const useHistoryBackRef = useRef(false);
  const pendingRestoreScrollRef = useRef<number | null>(null);
  const stateRef = useRef({ menuOpen: false, enquiryOpen: false, deptOpen: false });
  stateRef.current = {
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
    if (s.menuOpen || s.enquiryOpen || s.deptOpen) {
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
      else if (!stateRef.current.enquiryOpen && !stateRef.current.deptOpen) {
        lenisRef.current.start();
      }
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
        (tab === "turnkey" ? "Full Turnkey Package" : "Site preparation & scheduling");
      if (stateRef.current.menuOpen) setMenuOpen(false);
      stateRef.current.enquiryOpen = true;
      setEnquiry({ open: true, tab, place, scope: resolvedScope, about });
      document.documentElement.classList.add("sheet-open");
      const url = new URL(location.href);
      if (!url.searchParams.has("enquire")) {
        url.searchParams.set("enquire", tab);
        if (about) url.searchParams.set("about", about);
        window.history.pushState({ kbpEnquiry: true }, "", url.href);
      }
      if (lenisRef.current) lenisRef.current.stop();
    },
    [setMenuOpen]
  );

  const closeEnquiry = useCallback(() => {
    stateRef.current.enquiryOpen = false;
    setEnquiry((prev) => ({ ...prev, open: false }));
    document.documentElement.classList.remove("sheet-open");
    if (window.history.state?.kbpEnquiry) {
      window.history.back();
    } else {
      const url = new URL(location.href);
      url.searchParams.delete("enquire");
      url.searchParams.delete("about");
      window.history.replaceState(null, "", url.href);
    }
    if (lenisRef.current && !stateRef.current.menuOpen && !stateRef.current.deptOpen) {
      lenisRef.current.start();
    }
  }, []);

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
    if (lenisRef.current && !stateRef.current.menuOpen && !stateRef.current.enquiryOpen) {
      lenisRef.current.start();
    }
  }, []);

  const scrollToTarget = useCallback(
    (selectorOrEl: string | HTMLElement | null) => {
      if (stateRef.current.menuOpen) setMenuOpen(false);
      const hash = typeof selectorOrEl === "string" && selectorOrEl.startsWith("#") ? selectorOrEl : null;
      const target = hash
        ? document.getElementById(hash.slice(1))
        : typeof selectorOrEl === "string" ? document.querySelector<HTMLElement>(selectorOrEl) : selectorOrEl;
      if (!target) {
        if (hash) router.push(hash === "#top" ? "/" : `/${hash}`, { scroll: false });
        return;
      }
      if (hash && location.hash !== hash) history.pushState(null, "", hash);
      positionPage(lenisRef.current, target);
      if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
    },
    [router, setMenuOpen]
  );

  const scrollToTop = useCallback(
    (stayOnPage = false) => {
      if (stateRef.current.menuOpen) setMenuOpen(false);
      if (!stayOnPage && pathname !== "/") {
        router.push("/");
        return;
      }
      if (location.hash) history.replaceState(null, "", location.pathname + location.search);
      positionPage(lenisRef.current, null);
    },
    [pathname, router, setMenuOpen]
  );

  const navigateToProject = useCallback(
    (meta: ProjectTransitionMeta, sourceEl?: HTMLElement | null) => {
      const targetHref = meta.href || `/projects/${meta.slug}`;
      if (stateRef.current.menuOpen) setMenuOpen(false);
      if (stateRef.current.enquiryOpen) closeEnquiry();
      if (stateRef.current.deptOpen) closeDeptDrawer();

      if (pathname === targetHref) {
        scrollToTop();
        return;
      }

      router.prefetch(targetHref);

      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const isMobile = window.matchMedia("(max-width: 767px), (pointer: coarse)").matches;
      if (reduce || isMobile) {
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
    [closeDeptDrawer, closeEnquiry, pathname, router, scrollToTop, setMenuOpen]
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
    if (!s.menuOpen && !s.enquiryOpen && !s.deptOpen) {
      lenisRef.current?.start();
    }
    const restoreY = pendingRestoreScrollRef.current;
    if (restoreY !== null) {
      pendingRestoreScrollRef.current = null;
      if (lenisRef.current) {
        lenisRef.current.scrollTo(restoreY, { immediate: true, force: true });
      }
      window.scrollTo(0, restoreY);
    }
    requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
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

  useLayoutEffect(() => {
    const prevPath = previousPath.current;
    const fromDetail = prevPath?.startsWith("/projects/");
    const fromService = prevPath?.startsWith("/services/");
    const returning = useHistoryBackRef.current || isPopNavigationRef.current;
    const isHistoryTraversal = isPopNavigationRef.current || useHistoryBackRef.current;
    useHistoryBackRef.current = false;
    isPopNavigationRef.current = false;
    previousPath.current = pathname;

    const currentKey = getScrollKey(pathname, window.location.search);
    previousScrollKeyRef.current = currentKey;
    lastPopBaseKeyRef.current = currentKey;

    const state = stateRef.current;
    if (!state.menuOpen && !state.enquiryOpen && !state.deptOpen) {
      lenisRef.current?.start();
    }

    // Load persisted positions lazily on first mount/navigation.
    if (Object.keys(scrollStoreRef.current).length === 0) {
      scrollStoreRef.current = readScrollStore();
    }

    // 1. Explicit return targets (project details or service details)
    let restoreY: number | null = null;
    if (pathname === "/" || pathname === "/projects") {
      try {
        const home = pathname === "/";
        const key = home ? "selected-projects" : "projects-archive";
        const target = sessionStorage.getItem("kbp-project-return-target");
        if (target === key && fromDetail && (!location.hash || returning)) {
          const raw = sessionStorage.getItem(`kbp-${key}-scroll`);
          if (raw !== null && Number.isFinite(Number(raw))) {
            restoreY = Math.max(0, Number(raw));
          }
        }
        sessionStorage.removeItem("kbp-project-return-target");
        sessionStorage.removeItem("kbp-selected-projects-scroll");
        sessionStorage.removeItem("kbp-projects-archive-scroll");

        if (home && fromService && restoreY === null) {
          const rawSvc = sessionStorage.getItem("kbp-services-return-y");
          if (rawSvc !== null && Number.isFinite(Number(rawSvc))) {
            restoreY = Math.max(0, Number(rawSvc));
          }
        }
        if (home) {
          sessionStorage.removeItem("kbp-services-return-y");
        }
      } catch {
        // Storage can be unavailable in private browsing.
      }
    }

    // 2. General browser Back / Forward scroll restoration for every route
    if (restoreY === null && isHistoryTraversal) {
      const saved =
        scrollStoreRef.current[currentKey] ??
        scrollStoreRef.current[pathname];
      if (typeof saved === "number" && Number.isFinite(saved)) {
        restoreY = Math.max(0, saved);
      }
    }

    pendingRestoreScrollRef.current = restoreY;
    const hash = location.hash;
    let anchor = hash.slice(1);
    try { anchor = decodeURIComponent(anchor); } catch { /* malformed fragment */ }

    const align = () => {
      if (restoreY === null && location.hash !== hash) return;
      const el =
        restoreY === null && anchor && anchor !== "top"
          ? document.getElementById(anchor)
          : null;
      positionPage(lenisRef.current, el, restoreY);
    };

    // Keep programmatic alignment from overwriting saved scroll positions.
    saveLockUntilRef.current = performance.now() + 900;

    // Align before paint and on layout changes, only until the visitor takes control.
    const controller = new AbortController();
    const stop = () => {
      controller.abort();
      ScrollTrigger.removeEventListener("refresh", align);
      pendingRestoreScrollRef.current = null;
      saveLockUntilRef.current = 0;
    };
    for (const event of ["wheel", "touchstart", "pointerdown", "keydown", "hashchange"]) {
      window.addEventListener(event, stop, { passive: true, signal: controller.signal });
    }
    align();
    ScrollTrigger.addEventListener("refresh", align);
    window.dispatchEvent(new Event("hrun:update"));
    const frame = requestAnimationFrame(() => ScrollTrigger.refresh());
    const timeout = setTimeout(stop, 2200);
    return () => {
      stop();
      cancelAnimationFrame(frame);
      clearTimeout(timeout);
    };
  }, [pathname]);

  useEffect(() => {
    const H = document.documentElement;
    H.classList.add("js");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (reduce) H.classList.add("no-anim");

    // Read URL query for direct modal opening
    const q = new URLSearchParams(window.location.search);
    const tabParam = q.get("enquire") as EnquiryTab | null;
    if (tabParam && ["design", "visit", "turnkey"].includes(tabParam)) {
      const placeParam = (q.get("place") as VisitPlaceId) || "studio";
      const scopeParam = q.get("scope") || "Site preparation & scheduling";
      const aboutParam = q.get("about") || "";
      setTimeout(() => openEnquiry(tabParam, placeParam, scopeParam, aboutParam), 450);
    }

    // Smooth scroll: strictly on desktop fine-pointer, never on mobile or reduced-motion
    ScrollTrigger.config({ ignoreMobileResize: true });
    let tickerCb: ((t: number) => void) | null = null;
    if (fine && !reduce && !nativeControls) {
      const lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 0.95 });
      lenisRef.current = lenis;
      (window as unknown as { __lenis?: Lenis }).__lenis = lenis;
      lenis.on("scroll", ScrollTrigger.update);
      tickerCb = (t: number) => lenis.raf(t * 1000);
      gsap.ticker.add(tickerCb);
      gsap.ticker.lagSmoothing(0);
    }

    // Probe active section theme/studio
    let lastTheme = "";
    let lastStudio = "";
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
      H.classList.toggle("hd-scrolled", y > 64);
      const keep =
        !fine || y < 140 ||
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

    const persistCurrentScroll = () => {
      if (performance.now() < saveLockUntilRef.current) return;
      const key = previousScrollKeyRef.current || getScrollKey(location.pathname, location.search);
      scrollStoreRef.current[key] = window.scrollY;
      if (key !== location.pathname) {
        scrollStoreRef.current[location.pathname] = window.scrollY;
      }
      writeScrollStore(scrollStoreRef.current);
    };

    // Snapshot scroll position right before leaving on an internal route link
    const onDocumentClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest<HTMLAnchorElement>("a[href]");
      if (!anchor) return;
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      if (anchor.target && anchor.target !== "_self") return;
      let dest: URL;
      try {
        dest = new URL(anchor.href, location.href);
      } catch {
        return;
      }
      if (dest.origin !== location.origin) return;
      if (dest.pathname !== location.pathname) {
        const key = previousScrollKeyRef.current || getScrollKey(location.pathname, location.search);
        scrollStoreRef.current[key] = window.scrollY;
        scrollStoreRef.current[location.pathname] = window.scrollY;
        writeScrollStore(scrollStoreRef.current);
        saveLockUntilRef.current = performance.now() + 900;
      }
    };
    document.addEventListener("click", onDocumentClick, { capture: true });

    let rafTick = false;
    const onScroll = () => {
      if (!rafTick) {
        rafTick = true;
        requestAnimationFrame(() => {
          rafTick = false;
          probeSoon();
          tuck();
          persistCurrentScroll();
        });
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", () => {
      measure();
      probe();
    });
    probe();

    lastPopBaseKeyRef.current = getScrollKey(location.pathname, location.search);
    const onHistory = () => {
      const nextBaseKey = getScrollKey(location.pathname, location.search);
      const isRouteChange = nextBaseKey !== lastPopBaseKeyRef.current;
      lastPopBaseKeyRef.current = nextBaseKey;

      if (isRouteChange) {
        isPopNavigationRef.current = true;
        saveLockUntilRef.current = performance.now() + 900;
      }

      const tab = new URLSearchParams(location.search).get("enquire");
      if (!tab && stateRef.current.enquiryOpen) {
        stateRef.current.enquiryOpen = false;
        setEnquiry((prev) => ({ ...prev, open: false }));
        H.classList.remove("sheet-open");
        syncLenisLock();
      } else if (tab && ["design", "visit", "turnkey"].includes(tab) && !stateRef.current.enquiryOpen) {
        openEnquiry(tab as EnquiryTab);
      }
    };
    window.addEventListener("popstate", onHistory);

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

    const onHrunUpdate = () => probeSoon();
    window.addEventListener("hrun:update", onHrunUpdate);

    return () => {
      if (transitionFailSafeRef.current) {
        clearTimeout(transitionFailSafeRef.current);
        transitionFailSafeRef.current = null;
      }
      window.removeEventListener("popstate", onHistory);
      document.removeEventListener("click", onDocumentClick, { capture: true });
      ro?.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("hrun:update", onHrunUpdate);
      document.removeEventListener("keydown", onKeyDown);
      if (tickerCb) gsap.ticker.remove(tickerCb);
      lenisRef.current?.destroy();
      delete (window as Window & { __lenis?: Lenis }).__lenis;
      lenisRef.current = null;
    };
  }, [closeDeptDrawer, closeEnquiry, openEnquiry, setMenuOpen, syncLenisLock, nativeControls]);

  return (
    <HpadContext.Provider
      value={{
        menuOpen,
        setMenuOpen,
        enquiry,
        openEnquiry,
        closeEnquiry,
        deptDrawer,
        openDeptDrawer,
        closeDeptDrawer,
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
