"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Plus, Search, X } from "lucide-react";
import { ProjectGalleryManager } from "./ProjectGalleryManager";
import type {
  BeforeAfterPair,
  DepartmentData,
  DepartmentId,
  FeaturedProject,
  ProjectHighlightCode,
  ProjectRecord,
  ProjectSectorId,
} from "@/lib/site-data";
import type {
  HomeClientsCmsData,
  HomeStatsCmsData,
} from "@/lib/cms-defaults";
import { projectUrlError, slugifyProjectTitle } from "@/lib/slug";
import {
  AddButton,
  CollapsibleItem,
  EmptyState,
  Field,
  MediaUploadInput,
  MobileAspectSelect,
  moveItem,
  ResponsivePhotoField,
  SectionCard,
  SelectField,
  StringListEditor,
  TextArea,
} from "../ui";

const SECTOR_OPTIONS: {
  value: ProjectSectorId;
  label: string;
  code: ProjectHighlightCode;
}[] = [
  { value: "residential", label: "Residential", code: "RES" },
  { value: "commercial", label: "Commercial", code: "COM" },
  { value: "hospitality", label: "Hospitality", code: "HSP" },
  { value: "retail", label: "Retail & Showroom", code: "RTL" },
];

const PROJECT_SERVICE_OPTIONS = [
  "Full Turnkey",
  "Complete Furniture",
  "Loose Furniture",
  "Fixed Furniture",
  "Interior Fit-Out",
] as const;

function buildProjectServiceOptions(currentValue: string) {
  const base = PROJECT_SERVICE_OPTIONS.map((v) => ({ value: v, label: v }));
  const trimmed = currentValue.trim();
  if (
    trimmed &&
    !PROJECT_SERVICE_OPTIONS.some((opt) => opt === trimmed)
  ) {
    return [{ value: trimmed, label: `${trimmed} (current)` }, ...base];
  }
  return base;
}

const ICON_OPTIONS: { value: DepartmentId; label: string }[] = [
  { value: "space-planning", label: "Compass (Design & Planning)" },
  { value: "civil-structural", label: "Layers (Civil & Structural)" },
  { value: "mep", label: "Zap (MEP)" },
  { value: "carpentry-millwork", label: "Hammer (Carpentry & Workshop)" },
  { value: "surface-finishes", label: "Paintbrush (Surface Finishes)" },
  { value: "hardware-decor", label: "Wrench (Hardware)" },
  { value: "management-handover", label: "Clipboard (Management & Handover)" },
];

export function HomeStatsEditor({
  data,
  onChange,
}: {
  data: HomeStatsCmsData;
  onChange: (next: HomeStatsCmsData) => void;
}) {
  return (
    <SectionCard
      title="Home Page Stats Band"
      description="Full-bleed animated counter banner right below the hero."
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field
          label="Counter Number"
          value={data.number || ""}
          onChange={(v) => onChange({ ...data, number: v })}
          placeholder="1.4"
        />
        <Field
          label="Suffix"
          value={data.suffix || ""}
          onChange={(v) => onChange({ ...data, suffix: v })}
          placeholder="M+"
        />
      </div>
      <Field
        label="Caption Label"
        value={data.label || ""}
        onChange={(v) => onChange({ ...data, label: v })}
      />
      <ResponsivePhotoField
        label="Background Banner Image"
        desktopValue={data.image || ""}
        mobileValue={data.mobileImage || ""}
        mobileAspect={data.mobileAspect}
        onDesktopChange={(v) => onChange({ ...data, image: v })}
        onMobileChange={(v) => onChange({ ...data, mobileImage: v })}
        onMobileAspectChange={(v) => onChange({ ...data, mobileAspect: v })}
      />
      <Field
        label="Image Alt Text"
        value={data.imageAlt || ""}
        onChange={(v) => onChange({ ...data, imageAlt: v })}
      />
    </SectionCard>
  );
}

