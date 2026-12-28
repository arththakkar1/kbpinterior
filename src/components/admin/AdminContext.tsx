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
import {
  CMS_DEFAULTS,
  type CmsData,
  type CmsSectionKey,
} from "@/lib/cms-defaults";
import {
  CMS_UPDATE_CHANNEL,
  CMS_UPDATE_STORAGE_KEY,
} from "@/components/providers/CmsProvider";

function broadcastCmsUpdate() {
  try {
    window.localStorage.setItem(CMS_UPDATE_STORAGE_KEY, String(Date.now()));
  } catch {
    // Ignore storage errors
  }
  try {
    if (typeof BroadcastChannel !== "undefined") {
      const ch = new BroadcastChannel(CMS_UPDATE_CHANNEL);
      ch.postMessage({ updatedAt: Date.now() });
      ch.close();
    }
  } catch {
    // Ignore BroadcastChannel errors
  }
}

export type AdminTheme = "dark" | "light";

interface AdminContextValue {
  authenticated: boolean | null;
  sections: CmsData;
  dirtyKeys: Set<CmsSectionKey>;
  saving: boolean;
  clearingCache: boolean;
  toast: { msg: string; error?: boolean } | null;
  theme: AdminTheme;
  newInquiriesCount: number;
  setNewInquiriesCount: (count: number) => void;
  toggleTheme: () => void;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  updateKey: <K extends CmsSectionKey>(key: K, next: CmsData[K]) => void;
  updateMany: (
    updater: (prev: CmsData) => Partial<CmsData>
  ) => void;
  saveKeys: (keys: CmsSectionKey[]) => Promise<void>;
  resetKeys: (keys: CmsSectionKey[]) => void;
  clearCache: () => Promise<void>;
  notify: (msg: string, error?: boolean) => void;
}

const AdminContext = createContext<AdminContextValue | null>(null);

export function useAdmin(): AdminContextValue {
  const ctx = useContext(AdminContext);
  if (!ctx) {
    throw new Error("useAdmin must be used within AdminProvider");
  }
  return ctx;
}

