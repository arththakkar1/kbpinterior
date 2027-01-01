"use client";

import type { Conflict } from "./DraftConflict";
import { rollbackPlan, type PreviousVersion, type RollbackHistory } from "@/lib/cms-rollback";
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
  saveKeys: (keys: CmsSectionKey[], opts?: { successMsg?: string; throwOnError?: boolean }) => Promise<void>;
  saveDirtyKeys: (opts?: { successMsg?: string; throwOnError?: boolean }) => Promise<void>;
  history: RollbackHistory;
  conflicts: Conflict[];
  resolveConflict: (key: CmsSectionKey, data: CmsData[CmsSectionKey]) => void;
  rollbackKeys: (keys: CmsSectionKey[]) => void;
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
  const dirtyKeysRef = useRef<Set<CmsSectionKey>>(new Set());
  const savedRef = useRef<CmsData | null>(null);
  const [history, setHistory] = useState<RollbackHistory>({});
  const revisions = useRef<Partial<Record<CmsSectionKey, string>>>({});
  const storageKey = useRef("");
  const [conflicts, setConflicts] = useState<Conflict[]>([]);
  const savingRef = useRef(false);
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

  // Tab-scoped drafts survive refresh without crossing admin sessions.
  const persist = useCallback(() => {
    if (!storageKey.current || !savedRef.current) return;
    try {
      if (!dirtyKeysRef.current.size) {
        sessionStorage.removeItem(storageKey.current);
        return;
      }
      const drafts = Array.from(dirtyKeysRef.current, key => ({
        key, revision: revisions.current[key], data: sectionsRef.current[key],
        base: conflicts.find(item => item.key === key)?.base ?? savedRef.current?.[key],
        unresolved: conflicts.some(item => item.key === key),
      }));
      sessionStorage.setItem(storageKey.current, JSON.stringify(drafts));
    } catch {
      notify("Draft storage unavailable. Save before leaving this tab.", true);
    }
  }, [conflicts, notify]);

  useEffect(() => {
    if (!authenticated) return;
    const timer = window.setTimeout(persist, dirtyKeys.size ? 250 : 0);
    const warn = (e: BeforeUnloadEvent) => {
      if (!dirtyKeysRef.current.size) return;
      persist();
      e.preventDefault();
      e.returnValue = true;
    };
    const onHidden = () => { if (document.hidden) persist(); };
    window.addEventListener("beforeunload", warn);
    window.addEventListener("pagehide", persist);
    document.addEventListener("visibilitychange", onHidden);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("beforeunload", warn);
      window.removeEventListener("pagehide", persist);
      document.removeEventListener("visibilitychange", onHidden);
    };
  }, [authenticated, sections, dirtyKeys, persist]);

  const loadContent = useCallback(async () => {
    try {
      const res = await fetch(`${APP_API}/admin/content`, { cache: "no-store" });
      if (res.status === 401) {
        setAuthenticated(false);
        return;
      }
      const json = (await res.json()) as {
        authenticated: boolean;
        sections: CmsData;
        history?: RollbackHistory;
        draftScope: string;
        revisions: Record<CmsSectionKey, string>;
      };
      if (!res.ok || !json.authenticated || !json.sections) throw new Error("Unable to load saved content");
      const loaded = json.sections;
      savedRef.current = loaded;
      setHistory(json.history ?? {});
      revisions.current = json.revisions;
      storageKey.current = "kbp-admin-drafts:" + json.draftScope;
      const restored = { ...loaded };
      const dirty = new Set<CmsSectionKey>();
      const pending: Conflict[] = [];
      try {
        const drafts = JSON.parse(sessionStorage.getItem(storageKey.current) || "[]");
        for (const draft of drafts) {
          const key = draft.key as CmsSectionKey;
          if (!Object.hasOwn(loaded, key) || draft.data == null || draft.base == null ||
              JSON.stringify(draft.data) === JSON.stringify(loaded[key])) continue;
          if (draft.unresolved || draft.revision !== json.revisions[key]) {
            pending.push({ key, saved: loaded[key], base: draft.base });
          }
          Object.assign(restored, { [key]: draft.data });
          dirty.add(key);
        }
      } catch {
        notify("Could not restore this tab’s drafts.", true);
      }
      setConflicts(pending);
      sectionsRef.current = restored;
      setSections(restored);
      dirtyKeysRef.current = dirty;
      setDirtyKeys(dirty);
      setAuthenticated(true);
      if (dirty.size) notify("Recovered this tab’s unsaved edits. Review them before saving.");
      fetch(`${APP_API}/admin/inquiries?status=new`, { cache: "no-store" })
        .then((r) => (r.ok ? r.json() : null))
        .then((data: { items?: unknown[] } | null) => {
          if (data?.items) setNewInquiriesCount(data.items.length);
        })
        .catch(() => {});
    } catch {
      setAuthenticated(false);
    }
  }, [notify]);

  useEffect(() => {
    void loadContent();
  }, [loadContent]);

  const login = useCallback(
    async (email: string, password: string) => {
      const res = await fetch(`${APP_API}/admin/login`, {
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
    if (dirtyKeysRef.current.size && !window.confirm("Sign out and discard all unsaved drafts in this tab?")) return;
    await fetch(`${APP_API}/admin/logout`, { method: "POST" });
    setAuthenticated(false);
    try { sessionStorage.removeItem(storageKey.current); } catch { /* Storage disabled */ }
    storageKey.current = "";
    setConflicts([]);
    savedRef.current = null;
    setHistory({});
    dirtyKeysRef.current = new Set();
    setDirtyKeys(new Set());
    setNewInquiriesCount(0);
  }, []);

  const updateKey = useCallback(
    <K extends CmsSectionKey>(key: K, next: CmsData[K]) => {
      const updated = { ...sectionsRef.current, [key]: next };
      sectionsRef.current = updated;
      setSections(updated);
      const nextDirty = new Set(dirtyKeysRef.current);
      nextDirty.add(key);
      dirtyKeysRef.current = nextDirty;
      setDirtyKeys(nextDirty);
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
      const nextDirty = new Set(dirtyKeysRef.current);
      keys.forEach((k) => nextDirty.add(k));
      dirtyKeysRef.current = nextDirty;
      setDirtyKeys(nextDirty);
    },
    []
  );

  const saveKeys = useCallback(
    async (
      keys: CmsSectionKey[],
      opts?: { successMsg?: string; throwOnError?: boolean }
    ) => {
      if (keys.length === 0) return;
      if (savingRef.current || !savedRef.current) {
        if (opts?.throwOnError) throw new Error("Cannot save while another save is in progress");
        return;
      }
      const effectiveKeys = [...new Set(keys)].filter(key => dirtyKeysRef.current.has(key));
      if (!effectiveKeys.length) return;
      if (
        effectiveKeys.includes("projects") &&
        dirtyKeysRef.current.has("home_selected_projects") &&
        !effectiveKeys.includes("home_selected_projects")
      ) {
        effectiveKeys.push("home_selected_projects");
      }
      if (conflicts.some(item => effectiveKeys.includes(item.key))) {
        const message = "Review the conflicting edits before saving.";
        notify(message, true);
        if (opts?.throwOnError) throw new Error(message);
        return;
      }
      const batch = crypto.randomUUID();
      const submitted = sectionsRef.current;
      savingRef.current = true;
      setSaving(true);
      let changed = false;
      try {
        for (const k of effectiveKeys) {
          const res = await fetch(`${APP_API}/admin/content`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ key: k, data: submitted[k], batch, revision: revisions.current[k] }),
          });
          if (!res.ok) {
            const j = await res.json();
            if (res.status === 409 && j.conflict && savedRef.current) {
              const base = savedRef.current[k];
              savedRef.current = { ...savedRef.current, [k]: j.current };
              revisions.current[k] = j.revision;
              setHistory(prev => ({ ...prev, [k]: j.previous ?? undefined }));
              setConflicts(prev => [...prev, { key: k, saved: j.current, base }]);
              window.scrollTo({ top: 0 });
            }
            throw new Error(j.error || `Failed to save ${k}`);
          }
          const result = await res.json() as { previous: PreviousVersion | null; revision: string };
          revisions.current[k] = result.revision;
          const previous = result.previous;
          setHistory(current => {
            const next = { ...current };
            if (previous) next[k] = previous;
            else delete next[k];
            return next;
          });
          savedRef.current = { ...savedRef.current, [k]: submitted[k] };
          changed = true;
          // An edit made while the request was pending still needs to be saved.
          if (sectionsRef.current[k] === submitted[k]) {
            const nextDirty = new Set(dirtyKeysRef.current);
            nextDirty.delete(k);
            dirtyKeysRef.current = nextDirty;
            setDirtyKeys(nextDirty);
          }
        }
        notify(opts?.successMsg || "Changes saved & cache refreshed everywhere");
      } catch (err) {
        const msg = err instanceof Error ? err.message : "Save failed";
        notify(msg, true);
        if (opts?.throwOnError) throw err;
      } finally {
        if (changed) broadcastCmsUpdate();
        savingRef.current = false;
        setSaving(false);
      }
    },
    [notify, conflicts]
  );

  const saveDirtyKeys = useCallback(
    async (opts?: { successMsg?: string; throwOnError?: boolean }) => {
      const keys = Array.from(dirtyKeysRef.current);
      if (keys.length === 0) return;
      await saveKeys(keys, opts);
    },
    [saveKeys]
  );

  const rollbackKeys = useCallback(
    (keys: CmsSectionKey[]) => {
      const saved = savedRef.current;
      if (savingRef.current || !saved) return;
      const plan = rollbackPlan(keys, dirtyKeysRef.current, history);
      if (!plan) return;
      const names = plan.keys.map(key => key.replaceAll("_", " ")).join(", ");
      const prompt = plan.discard
        ? `Discard unsaved edits to ${names} and restore the last saved data?`
        : `Restore ${names} to the version before the save on ${new Date(plan.replacedAt).toLocaleString()}? Review the draft and click Save Changes to publish.`;
      if (!window.confirm(prompt)) return;
      const next = { ...sectionsRef.current };
      const dirty = new Set(dirtyKeysRef.current);
      for (const key of plan.keys) {
        const data = plan.discard ? saved[key] : history[key]?.data;
        if (data == null) return;
        Object.assign(next, { [key]: data });
        if (plan.discard) dirty.delete(key);
        else dirty.add(key);
      }
      sectionsRef.current = next;
      setSections(next);
      dirtyKeysRef.current = dirty;
      setDirtyKeys(dirty);
      setConflicts(prev => prev.filter(item => !plan.keys.includes(item.key)));
      notify(plan.discard ? "Last saved data restored" : "Previous version loaded. Save Changes to publish.");
    },
    [history, notify]
  );

  const resolveConflict = (key: CmsSectionKey, data: CmsData[CmsSectionKey]) => {
    const next = { ...sectionsRef.current, [key]: data };
    const dirty = new Set(dirtyKeysRef.current);
    if (JSON.stringify(data) === JSON.stringify(savedRef.current?.[key])) dirty.delete(key);
    else dirty.add(key);
    sectionsRef.current = next;
    dirtyKeysRef.current = dirty;
    setSections(next);
    setDirtyKeys(dirty);
    setConflicts(prev => prev.filter(item => item.key !== key));
  };

  const clearCache = useCallback(async () => {
    setClearingCache(true);
    try {
      const res = await fetch(`${APP_API}/admin/revalidate`, { method: "POST" });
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
        saveDirtyKeys,
        history,
        conflicts,
        resolveConflict,
        rollbackKeys,
        clearCache,
        notify,
      }}
    >
      {children}
    </AdminContext.Provider>
  );
}