export function DepartmentsEditor({
  items,
  onChange,
}: {
  items: DepartmentData[];
  onChange: (next: DepartmentData[]) => void;
}) {
  const addDepartment = () => {
    const idx = items.length + 1;
    const num = String(idx).padStart(2, "0");
    onChange([
      ...items,
      {
        id: `dept-${Date.now()}`,
        icon: "space-planning",
        number: `${num} / ${num}`,
        name: "New Department",
        description: "",
        ctaLabel: "Explore scope",
        theme: "paper",
        paperColor: "#F4F9FD",
        bed: "dept-interior",
        image: "/images/departments/design-analysis-materials.webp",
        imageAlt: "",
        imageWidth: 1344,
        imageHeight: 756,
        enquireLabel: "Enquire about this scope",
        scopeTitle: "Deliverables",
        scopeItems: [],
        gallery: [],
      },
    ]);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-zinc-400">
          {items.length} department{items.length === 1 ? "" : "s"} in the
          horizontal scroll showcase and scope drawer.
        </p>
        <AddButton label="Add Department" onClick={addDepartment} />
      </div>

      {items.length === 0 ? (
        <EmptyState
          title="No departments yet"
          description="Add your first department to display in the Home Page scroll showcase."
          actionLabel="Add Department"
          onAction={addDepartment}
        />
      ) : (
        items.map((dept, idx) => (
          <CollapsibleItem
            key={`${dept.id}-${idx}`}
            badge={dept.number}
            title={dept.name}
            subtitle={dept.description}
            previewImage={dept.image}
            defaultOpen={idx === 0}
            onMoveUp={
              idx > 0 ? () => onChange(moveItem(items, idx, idx - 1)) : undefined
            }
            onMoveDown={
              idx < items.length - 1
                ? () => onChange(moveItem(items, idx, idx + 1))
                : undefined
            }
            onDuplicate={() => {
              const copy: DepartmentData = {
                ...dept,
                id: `dept-${Date.now()}`,
                name: `${dept.name} (Copy)`,
                gallery: [...(dept.gallery || [])],
                scopeItems: [...(dept.scopeItems || [])],
              };
              const next = [...items];
              next.splice(idx + 1, 0, copy);
              onChange(next);
            }}
            onDelete={() => onChange(items.filter((_, i) => i !== idx))}
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <Field
                label="Number Label"
                value={dept.number}
                onChange={(v) => {
                  const next = [...items];
                  next[idx] = { ...dept, number: v };
                  onChange(next);
                }}
              />
              <Field
                label="Department Name"
                value={dept.name}
                onChange={(v) => {
                  const next = [...items];
                  next[idx] = { ...dept, name: v };
                  onChange(next);
                }}
              />
              <SelectField
                label="Icon"
                value={dept.icon || (ICON_OPTIONS.some((o) => o.value === dept.id) ? dept.id : "space-planning")}
                options={ICON_OPTIONS}
                onChange={(v) => {
                  const next = [...items];
                  next[idx] = { ...dept, icon: v as DepartmentId };
                  onChange(next);
                }}
              />
              <Field
                label="Panel Tint (Hex)"
                type="color"
                value={dept.paperColor || "#F4F9FD"}
                onChange={(v) => {
                  const next = [...items];
                  next[idx] = { ...dept, paperColor: v };
                  onChange(next);
                }}
              />
            </div>

            <TextArea
              label="Description"
              value={dept.description}
              onChange={(v) => {
                const next = [...items];
                next[idx] = { ...dept, description: v };
                onChange(next);
              }}
            />

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field
                label="Button CTA Label"
                value={dept.ctaLabel}
                onChange={(v) => {
                  const next = [...items];
                  next[idx] = { ...dept, ctaLabel: v };
                  onChange(next);
                }}
              />
              <Field
                label="Drawer Enquire Button"
                value={dept.enquireLabel}
                onChange={(v) => {
                  const next = [...items];
                  next[idx] = { ...dept, enquireLabel: v };
                  onChange(next);
                }}
              />
            </div>

            <MediaUploadInput
              label="Main Department Image"
              value={dept.image}
              onChange={(v) => {
                const next = [...items];
                next[idx] = { ...dept, image: v };
                onChange(next);
              }}
            />
            <MobileAspectSelect
              value={dept.mobileAspect}
              defaultHint="Default (Original / uncropped)"
              onChange={(v) => {
                const next = [...items];
                next[idx] = { ...dept, mobileAspect: v };
                onChange(next);
              }}
            />

            <Field
              label="Image Alt Text"
              value={dept.imageAlt}
              onChange={(v) => {
                const next = [...items];
                next[idx] = { ...dept, imageAlt: v };
                onChange(next);
              }}
            />

            <div className="space-y-4 rounded-xl border border-zinc-800 bg-zinc-900/40 p-4">
              <Field
                label="Scope Drawer Section Title"
                value={dept.scopeTitle || ""}
                onChange={(v) => {
                  const next = [...items];
                  next[idx] = { ...dept, scopeTitle: v };
                  onChange(next);
                }}
              />
              <StringListEditor
                label="Scope Deliverables"
                items={dept.scopeItems || []}
                onChange={(nextItems) => {
                  const next = [...items];
                  next[idx] = { ...dept, scopeItems: nextItems };
                  onChange(next);
                }}
                placeholder="Enter deliverable item..."
              />
            </div>

            <div className="space-y-3 rounded-xl border border-zinc-800 bg-zinc-900/40 p-4">
              <div className="flex items-center justify-between">
                <label className="text-[11px] font-medium uppercase tracking-wider text-zinc-400">
                  Drawer Gallery ({(dept.gallery || []).length})
                </label>
                <AddButton
                  label="Add Photo"
                  variant="secondary"
                  onClick={() => {
                    const next = [...items];
                    next[idx] = {
                      ...dept,
                      gallery: [
                        ...(dept.gallery || []),
                        { src: "", alt: "", width: 1080, height: 720 },
                      ],
                    };
                    onChange(next);
                  }}
                />
              </div>
              {(dept.gallery || []).map((g, gi) => (
                <CollapsibleItem
                  key={gi}
                  badge={`#${gi + 1}`}
                  title={g.alt || `Gallery Photo ${gi + 1}`}
                  subtitle={g.src}
                  previewImage={g.src}
                  onMoveUp={
                    gi > 0
                      ? () => {
                          const next = [...items];
                          next[idx] = {
                            ...dept,
                            gallery: moveItem(dept.gallery, gi, gi - 1),
                          };
                          onChange(next);
                        }
                      : undefined
                  }
                  onMoveDown={
                    gi < dept.gallery.length - 1
                      ? () => {
                          const next = [...items];
                          next[idx] = {
                            ...dept,
                            gallery: moveItem(dept.gallery, gi, gi + 1),
                          };
                          onChange(next);
                        }
                      : undefined
                  }
                  onDelete={() => {
                    const next = [...items];
                    next[idx] = {
                      ...dept,
                      gallery: dept.gallery.filter((_, i) => i !== gi),
                    };
                    onChange(next);
                  }}
                >
                  <MediaUploadInput
                    label="Image URL"
                    compact
                    value={g.src}
                    onChange={(v) => {
                      const nextG = [...dept.gallery];
                      nextG[gi] = { ...g, src: v };
                      const next = [...items];
                      next[idx] = { ...dept, gallery: nextG };
                      onChange(next);
                    }}
                  />
                  <Field
                    label="Alt Caption"
                    value={g.alt}
                    onChange={(v) => {
                      const nextG = [...dept.gallery];
                      nextG[gi] = { ...g, alt: v };
                      const next = [...items];
                      next[idx] = { ...dept, gallery: nextG };
                      onChange(next);
                    }}
                  />
                </CollapsibleItem>
              ))}
            </div>
          </CollapsibleItem>
        ))
      )}
    </div>
  );
}

