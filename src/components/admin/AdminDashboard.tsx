"use client";

import { useEffect, useState, type FormEvent } from "react";
import {
  BarChart3,
  Building2,
  ChefHat,
  ExternalLink,
  FolderKanban,
  Handshake,
  Image as ImageIcon,
  Layers,
  LogOut,
  Menu,
  Music,
  Phone,
  RotateCcw,
  Save,
  ShieldCheck,
  SlidersHorizontal,
  X,
} from "lucide-react";
import {
  CMS_DEFAULTS,
  type CmsData,
  type CmsSectionKey,
} from "@/lib/cms-defaults";
import {
  FooterContactEditor,
  MediaLibraryEditor,
  SongEditor,
} from "./editors/GlobalEditors";
import {
  BeforeAfterEditor,
  ClientsEditor,
  DepartmentsEditor,
  HomeStatsEditor,
  SelectedProjectsEditor,
} from "./editors/HomeEditors";
import {
  AboutPageEditor,
  ContactPageEditor,
  ProjectsPageEditor,
} from "./editors/PagesEditors";
import { ModularKitchenEditor } from "./editors/KitchenEditor";

type NavKey = CmsSectionKey | "media_library" | "projects_bundle";

interface NavItem {
  key: NavKey;
  label: string;
  group: "Global" | "Home Page" | "Pages" | "Media";
  icon: React.ComponentType<{ className?: string }>;
  savesKeys?: CmsSectionKey[];
}

const NAV_ITEMS: NavItem[] = [
  { key: "song", label: "Background Song", group: "Global", icon: Music },
  { key: "footer_contact", label: "Footer & Contact", group: "Global", icon: Phone },
  { key: "home_stats", label: "Stats Band", group: "Home Page", icon: BarChart3 },
  { key: "home_departments", label: "Departments", group: "Home Page", icon: Layers },
  {
    key: "projects_bundle",
    label: "Selected Projects & Archive",
    group: "Home Page",
    icon: FolderKanban,
    savesKeys: ["home_selected_projects", "projects"],
  },
  {
    key: "home_before_after",
    label: "Before & After",
    group: "Home Page",
    icon: SlidersHorizontal,
  },
  {
    key: "home_clients",
    label: "Client Partnerships & Logos",
    group: "Home Page",
    icon: Handshake,
  },
  { key: "about_page", label: "About Page", group: "Pages", icon: Building2 },
  { key: "projects_page", label: "Projects Page", group: "Pages", icon: FolderKanban },
  { key: "contact_page", label: "Contact Page", group: "Pages", icon: Phone },
  {
    key: "modular_kitchen_page",
    label: "Modular Kitchens",
    group: "Pages",
    icon: ChefHat,
  },
  {
    key: "media_library",
    label: "Media Library",
    group: "Media",
    icon: ImageIcon,
  },
];

