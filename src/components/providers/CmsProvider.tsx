"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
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
  const [loaded, setLoaded] = useState(false);

  const refreshCms = useCallback(async () => {
    try {
      const res = await fetch("/api/cms", { cache: "no-store" });
      if (!res.ok) return;
      const data = (await res.json()) as CmsData;
      setCms(data);
    } catch {
      // keep defaults if backend is unreachable
    } finally {
      setLoaded(true);
    }
  }, []);

  useEffect(() => {
    void refreshCms();
  }, [refreshCms]);

  // Immediately refresh open tabs whenever admin saves or clears the CMS cache
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === CMS_UPDATE_STORAGE_KEY) {
        void refreshCms();
      }
    };
    window.addEventListener("storage", onStorage);

    let channel: BroadcastChannel | null = null;
    if (typeof BroadcastChannel !== "undefined") {
      channel = new BroadcastChannel(CMS_UPDATE_CHANNEL);
      channel.onmessage = () => {
        void refreshCms();
      };
    }

    return () => {
      window.removeEventListener("storage", onStorage);
      channel?.close();
    };
  }, [refreshCms]);

  return (
    <CmsContext.Provider value={{ cms, loaded, refreshCms }}>
      {children}
    </CmsContext.Provider>
  );
}