export function FeaturedProjectsOnlyEditor({
  selected,
  onChangeSelected,
  catalog,
}: {
  selected: FeaturedProject[];
  onChangeSelected: (next: FeaturedProject[]) => void;
  catalog: ProjectRecord[];
}) {
  const selectedSlugs = new Set(selected.map((item) => item.slug));
  const availableToAdd = catalog.filter((c) => !selectedSlugs.has(c.slug));

  const toFeatured = (p: ProjectRecord): FeaturedProject => ({
    slug: p.slug,
    name: p.title,
    code: p.code,
    href: `/projects/${p.slug}`,
    image: p.coverImage,
    mobileImage: p.coverImageMobile || "",
    mobileAspect: p.coverImageMobileAspect,
    alt: p.coverAlt || p.title,
    width: 1080,
    height: 720,
    fx: 0.5,
  });

  const addFromCatalog = (slug: string) => {
    const p = catalog.find((c) => c.slug === slug);
    if (!p || selectedSlugs.has(p.slug)) return;
    onChangeSelected([...selected, toFeatured(p)]);
  };

  return (
    <SectionCard
      title="Home Page Selected Projects Carousel"
      description="Choose featured cards strictly from your Projects Archive. Reorder with the arrows or remove any card."
    >
      <div className="flex flex-col gap-2 rounded-xl border border-zinc-800 bg-zinc-950/60 p-3.5 sm:flex-row sm:items-center">
        <label
          htmlFor="selected-project-add"
          className="shrink-0 text-[11px] font-medium uppercase tracking-wider text-zinc-400"
        >
          Add Project:
        </label>
        <select
          id="selected-project-add"
          value=""
          disabled={availableToAdd.length === 0}
          onChange={(e) => {
            if (!e.target.value) return;
            addFromCatalog(e.target.value);
          }}
          className="w-full rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-2 text-xs text-zinc-100 focus:border-zinc-500 focus:outline-none disabled:opacity-50"
        >
          <option value="">
            {catalog.length === 0
              ? "No projects in archive yet..."
              : availableToAdd.length === 0
                ? "All archive projects are already selected"
                : `Select a project to add (${availableToAdd.length} available)...`}
          </option>
          {availableToAdd.map((c) => (
            <option key={c.slug} value={c.slug}>
              {c.title} ({c.sectorLabel})
            </option>
          ))}
        </select>
      </div>

      {selected.length === 0 ? (
        <EmptyState
          title="No featured projects selected"
          description={
            catalog.length === 0
              ? "Create projects in the Archive Catalog first, then choose them here."
              : "Use the Add Project dropdown above to pick projects from your archive."
          }
        />
      ) : (
        <div className="space-y-3">
          {selected.map((item, idx) => {
            const matched = catalog.find((c) => c.slug === item.slug);
            const otherSlugs = new Set(
              selected.filter((_, i) => i !== idx).map((s) => s.slug)
            );

            return (
              <CollapsibleItem
                key={idx}
                badge={matched?.sectorLabel}
                title={matched?.title || item.name}
                subtitle={
                  matched
                    ? `${matched.sectorLabel} · /projects/${matched.slug}`
                    : `Missing from archive · /projects/${item.slug}`
                }
                previewImage={matched?.coverImage || item.image}
                onMoveUp={
                  idx > 0
                    ? () => onChangeSelected(moveItem(selected, idx, idx - 1))
                    : undefined
                }
                onMoveDown={
                  idx < selected.length - 1
                    ? () => onChangeSelected(moveItem(selected, idx, idx + 1))
                    : undefined
                }
                onDelete={() =>
                  onChangeSelected(selected.filter((_, i) => i !== idx))
                }
              >
                <div className="space-y-3">
                  <div className="space-y-1.5">
                    <label className="block text-[11px] font-medium uppercase tracking-wider text-zinc-400">
                      Project (from Archive only)
                    </label>
                    <select
                      value={matched ? matched.slug : ""}
                      onChange={(e) => {
                        const p = catalog.find((c) => c.slug === e.target.value);
                        if (!p) return;
                        const next = [...selected];
                        next[idx] = { ...toFeatured(p), fx: item.fx ?? 0.5 };
                        onChangeSelected(next);
                      }}
                      className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm text-zinc-100 focus:border-zinc-500 focus:outline-none"
                    >
                      {!matched ? (
                        <option value="" disabled>
                          Select a project from archive...
                        </option>
                      ) : null}
                      {catalog.map((c) => (
                        <option
                          key={c.slug}
                          value={c.slug}
                          disabled={otherSlugs.has(c.slug)}
                        >
                          {c.title} ({c.sectorLabel})
                          {otherSlugs.has(c.slug) ? " — already selected" : ""}
                        </option>
                      ))}
                    </select>
                  </div>

                  {matched ? (
                    <div className="flex flex-wrap items-center gap-4 rounded-lg border border-zinc-800/80 bg-zinc-950/50 p-3 text-xs text-zinc-300">
                      <img
                        src={matched.coverImage}
                        alt={matched.coverAlt || matched.title}
                        className="h-16 w-24 rounded-md border border-zinc-800 object-cover"
                      />
                      <div className="min-w-0 flex-1 space-y-0.5">
                        <p className="font-medium text-zinc-100">
                          {matched.title}
                        </p>
                        <p className="font-mono text-[11px] text-zinc-400">
                          {matched.sectorLabel} · {matched.location}
                        </p>
                        <p className="text-[11px] text-zinc-500">
                          Cover photo, title, and link sync automatically from
                          the Projects Archive.
                        </p>
                      </div>
                    </div>
                  ) : null}
                </div>
              </CollapsibleItem>
            );
          })}
        </div>
      )}
    </SectionCard>
  );
}