export function AdminDashboard() {
  const [authenticated, setAuthenticated] = useState<boolean | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loggingIn, setLoggingIn] = useState(false);

  const [sections, setSections] = useState<CmsData>(CMS_DEFAULTS);
  const [activeKey, setActiveKey] = useState<NavKey>("song");
  const [dirtyKeys, setDirtyKeys] = useState<Set<CmsSectionKey>>(new Set());
  const [saving, setSaving] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [toast, setToast] = useState<{ msg: string; error?: boolean } | null>(
    null
  );

  const notify = (msg: string, error = false) => {
    setToast({ msg, error });
    setTimeout(() => {
      setToast((curr) => (curr?.msg === msg ? null : curr));
    }, 3200);
  };

  const loadContent = async () => {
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
      setSections(json.sections || CMS_DEFAULTS);
      setDirtyKeys(new Set());
    } catch {
      setAuthenticated(false);
    }
  };

  useEffect(() => {
    void loadContent();
  }, []);

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setLoggingIn(true);
    setLoginError("");
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const json = (await res.json()) as { error?: string };
      if (!res.ok) throw new Error(json.error || "Invalid credentials");
      setPassword("");
      await loadContent();
    } catch (err) {
      setLoginError(err instanceof Error ? err.message : "Login failed");
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    setAuthenticated(false);
    setDirtyKeys(new Set());
  };

  const updateKey = <K extends CmsSectionKey>(key: K, next: CmsData[K]) => {
    setSections((prev) => ({ ...prev, [key]: next }));
    setDirtyKeys((prev) => {
      const s = new Set(prev);
      s.add(key);
      return s;
    });
  };

  const activeNav = NAV_ITEMS.find((n) => n.key === activeKey)!;
  const activeSaveKeys: CmsSectionKey[] =
    activeNav.savesKeys ??
    (activeKey === "media_library" ? [] : [activeKey as CmsSectionKey]);

  const isCurrentDirty = activeSaveKeys.some((k) => dirtyKeys.has(k));

  const saveCurrent = async () => {
    if (activeSaveKeys.length === 0) return;
    setSaving(true);
    try {
      for (const k of activeSaveKeys) {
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
        activeSaveKeys.forEach((k) => s.delete(k));
        return s;
      });
      notify("Changes saved live to PocketBase");
    } catch (err) {
      notify(err instanceof Error ? err.message : "Save failed", true);
    } finally {
      setSaving(false);
    }
  };

  const resetCurrentToDefault = () => {
    if (activeSaveKeys.length === 0) return;
    if (
      !window.confirm(
        "Reset this section to built-in defaults? Click Save Changes to persist."
      )
    ) {
      return;
    }
    setSections((prev) => {
      const next = { ...prev } as Record<string, unknown>;
      for (const k of activeSaveKeys) {
        next[k] = CMS_DEFAULTS[k];
      }
      return next as unknown as CmsData;
    });
    setDirtyKeys((prev) => {
      const s = new Set(prev);
      activeSaveKeys.forEach((k) => s.add(k));
      return s;
    });
    notify("Defaults loaded — click Save Changes to publish");
  };

  if (authenticated === null) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-zinc-950 text-zinc-300">
        <p className="font-mono text-xs uppercase tracking-widest">
          Connecting to KBP CMS...
        </p>
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-zinc-950 p-6 text-zinc-100">
        <form
          onSubmit={handleLogin}
          className="w-full max-w-md space-y-6 rounded-2xl border border-zinc-800 bg-zinc-900/70 p-8 shadow-2xl"
        >
          <div className="flex items-start justify-between">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-400">
                KBP Interior Projects · Est. 1971
              </p>
              <h1 className="mt-1.5 text-2xl font-semibold tracking-tight">
                CMS Admin Panel
              </h1>
              <p className="mt-1 text-xs text-zinc-400">
                Sign in with your Hostinger PocketBase superuser account.
              </p>
            </div>
            <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-2.5">
              <ShieldCheck className="h-5 w-5 text-zinc-200" />
            </div>
          </div>

          <div className="space-y-4">
            <div className="space-y-1.5">
              <label
                htmlFor="admin-email"
                className="block text-[11px] font-medium uppercase tracking-wider text-zinc-400"
              >
                Superuser Email
              </label>
              <input
                id="admin-email"
                type="email"
                autoComplete="email"
                required
                placeholder="you@domain.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-zinc-500 focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="admin-password"
                className="block text-[11px] font-medium uppercase tracking-wider text-zinc-400"
              >
                Password
              </label>
              <input
                id="admin-password"
                type="password"
                autoComplete="current-password"
                required
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-zinc-500 focus:outline-none"
              />
            </div>
          </div>

          {loginError ? (
            <p className="rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs text-red-300">
              {loginError}
            </p>
          ) : null}

          <button
            type="submit"
            disabled={loggingIn}
            className="w-full rounded-lg bg-white px-4 py-2.5 text-sm font-medium text-zinc-950 transition hover:bg-zinc-200 disabled:opacity-50"
          >
            {loggingIn ? "Authenticating..." : "Sign In to Dashboard"}
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-zinc-950 text-zinc-100">
      {/* Mobile Sidebar Backdrop */}
      {sidebarOpen ? (
        <div
          className="fixed inset-0 z-40 bg-black/70 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      ) : null}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col justify-between border-r border-zinc-800/80 bg-zinc-950 p-5 transition-transform lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="min-h-0 flex-1 overflow-y-auto pr-1">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                KBP Interior
              </p>
              <h2 className="text-base font-semibold tracking-tight">
                CMS Studio
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              className="rounded-md p-1.5 text-zinc-400 hover:bg-zinc-800 lg:hidden"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <nav className="space-y-6">
            {(["Global", "Home Page", "Pages", "Media"] as const).map(
              (group) => (
                <div key={group} className="space-y-1">
                  <p className="px-2.5 pb-1 font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-500">
                    {group}
                  </p>
                  {NAV_ITEMS.filter((n) => n.group === group).map((item) => {
                    const Icon = item.icon;
                    const active = activeKey === item.key;
                    const keys =
                      item.savesKeys ??
                      (item.key === "media_library"
                        ? []
                        : [item.key as CmsSectionKey]);
                    const dirty = keys.some((k) => dirtyKeys.has(k));

                    return (
                      <button
                        key={item.key}
                        type="button"
                        onClick={() => {
                          setActiveKey(item.key);
                          setSidebarOpen(false);
                        }}
                        className={`flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-xs transition ${
                          active
                            ? "bg-white font-medium text-zinc-950"
                            : "text-zinc-300 hover:bg-zinc-900 hover:text-white"
                        }`}
                      >
                        <Icon className="h-4 w-4 shrink-0 opacity-80" />
                        <span className="truncate flex-1">{item.label}</span>
                        {dirty ? (
                          <span
                            className={`h-2 w-2 rounded-full ${
                              active ? "bg-amber-600" : "bg-amber-400"
                            }`}
                            title="Unsaved changes"
                          />
                        ) : null}
                      </button>
                    );
                  })}
                </div>
              )
            )}
          </nav>
        </div>

        <div className="mt-4 space-y-2 border-t border-zinc-800/80 pt-4">
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full items-center justify-center gap-1.5 rounded-lg border border-zinc-800 bg-zinc-900/60 px-3 py-2 text-xs text-zinc-200 hover:bg-zinc-800"
          >
            <ExternalLink className="h-3.5 w-3.5" /> View Live Site
          </a>
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs text-zinc-400 hover:bg-zinc-900 hover:text-red-400"
          >
            <LogOut className="h-3.5 w-3.5" /> Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex flex-wrap items-center justify-between gap-3 border-b border-zinc-800/80 bg-zinc-950/90 px-4 py-3.5 backdrop-blur-md sm:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="rounded-lg border border-zinc-800 p-2 text-zinc-300 hover:bg-zinc-900 lg:hidden"
            >
              <Menu className="h-4 w-4" />
            </button>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-500">
                {activeNav.group}
              </p>
              <h1 className="text-lg font-semibold tracking-tight text-white">
                {activeNav.label}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {isCurrentDirty ? (
              <span className="hidden rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-1 text-[11px] font-medium text-amber-300 sm:inline-block">
                Unsaved changes
              </span>
            ) : null}

            {activeSaveKeys.length > 0 ? (
              <>
                <button
                  type="button"
                  onClick={resetCurrentToDefault}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-800 px-3 py-2 text-xs text-zinc-300 hover:bg-zinc-900"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Reset</span>
                </button>
                <button
                  type="button"
                  onClick={() => void saveCurrent()}
                  disabled={saving}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-white px-4 py-2 text-xs font-semibold text-zinc-950 transition hover:bg-zinc-200 disabled:opacity-50"
                >
                  <Save className="h-3.5 w-3.5" />
                  {saving ? "Saving..." : "Save Changes"}
                </button>
              </>
            ) : null}
          </div>
        </header>

        <main className="mx-auto w-full max-w-5xl flex-1 p-4 sm:p-8">
          {activeKey === "song" ? (
            <SongEditor
              data={sections.song}
              onChange={(v) => updateKey("song", v)}
            />
          ) : null}

          {activeKey === "footer_contact" ? (
            <FooterContactEditor
              data={sections.footer_contact}
              onChange={(v) => updateKey("footer_contact", v)}
            />
          ) : null}

          {activeKey === "home_stats" ? (
            <HomeStatsEditor
              data={sections.home_stats}
              onChange={(v) => updateKey("home_stats", v)}
            />
          ) : null}

          {activeKey === "home_departments" ? (
            <DepartmentsEditor
              items={sections.home_departments}
              onChange={(v) => updateKey("home_departments", v)}
            />
          ) : null}

          {activeKey === "projects_bundle" ? (
            <SelectedProjectsEditor
              selected={sections.home_selected_projects}
              onChangeSelected={(v) => updateKey("home_selected_projects", v)}
              catalog={sections.projects}
              onChangeCatalog={(v) => updateKey("projects", v)}
            />
          ) : null}

          {activeKey === "home_before_after" ? (
            <BeforeAfterEditor
              items={sections.home_before_after}
              onChange={(v) => updateKey("home_before_after", v)}
            />
          ) : null}

          {activeKey === "home_clients" ? (
            <ClientsEditor
              data={sections.home_clients}
              onChange={(v) => updateKey("home_clients", v)}
            />
          ) : null}

          {activeKey === "about_page" ? (
            <AboutPageEditor
              data={sections.about_page}
              onChange={(v) => updateKey("about_page", v)}
            />
          ) : null}

          {activeKey === "projects_page" ? (
            <ProjectsPageEditor
              data={sections.projects_page}
              onChange={(v) => updateKey("projects_page", v)}
            />
          ) : null}

          {activeKey === "contact_page" ? (
            <ContactPageEditor
              data={sections.contact_page}
              onChange={(v) => updateKey("contact_page", v)}
            />
          ) : null}

          {activeKey === "modular_kitchen_page" ? (
            <ModularKitchenEditor
              data={sections.modular_kitchen_page}
              onChange={(v) => updateKey("modular_kitchen_page", v)}
            />
          ) : null}

          {activeKey === "media_library" ? (
            <MediaLibraryEditor onNotify={notify} />
          ) : null}
        </main>
      </div>

      {/* Floating Toast */}
      {toast ? (
        <div
          className={`fixed bottom-5 right-5 z-50 rounded-xl border px-4 py-2.5 text-xs font-medium shadow-2xl ${
            toast.error
              ? "border-red-500/40 bg-red-950/90 text-red-200"
              : "border-emerald-500/40 bg-emerald-950/90 text-emerald-200"
          }`}
        >
          {toast.msg}
        </div>
      ) : null}
    </div>
  );
}
