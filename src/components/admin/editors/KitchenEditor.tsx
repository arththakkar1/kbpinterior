"use client";

import Link from "next/link";

import type { ModularKitchenCmsData } from "@/lib/cms-defaults";
import type { KitchenLayoutType, PhilosophyTab } from "@/data/kitchenData";
import {
  AddButton,
  CollapsibleItem,
  EmptyState,
  Field,
  MediaUploadInput,
  MobileAspectSelect,
  moveItem,
  SectionCard,
  SelectField,
  StringListEditor,
  TextArea,
} from "../ui";

const LAYOUT_OPTS: { value: KitchenLayoutType; label: string }[] = [
  { value: "Island", label: "Island" },
  { value: "L-Shape", label: "L-Shape" },
  { value: "Parallel", label: "Parallel" },
  { value: "U-Shape", label: "U-Shape" },
  { value: "G-Shape", label: "G-Shape" },
];

export function KitchenHeroEditor({
  data,
  onChange,
}: {
  data: ModularKitchenCmsData;
  onChange: (next: ModularKitchenCmsData) => void;
}) {
  return (
    <SectionCard title="Modular Furniture Hero">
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
      <Field
        label="Image Alt Text"
        value={data.hero.alt}
        onChange={(v) =>
          onChange({ ...data, hero: { ...data.hero, alt: v } })
        }
      />
    </SectionCard>
  );
}