function ProjectUrlEditor({ project, catalog, apply }: {
  project: ProjectRecord;
  catalog: ProjectRecord[];
  apply: (next: ProjectRecord) => void;
}) {
  const [draft, setDraft] = useState<string | null>(null);
  const next = {
    ...project,
    slug: draft ?? project.slug,
    previousSlugs: [...(project.previousSlugs ?? []), project.slug],
  };
  const error = draft === null || draft === project.slug ? "" :
    projectUrlError(catalog.map(p => p === project ? next : p));
  return (
    <div className="min-w-0 space-y-2 text-xs">
      <p className="break-all font-mono">/projects/{project.slug}</p>
      {draft === null ? (
        <button type="button" className="underline" onClick={() => setDraft(project.slug)}>Edit project URL</button>
      ) : (
        <>
          <Field label="Project URL slug" value={draft} onChange={setDraft}
            hint="Existing links will redirect after saving. The previous address stays reserved." />
          <button type="button" className="underline" onClick={() => setDraft(slugifyProjectTitle(project.title))}>
            Suggest from title
          </button>
          {error && <p role="alert" className="text-red-400">{error}</p>}
          <div className="flex gap-4">
            <button type="button" className="disabled:opacity-40" disabled={!!error || draft === project.slug}
              onClick={() => apply(next)}>Apply URL change</button>
            <button type="button" onClick={() => setDraft(null)}>Cancel</button>
          </div>
        </>
      )}
    </div>
  );
}