export function AdminProvider({ children }: { children: ReactNode }) {
  const [authenticated, setAuthenticated] = useState<boolean | null>(null);
  const [sections, setSections] = useState<CmsData>(CMS_DEFAULTS);
  const sectionsRef = useRef<CmsData>(CMS_DEFAULTS);
  const [dirtyKeys, setDirtyKeys] = useState<Set<CmsSectionKey>>(new Set());
  const [saving, setSaving] = useState(false);
  const [clearingCache, setClearingCache] = useState(false);
  const [toast, setToast] = useState<{ msg: string; error?: boolean } | null>(
    null
  );
  const [theme, setTheme] = useState<AdminTheme>("dark");
  const [newInquiriesCount, setNewInquiriesCount] = useState(0);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("kbp_admin_theme");
      if (saved === "light" || saved === "dark") {
        setTheme(saved);
      }
    } catch {
      // Ignore storage errors (private browsing, etc.)
    }
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next: AdminTheme = prev === "dark" ? "light" : "dark";
      try {
        window.localStorage.setItem("kbp_admin_theme", next);
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  }, []);

  const notify = useCallback((msg: string, error = false) => {
    setToast({ msg, error });
    setTimeout(() => {
      setToast((curr) => (curr?.msg === msg ? null : curr));
    }, 3200);
  }, []);

  const loadContent = useCallback(async () => {
    try {
      const res = await fetch("/api/admin/content", { cache: "no-store" });
      if (res.status === 401) {
        setAuthenticated(false);
        return;
      }
      const json = (await res.json()) as {
        authenticated: boolean;
        sections: CmsData;
      };
      setAuthenticated(true);
      const loaded = json.sections || CMS_DEFAULTS;
      sectionsRef.current = loaded;
      setSections(loaded);
      setDirtyKeys(new Set());
      fetch("/api/admin/inquiries?status=new", { cache: "no-store" })
        .then((r) => (r.ok ? r.json() : null))
        .then((data: { items?: unknown[] } | null) => {
          if (data?.items) setNewInquiriesCount(data.items.length);
        })
        .catch(() => {});
    } catch {
      setAuthenticated(false);
    }
  }, []);

  useEffect(() => {
    void loadContent();
  }, [loadContent]);

  const login = useCallback(
    async (email: string, password: string) => {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const json = (await res.json()) as { error?: string };
      if (!res.ok) throw new Error(json.error || "Invalid credentials");
      await loadContent();
    },
    [loadContent]
  );

  const logout = useCallback(async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    setAuthenticated(false);
    setDirtyKeys(new Set());
    setNewInquiriesCount(0);
  }, []);

  const updateKey = useCallback(
    <K extends CmsSectionKey>(key: K, next: CmsData[K]) => {
      const updated = { ...sectionsRef.current, [key]: next };
      sectionsRef.current = updated;
      setSections(updated);
      setDirtyKeys((prev) => {
        const s = new Set(prev);
        s.add(key);
        return s;
      });
    },
    []
  );

  const updateMany = useCallback(
    (updater: (prev: CmsData) => Partial<CmsData>) => {
      const patch = updater(sectionsRef.current);
      const keys = Object.keys(patch) as CmsSectionKey[];
      if (keys.length === 0) return;
      const updated = { ...sectionsRef.current, ...patch };
      sectionsRef.current = updated;
      setSections(updated);
      setDirtyKeys((prev) => {
        const s = new Set(prev);
        keys.forEach((k) => s.add(k));
        return s;
      });
    },
    []
  );

  const saveKeys = useCallback(
    async (keys: CmsSectionKey[]) => {
      if (keys.length === 0) return;
      const effectiveKeys = [...keys];
      if (
        effectiveKeys.includes("projects") &&
        dirtyKeys.has("home_selected_projects") &&
        !effectiveKeys.includes("home_selected_projects")
      ) {
        effectiveKeys.push("home_selected_projects");
      }
      setSaving(true);
      try {
        for (const k of effectiveKeys) {
          const res = await fetch("/api/admin/content", {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ key: k, data: sections[k] }),
          });
          if (!res.ok) {
            const j = (await res.json()) as { error?: string };
            throw new Error(j.error || `Failed to save ${k}`);
          }
        }
        setDirtyKeys((prev) => {
          const s = new Set(prev);
          effectiveKeys.forEach((k) => s.delete(k));
          return s;
        });
        broadcastCmsUpdate();
        notify("Changes saved & cache refreshed everywhere");
      } catch (err) {
        notify(err instanceof Error ? err.message : "Save failed", true);
      } finally {
        setSaving(false);
      }
    },
    [sections, dirtyKeys, notify]
  );

  const resetKeys = useCallback(
    (keys: CmsSectionKey[]) => {
      if (keys.length === 0) return;
      if (
        !window.confirm(
          "Reset this section to built-in defaults? Click Save Changes to publish."
        )
      ) {
        return;
      }
      const next = { ...sectionsRef.current } as Record<string, unknown>;
      for (const k of keys) {
        next[k] = CMS_DEFAULTS[k];
      }
      sectionsRef.current = next as unknown as CmsData;
      setSections(sectionsRef.current);
      setDirtyKeys((prev) => {
        const s = new Set(prev);
        keys.forEach((k) => s.add(k));
        return s;
      });
      notify("Defaults loaded — click Save Changes to publish & refresh cache");
    },
    [notify]
  );

  const clearCache = useCallback(async () => {
    setClearingCache(true);
    try {
      const res = await fetch("/api/admin/revalidate", { method: "POST" });
      if (!res.ok) {
        const j = (await res.json()) as { error?: string };
        throw new Error(j.error || "Failed to refresh live cache");
      }
      broadcastCmsUpdate();
      notify("Cache cleared — fresh data live everywhere");
    } catch (err) {
      notify(err instanceof Error ? err.message : "Cache clear failed", true);
    } finally {
      setClearingCache(false);
    }
  }, [notify]);

  return (
    <AdminContext.Provider
      value={{
        authenticated,
        sections,
        dirtyKeys,
        saving,
        clearingCache,
        toast,
        theme,
        newInquiriesCount,
        setNewInquiriesCount,
        toggleTheme,
        login,
        logout,
        updateKey,
        updateMany,
        saveKeys,
        resetKeys,
        clearCache,
        notify,
      }}
    >
      {children}
    </AdminContext.Provider>
  );
}
