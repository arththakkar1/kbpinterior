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

export function CmsProvider({ children }: { children: ReactNode }) {
  const [cms, setCms] = useState<CmsData>(CMS_DEFAULTS);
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

  return (
    <CmsContext.Provider value={{ cms, loaded, refreshCms }}>
      {children}
    </CmsContext.Provider>
  );
}
