"use client";

import { Plus, X } from "lucide-react";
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
import {
  CollapsibleItem,
  Field,
  MediaUploadInput,
  moveItem,
  SectionCard,
  SelectField,
  StringListEditor,
  TextArea,
} from "../ui";

const SECTOR_OPTIONS: { value: ProjectSectorId; label: string; code: ProjectHighlightCode }[] = [
  { value: "residential", label: "Residential", code: "RES" },
  { value: "commercial", label: "Commercial", code: "COM" },
  { value: "hospitality", label: "Hospitality", code: "HSP" },
  { value: "retail", label: "Retail", code: "RTL" },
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
      <MediaUploadInput
        label="Background Banner Image"
        value={data.image || ""}
        onChange={(v) => onChange({ ...data, image: v })}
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
    const total = String(idx).padStart(2, "0");
    onChange([
      ...items,
      {
        id: "space-planning" as DepartmentId,
        number: `${total} / ${total}`,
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
          {items.length} departments shown in the horizontal scroll section and
          scope drawer.
        </p>
        <button
          type="button"
          onClick={addDepartment}
          className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3.5 py-2 text-xs font-medium text-zinc-950 hover:bg-zinc-200"
        >
          <Plus className="h-3.5 w-3.5" /> Add Department
        </button>
      </div>

      {items.map((dept, idx) => (
        <CollapsibleItem
          key={`${dept.id}-${idx}`}
          badge={dept.number}
          title={dept.name}
          subtitle={dept.description}
          previewImage={dept.image}
          defaultOpen={idx === 0}
          onMoveUp={idx > 0 ? () => onChange(moveItem(items, idx, idx - 1)) : undefined}
          onMoveDown={
            idx < items.length - 1
              ? () => onChange(moveItem(items, idx, idx + 1))
              : undefined
          }
          onDelete={() => onChange(items.filter((_, i) => i !== idx))}
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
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

          <Field
            label="Image Alt Text"
            value={dept.imageAlt}
            onChange={(v) => {
              const next = [...items];
              next[idx] = { ...dept, imageAlt: v };
              onChange(next);
            }}
          />

          <div className="rounded-lg border border-zinc-800 bg-zinc-900/40 p-4 space-y-4">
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

          <div className="space-y-3 rounded-lg border border-zinc-800 bg-zinc-900/40 p-4">
            <div className="flex items-center justify-between">
              <label className="text-[11px] font-medium uppercase tracking-wider text-zinc-400">
                Drawer Gallery ({(dept.gallery || []).length})
              </label>
              <button
                type="button"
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
                className="inline-flex items-center gap-1 rounded-md border border-zinc-700 bg-zinc-800 px-2 py-1 text-[11px] text-zinc-200 hover:bg-zinc-700"
              >
                <Plus className="h-3 w-3" /> Add Photo
              </button>
            </div>
            {(dept.gallery || []).map((g, gi) => (
              <div
                key={gi}
                className="space-y-2 rounded-lg border border-zinc-800 bg-zinc-950/60 p-3"
              >
                <div className="flex justify-between">
                  <span className="text-[11px] text-zinc-500">
                    Gallery Photo #{gi + 1}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      const next = [...items];
                      next[idx] = {
                        ...dept,
                        gallery: dept.gallery.filter((_, i) => i !== gi),
                      };
                      onChange(next);
                    }}
                    className="text-zinc-500 hover:text-red-400"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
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
              </div>
            ))}
          </div>
        </CollapsibleItem>
      ))}
    </div>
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
      <SectionCard
        title="Home Page Selected Projects Carousel"
        description="Featured cards shown on the curved showcase on the home page."
        action={
          <button
            type="button"
            onClick={() =>
              onChangeSelected([
                ...selected,
                {
                  slug: `project-${Date.now()}`,
                  name: "New Featured Project",
                  code: `KBP-${Math.floor(100 + Math.random() * 900)}`,
                  href: "/projects",
                  image: "",
                  alt: "",
                  width: 1080,
                  height: 720,
                  fx: 0.5,
                },
              ])
            }
            className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 text-xs font-medium text-zinc-950 hover:bg-zinc-200"
          >
            <Plus className="h-3.5 w-3.5" /> Add Featured Card
          </button>
        }
      >
        <div className="space-y-3">
          {selected.map((item, idx) => (
            <CollapsibleItem
              key={`${item.slug}-${idx}`}
              badge={item.code}
              title={item.name}
              subtitle={item.slug}
              previewImage={item.image}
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
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <Field
                  label="Project Name"
                  value={item.name}
                  onChange={(v) => {
                    const next = [...selected];
                    next[idx] = { ...item, name: v };
                    onChangeSelected(next);
                  }}
                />
                <Field
                  label="Project Code"
                  value={item.code}
                  onChange={(v) => {
                    const next = [...selected];
                    next[idx] = { ...item, code: v };
                    onChangeSelected(next);
                  }}
                />
                <Field
                  label="Slug (links to /projects/[slug])"
                  value={item.slug}
                  onChange={(v) => {
                    const next = [...selected];
                    next[idx] = { ...item, slug: v };
                    onChangeSelected(next);
                  }}
                />
              </div>
              <MediaUploadInput
                label="Card Image"
                value={item.image}
                onChange={(v) => {
                  const next = [...selected];
                  next[idx] = { ...item, image: v };
                  onChangeSelected(next);
                }}
              />
              <Field
                label="Alt Text"
                value={item.alt}
                onChange={(v) => {
                  const next = [...selected];
                  next[idx] = { ...item, alt: v };
                  onChangeSelected(next);
                }}
              />
            </CollapsibleItem>
          ))}
        </div>
      </SectionCard>

      <SectionCard
        title="Full Projects Archive Catalog"
        description="Complete project list displayed on /projects and detail pages."
        action={
          <button
            type="button"
            onClick={() =>
              onChangeCatalog([
                {
                  slug: `project-${Date.now()}`,
                  code: `KBP-${Math.floor(100 + Math.random() * 900)}`,
                  title: "New Project",
                  sectorId: "residential",
                  sectorCode: "RES",
                  sectorLabel: "Residential",
                  location: "Ahmedabad",
                  area: "10,000 sq. ft.",
                  year: "2026",
                  delivery: "Full Turnkey (01–06)",
                  coverImage: "",
                  coverAlt: "",
                  aspect: "wide",
                  summary: "",
                  brief: "",
                  disciplines: ["Design Analysis & Planning"],
                  gallery: [],
                },
                ...catalog,
              ])
            }
            className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-1.5 text-xs font-medium text-zinc-100 hover:bg-zinc-700"
          >
            <Plus className="h-3.5 w-3.5" /> Add Catalog Project
          </button>
        }
      >
        <div className="space-y-3">
          {catalog.map((proj, idx) => (
            <CollapsibleItem
              key={`${proj.slug}-${idx}`}
              badge={proj.code}
              title={proj.title}
              subtitle={`${proj.sectorLabel} · ${proj.location} · ${proj.year}`}
              previewImage={proj.coverImage}
              onMoveUp={
                idx > 0
                  ? () => onChangeCatalog(moveItem(catalog, idx, idx - 1))
                  : undefined
              }
              onMoveDown={
                idx < catalog.length - 1
                  ? () => onChangeCatalog(moveItem(catalog, idx, idx + 1))
                  : undefined
              }
              onDelete={() =>
                onChangeCatalog(catalog.filter((_, i) => i !== idx))
              }
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <Field
                  label="Project Title"
                  value={proj.title}
                  onChange={(v) => {
                    const next = [...catalog];
                    next[idx] = { ...proj, title: v };
                    onChangeCatalog(next);
                  }}
                />
                <Field
                  label="Slug"
                  value={proj.slug}
                  onChange={(v) => {
                    const next = [...catalog];
                    next[idx] = { ...proj, slug: v };
                    onChangeCatalog(next);
                  }}
                />
                <Field
                  label="Code"
                  value={proj.code}
                  onChange={(v) => {
                    const next = [...catalog];
                    next[idx] = { ...proj, code: v };
                    onChangeCatalog(next);
                  }}
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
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
                  label="Area"
                  value={proj.area}
                  onChange={(v) => {
                    const next = [...catalog];
                    next[idx] = { ...proj, area: v };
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
              </div>

              <Field
                label="Delivery Scope"
                value={proj.delivery}
                onChange={(v) => {
                  const next = [...catalog];
                  next[idx] = { ...proj, delivery: v };
                  onChangeCatalog(next);
                }}
              />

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

              <MediaUploadInput
                label="Cover Image"
                value={proj.coverImage}
                onChange={(v) => {
                  const next = [...catalog];
                  next[idx] = { ...proj, coverImage: v };
                  onChangeCatalog(next);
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
            </CollapsibleItem>
          ))}
        </div>
      </SectionCard>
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
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-zinc-400">
          Used on both the Home Page and Projects Page scroll-driven Before /
          After curtain.
        </p>
        <button
          type="button"
          onClick={() =>
            onChange([
              ...items,
              {
                id: `ba-${Date.now()}`,
                beforeSrc: "",
                beforeAlt: "Before construction site view",
                afterSrc: "",
                afterAlt: "Completed handed-over view",
              },
            ])
          }
          className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3.5 py-2 text-xs font-medium text-zinc-950 hover:bg-zinc-200"
        >
          <Plus className="h-3.5 w-3.5" /> Add Comparison
        </button>
      </div>

      {items.map((pair, idx) => (
        <CollapsibleItem
          key={pair.id || idx}
          badge={`0${idx + 1}`}
          title={pair.id}
          subtitle={pair.afterAlt}
          previewImage={pair.afterSrc || pair.beforeSrc}
          defaultOpen={idx === 0}
          onMoveUp={idx > 0 ? () => onChange(moveItem(items, idx, idx - 1)) : undefined}
          onMoveDown={
            idx < items.length - 1
              ? () => onChange(moveItem(items, idx, idx + 1))
              : undefined
          }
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
      ))}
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
        action={
          <button
            type="button"
            onClick={() =>
              onChange({
                ...data,
                sectors: [
                  ...(data.sectors || []),
                  {
                    id: `sector-${Date.now()}`,
                    number: `0${(data.sectors?.length || 0) + 1}`,
                    title: "New Sector",
                    image: "",
                    sectorTab: "commercial",
                  },
                ],
              })
            }
            className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-1.5 text-xs text-zinc-100 hover:bg-zinc-700"
          >
            <Plus className="h-3.5 w-3.5" /> Add Sector
          </button>
        }
      >
        <div className="space-y-3">
          {(data.sectors || []).map((sec, idx) => (
            <CollapsibleItem
              key={sec.id || idx}
              badge={sec.number}
              title={sec.title}
              subtitle={`Links to sector: ${sec.sectorTab}`}
              previewImage={sec.image}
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
      </SectionCard>

      <SectionCard
        title="Partner & Client Logos Carousel"
        description="Logos displayed in the Infinite Logo Carousel on the About page."
        action={
          <button
            type="button"
            onClick={() =>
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
              })
            }
            className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 text-xs font-medium text-zinc-950 hover:bg-zinc-200"
          >
            <Plus className="h-3.5 w-3.5" /> Add Client Logo
          </button>
        }
      >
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
      </SectionCard>
    </div>
  );
}
