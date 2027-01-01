"use client";

import { APP_API } from "@/lib/app-api";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { CMS_DEFAULTS, type CmsData } from "@/lib/cms-defaults";

export const CMS_UPDATE_CHANNEL = "kbp-cms";
export const CMS_UPDATE_STORAGE_KEY = "kbp_cms_updated_at";

interface CmsContextValue {
  cms: CmsData;
  loaded: boolean;
  refreshCms: () => Promise<void>;
}

const CmsContext = createContext<CmsContextValue>({
  cms: CMS_DEFAULTS,
  loaded: false,
  refreshCms: async () => {},
});

export function useCms(): CmsContextValue {
  return useContext(CmsContext);
}

export function CmsProvider({ children, initialCms }: { children: ReactNode; initialCms: CmsData }) {
  const [cms, setCms] = useState<CmsData>(initialCms);
  const previewModeRef = useRef(false);

  const refreshCms = useCallback(async () => {
    try {
      const res = await fetch(`${APP_API}/cms`, { cache: "no-store" });
      if (!res.ok) return;
      const data = (await res.json()) as CmsData;
      setCms(data);
    } catch {
      // Keep the server-rendered snapshot if a refresh fails.
    }
  }, []);

  // Immediately refresh open tabs whenever admin saves or clears the CMS cache,
  // and accept instant live unsaved drafts when embedded inside /admin Live Preview.
  useEffect(() => {
    const isEmbedded =
      typeof window !== "undefined" && window.parent && window.parent !== window;

    const announceReady = () => {
      window.parent.postMessage({ type: "kbp-preview-ready" }, window.location.origin);
    };
    const onMessage = (e: MessageEvent) => {
      if (!isEmbedded) return;
      if (e.origin !== window.location.origin) return;
      if (e.source !== window.parent) return;
      if (e.data?.type === "kbp-preview-ping") {
        announceReady();
        return;
      }
      if (
        e.data &&
        typeof e.data === "object" &&
        e.data.type === "kbp-cms-preview" &&
        e.data.cms &&
        typeof e.data.cms === "object"
      ) {
        previewModeRef.current = true;
        const draft = e.data.cms as CmsData;
        setCms(current => e.data.patch ? { ...current, ...draft } : draft);
      }
    };

    if (isEmbedded) {
      window.addEventListener("message", onMessage);
      announceReady();
    }

    const onStorage = (e: StorageEvent) => {
      if (previewModeRef.current) return;
      if (e.key === CMS_UPDATE_STORAGE_KEY) {
        void refreshCms();
      }
    };
    window.addEventListener("storage", onStorage);

    let channel: BroadcastChannel | null = null;
    if (typeof BroadcastChannel !== "undefined") {
      channel = new BroadcastChannel(CMS_UPDATE_CHANNEL);
      channel.onmessage = () => {
        if (previewModeRef.current) return;
        void refreshCms();
      };
    }

    return () => {
      if (isEmbedded) {
        window.removeEventListener("message", onMessage);
      }
      window.removeEventListener("storage", onStorage);
      channel?.close();
    };
  }, [refreshCms]);

  return (
    <CmsContext.Provider value={{ cms, loaded: true, refreshCms }}>
      {children}
    </CmsContext.Provider>
  );
}
