"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import type { ModularKitchenCmsData } from "@/lib/cms-defaults";
import type { KitchenLayoutType } from "@/data/kitchenData";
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

type KitchenSubTab =
  | "hero"
  | "philosophy"
  | "collections"
  | "materials"
  | "downloads"
  | "consultation";

const SUB_TABS: { id: KitchenSubTab; label: string }[] = [
  { id: "hero", label: "Hero" },
  { id: "philosophy", label: "Philosophy" },
  { id: "collections", label: "Collections" },
  { id: "materials", label: "Materials" },
  { id: "downloads", label: "Downloads" },
  { id: "consultation", label: "Consultation" },
];

const LAYOUT_OPTS: { value: KitchenLayoutType; label: string }[] = [
  { value: "Island", label: "Island" },
  { value: "L-Shape", label: "L-Shape" },
  { value: "Parallel", label: "Parallel" },
  { value: "U-Shape", label: "U-Shape" },
  { value: "G-Shape", label: "G-Shape" },
];

export function ModularKitchenEditor({
  data,
  onChange,
}: {
  data: ModularKitchenCmsData;
  onChange: (next: ModularKitchenCmsData) => void;
}) {
  const [subTab, setSubTab] = useState<KitchenSubTab>("hero");

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2 border-b border-zinc-800 pb-3">
        {SUB_TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setSubTab(t.id)}
            className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
              subTab === t.id
                ? "bg-white text-zinc-950"
                : "border border-zinc-800 bg-zinc-900/60 text-zinc-300 hover:bg-zinc-800"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {subTab === "hero" ? (
        <SectionCard title="Modular Kitchen Hero">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field
              label="Eyebrow"
              value={data.hero.eyebrow}
              onChange={(v) =>
                onChange({ ...data, hero: { ...data.hero, eyebrow: v } })
              }
            />
            <Field
              label="Code"
              value={data.hero.code}
              onChange={(v) =>
                onChange({ ...data, hero: { ...data.hero, code: v } })
              }
            />
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field
              label="Headline Line 1"
              value={data.hero.headlineLine1}
              onChange={(v) =>
                onChange({ ...data, hero: { ...data.hero, headlineLine1: v } })
              }
            />
            <Field
              label="Headline Line 2"
              value={data.hero.headlineLine2}
              onChange={(v) =>
                onChange({ ...data, hero: { ...data.hero, headlineLine2: v } })
              }
            />
          </div>
          <TextArea
            label="Subcopy"
            value={data.hero.subcopy}
            onChange={(v) =>
              onChange({ ...data, hero: { ...data.hero, subcopy: v } })
            }
          />
          <Field
            label="CTA Label"
            value={data.hero.ctaLabel}
            onChange={(v) =>
              onChange({ ...data, hero: { ...data.hero, ctaLabel: v } })
            }
          />
          <MediaUploadInput
            label="Hero Background Image"
            value={data.hero.image}
            onChange={(v) =>
              onChange({ ...data, hero: { ...data.hero, image: v } })
            }
          />
        </SectionCard>
      ) : null}

      {subTab === "philosophy" ? (
        <div className="space-y-6">
          <SectionCard title="Philosophy Intro">
            <Field
              label="Kicker"
              value={data.philosophyIntro.kicker}
              onChange={(v) =>
                onChange({
                  ...data,
                  philosophyIntro: { ...data.philosophyIntro, kicker: v },
                })
              }
            />
            <Field
              label="Heading"
              value={data.philosophyIntro.heading}
              onChange={(v) =>
                onChange({
                  ...data,
                  philosophyIntro: { ...data.philosophyIntro, heading: v },
                })
              }
            />
            <TextArea
              label="Body"
              value={data.philosophyIntro.body}
              onChange={(v) =>
                onChange({
                  ...data,
                  philosophyIntro: { ...data.philosophyIntro, body: v },
                })
              }
            />
          </SectionCard>

          <SectionCard title="Philosophy Style Tabs">
            <div className="space-y-3">
              {data.philosophyTabs.map((tab, idx) => (
                <CollapsibleItem
                  key={tab.id}
                  badge={tab.label}
                  title={tab.headline}
                  subtitle={tab.code}
                  previewImage={tab.image}
                >
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <Field
                      label="Tab Label"
                      value={tab.label}
                      onChange={(v) => {
                        const next = [...data.philosophyTabs];
                        next[idx] = { ...tab, label: v };
                        onChange({ ...data, philosophyTabs: next });
                      }}
                    />
                    <Field
                      label="Code"
                      value={tab.code}
                      onChange={(v) => {
                        const next = [...data.philosophyTabs];
                        next[idx] = { ...tab, code: v };
                        onChange({ ...data, philosophyTabs: next });
                      }}
                    />
                  </div>
                  <Field
                    label="Headline"
                    value={tab.headline}
                    onChange={(v) => {
                      const next = [...data.philosophyTabs];
                      next[idx] = { ...tab, headline: v };
                      onChange({ ...data, philosophyTabs: next });
                    }}
                  />
                  <TextArea
                    label="Summary"
                    rows={2}
                    value={tab.summary}
                    onChange={(v) => {
                      const next = [...data.philosophyTabs];
                      next[idx] = { ...tab, summary: v };
                      onChange({ ...data, philosophyTabs: next });
                    }}
                  />
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <Field
                      label="Module Grid"
                      value={tab.moduleGrid}
                      onChange={(v) => {
                        const next = [...data.philosophyTabs];
                        next[idx] = { ...tab, moduleGrid: v };
                        onChange({ ...data, philosophyTabs: next });
                      }}
                    />
                    <Field
                      label="Worktop Profile"
                      value={tab.worktopProfile}
                      onChange={(v) => {
                        const next = [...data.philosophyTabs];
                        next[idx] = { ...tab, worktopProfile: v };
                        onChange({ ...data, philosophyTabs: next });
                      }}
                    />
                    <Field
                      label="Reveal Gap"
                      value={tab.revealGap}
                      onChange={(v) => {
                        const next = [...data.philosophyTabs];
                        next[idx] = { ...tab, revealGap: v };
                        onChange({ ...data, philosophyTabs: next });
                      }}
                    />
                  </div>
                  <StringListEditor
                    label="Traits"
                    items={tab.traits}
                    onChange={(nextTraits) => {
                      const next = [...data.philosophyTabs];
                      next[idx] = { ...tab, traits: nextTraits };
                      onChange({ ...data, philosophyTabs: next });
                    }}
                  />
                  <MediaUploadInput
                    label="Preview Image"
                    value={tab.image}
                    onChange={(v) => {
                      const next = [...data.philosophyTabs];
                      next[idx] = { ...tab, image: v };
                      onChange({ ...data, philosophyTabs: next });
                    }}
                  />
                </CollapsibleItem>
              ))}
            </div>
          </SectionCard>
        </div>
      ) : null}

      {subTab === "collections" ? (
        <SectionCard
          title="Signature Kitchen Collections"
          action={
            <button
              type="button"
              onClick={() =>
                onChange({
                  ...data,
                  collections: [
                    ...data.collections,
                    {
                      id: `kbp-m-${Date.now()}`,
                      code: "KBP-NEW",
                      name: "New Kitchen System",
                      category: "Island",
                      tagline: "",
                      summary: "",
                      footprint: "Min. 4.0 m × 3.5 m",
                      counterHeight: "900 mm",
                      carcassSpec: "18 mm BWR Marine Ply",
                      hardwareSpec: "Blum Legrabox",
                      ergonomics: [],
                      recommendedFinishes: [],
                      image: "",
                      alt: "",
                      gallery: [],
                    },
                  ],
                })
              }
              className="inline-flex items-center gap-1 rounded-lg bg-white px-3 py-1.5 text-xs font-medium text-zinc-950 hover:bg-zinc-200"
            >
              <Plus className="h-3.5 w-3.5" /> Add System
            </button>
          }
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field
              label="Section Tag"
              value={data.collectionsTag}
              onChange={(v) => onChange({ ...data, collectionsTag: v })}
            />
            <Field
              label="Heading"
              value={data.collectionsHeading}
              onChange={(v) => onChange({ ...data, collectionsHeading: v })}
            />
          </div>
          <div className="space-y-3">
            {data.collections.map((sys, idx) => (
              <CollapsibleItem
                key={sys.id || idx}
                badge={sys.category}
                title={sys.name}
                subtitle={sys.code}
                previewImage={sys.image}
                onMoveUp={
                  idx > 0
                    ? () =>
                        onChange({
                          ...data,
                          collections: moveItem(data.collections, idx, idx - 1),
                        })
                    : undefined
                }
                onMoveDown={
                  idx < data.collections.length - 1
                    ? () =>
                        onChange({
                          ...data,
                          collections: moveItem(data.collections, idx, idx + 1),
                        })
                    : undefined
                }
                onDelete={() =>
                  onChange({
                    ...data,
                    collections: data.collections.filter((_, i) => i !== idx),
                  })
                }
              >
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <Field
                    label="System Name"
                    value={sys.name}
                    onChange={(v) => {
                      const next = [...data.collections];
                      next[idx] = { ...sys, name: v };
                      onChange({ ...data, collections: next });
                    }}
                  />
                  <Field
                    label="Code"
                    value={sys.code}
                    onChange={(v) => {
                      const next = [...data.collections];
                      next[idx] = { ...sys, code: v };
                      onChange({ ...data, collections: next });
                    }}
                  />
                  <SelectField
                    label="Layout Type"
                    value={sys.category}
                    options={LAYOUT_OPTS}
                    onChange={(v) => {
                      const next = [...data.collections];
                      next[idx] = { ...sys, category: v as KitchenLayoutType };
                      onChange({ ...data, collections: next });
                    }}
                  />
                </div>
                <Field
                  label="Tagline"
                  value={sys.tagline}
                  onChange={(v) => {
                    const next = [...data.collections];
                    next[idx] = { ...sys, tagline: v };
                    onChange({ ...data, collections: next });
                  }}
                />
                <TextArea
                  label="Summary"
                  rows={2}
                  value={sys.summary}
                  onChange={(v) => {
                    const next = [...data.collections];
                    next[idx] = { ...sys, summary: v };
                    onChange({ ...data, collections: next });
                  }}
                />
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <Field
                    label="Footprint"
                    value={sys.footprint}
                    onChange={(v) => {
                      const next = [...data.collections];
                      next[idx] = { ...sys, footprint: v };
                      onChange({ ...data, collections: next });
                    }}
                  />
                  <Field
                    label="Counter Height"
                    value={sys.counterHeight}
                    onChange={(v) => {
                      const next = [...data.collections];
                      next[idx] = { ...sys, counterHeight: v };
                      onChange({ ...data, collections: next });
                    }}
                  />
                </div>
                <MediaUploadInput
                  label="Cover Image"
                  value={sys.image}
                  onChange={(v) => {
                    const next = [...data.collections];
                    next[idx] = { ...sys, image: v };
                    onChange({ ...data, collections: next });
                  }}
                />
              </CollapsibleItem>
            ))}
          </div>
        </SectionCard>
      ) : null}

      {subTab === "materials" ? (
        <SectionCard
          title="Materials & Finishes"
          action={
            <button
              type="button"
              onClick={() =>
                onChange({
                  ...data,
                  materials: [
                    ...data.materials,
                    {
                      id: `mat-${Date.now()}`,
                      code: "MAT-NEW",
                      name: "New Material",
                      category: "",
                      finishHex: "#D8D4CC",
                      secondaryHex: "#B5AFA4",
                      grainNote: "",
                      origin: "",
                      thickness: "19 mm",
                      resistance: { scratch: "", heat: "", moisture: "" },
                      careNote: "",
                      image: "",
                      alt: "",
                    },
                  ],
                })
              }
              className="inline-flex items-center gap-1 rounded-lg bg-white px-3 py-1.5 text-xs font-medium text-zinc-950 hover:bg-zinc-200"
            >
              <Plus className="h-3.5 w-3.5" /> Add Material
            </button>
          }
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field
              label="Section Tag"
              value={data.materialsTag}
              onChange={(v) => onChange({ ...data, materialsTag: v })}
            />
            <Field
              label="Heading"
              value={data.materialsHeading}
              onChange={(v) => onChange({ ...data, materialsHeading: v })}
            />
          </div>
          <TextArea
            label="Lead Copy"
            rows={2}
            value={data.materialsLead}
            onChange={(v) => onChange({ ...data, materialsLead: v })}
          />
          <div className="space-y-3">
            {data.materials.map((mat, idx) => (
              <CollapsibleItem
                key={mat.id || idx}
                badge={mat.code}
                title={mat.name}
                subtitle={mat.category}
                previewImage={mat.image}
                onDelete={() =>
                  onChange({
                    ...data,
                    materials: data.materials.filter((_, i) => i !== idx),
                  })
                }
              >
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <Field
                    label="Material Name"
                    value={mat.name}
                    onChange={(v) => {
                      const next = [...data.materials];
                      next[idx] = { ...mat, name: v };
                      onChange({ ...data, materials: next });
                    }}
                  />
                  <Field
                    label="Primary Swatch Color"
                    type="color"
                    value={mat.finishHex}
                    onChange={(v) => {
                      const next = [...data.materials];
                      next[idx] = { ...mat, finishHex: v };
                      onChange({ ...data, materials: next });
                    }}
                  />
                  <Field
                    label="Secondary Color"
                    type="color"
                    value={mat.secondaryHex}
                    onChange={(v) => {
                      const next = [...data.materials];
                      next[idx] = { ...mat, secondaryHex: v };
                      onChange({ ...data, materials: next });
                    }}
                  />
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <Field
                    label="Category"
                    value={mat.category}
                    onChange={(v) => {
                      const next = [...data.materials];
                      next[idx] = { ...mat, category: v };
                      onChange({ ...data, materials: next });
                    }}
                  />
                  <Field
                    label="Origin"
                    value={mat.origin}
                    onChange={(v) => {
                      const next = [...data.materials];
                      next[idx] = { ...mat, origin: v };
                      onChange({ ...data, materials: next });
                    }}
                  />
                  <Field
                    label="Thickness"
                    value={mat.thickness}
                    onChange={(v) => {
                      const next = [...data.materials];
                      next[idx] = { ...mat, thickness: v };
                      onChange({ ...data, materials: next });
                    }}
                  />
                </div>
                <TextArea
                  label="Care Protocol"
                  rows={2}
                  value={mat.careNote}
                  onChange={(v) => {
                    const next = [...data.materials];
                    next[idx] = { ...mat, careNote: v };
                    onChange({ ...data, materials: next });
                  }}
                />
                <MediaUploadInput
                  label="Material Preview Photo"
                  value={mat.image}
                  onChange={(v) => {
                    const next = [...data.materials];
                    next[idx] = { ...mat, image: v };
                    onChange({ ...data, materials: next });
                  }}
                />
              </CollapsibleItem>
            ))}
          </div>
        </SectionCard>
      ) : null}

      {subTab === "downloads" ? (
        <SectionCard
          title="Trade & Specification Downloads"
          action={
            <button
              type="button"
              onClick={() =>
                onChange({
                  ...data,
                  downloads: [
                    ...data.downloads,
                    {
                      id: `doc-${Date.now()}`,
                      code: "DOC-NEW",
                      title: "New Specification Sheet",
                      subtitle: "",
                      format: "PDF",
                      size: "5.0 MB",
                      updated: "2026",
                      summaryNotes: [],
                    },
                  ],
                })
              }
              className="inline-flex items-center gap-1 rounded-lg bg-white px-3 py-1.5 text-xs font-medium text-zinc-950 hover:bg-zinc-200"
            >
              <Plus className="h-3.5 w-3.5" /> Add Document
            </button>
          }
        >
          <div className="space-y-3">
            {data.downloads.map((doc, idx) => (
              <CollapsibleItem
                key={doc.id || idx}
                badge={doc.code}
                title={doc.title}
                subtitle={`${doc.format} · ${doc.size}`}
                onDelete={() =>
                  onChange({
                    ...data,
                    downloads: data.downloads.filter((_, i) => i !== idx),
                  })
                }
              >
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <Field
                    label="Title"
                    value={doc.title}
                    onChange={(v) => {
                      const next = [...data.downloads];
                      next[idx] = { ...doc, title: v };
                      onChange({ ...data, downloads: next });
                    }}
                  />
                  <Field
                    label="Code"
                    value={doc.code}
                    onChange={(v) => {
                      const next = [...data.downloads];
                      next[idx] = { ...doc, code: v };
                      onChange({ ...data, downloads: next });
                    }}
                  />
                </div>
                <Field
                  label="Subtitle"
                  value={doc.subtitle}
                  onChange={(v) => {
                    const next = [...data.downloads];
                    next[idx] = { ...doc, subtitle: v };
                    onChange({ ...data, downloads: next });
                  }}
                />
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <Field
                    label="Format"
                    value={doc.format}
                    onChange={(v) => {
                      const next = [...data.downloads];
                      next[idx] = { ...doc, format: v };
                      onChange({ ...data, downloads: next });
                    }}
                  />
                  <Field
                    label="Size"
                    value={doc.size}
                    onChange={(v) => {
                      const next = [...data.downloads];
                      next[idx] = { ...doc, size: v };
                      onChange({ ...data, downloads: next });
                    }}
                  />
                  <Field
                    label="Updated"
                    value={doc.updated}
                    onChange={(v) => {
                      const next = [...data.downloads];
                      next[idx] = { ...doc, updated: v };
                      onChange({ ...data, downloads: next });
                    }}
                  />
                </div>
                <StringListEditor
                  label="Summary Notes"
                  items={doc.summaryNotes}
                  onChange={(nextNotes) => {
                    const next = [...data.downloads];
                    next[idx] = { ...doc, summaryNotes: nextNotes };
                    onChange({ ...data, downloads: next });
                  }}
                />
              </CollapsibleItem>
            ))}
          </div>
        </SectionCard>
      ) : null}

      {subTab === "consultation" ? (
        <SectionCard title="Showroom & Consultation Footer">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field
              label="Kicker"
              value={data.consultation.kicker}
              onChange={(v) =>
                onChange({
                  ...data,
                  consultation: { ...data.consultation, kicker: v },
                })
              }
            />
            <Field
              label="Showroom Name"
              value={data.consultation.showroomName}
              onChange={(v) =>
                onChange({
                  ...data,
                  consultation: { ...data.consultation, showroomName: v },
                })
              }
            />
          </div>
          <Field
            label="Heading"
            value={data.consultation.heading}
            onChange={(v) =>
              onChange({
                ...data,
                consultation: { ...data.consultation, heading: v },
              })
            }
          />
          <TextArea
            label="Subcopy"
            rows={2}
            value={data.consultation.subcopy}
            onChange={(v) =>
              onChange({
                ...data,
                consultation: { ...data.consultation, subcopy: v },
              })
            }
          />
          <TextArea
            label="Address"
            rows={2}
            value={data.consultation.address}
            onChange={(v) =>
              onChange({
                ...data,
                consultation: { ...data.consultation, address: v },
              })
            }
          />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <Field
              label="Hours"
              value={data.consultation.hours}
              onChange={(v) =>
                onChange({
                  ...data,
                  consultation: { ...data.consultation, hours: v },
                })
              }
            />
            <Field
              label="Phone"
              value={data.consultation.phone}
              onChange={(v) =>
                onChange({
                  ...data,
                  consultation: { ...data.consultation, phone: v },
                })
              }
            />
            <Field
              label="Email"
              type="email"
              value={data.consultation.email}
              onChange={(v) =>
                onChange({
                  ...data,
                  consultation: { ...data.consultation, email: v },
                })
              }
            />
          </div>
        </SectionCard>
      ) : null}
    </div>
  );
}