export function KitchenPhilosophyEditor({
  data,
  onChange,
}: {
  data: ModularKitchenCmsData;
  onChange: (next: ModularKitchenCmsData) => void;
}) {
  const addTab = () =>
    onChange({
      ...data,
      philosophyTabs: [
        ...data.philosophyTabs,
        {
          id: `tab-${Date.now()}` as PhilosophyTab["id"],
          code: `PH-0${data.philosophyTabs.length + 1} / NEW`,
          label: "New Style",
          headline: "Headline for new philosophy style.",
          summary: "",
          traits: [],
          moduleGrid: "300 mm / 600 mm",
          worktopProfile: "20 mm Honed Stone",
          revealGap: "3.0 mm Shadow",
          image: "",
          alt: "",
        },
      ],
    });

  return (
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

      <SectionCard
        title="Philosophy Style Tabs"
        action={<AddButton label="Add Style Tab" onClick={addTab} />}
      >
        {data.philosophyTabs.length === 0 ? (
          <EmptyState
            title="No style tabs"
            description="Add a philosophy tab."
            actionLabel="Add Style Tab"
            onAction={addTab}
          />
        ) : (
          <div className="space-y-3">
            {data.philosophyTabs.map((tab, idx) => (
              <CollapsibleItem
                key={tab.id || idx}
                badge={tab.label}
                title={tab.headline}
                subtitle={tab.code}
                previewImage={tab.image}
                onMoveUp={
                  idx > 0
                    ? () =>
                        onChange({
                          ...data,
                          philosophyTabs: moveItem(
                            data.philosophyTabs,
                            idx,
                            idx - 1
                          ),
                        })
                    : undefined
                }
                onMoveDown={
                  idx < data.philosophyTabs.length - 1
                    ? () =>
                        onChange({
                          ...data,
                          philosophyTabs: moveItem(
                            data.philosophyTabs,
                            idx,
                            idx + 1
                          ),
                        })
                    : undefined
                }
                onDuplicate={() => {
                  const next = [...data.philosophyTabs];
                  next.splice(idx + 1, 0, {
                    ...tab,
                    id: `tab-${Date.now()}` as PhilosophyTab["id"],
                    label: `${tab.label} Copy`,
                    traits: [...tab.traits],
                  });
                  onChange({ ...data, philosophyTabs: next });
                }}
                onDelete={() =>
                  onChange({
                    ...data,
                    philosophyTabs: data.philosophyTabs.filter(
                      (_, i) => i !== idx
                    ),
                  })
                }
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
                <MobileAspectSelect
                  value={tab.mobileAspect}
                  defaultHint="Default (4:4.2)"
                  onChange={(v) => {
                    const next = [...data.philosophyTabs];
                    next[idx] = { ...tab, mobileAspect: v };
                    onChange({ ...data, philosophyTabs: next });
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

export function KitchenCollectionsEditor({
  data,
  onChange,
}: {
  data: ModularKitchenCmsData;
  onChange: (next: ModularKitchenCmsData) => void;
}) {
  const addSystem = () =>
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
    });

  return (
    <SectionCard
      title="Signature Kitchen Collections & Catalogue Photos"
      description="Each system's gallery populates the full catalogue grid and lightbox on /kbp-modular-kitchen."
      action={<AddButton label="Add System" onClick={addSystem} />}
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

      {data.collections.length === 0 ? (
        <EmptyState
          title="No kitchen systems"
          description="Add a kitchen collection system."
          actionLabel="Add System"
          onAction={addSystem}
        />
      ) : (
        <div className="space-y-3">
          {data.collections.map((sys, idx) => (
            <CollapsibleItem
              key={sys.id || idx}
              badge={sys.category}
              title={sys.name}
              subtitle={`${sys.code} · ${(sys.gallery || []).length} photos`}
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
              onDuplicate={() => {
                const next = [...data.collections];
                next.splice(idx + 1, 0, {
                  ...sys,
                  id: `kbp-m-${Date.now()}`,
                  name: `${sys.name} (Copy)`,
                  gallery: [...(sys.gallery || [])],
                  ergonomics: [...(sys.ergonomics || [])],
                  recommendedFinishes: [...(sys.recommendedFinishes || [])],
                });
                onChange({ ...data, collections: next });
              }}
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
                <Field
                  label="Carcass Spec"
                  value={sys.carcassSpec}
                  onChange={(v) => {
                    const next = [...data.collections];
                    next[idx] = { ...sys, carcassSpec: v };
                    onChange({ ...data, collections: next });
                  }}
                />
                <Field
                  label="Hardware Spec"
                  value={sys.hardwareSpec}
                  onChange={(v) => {
                    const next = [...data.collections];
                    next[idx] = { ...sys, hardwareSpec: v };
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
              <MobileAspectSelect
                value={sys.mobileAspect}
                defaultHint="Default (4:4.3)"
                onChange={(v) => {
                  const next = [...data.collections];
                  next[idx] = { ...sys, mobileAspect: v };
                  onChange({ ...data, collections: next });
                }}
              />

              <StringListEditor
                label="Recommended Finishes"
                items={sys.recommendedFinishes || []}
                onChange={(nextF) => {
                  const next = [...data.collections];
                  next[idx] = { ...sys, recommendedFinishes: nextF };
                  onChange({ ...data, collections: next });
                }}
              />

              {/* Ergonomics Editor */}
              <div className="space-y-3 rounded-xl border border-zinc-800 bg-zinc-900/40 p-4">
                <div className="flex items-center justify-between">
                  <label className="text-[11px] font-medium uppercase tracking-wider text-zinc-400">
                    Ergonomic Highlights ({(sys.ergonomics || []).length})
                  </label>
                  <AddButton
                    label="Add Highlight"
                    variant="secondary"
                    onClick={() => {
                      const next = [...data.collections];
                      next[idx] = {
                        ...sys,
                        ergonomics: [
                          ...(sys.ergonomics || []),
                          { label: "New Highlight", detail: "" },
                        ],
                      };
                      onChange({ ...data, collections: next });
                    }}
                  />
                </div>
                {(sys.ergonomics || []).map((erg, ei) => (
                  <CollapsibleItem
                    key={ei}
                    title={erg.label}
                    subtitle={erg.detail}
                    onDelete={() => {
                      const next = [...data.collections];
                      next[idx] = {
                        ...sys,
                        ergonomics: sys.ergonomics.filter((_, i) => i !== ei),
                      };
                      onChange({ ...data, collections: next });
                    }}
                  >
                    <Field
                      label="Label"
                      value={erg.label}
                      onChange={(v) => {
                        const nextE = [...sys.ergonomics];
                        nextE[ei] = { ...erg, label: v };
                        const next = [...data.collections];
                        next[idx] = { ...sys, ergonomics: nextE };
                        onChange({ ...data, collections: next });
                      }}
                    />
                    <TextArea
                      label="Detail"
                      rows={2}
                      value={erg.detail}
                      onChange={(v) => {
                        const nextE = [...sys.ergonomics];
                        nextE[ei] = { ...erg, detail: v };
                        const next = [...data.collections];
                        next[idx] = { ...sys, ergonomics: nextE };
                        onChange({ ...data, collections: next });
                      }}
                    />
                  </CollapsibleItem>
                ))}
              </div>

              {/* Collection Gallery Images Editor */}
              <div className="space-y-3 rounded-xl border border-zinc-800 bg-zinc-900/40 p-4">
                <div className="flex items-center justify-between">
                  <label className="text-[11px] font-medium uppercase tracking-wider text-zinc-400">
                    Gallery / Catalogue Plates ({(sys.gallery || []).length})
                  </label>
                  <AddButton
                    label="Add Photo"
                    variant="secondary"
                    onClick={() => {
                      const next = [...data.collections];
                      next[idx] = {
                        ...sys,
                        gallery: [...(sys.gallery || []), ""],
                      };
                      onChange({ ...data, collections: next });
                    }}
                  />
                </div>
                {(sys.gallery || []).map((imgUrl, gi) => (
                  <CollapsibleItem
                    key={gi}
                    badge={`#${String(gi + 1).padStart(2, "0")}`}
                    title={imgUrl ? imgUrl.split("/").pop() || `Photo ${gi + 1}` : `Photo ${gi + 1}`}
                    subtitle={imgUrl}
                    previewImage={imgUrl}
                    onMoveUp={
                      gi > 0
                        ? () => {
                            const next = [...data.collections];
                            next[idx] = {
                              ...sys,
                              gallery: moveItem(sys.gallery, gi, gi - 1),
                            };
                            onChange({ ...data, collections: next });
                          }
                        : undefined
                    }
                    onMoveDown={
                      gi < sys.gallery.length - 1
                        ? () => {
                            const next = [...data.collections];
                            next[idx] = {
                              ...sys,
                              gallery: moveItem(sys.gallery, gi, gi + 1),
                            };
                            onChange({ ...data, collections: next });
                          }
                        : undefined
                    }
                    onDelete={() => {
                      const next = [...data.collections];
                      next[idx] = {
                        ...sys,
                        gallery: sys.gallery.filter((_, i) => i !== gi),
                      };
                      onChange({ ...data, collections: next });
                    }}
                  >
                    <MediaUploadInput
                      label="Image URL"
                      compact
                      value={imgUrl}
                      onChange={(v) => {
                        const nextG = [...sys.gallery];
                        nextG[gi] = v;
                        const next = [...data.collections];
                        next[idx] = { ...sys, gallery: nextG };
                        onChange({ ...data, collections: next });
                      }}
                    />
                  </CollapsibleItem>
                ))}
              </div>
            </CollapsibleItem>
          ))}
        </div>
      )}
    </SectionCard>
  );
}

export function KitchenMaterialsEditor({
  data,
  onChange,
}: {
  data: ModularKitchenCmsData;
  onChange: (next: ModularKitchenCmsData) => void;
}) {
  const addMaterial = () =>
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
    });

  return (
    <SectionCard
      title="Materials & Finishes"
      action={<AddButton label="Add Material" onClick={addMaterial} />}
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
            onMoveUp={
              idx > 0
                ? () =>
                    onChange({
                      ...data,
                      materials: moveItem(data.materials, idx, idx - 1),
                    })
                : undefined
            }
            onMoveDown={
              idx < data.materials.length - 1
                ? () =>
                    onChange({
                      ...data,
                      materials: moveItem(data.materials, idx, idx + 1),
                    })
                : undefined
            }
            onDuplicate={() => {
              const next = [...data.materials];
              next.splice(idx + 1, 0, {
                ...mat,
                id: `mat-${Date.now()}`,
                name: `${mat.name} (Copy)`,
                resistance: { ...mat.resistance },
              });
              onChange({ ...data, materials: next });
            }}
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
            <Field
              label="Grain / Surface Note"
              value={mat.grainNote}
              onChange={(v) => {
                const next = [...data.materials];
                next[idx] = { ...mat, grainNote: v };
                onChange({ ...data, materials: next });
              }}
            />
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <Field
                label="Scratch Resistance"
                value={mat.resistance.scratch}
                onChange={(v) => {
                  const next = [...data.materials];
                  next[idx] = {
                    ...mat,
                    resistance: { ...mat.resistance, scratch: v },
                  };
                  onChange({ ...data, materials: next });
                }}
              />
              <Field
                label="Heat Resistance"
                value={mat.resistance.heat}
                onChange={(v) => {
                  const next = [...data.materials];
                  next[idx] = {
                    ...mat,
                    resistance: { ...mat.resistance, heat: v },
                  };
                  onChange({ ...data, materials: next });
                }}
              />
              <Field
                label="Moisture Shield"
                value={mat.resistance.moisture}
                onChange={(v) => {
                  const next = [...data.materials];
                  next[idx] = {
                    ...mat,
                    resistance: { ...mat.resistance, moisture: v },
                  };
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
            <MobileAspectSelect
              value={mat.mobileAspect}
              defaultHint="Default (4:4.2)"
              onChange={(v) => {
                const next = [...data.materials];
                next[idx] = { ...mat, mobileAspect: v };
                onChange({ ...data, materials: next });
              }}
            />
          </CollapsibleItem>
        ))}
      </div>
    </SectionCard>
  );
}

export function KitchenServicesEditor({
  data,
  onChange,
}: {
  data: ModularKitchenCmsData;
  onChange: (next: ModularKitchenCmsData) => void;
}) {
  const addService = () =>
    onChange({
      ...data,
      services: [
        ...data.services,
        {
          id: `srv-${Date.now()}`,
          code: `SRV-0${data.services.length + 1}`,
          title: "New Service",
          summary: "",
          deliverable: "",
        },
      ],
    });

  return (
    <div className="space-y-6">
      <SectionCard title="Services & Catalogue Headings">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field
            label="Services Tag"
            value={data.servicesTag}
            onChange={(v) => onChange({ ...data, servicesTag: v })}
          />
          <Field
            label="Services Heading"
            value={data.servicesHeading}
            onChange={(v) => onChange({ ...data, servicesHeading: v })}
          />
        </div>
        <TextArea
          label="Services Lead Copy"
          rows={2}
          value={data.servicesLead}
          onChange={(v) => onChange({ ...data, servicesLead: v })}
        />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field
            label="Catalogue Tag"
            value={data.catalogueTag}
            onChange={(v) => onChange({ ...data, catalogueTag: v })}
          />
          <Field
            label="Catalogue Heading"
            value={data.catalogueHeading}
            onChange={(v) => onChange({ ...data, catalogueHeading: v })}
          />
        </div>
      </SectionCard>

      <SectionCard
        title="Kitchen Engineering Services"
        action={<AddButton label="Add Service" onClick={addService} />}
      >
        <div className="space-y-3">
          {data.services.map((srv, idx) => (
            <CollapsibleItem
              key={srv.id || idx}
              badge={srv.code}
              title={srv.title}
              subtitle={srv.deliverable}
              onMoveUp={
                idx > 0
                  ? () =>
                      onChange({
                        ...data,
                        services: moveItem(data.services, idx, idx - 1),
                      })
                  : undefined
              }
              onMoveDown={
                idx < data.services.length - 1
                  ? () =>
                      onChange({
                        ...data,
                        services: moveItem(data.services, idx, idx + 1),
                      })
                  : undefined
              }
              onDuplicate={() => {
                const next = [...data.services];
                next.splice(idx + 1, 0, {
                  ...srv,
                  id: `srv-${Date.now()}`,
                  title: `${srv.title} (Copy)`,
                });
                onChange({ ...data, services: next });
              }}
              onDelete={() =>
                onChange({
                  ...data,
                  services: data.services.filter((_, i) => i !== idx),
                })
              }
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Field
                  label="Title"
                  value={srv.title}
                  onChange={(v) => {
                    const next = [...data.services];
                    next[idx] = { ...srv, title: v };
                    onChange({ ...data, services: next });
                  }}
                />
                <Field
                  label="Code"
                  value={srv.code}
                  onChange={(v) => {
                    const next = [...data.services];
                    next[idx] = { ...srv, code: v };
                    onChange({ ...data, services: next });
                  }}
                />
              </div>
              <TextArea
                label="Summary"
                rows={2}
                value={srv.summary}
                onChange={(v) => {
                  const next = [...data.services];
                  next[idx] = { ...srv, summary: v };
                  onChange({ ...data, services: next });
                }}
              />
              <Field
                label="Deliverable Badge"
                value={srv.deliverable}
                onChange={(v) => {
                  const next = [...data.services];
                  next[idx] = { ...srv, deliverable: v };
                  onChange({ ...data, services: next });
                }}
              />
            </CollapsibleItem>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}

export function KitchenDownloadsEditor({
  data,
  onChange,
}: {
  data: ModularKitchenCmsData;
  onChange: (next: ModularKitchenCmsData) => void;
}) {
  const addDoc = () =>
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
    });

  return (
    <SectionCard
      title="Trade & Specification Downloads"
      action={<AddButton label="Add Document" onClick={addDoc} />}
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field
          label="Section Tag"
          value={data.downloadsTag}
          onChange={(v) => onChange({ ...data, downloadsTag: v })}
        />
        <Field
          label="Heading"
          value={data.downloadsHeading}
          onChange={(v) => onChange({ ...data, downloadsHeading: v })}
        />
      </div>
      <TextArea
        label="Lead Copy"
        rows={2}
        value={data.downloadsLead}
        onChange={(v) => onChange({ ...data, downloadsLead: v })}
      />
      <div className="space-y-3">
        {data.downloads.map((doc, idx) => (
          <CollapsibleItem
            key={doc.id || idx}
            badge={doc.code}
            title={doc.title}
            subtitle={`${doc.format} · ${doc.size}`}
            onMoveUp={
              idx > 0
                ? () =>
                    onChange({
                      ...data,
                      downloads: moveItem(data.downloads, idx, idx - 1),
                    })
                : undefined
            }
            onMoveDown={
              idx < data.downloads.length - 1
                ? () =>
                    onChange({
                      ...data,
                      downloads: moveItem(data.downloads, idx, idx + 1),
                    })
                : undefined
            }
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
  );
}

export function KitchenConsultationEditor({
  data,
  onChange,
}: {
  data: ModularKitchenCmsData;
  onChange: (next: ModularKitchenCmsData) => void;
}) {
  return (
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
      <Link href="/admin/global/footer" className="text-sm underline">Edit shared contact details in Global → Footer</Link>
      <div className="grid grid-cols-1 gap-6 border-t border-zinc-800/80 pt-4 sm:grid-cols-2">
        <StringListEditor
          label="Project Type Options"
          items={data.consultation.projectTypes || []}
          onChange={(next) =>
            onChange({
              ...data,
              consultation: { ...data.consultation, projectTypes: next },
            })
          }
        />
        <StringListEditor
          label="Layout Preference Options"
          items={data.consultation.layoutPreferences || []}
          onChange={(next) =>
            onChange({
              ...data,
              consultation: {
                ...data.consultation,
                layoutPreferences: next as KitchenLayoutType[],
              },
            })
          }
        />
      </div>
    </SectionCard>
  );
}