export function ProjectsCatalogEditor({
  catalog,
  onChangeCatalog,
  onRenameProject,
}: {
  catalog: ProjectRecord[];
  onChangeCatalog: (next: ProjectRecord[]) => void;
  onRenameProject?: (oldSlug: string, updated: ProjectRecord) => void;
}) {
  const latestCatalogRef = useRef(catalog);
  const [searchQuery, setSearchQuery] = useState("");
  const [openSlug, setOpenSlug] = useState<string | null>(null);

  useEffect(() => {
    latestCatalogRef.current = catalog;
  }, [catalog]);

  const commitCatalog = (next: ProjectRecord[]) => {
    latestCatalogRef.current = next;
    onChangeCatalog(next);
  };

  useEffect(() => {
    const focusProject = (slug: string) => {
      if (!slug) return;
      setSearchQuery("");
      setOpenSlug(slug);
      requestAnimationFrame(() => {
        const el = document.getElementById(`admin-project-${slug}`);
        el?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    };

    const params = new URLSearchParams(window.location.search);
    const initialSlug = params.get("project");
    if (initialSlug) {
      focusProject(initialSlug);
    }

    const onOpenEvent = (e: Event) => {
      const slug = (e as CustomEvent<{ slug?: string }>).detail?.slug;
      if (slug) focusProject(slug);
    };
    window.addEventListener("kbp-admin:open-project", onOpenEvent);
    return () => window.removeEventListener("kbp-admin:open-project", onOpenEvent);
  }, []);

  const addProject = () => {
    const newSlug = `project-${Date.now()}`;
    commitCatalog([
      {
        slug: newSlug,
        code: "",
        title: "New Project",
        sectorId: "residential",
        sectorCode: "RES",
        sectorLabel: "Residential",
        location: "Ahmedabad",
        area: "",
        showScope: false,
        year: "2026",
        delivery: "Full Turnkey",
        showDelivery: false,
        coverImage: "",
        coverAlt: "",
        aspect: "wide",
        summary: "",
        brief: "",
        disciplines: ["Design Analysis & Planning"],
        gallery: [],
      },
      ...latestCatalogRef.current,
    ]);
    setSearchQuery("");
    setOpenSlug(newSlug);
  };

  const queryWords = useMemo(
    () =>
      searchQuery
        .trim()
        .toLowerCase()
        .split(/\s+/)
        .filter(Boolean),
    [searchQuery]
  );

  const filteredEntries = useMemo(() => {
    const indexed = catalog.map((proj, origIdx) => ({ proj, origIdx }));
    if (queryWords.length === 0) return indexed;
    return indexed.filter(({ proj }) => {
      const haystack = [
        proj.title,
        proj.slug,
        proj.location,
        proj.sectorLabel,
        proj.sectorCode,
        proj.area,
        proj.floorAreaSqFt || "",
        proj.year,
        proj.delivery,
        proj.summary,
        proj.brief,
        ...(proj.disciplines || []),
        ...(proj.gallery || []).flatMap((g) => [g.caption, g.alt, g.tag]),
      ]
        .join(" ")
        .toLowerCase();
      return queryWords.every((w) => haystack.includes(w));
    });
  }, [catalog, queryWords]);

  return (
    <SectionCard
      title="Full Projects Archive Catalog"
      description="Complete project list displayed on /projects and every /projects/[slug] detail page."
      action={<AddButton label="Add Project" onClick={addProject} />}
    >
      {catalog.length > 0 ? (
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="relative min-w-[220px] flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search projects by name, location, word, discipline, or photo caption…"
              className="w-full rounded-lg border border-zinc-800 bg-zinc-950 py-2 pl-9 pr-8 text-xs text-zinc-100 placeholder:text-zinc-500 focus:border-zinc-500 focus:outline-none"
            />
            {searchQuery ? (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-zinc-400 hover:text-white"
                aria-label="Clear project search"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            ) : null}
          </div>
          <span className="font-mono text-[11px] text-zinc-500">
            Showing {filteredEntries.length} of {catalog.length}
          </span>
        </div>
      ) : null}

      {catalog.length === 0 ? (
        <EmptyState
          title="No projects in archive"
          description="Add your first turnkey project."
          actionLabel="Add Project"
          onAction={addProject}
        />
      ) : filteredEntries.length === 0 ? (
        <div className="rounded-xl border border-dashed border-zinc-800 bg-zinc-950/40 px-4 py-8 text-center text-xs text-zinc-400">
          No projects match “{searchQuery}”.
        </div>
      ) : (
        <div className="space-y-3">
          {filteredEntries.map(({ proj, origIdx: idx }) => (
            <CollapsibleItem
              key={proj.slug || idx}
              itemId={`admin-project-${proj.slug}`}
              badge={proj.sectorLabel}
              title={proj.title}
              subtitle={`${proj.location} · ${proj.year} · ${(proj.gallery || []).length} photos`}
              previewImage={proj.coverImage}
              open={openSlug === proj.slug}
              onOpenChange={(next) => setOpenSlug(next ? proj.slug : null)}
              onMoveUp={
                idx > 0 && queryWords.length === 0
                  ? () => commitCatalog(moveItem(catalog, idx, idx - 1))
                  : undefined
              }
              onMoveDown={
                idx < catalog.length - 1 && queryWords.length === 0
                  ? () => commitCatalog(moveItem(catalog, idx, idx + 1))
                  : undefined
              }
              onDuplicate={() => {
                const next = [...catalog];
                next.splice(idx + 1, 0, {
                  ...proj,
                  previousSlugs: [],
                  slug: `${proj.slug}-copy-${Date.now()}`,
                  title: `${proj.title} (Copy)`,
                  disciplines: [...(proj.disciplines || [])],
                  gallery: [...(proj.gallery || [])],
                });
                commitCatalog(next);
              }}
              onDelete={() =>
                commitCatalog(catalog.filter((_, i) => i !== idx))
              }
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Field
                  label="Project Title"
                  value={proj.title}
                  onChange={(v) => {
                    const updated = { ...proj, title: v };
                    commitCatalog(catalog.map((item, i) => i === idx ? updated : item));
                    onRenameProject?.(proj.slug, updated);
                  }}
                />
                <ProjectUrlEditor project={proj} catalog={catalog} apply={(updated) => {
                  commitCatalog(catalog.map((item, i) => i === idx ? updated : item));
                  onRenameProject?.(proj.slug, updated);
                  setOpenSlug(updated.slug);
                }} />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
                <SelectField
                  label="Sector"
                  value={proj.sectorId}
                  options={SECTOR_OPTIONS.map((o) => ({
                    value: o.value,
                    label: o.label,
                  }))}
                  onChange={(v) => {
                    const meta = SECTOR_OPTIONS.find((o) => o.value === v);
                    const next = [...catalog];
                    next[idx] = {
                      ...proj,
                      sectorId: v as ProjectSectorId,
                      sectorLabel: meta?.label || proj.sectorLabel,
                      sectorCode: meta?.code || proj.sectorCode,
                    };
                    onChangeCatalog(next);
                  }}
                />
                <Field
                  label="Location"
                  value={proj.location}
                  onChange={(v) => {
                    const next = [...catalog];
                    next[idx] = { ...proj, location: v };
                    onChangeCatalog(next);
                  }}
                />
                <Field
                  label="Floor area (sq ft)"
                  type="number"
                  value={proj.floorAreaSqFt ?? ""}
                  placeholder="Optional"
                  onChange={(v) => {
                    const next = [...catalog];
                    next[idx] = { ...proj, floorAreaSqFt: v };
                    onChangeCatalog(next);
                  }}
                />
                <Field
                  label="Year"
                  value={proj.year}
                  onChange={(v) => {
                    const next = [...catalog];
                    next[idx] = { ...proj, year: v };
                    onChangeCatalog(next);
                  }}
                />
                <SelectField
                  label="Aspect Ratio"
                  value={proj.aspect}
                  options={[
                    { value: "wide", label: "Wide" },
                    { value: "tall", label: "Tall" },
                  ]}
                  onChange={(v) => {
                    const next = [...catalog];
                    next[idx] = { ...proj, aspect: v as "wide" | "tall" };
                    onChangeCatalog(next);
                  }}
                />
              </div>

              <Field label="Project scope" value={proj.area || ""}
                onChange={(area) => onChangeCatalog(catalog.map((item, i) => i === idx ? { ...proj, area } : item))} />
              <SelectField
                label="Delivery Scope"
                value={proj.delivery || "Full Turnkey"}
                options={buildProjectServiceOptions(proj.delivery || "")}
                onChange={(v) => {
                  const next = [...catalog];
                  next[idx] = { ...proj, delivery: v };
                  onChangeCatalog(next);
                }}
              />

              <div className="grid grid-cols-1 gap-3 rounded-xl border border-zinc-800/80 bg-zinc-900/40 p-3.5 sm:grid-cols-2">
                <label className="flex cursor-pointer items-center justify-between gap-3 rounded-lg border border-zinc-800 bg-zinc-950/80 px-3 py-2.5 text-xs text-zinc-200 transition hover:border-zinc-700">
                  <div>
                    <p className="font-medium text-zinc-100">Show Project scope</p>
                    <p className="text-[11px] text-zinc-500">
                      {proj.showScope === true ? "Visible on project page" : "Hidden on project page (default)"}
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    checked={proj.showScope === true}
                    onChange={(e) => {
                      const next = [...catalog];
                      next[idx] = { ...proj, showScope: e.target.checked };
                      onChangeCatalog(next);
                    }}
                    className="h-4 w-4 accent-emerald-500"
                  />
                </label>

                <label className="flex cursor-pointer items-center justify-between gap-3 rounded-lg border border-zinc-800 bg-zinc-950/80 px-3 py-2.5 text-xs text-zinc-200 transition hover:border-zinc-700">
                  <div>
                    <p className="font-medium text-zinc-100">Show Delivery</p>
                    <p className="text-[11px] text-zinc-500">
                      {proj.showDelivery === true ? "Visible on project page" : "Hidden on project page (default)"}
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    checked={proj.showDelivery === true}
                    onChange={(e) => {
                      const next = [...catalog];
                      next[idx] = { ...proj, showDelivery: e.target.checked };
                      onChangeCatalog(next);
                    }}
                    className="h-4 w-4 accent-emerald-500"
                  />
                </label>
              </div>

              <TextArea
                label="Summary"
                value={proj.summary}
                onChange={(v) => {
                  const next = [...catalog];
                  next[idx] = { ...proj, summary: v };
                  onChangeCatalog(next);
                }}
              />

              <TextArea
                label="Project Brief"
                value={proj.brief}
                onChange={(v) => {
                  const next = [...catalog];
                  next[idx] = { ...proj, brief: v };
                  onChangeCatalog(next);
                }}
              />

              <ResponsivePhotoField
                label="Cover Image"
                desktopValue={proj.coverImage}
                mobileValue={proj.coverImageMobile || ""}
                mobileAspect={proj.coverImageMobileAspect}
                onDesktopChange={(v) => {
                  const updated: ProjectRecord = { ...proj, coverImage: v };
                  const next = [...catalog];
                  next[idx] = updated;
                  onChangeCatalog(next);
                  onRenameProject?.(proj.slug, updated);
                }}
                onMobileChange={(v) => {
                  const updated: ProjectRecord = {
                    ...proj,
                    coverImageMobile: v,
                  };
                  const next = [...catalog];
                  next[idx] = updated;
                  onChangeCatalog(next);
                  onRenameProject?.(proj.slug, updated);
                }}
                onMobileAspectChange={(v) => {
                  const updated: ProjectRecord = {
                    ...proj,
                    coverImageMobileAspect: v,
                  };
                  const next = [...catalog];
                  next[idx] = updated;
                  onChangeCatalog(next);
                  onRenameProject?.(proj.slug, updated);
                }}
              />
              <Field
                label="Cover Alt Text"
                value={proj.coverAlt}
                onChange={(v) => {
                  const updated: ProjectRecord = { ...proj, coverAlt: v };
                  const next = [...catalog];
                  next[idx] = updated;
                  onChangeCatalog(next);
                  onRenameProject?.(proj.slug, updated);
                }}
              />

              <StringListEditor
                label="Disciplines"
                items={proj.disciplines || []}
                onChange={(nextD) => {
                  const next = [...catalog];
                  next[idx] = { ...proj, disciplines: nextD };
                  onChangeCatalog(next);
                }}
              />

              {/* Gallery Plates Editor — Multi-photo upload & drag-and-drop reorder */}
              <ProjectGalleryManager
                projectTitle={proj.title}
                coverImage={proj.coverImage}
                gallery={proj.gallery || []}
                onUpdateGallery={(updater, firstUploadedUrl) => {
                  const latest = [...latestCatalogRef.current];
                  const target = latest[idx];
                  if (!target) return;
                  const nextGallery = updater(target.gallery || []);
                  const updated: ProjectRecord = {
                    ...target,
                    gallery: nextGallery,
                    coverImage:
                      !target.coverImage && firstUploadedUrl
                        ? firstUploadedUrl
                        : target.coverImage,
                    coverAlt:
                      !target.coverAlt && !target.coverImage && firstUploadedUrl
                        ? `${target.title} — Photo 01`
                        : target.coverAlt,
                  };
                  latest[idx] = updated;
                  commitCatalog(latest);
                  if (updated.coverImage !== target.coverImage) {
                    onRenameProject?.(target.slug, updated);
                  }
                }}
                onSetCover={(url, alt) => {
                  const latest = [...latestCatalogRef.current];
                  const target = latest[idx];
                  if (!target) return;
                  const updated: ProjectRecord = {
                    ...target,
                    coverImage: url,
                    coverAlt: alt || target.coverAlt || target.title,
                  };
                  latest[idx] = updated;
                  commitCatalog(latest);
                  onRenameProject?.(target.slug, updated);
                }}
              />
            </CollapsibleItem>
          ))}
        </div>
      )}
    </SectionCard>
  );
}

export function SelectedProjectsEditor({
  selected,
  onChangeSelected,
  catalog,
  onChangeCatalog,
}: {
  selected: FeaturedProject[];
  onChangeSelected: (next: FeaturedProject[]) => void;
  catalog: ProjectRecord[];
  onChangeCatalog: (next: ProjectRecord[]) => void;
}) {
  return (
    <div className="space-y-8">
      <FeaturedProjectsOnlyEditor
        selected={selected}
        onChangeSelected={onChangeSelected}
        catalog={catalog}
      />
      <ProjectsCatalogEditor
        catalog={catalog}
        onChangeCatalog={onChangeCatalog}
        onRenameProject={(oldSlug, updated) => {
          if (!selected.some((item) => item.slug === oldSlug)) return;
          onChangeSelected(
            selected.map((item) =>
              item.slug === oldSlug
                ? {
                    ...item,
                    slug: updated.slug,
                    name: updated.title,
                    href: `/projects/${updated.slug}`,
                    image: updated.coverImage || item.image,
                    mobileImage: updated.coverImageMobile || "",
                    mobileAspect: updated.coverImageMobileAspect,
                    alt: updated.coverAlt || updated.title,
                  }
                : item
            )
          );
        }}
      />
    </div>
  );
}

export function BeforeAfterEditor({
  items,
  onChange,
}: {
  items: BeforeAfterPair[];
  onChange: (next: BeforeAfterPair[]) => void;
}) {
  const addPair = () =>
    onChange([
      ...items,
      {
        id: `ba-${Date.now()}`,
        beforeSrc: "",
        beforeAlt: "Before construction site view",
        afterSrc: "",
        afterAlt: "Completed handed-over view",
      },
    ]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-zinc-400">
          Used on the Home Page scroll-driven Before / After curtain. Projects
          page per-tab comparisons (All, Residential, Commercial, Hospitality,
          Retail &amp; Showroom) are managed separately in Projects Page → Before &amp; After.
        </p>
        <AddButton label="Add Comparison" onClick={addPair} />
      </div>

      {items.length === 0 ? (
        <EmptyState
          title="No Before & After studies"
          description="Add a before/after photo pair to show site transformations."
          actionLabel="Add Comparison"
          onAction={addPair}
        />
      ) : (
        items.map((pair, idx) => (
          <CollapsibleItem
            key={pair.id || idx}
            badge={String(idx + 1).padStart(2, "0")}
            title={pair.id}
            subtitle={pair.afterAlt}
            previewImage={pair.afterSrc || pair.beforeSrc}
            defaultOpen={idx === 0}
            onMoveUp={
              idx > 0 ? () => onChange(moveItem(items, idx, idx - 1)) : undefined
            }
            onMoveDown={
              idx < items.length - 1
                ? () => onChange(moveItem(items, idx, idx + 1))
                : undefined
            }
            onDuplicate={() => {
              const next = [...items];
              next.splice(idx + 1, 0, {
                ...pair,
                id: `${pair.id}-copy-${Date.now()}`,
              });
              onChange(next);
            }}
            onDelete={() => onChange(items.filter((_, i) => i !== idx))}
          >
            <Field
              label="Identifier"
              value={pair.id}
              onChange={(v) => {
                const next = [...items];
                next[idx] = { ...pair, id: v };
                onChange(next);
              }}
            />
            <MobileAspectSelect
              value={pair.mobileAspect}
              defaultHint="Default (3:4)"
              onChange={(v) => {
                const next = [...items];
                next[idx] = { ...pair, mobileAspect: v };
                onChange(next);
              }}
            />
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
              <div className="space-y-3 rounded-lg border border-zinc-800 bg-zinc-900/40 p-4">
                <MediaUploadInput
                  label="Before Image (On Site)"
                  value={pair.beforeSrc}
                  onChange={(v) => {
                    const next = [...items];
                    next[idx] = { ...pair, beforeSrc: v };
                    onChange(next);
                  }}
                />
                <Field
                  label="Before Caption / Alt"
                  value={pair.beforeAlt}
                  onChange={(v) => {
                    const next = [...items];
                    next[idx] = { ...pair, beforeAlt: v };
                    onChange(next);
                  }}
                />
              </div>
              <div className="space-y-3 rounded-lg border border-zinc-800 bg-zinc-900/40 p-4">
                <MediaUploadInput
                  label="After Image (Handed Over)"
                  value={pair.afterSrc}
                  onChange={(v) => {
                    const next = [...items];
                    next[idx] = { ...pair, afterSrc: v };
                    onChange(next);
                  }}
                />
                <Field
                  label="After Caption / Alt"
                  value={pair.afterAlt}
                  onChange={(v) => {
                    const next = [...items];
                    next[idx] = { ...pair, afterAlt: v };
                    onChange(next);
                  }}
                />
              </div>
            </div>
          </CollapsibleItem>
        ))
      )}
    </div>
  );
}

export function ClientsEditor({
  data,
  onChange,
}: {
  data: HomeClientsCmsData;
  onChange: (next: HomeClientsCmsData) => void;
}) {
  const addSector = () =>
    onChange({
      ...data,
      sectors: [
        ...(data.sectors || []),
        {
          id: `sector-${Date.now()}`,
          number: String((data.sectors?.length || 0) + 1).padStart(2, "0"),
          title: "New Sector",
          image: "",
          sectorTab: "commercial",
        },
      ],
    });

  const addLogo = () =>
    onChange({
      ...data,
      logos: [
        ...(data.logos || []),
        {
          id: `logo-${Date.now()}`,
          name: "New Client",
          src: "",
          height: 42,
        },
      ],
    });

  return (
    <div className="space-y-6">
      <SectionCard title="Section Header">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field
            label="Kicker"
            value={data.header?.kicker || ""}
            onChange={(v) =>
              onChange({ ...data, header: { ...data.header, kicker: v } })
            }
          />
          <Field
            label="Title"
            value={data.header?.title || ""}
            onChange={(v) =>
              onChange({ ...data, header: { ...data.header, title: v } })
            }
          />
        </div>
        <TextArea
          label="Subtitle"
          value={data.header?.subtitle || ""}
          onChange={(v) =>
            onChange({ ...data, header: { ...data.header, subtitle: v } })
          }
        />
      </SectionCard>

      <SectionCard
        title="Client Sector Hover Photos"
        description="Interactive sector rows on the home page Client Partnerships section."
        action={<AddButton label="Add Sector" variant="secondary" onClick={addSector} />}
      >
        {(data.sectors || []).length === 0 ? (
          <EmptyState
            title="No sectors"
            description="Add sector rows for hover previews on the Home Page."
            actionLabel="Add Sector"
            onAction={addSector}
          />
        ) : (
          <div className="space-y-3">
            {(data.sectors || []).map((sec, idx) => (
              <CollapsibleItem
                key={sec.id || idx}
                badge={sec.number}
                title={sec.title}
                subtitle={`Links to sector: ${sec.sectorTab}`}
                previewImage={sec.image}
                onMoveUp={
                  idx > 0
                    ? () =>
                        onChange({
                          ...data,
                          sectors: moveItem(data.sectors, idx, idx - 1),
                        })
                    : undefined
                }
                onMoveDown={
                  idx < data.sectors.length - 1
                    ? () =>
                        onChange({
                          ...data,
                          sectors: moveItem(data.sectors, idx, idx + 1),
                        })
                    : undefined
                }
                onDuplicate={() => {
                  const next = [...data.sectors];
                  next.splice(idx + 1, 0, {
                    ...sec,
                    id: `sector-${Date.now()}`,
                    title: `${sec.title} (Copy)`,
                  });
                  onChange({ ...data, sectors: next });
                }}
                onDelete={() =>
                  onChange({
                    ...data,
                    sectors: data.sectors.filter((_, i) => i !== idx),
                  })
                }
              >
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <Field
                    label="Number"
                    value={sec.number}
                    onChange={(v) => {
                      const next = [...data.sectors];
                      next[idx] = { ...sec, number: v };
                      onChange({ ...data, sectors: next });
                    }}
                  />
                  <Field
                    label="Title"
                    value={sec.title}
                    onChange={(v) => {
                      const next = [...data.sectors];
                      next[idx] = { ...sec, title: v };
                      onChange({ ...data, sectors: next });
                    }}
                  />
                  <SelectField
                    label="Target Filter Tab"
                    value={sec.sectorTab}
                    options={SECTOR_OPTIONS.map((o) => ({
                      value: o.value,
                      label: o.label,
                    }))}
                    onChange={(v) => {
                      const next = [...data.sectors];
                      next[idx] = { ...sec, sectorTab: v as ProjectSectorId };
                      onChange({ ...data, sectors: next });
                    }}
                  />
                </div>
                <MediaUploadInput
                  label="Hover Preview Photo"
                  value={sec.image}
                  onChange={(v) => {
                    const next = [...data.sectors];
                    next[idx] = { ...sec, image: v };
                    onChange({ ...data, sectors: next });
                  }}
                />
              </CollapsibleItem>
            ))}
          </div>
        )}
      </SectionCard>

      <SectionCard
        title="Partner & Client Logos Carousel"
        description="Logos displayed in the Infinite Logo Carousel on the About page."
        action={<AddButton label="Add Client Logo" onClick={addLogo} />}
      >
        {(data.logos || []).length === 0 ? (
          <EmptyState
            title="No client logos"
            description="Add SVG, PNG, or WEBP logos for the marquee carousel."
            actionLabel="Add Client Logo"
            onAction={addLogo}
          />
        ) : (
          <div className="space-y-3">
            {(data.logos || []).map((logo, idx) => (
              <CollapsibleItem
                key={logo.id || idx}
                title={logo.name}
                subtitle={`Height: ${logo.height || 42}px`}
                previewImage={logo.src}
                onMoveUp={
                  idx > 0
                    ? () =>
                        onChange({
                          ...data,
                          logos: moveItem(data.logos, idx, idx - 1),
                        })
                    : undefined
                }
                onMoveDown={
                  idx < data.logos.length - 1
                    ? () =>
                        onChange({
                          ...data,
                          logos: moveItem(data.logos, idx, idx + 1),
                        })
                    : undefined
                }
                onDuplicate={() => {
                  const next = [...data.logos];
                  next.splice(idx + 1, 0, {
                    ...logo,
                    id: `logo-${Date.now()}`,
                    name: `${logo.name} (Copy)`,
                  });
                  onChange({ ...data, logos: next });
                }}
                onDelete={() =>
                  onChange({
                    ...data,
                    logos: data.logos.filter((_, i) => i !== idx),
                  })
                }
              >
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <Field
                    label="Company Name"
                    value={logo.name}
                    onChange={(v) => {
                      const next = [...data.logos];
                      next[idx] = { ...logo, name: v };
                      onChange({ ...data, logos: next });
                    }}
                  />
                  <Field
                    label="Logo Height (px)"
                    type="number"
                    value={String(logo.height || 42)}
                    onChange={(v) => {
                      const next = [...data.logos];
                      next[idx] = { ...logo, height: Number(v) || 40 };
                      onChange({ ...data, logos: next });
                    }}
                  />
                </div>
                <MediaUploadInput
                  label="Logo File (SVG / PNG / WEBP)"
                  value={logo.src}
                  onChange={(v) => {
                    const next = [...data.logos];
                    next[idx] = { ...logo, src: v };
                    onChange({ ...data, logos: next });
                  }}
                />
              </CollapsibleItem>
            ))}
          </div>
        )}
      </SectionCard>
    </div>
  );
}
