"use client";

import Link from "next/link";
import type {
  AboutPageCmsData,
  ContactPageCmsData,
  ProjectsPageCmsData,
} from "@/lib/cms-defaults";
import {
  AddButton,
  CollapsibleItem,
  EmptyState,
  Field,
  LocationsListEditor,
  MediaUploadInput,
  moveItem,
  SectionCard,
  SelectField,
  StringListEditor,
  TextArea,
} from "../ui";

const SECTOR_FILTER_OPTS = [
  { value: "residential", label: "Residential" },
  { value: "commercial", label: "Commercial" },
  { value: "hospitality", label: "Hospitality" },
  { value: "retail", label: "Retail & Showroom" },
];

export function AboutHeroEditor({
  data,
  onChange,
}: {
  data: AboutPageCmsData;
  onChange: (next: AboutPageCmsData) => void;
}) {
  return (
    <SectionCard
      title="About Hero Section"
      description="Full-bleed opening banner, contact bar, and ledger metrics on /about."
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field
          label="Overline"
          value={data.hero.overline}
          onChange={(v) =>
            onChange({ ...data, hero: { ...data.hero, overline: v } })
          }
        />
        <Field
          label="Top Meta Line"
          value={data.hero.metaLeft}
          onChange={(v) =>
            onChange({ ...data, hero: { ...data.hero, metaLeft: v } })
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
          label="Headline Line 2 (Italic)"
          value={data.hero.headlineLine2}
          onChange={(v) =>
            onChange({ ...data, hero: { ...data.hero, headlineLine2: v } })
          }
        />
      </div>
      <TextArea
        label="Hero Summary"
        value={data.hero.summary}
        onChange={(v) =>
          onChange({ ...data, hero: { ...data.hero, summary: v } })
        }
      />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Field
          label="Phone 1"
          value={data.hero.phone1}
          onChange={(v) =>
            onChange({ ...data, hero: { ...data.hero, phone1: v } })
          }
        />
        <Field
          label="Phone 2"
          value={data.hero.phone2}
          onChange={(v) =>
            onChange({ ...data, hero: { ...data.hero, phone2: v } })
          }
        />
        <Field
          label="Email"
          type="email"
          value={data.hero.email}
          onChange={(v) =>
            onChange({ ...data, hero: { ...data.hero, email: v } })
          }
        />
      </div>
      <MediaUploadInput
        label="Hero Background Image"
        value={data.hero.image}
        onChange={(v) =>
          onChange({ ...data, hero: { ...data.hero, image: v } })
        }
      />

      <div className="space-y-3 border-t border-zinc-800/80 pt-4">
        <div className="flex items-center justify-between">
          <p className="text-[11px] font-medium uppercase tracking-wider text-zinc-400">
            Hero Ledger Metrics ({data.hero.metrics.length})
          </p>
          <AddButton
            label="Add Metric"
            variant="secondary"
            onClick={() =>
              onChange({
                ...data,
                hero: {
                  ...data.hero,
                  metrics: [...data.hero.metrics, { num: "00", label: "New Metric" }],
                },
              })
            }
          />
        </div>
        {data.hero.metrics.map((m, idx) => (
          <CollapsibleItem
            key={idx}
            badge={m.num}
            title={m.label}
            onMoveUp={
              idx > 0
                ? () =>
                    onChange({
                      ...data,
                      hero: {
                        ...data.hero,
                        metrics: moveItem(data.hero.metrics, idx, idx - 1),
                      },
                    })
                : undefined
            }
            onMoveDown={
              idx < data.hero.metrics.length - 1
                ? () =>
                    onChange({
                      ...data,
                      hero: {
                        ...data.hero,
                        metrics: moveItem(data.hero.metrics, idx, idx + 1),
                      },
                    })
                : undefined
            }
            onDelete={() =>
              onChange({
                ...data,
                hero: {
                  ...data.hero,
                  metrics: data.hero.metrics.filter((_, i) => i !== idx),
                },
              })
            }
          >
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <Field
                label="Number"
                value={m.num}
                onChange={(v) => {
                  const next = [...data.hero.metrics];
                  next[idx] = { ...m, num: v };
                  onChange({ ...data, hero: { ...data.hero, metrics: next } });
                }}
              />
              <div className="sm:col-span-2">
                <Field
                  label="Label"
                  value={m.label}
                  onChange={(v) => {
                    const next = [...data.hero.metrics];
                    next[idx] = { ...m, label: v };
                    onChange({ ...data, hero: { ...data.hero, metrics: next } });
                  }}
                />
              </div>
            </div>
          </CollapsibleItem>
        ))}
      </div>
    </SectionCard>
  );
}

export function AboutHeritageEditor({
  data,
  onChange,
}: {
  data: AboutPageCmsData;
  onChange: (next: AboutPageCmsData) => void;
}) {
  const addChapter = () =>
    onChange({
      ...data,
      chapters: [
        ...data.chapters,
        {
          src: "",
          alt: "",
          tab: "New",
          kicker: "",
          title: "New Chapter",
          copy: "",
          stat: "",
          statDesc: "",
        },
      ],
    });

  return (
    <SectionCard
      title="Heritage & Legacy Chapters"
      description="Tabbed editorial timeline on /about."
      action={<AddButton label="Add Chapter" onClick={addChapter} />}
    >
      <Field
        label="Section Tag"
        value={data.heritageTag}
        onChange={(v) => onChange({ ...data, heritageTag: v })}
      />
      {data.chapters.length === 0 ? (
        <EmptyState
          title="No chapters yet"
          description="Add a timeline chapter."
          actionLabel="Add Chapter"
          onAction={addChapter}
        />
      ) : (
        <div className="space-y-3">
          {data.chapters.map((chap, idx) => (
            <CollapsibleItem
              key={idx}
              badge={chap.tab}
              title={chap.title}
              subtitle={chap.kicker}
              previewImage={chap.src}
              defaultOpen={idx === 0}
              onMoveUp={
                idx > 0
                  ? () =>
                      onChange({
                        ...data,
                        chapters: moveItem(data.chapters, idx, idx - 1),
                      })
                  : undefined
              }
              onMoveDown={
                idx < data.chapters.length - 1
                  ? () =>
                      onChange({
                        ...data,
                        chapters: moveItem(data.chapters, idx, idx + 1),
                      })
                  : undefined
              }
              onDuplicate={() => {
                const next = [...data.chapters];
                next.splice(idx + 1, 0, { ...chap, title: `${chap.title} (Copy)` });
                onChange({ ...data, chapters: next });
              }}
              onDelete={() =>
                onChange({
                  ...data,
                  chapters: data.chapters.filter((_, i) => i !== idx),
                })
              }
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Field
                  label="Tab Label"
                  value={chap.tab}
                  onChange={(v) => {
                    const next = [...data.chapters];
                    next[idx] = { ...chap, tab: v };
                    onChange({ ...data, chapters: next });
                  }}
                />
                <Field
                  label="Kicker"
                  value={chap.kicker}
                  onChange={(v) => {
                    const next = [...data.chapters];
                    next[idx] = { ...chap, kicker: v };
                    onChange({ ...data, chapters: next });
                  }}
                />
              </div>
              <Field
                label="Title"
                value={chap.title}
                onChange={(v) => {
                  const next = [...data.chapters];
                  next[idx] = { ...chap, title: v };
                  onChange({ ...data, chapters: next });
                }}
              />
              <TextArea
                label="Story Copy"
                value={chap.copy}
                onChange={(v) => {
                  const next = [...data.chapters];
                  next[idx] = { ...chap, copy: v };
                  onChange({ ...data, chapters: next });
                }}
              />
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Field
                  label="Stat Figure"
                  value={chap.stat}
                  onChange={(v) => {
                    const next = [...data.chapters];
                    next[idx] = { ...chap, stat: v };
                    onChange({ ...data, chapters: next });
                  }}
                />
                <Field
                  label="Stat Description"
                  value={chap.statDesc}
                  onChange={(v) => {
                    const next = [...data.chapters];
                    next[idx] = { ...chap, statDesc: v };
                    onChange({ ...data, chapters: next });
                  }}
                />
              </div>
              <MediaUploadInput
                label="Chapter Photo"
                value={chap.src}
                onChange={(v) => {
                  const next = [...data.chapters];
                  next[idx] = { ...chap, src: v };
                  onChange({ ...data, chapters: next });
                }}
              />
              <Field
                label="Image Alt Text"
                value={chap.alt}
                onChange={(v) => {
                  const next = [...data.chapters];
                  next[idx] = { ...chap, alt: v };
                  onChange({ ...data, chapters: next });
                }}
              />
            </CollapsibleItem>
          ))}
        </div>
      )}
    </SectionCard>
  );
}

export function AboutFounderEditor({
  data,
  onChange,
}: {
  data: AboutPageCmsData;
  onChange: (next: AboutPageCmsData) => void;
}) {
  const pillars = data.founder.pillars || [];
  const addPillar = () =>
    onChange({
      ...data,
      founder: {
        ...data.founder,
        pillars: [
          ...pillars,
          {
            num: String(pillars.length + 1).padStart(2, "0"),
            title: "New Pillar",
            detail: "",
          },
        ],
      },
    });

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-zinc-800/80 bg-zinc-900/50 px-4 py-3 text-xs text-zinc-300">
        <span className="font-medium uppercase tracking-wider text-zinc-400">
          On-site order (2 phases):
        </span>{" "}
        <span className="text-zinc-100">
          01 / 02 {data.founder.name || "Founder"}
        </span>
        <span className="mx-2 text-zinc-600">→</span>
        <span className="text-zinc-100">
          02 / 02{" "}
          {(data.founder.leaders && data.founder.leaders.length > 0
            ? data.founder.leaders.map((l) => l.name)
            : data.founder.successors || []
          )
            .filter(Boolean)
            .join(" & ")}
        </span>
      </div>

      <SectionCard
        title="Phase 01 · Founder Profile"
        description="Shown first (01 / 02) on /about — portrait on the left, text on the right. Add, update, crop, or delete the photo below."
      >
        <Field
          label="Section Tag"
          value={data.founder.sectionTag}
          onChange={(v) =>
            onChange({ ...data, founder: { ...data.founder, sectionTag: v } })
          }
        />
        <CollapsibleItem
          badge="01 / 02"
          title={data.founder.name || "Founder"}
          subtitle={data.founder.role}
          previewImage={data.founder.image}
          defaultOpen
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field
              label="Founder Name"
              value={data.founder.name}
              onChange={(v) =>
                onChange({ ...data, founder: { ...data.founder, name: v } })
              }
            />
            <Field
              label="Role / Title"
              value={data.founder.role}
              onChange={(v) =>
                onChange({ ...data, founder: { ...data.founder, role: v } })
              }
            />
          </div>
          <TextArea
            label="Biography"
            value={data.founder.bio}
            onChange={(v) =>
              onChange({ ...data, founder: { ...data.founder, bio: v } })
            }
          />
          <MediaUploadInput
            label={`${data.founder.name || "Founder"} Photo`}
            value={data.founder.image}
            onChange={(v) =>
              onChange({ ...data, founder: { ...data.founder, image: v } })
            }
          />
          <Field
            label="Image Alt Text"
            value={data.founder.imageAlt}
            onChange={(imageAlt) =>
              onChange({ ...data, founder: { ...data.founder, imageAlt } })
            }
          />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field
              label="Caption Left"
              value={data.founder.captionLeft}
              onChange={(v) =>
                onChange({
                  ...data,
                  founder: { ...data.founder, captionLeft: v },
                })
              }
            />
            <Field
              label="Caption Right"
              value={data.founder.captionRight}
              onChange={(v) =>
                onChange({
                  ...data,
                  founder: { ...data.founder, captionRight: v },
                })
              }
            />
          </div>
        </CollapsibleItem>
      </SectionCard>
      <SectionCard
        title="Phase 02 · Second Generation (Side by Side)"
        description="Shown together in Phase 02 (02 / 02) on /about — 1st card on the left (Kishor B. Pawar), 2nd card on the right (Rahul B. Pawar). Use the arrows to reorder."
      >
        <Field
          label="Generation heading"
          value={data.founder.successorRole}
          onChange={(successorRole) =>
            onChange({ ...data, founder: { ...data.founder, successorRole } })
          }
        />
        <TextArea
          label="Succession and current leadership"
          value={data.founder.successorBio}
          onChange={(successorBio) =>
            onChange({ ...data, founder: { ...data.founder, successorBio } })
          }
        />
        <div className="grid grid-cols-1 gap-3 border-t border-zinc-800/80 pt-4 xl:grid-cols-2">
          {(data.founder.leaders && data.founder.leaders.length > 0
            ? data.founder.leaders
            : (data.founder.successors || []).map((name) => ({
                name,
                role: data.founder.successorRole || "Second generation",
                bio: "",
                image: "",
                imageAlt: `Portrait of ${name}`,
              }))
          ).map((leader, idx, allLeaders) => {
            const commitLeaders = (next: typeof allLeaders) => {
              const successors: [string, string] = [
                next[0]?.name ?? data.founder.successors[0],
                next[1]?.name ?? data.founder.successors[1],
              ];
              onChange({
                ...data,
                founder: { ...data.founder, leaders: next, successors },
              });
            };
            const updateLeader = (patch: Partial<typeof leader>) => {
              commitLeaders(
                allLeaders.map((item, i) =>
                  i === idx ? { ...item, ...patch } : item
                )
              );
            };
            const positionLabel =
              idx === 0
                ? "Left · 1st"
                : idx === 1
                  ? "Right · 2nd"
                  : `#${idx + 1}`;
            return (
              <CollapsibleItem
                key={idx}
                badge={positionLabel}
                title={leader.name || `Leader ${idx + 1}`}
                subtitle={`${leader.role || "Second generation"} · Phase 02 / 02`}
                previewImage={leader.image}
                defaultOpen
                onMoveUp={
                  idx > 0
                    ? () => commitLeaders(moveItem(allLeaders, idx, idx - 1))
                    : undefined
                }
                onMoveDown={
                  idx < allLeaders.length - 1
                    ? () => commitLeaders(moveItem(allLeaders, idx, idx + 1))
                    : undefined
                }
              >
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <Field
                    label="Full Name"
                    value={leader.name}
                    onChange={(v) => updateLeader({ name: v })}
                  />
                  <Field
                    label="Role / Label"
                    value={leader.role}
                    onChange={(v) => updateLeader({ role: v })}
                  />
                </div>
                <TextArea
                  label="Individual Bio (optional)"
                  value={leader.bio}
                  onChange={(v) => updateLeader({ bio: v })}
                />
                <MediaUploadInput
                  label={`${leader.name || `Leader ${idx + 1}`} Photo`}
                  value={leader.image}
                  onChange={(v) => updateLeader({ image: v })}
                />
                <Field
                  label="Image Alt Text"
                  value={leader.imageAlt}
                  onChange={(v) => updateLeader({ imageAlt: v })}
                />
              </CollapsibleItem>
            );
          })}
        </div>
      </SectionCard>

      <SectionCard
        title="Core Operating Pillars"
        description="Numbered ethos pillars directly below the founder profile."
        action={<AddButton label="Add Pillar" onClick={addPillar} />}
      >
        <Field
          label="Pillars Section Tag"
          value={data.founder.pillarsTag}
          onChange={(v) =>
            onChange({ ...data, founder: { ...data.founder, pillarsTag: v } })
          }
        />
        {pillars.length === 0 ? (
          <EmptyState
            title="No pillars yet"
            description="Add an operating pillar."
            actionLabel="Add Pillar"
            onAction={addPillar}
          />
        ) : (
          <div className="space-y-3">
            {pillars.map((pillar, idx) => (
              <CollapsibleItem
                key={idx}
                badge={pillar.num}
                title={pillar.title}
                subtitle={pillar.detail}
                onMoveUp={
                  idx > 0
                    ? () =>
                        onChange({
                          ...data,
                          founder: {
                            ...data.founder,
                            pillars: moveItem(pillars, idx, idx - 1),
                          },
                        })
                    : undefined
                }
                onMoveDown={
                  idx < pillars.length - 1
                    ? () =>
                        onChange({
                          ...data,
                          founder: {
                            ...data.founder,
                            pillars: moveItem(pillars, idx, idx + 1),
                          },
                        })
                    : undefined
                }
                onDelete={() =>
                  onChange({
                    ...data,
                    founder: {
                      ...data.founder,
                      pillars: pillars.filter((_, i) => i !== idx),
                    },
                  })
                }
              >
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <Field
                    label="Number"
                    value={pillar.num}
                    onChange={(v) => {
                      const next = [...pillars];
                      next[idx] = { ...pillar, num: v };
                      onChange({
                        ...data,
                        founder: { ...data.founder, pillars: next },
                      });
                    }}
                  />
                  <div className="sm:col-span-2">
                    <Field
                      label="Title"
                      value={pillar.title}
                      onChange={(v) => {
                        const next = [...pillars];
                        next[idx] = { ...pillar, title: v };
                        onChange({
                          ...data,
                          founder: { ...data.founder, pillars: next },
                        });
                      }}
                    />
                  </div>
                </div>
                <TextArea
                  label="Detail"
                  value={pillar.detail}
                  onChange={(v) => {
                    const next = [...pillars];
                    next[idx] = { ...pillar, detail: v };
                    onChange({
                      ...data,
                      founder: { ...data.founder, pillars: next },
                    });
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

export function AboutSectorsEditor({
  data,
  onChange,
}: {
  data: AboutPageCmsData;
  onChange: (next: AboutPageCmsData) => void;
}) {
  const addCard = () =>
    onChange({
      ...data,
      sectorsSection: {
        ...data.sectorsSection,
        cards: [
          ...data.sectorsSection.cards,
          {
            id: `sector-${Date.now()}`,
            code: String(data.sectorsSection.cards.length + 1).padStart(2, "0"),
            name: "New Sector",
            image: "",
            alt: "",
            sector: "commercial",
          },
        ],
      },
    });

  return (
    <SectionCard
      title="7 Core Sectors Served"
      description="Grid of sector cards on /about."
      action={<AddButton label="Add Sector Card" onClick={addCard} />}
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Field
          label="Section Tag"
          value={data.sectorsSection.tag}
          onChange={(v) =>
            onChange({
              ...data,
              sectorsSection: { ...data.sectorsSection, tag: v },
            })
          }
        />
        <Field
          label="Heading"
          value={data.sectorsSection.heading}
          onChange={(v) =>
            onChange({
              ...data,
              sectorsSection: { ...data.sectorsSection, heading: v },
            })
          }
        />
        <Field
          label="Link CTA"
          value={data.sectorsSection.ctaLabel}
          onChange={(v) =>
            onChange({
              ...data,
              sectorsSection: { ...data.sectorsSection, ctaLabel: v },
            })
          }
        />
      </div>
      {data.sectorsSection.cards.length === 0 ? (
        <EmptyState
          title="No sector cards"
          description="Add your first sector card."
          actionLabel="Add Sector Card"
          onAction={addCard}
        />
      ) : (
        <div className="space-y-3">
          {data.sectorsSection.cards.map((card, idx) => (
            <CollapsibleItem
              key={card.id || idx}
              badge={card.code}
              title={card.name}
              subtitle={`Filter: ${card.sector}`}
              previewImage={card.image}
              onMoveUp={
                idx > 0
                  ? () =>
                      onChange({
                        ...data,
                        sectorsSection: {
                          ...data.sectorsSection,
                          cards: moveItem(data.sectorsSection.cards, idx, idx - 1),
                        },
                      })
                  : undefined
              }
              onMoveDown={
                idx < data.sectorsSection.cards.length - 1
                  ? () =>
                      onChange({
                        ...data,
                        sectorsSection: {
                          ...data.sectorsSection,
                          cards: moveItem(data.sectorsSection.cards, idx, idx + 1),
                        },
                      })
                  : undefined
              }
              onDuplicate={() => {
                const next = [...data.sectorsSection.cards];
                next.splice(idx + 1, 0, {
                  ...card,
                  id: `sector-${Date.now()}`,
                  name: `${card.name} (Copy)`,
                });
                onChange({
                  ...data,
                  sectorsSection: { ...data.sectorsSection, cards: next },
                });
              }}
              onDelete={() =>
                onChange({
                  ...data,
                  sectorsSection: {
                    ...data.sectorsSection,
                    cards: data.sectorsSection.cards.filter((_, i) => i !== idx),
                  },
                })
              }
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <Field
                  label="Code"
                  value={card.code}
                  onChange={(v) => {
                    const next = [...data.sectorsSection.cards];
                    next[idx] = { ...card, code: v };
                    onChange({
                      ...data,
                      sectorsSection: { ...data.sectorsSection, cards: next },
                    });
                  }}
                />
                <Field
                  label="Sector Name"
                  value={card.name}
                  onChange={(v) => {
                    const next = [...data.sectorsSection.cards];
                    next[idx] = { ...card, name: v };
                    onChange({
                      ...data,
                      sectorsSection: { ...data.sectorsSection, cards: next },
                    });
                  }}
                />
                <SelectField
                  label="Links to Projects Filter"
                  value={card.sector}
                  options={SECTOR_FILTER_OPTS}
                  onChange={(v) => {
                    const next = [...data.sectorsSection.cards];
                    next[idx] = { ...card, sector: v };
                    onChange({
                      ...data,
                      sectorsSection: { ...data.sectorsSection, cards: next },
                    });
                  }}
                />
              </div>
              <MediaUploadInput
                label="Sector Card Image"
                value={card.image}
                onChange={(v) => {
                  const next = [...data.sectorsSection.cards];
                  next[idx] = { ...card, image: v };
                  onChange({
                    ...data,
                    sectorsSection: { ...data.sectorsSection, cards: next },
                  });
                }}
              />
              <Field
                label="Image Alt Text"
                value={card.alt}
                onChange={(v) => {
                  const next = [...data.sectorsSection.cards];
                  next[idx] = { ...card, alt: v };
                  onChange({
                    ...data,
                    sectorsSection: { ...data.sectorsSection, cards: next },
                  });
                }}
              />
            </CollapsibleItem>
          ))}
        </div>
      )}
    </SectionCard>
  );
}

export function AboutMethodologyEditor({
  data,
  onChange,
}: {
  data: AboutPageCmsData;
  onChange: (next: AboutPageCmsData) => void;
}) {
  const stages = data.methodology.stages || [];
  const addStage = () =>
    onChange({
      ...data,
      methodology: {
        ...data.methodology,
        stages: [
          ...stages,
          {
            num: String(stages.length + 1).padStart(2, "0"),
            title: "New Stage",
            copy: "",
          },
        ],
      },
    });

  return (
    <SectionCard
      title="Six-Stage Delivery Methodology"
      description="Governance protocol cards on /about."
      action={<AddButton label="Add Stage" onClick={addStage} />}
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field
          label="Section Tag"
          value={data.methodology.tag}
          onChange={(v) =>
            onChange({
              ...data,
              methodology: { ...data.methodology, tag: v },
            })
          }
        />
        <Field
          label="Heading"
          value={data.methodology.heading}
          onChange={(v) =>
            onChange({
              ...data,
              methodology: { ...data.methodology, heading: v },
            })
          }
        />
      </div>
      <TextArea
        label="Intro Copy"
        value={data.methodology.intro}
        onChange={(v) =>
          onChange({
            ...data,
            methodology: { ...data.methodology, intro: v },
          })
        }
      />
      <div className="space-y-3">
        {stages.map((stage, idx) => (
          <CollapsibleItem
            key={idx}
            badge={stage.num}
            title={stage.title}
            subtitle={stage.copy}
            onMoveUp={
              idx > 0
                ? () =>
                    onChange({
                      ...data,
                      methodology: {
                        ...data.methodology,
                        stages: moveItem(stages, idx, idx - 1),
                      },
                    })
                : undefined
            }
            onMoveDown={
              idx < stages.length - 1
                ? () =>
                    onChange({
                      ...data,
                      methodology: {
                        ...data.methodology,
                        stages: moveItem(stages, idx, idx + 1),
                      },
                    })
                : undefined
            }
            onDelete={() =>
              onChange({
                ...data,
                methodology: {
                  ...data.methodology,
                  stages: stages.filter((_, i) => i !== idx),
                },
              })
            }
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <Field
                label="Stage Number"
                value={stage.num}
                onChange={(v) => {
                  const next = [...stages];
                  next[idx] = { ...stage, num: v };
                  onChange({
                    ...data,
                    methodology: { ...data.methodology, stages: next },
                  });
                }}
              />
              <div className="sm:col-span-2">
                <Field
                  label="Stage Title"
                  value={stage.title}
                  onChange={(v) => {
                    const next = [...stages];
                    next[idx] = { ...stage, title: v };
                    onChange({
                      ...data,
                      methodology: { ...data.methodology, stages: next },
                    });
                  }}
                />
              </div>
            </div>
            <TextArea
              label="Description"
              value={stage.copy}
              onChange={(v) => {
                const next = [...stages];
                next[idx] = { ...stage, copy: v };
                onChange({
                  ...data,
                  methodology: { ...data.methodology, stages: next },
                });
              }}
            />
          </CollapsibleItem>
        ))}
      </div>
    </SectionCard>
  );
}

export function AboutTrustedEditor({
  data,
  onChange,
}: {
  data: AboutPageCmsData;
  onChange: (next: AboutPageCmsData) => void;
}) {
  return (
    <SectionCard
      title="Trusted By Leading Companies"
      description="Header copy displayed above the infinite partner logo marquee on /about."
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field
          label="Kicker"
          value={data.trustedCompanies.kicker}
          onChange={(v) =>
            onChange({
              ...data,
              trustedCompanies: { ...data.trustedCompanies, kicker: v },
            })
          }
        />
        <Field
          label="Heading"
          value={data.trustedCompanies.heading}
          onChange={(v) =>
            onChange({
              ...data,
              trustedCompanies: { ...data.trustedCompanies, heading: v },
            })
          }
        />
      </div>
      <div className="rounded-lg border border-zinc-800 bg-zinc-950/60 p-4 text-xs text-zinc-400">
        To add, edit, reorder, or delete the actual partner logos in the
        marquee, go to{" "}
        <Link
          href="/admin/home/clients"
          className="font-medium text-white underline underline-offset-4"
        >
          Home Page → Client Partnerships & Logos
        </Link>
        .
      </div>
    </SectionCard>
  );
}

export function AboutManufacturingEditor({
  data,
  onChange,
}: {
  data: AboutPageCmsData;
  onChange: (next: AboutPageCmsData) => void;
}) {
  return (
    <div className="space-y-6">
      <SectionCard
        title="In-House Manufacturing & Factories"
        description="Factories copy, dual collage images, technical specs, locations, and closing CTA."
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field
            label="Section Tag"
            value={data.manufacturing.tag}
            onChange={(v) =>
              onChange({
                ...data,
                manufacturing: { ...data.manufacturing, tag: v },
              })
            }
          />
          <Field
            label="Heading"
            value={data.manufacturing.heading}
            onChange={(v) =>
              onChange({
                ...data,
                manufacturing: { ...data.manufacturing, heading: v },
              })
            }
          />
        </div>
        <TextArea
          label="Paragraph 1"
          value={data.manufacturing.paragraph1}
          onChange={(v) =>
            onChange({
              ...data,
              manufacturing: { ...data.manufacturing, paragraph1: v },
            })
          }
        />
        <TextArea
          label="Paragraph 2"
          value={data.manufacturing.paragraph2}
          onChange={(v) =>
            onChange({
              ...data,
              manufacturing: { ...data.manufacturing, paragraph2: v },
            })
          }
        />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <MediaUploadInput
            label="Primary Collage Image"
            value={data.manufacturing.imageMain}
            onChange={(v) =>
              onChange({
                ...data,
                manufacturing: { ...data.manufacturing, imageMain: v },
              })
            }
          />
          <MediaUploadInput
            label="Inset Collage Image"
            value={data.manufacturing.imageInset}
            onChange={(v) =>
              onChange({
                ...data,
                manufacturing: { ...data.manufacturing, imageInset: v },
              })
            }
          />
        </div>
      </SectionCard>

      <SectionCard
        title={`Factory Specifications (${data.manufacturing.specs.length})`}
        action={
          <AddButton
            label="Add Spec"
            variant="secondary"
            onClick={() =>
              onChange({
                ...data,
                manufacturing: {
                  ...data.manufacturing,
                  specs: [...data.manufacturing.specs, { key: "", val: "" }],
                },
              })
            }
          />
        }
      >
        <div className="space-y-3">
          {data.manufacturing.specs.map((spec, idx) => (
            <CollapsibleItem
              key={idx}
              title={spec.key || `Spec #${idx + 1}`}
              subtitle={spec.val}
              onMoveUp={
                idx > 0
                  ? () =>
                      onChange({
                        ...data,
                        manufacturing: {
                          ...data.manufacturing,
                          specs: moveItem(data.manufacturing.specs, idx, idx - 1),
                        },
                      })
                  : undefined
              }
              onMoveDown={
                idx < data.manufacturing.specs.length - 1
                  ? () =>
                      onChange({
                        ...data,
                        manufacturing: {
                          ...data.manufacturing,
                          specs: moveItem(data.manufacturing.specs, idx, idx + 1),
                        },
                      })
                  : undefined
              }
              onDelete={() =>
                onChange({
                  ...data,
                  manufacturing: {
                    ...data.manufacturing,
                    specs: data.manufacturing.specs.filter((_, i) => i !== idx),
                  },
                })
              }
            >
              <Field
                label="Label"
                value={spec.key}
                onChange={(v) => {
                  const next = [...data.manufacturing.specs];
                  next[idx] = { ...spec, key: v };
                  onChange({
                    ...data,
                    manufacturing: { ...data.manufacturing, specs: next },
                  });
                }}
              />
              <TextArea
                label="Description"
                rows={2}
                value={spec.val}
                onChange={(v) => {
                  const next = [...data.manufacturing.specs];
                  next[idx] = { ...spec, val: v };
                  onChange({
                    ...data,
                    manufacturing: { ...data.manufacturing, specs: next },
                  });
                }}
              />
            </CollapsibleItem>
          ))}
        </div>
      </SectionCard>

      <SectionCard
        title={`Office & Factory Locations (${data.manufacturing.locations.length})`}
        action={
          <AddButton
            label="Add Location"
            variant="secondary"
            onClick={() =>
              onChange({
                ...data,
                manufacturing: {
                  ...data.manufacturing,
                  locations: [
                    ...data.manufacturing.locations,
                    { title: "New Location", copy: "" },
                  ],
                },
              })
            }
          />
        }
      >
        <div className="space-y-3">
          {data.manufacturing.locations.map((loc, idx) => (
            <CollapsibleItem
              key={idx}
              title={loc.title}
              subtitle={loc.copy}
              onMoveUp={
                idx > 0
                  ? () =>
                      onChange({
                        ...data,
                        manufacturing: {
                          ...data.manufacturing,
                          locations: moveItem(
                            data.manufacturing.locations,
                            idx,
                            idx - 1
                          ),
                        },
                      })
                  : undefined
              }
              onMoveDown={
                idx < data.manufacturing.locations.length - 1
                  ? () =>
                      onChange({
                        ...data,
                        manufacturing: {
                          ...data.manufacturing,
                          locations: moveItem(
                            data.manufacturing.locations,
                            idx,
                            idx + 1
                          ),
                        },
                      })
                  : undefined
              }
              onDelete={() =>
                onChange({
                  ...data,
                  manufacturing: {
                    ...data.manufacturing,
                    locations: data.manufacturing.locations.filter(
                      (_, i) => i !== idx
                    ),
                  },
                })
              }
            >
              <Field
                label="Location Title"
                value={loc.title}
                onChange={(v) => {
                  const next = [...data.manufacturing.locations];
                  next[idx] = { ...loc, title: v };
                  onChange({
                    ...data,
                    manufacturing: { ...data.manufacturing, locations: next },
                  });
                }}
              />
              <TextArea
                label="Address / Details"
                rows={2}
                value={loc.copy}
                onChange={(v) => {
                  const next = [...data.manufacturing.locations];
                  next[idx] = { ...loc, copy: v };
                  onChange({
                    ...data,
                    manufacturing: { ...data.manufacturing, locations: next },
                  });
                }}
              />
            </CollapsibleItem>
          ))}
        </div>
      </SectionCard>

      <SectionCard title="Closing Call-To-Action Band">
        <Field
          label="Headline"
          value={data.closing.title}
          onChange={(v) =>
            onChange({ ...data, closing: { ...data.closing, title: v } })
          }
        />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field
            label="Primary CTA Label"
            value={data.closing.ctaLabel}
            onChange={(v) =>
              onChange({ ...data, closing: { ...data.closing, ctaLabel: v } })
            }
          />
          <Field
            label="Phone Number"
            value={data.closing.phone}
            onChange={(v) =>
              onChange({ ...data, closing: { ...data.closing, phone: v } })
            }
          />
        </div>
      </SectionCard>
    </div>
  );
}

export function AboutPageEditor({
  data,
  onChange,
}: {
  data: AboutPageCmsData;
  onChange: (next: AboutPageCmsData) => void;
}) {
  return (
    <div className="space-y-6">
      <AboutHeroEditor data={data} onChange={onChange} />
      <AboutHeritageEditor data={data} onChange={onChange} />
      <AboutFounderEditor data={data} onChange={onChange} />
      <AboutSectorsEditor data={data} onChange={onChange} />
      <AboutMethodologyEditor data={data} onChange={onChange} />
      <AboutTrustedEditor data={data} onChange={onChange} />
      <AboutManufacturingEditor data={data} onChange={onChange} />
    </div>
  );
}

export function ProjectsPageEditor({
  data,
  onChange,
}: {
  data: ProjectsPageCmsData;
  onChange: (next: ProjectsPageCmsData) => void;
}) {
  return (
    <div className="space-y-6">
      <SectionCard
        title="Projects Page Hero"
        description="Hero text, background photo, and metrics on /projects."
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field
            label="Top Meta Left"
            value={data.hero.metaLeft}
            onChange={(v) =>
              onChange({ ...data, hero: { ...data.hero, metaLeft: v } })
            }
          />
          <Field
            label="Top Meta Right"
            value={data.hero.metaRight}
            onChange={(v) =>
              onChange({ ...data, hero: { ...data.hero, metaRight: v } })
            }
          />
        </div>
        <Field
          label="Overline"
          value={data.hero.overline}
          onChange={(v) =>
            onChange({ ...data, hero: { ...data.hero, overline: v } })
          }
        />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Field
            label="Headline Line 1"
            value={data.hero.headlineLine1}
            onChange={(v) =>
              onChange({ ...data, hero: { ...data.hero, headlineLine1: v } })
            }
          />
          <Field
            label="Line 2 (Italic)"
            value={data.hero.headlineLine2Italic}
            onChange={(v) =>
              onChange({
                ...data,
                hero: { ...data.hero, headlineLine2Italic: v },
              })
            }
          />
          <Field
            label="Line 2 (Plain)"
            value={data.hero.headlineLine2Plain}
            onChange={(v) =>
              onChange({
                ...data,
                hero: { ...data.hero, headlineLine2Plain: v },
              })
            }
          />
        </div>
        <TextArea
          label="Hero Summary"
          value={data.hero.summary}
          onChange={(v) =>
            onChange({ ...data, hero: { ...data.hero, summary: v } })
          }
        />
        <MediaUploadInput
          label="Hero Background Image"
          value={data.hero.image}
          onChange={(v) =>
            onChange({ ...data, hero: { ...data.hero, image: v } })
          }
        />

        <div className="space-y-3 border-t border-zinc-800/80 pt-4">
          <div className="flex items-center justify-between">
            <p className="text-[11px] font-medium uppercase tracking-wider text-zinc-400">
              Portfolio Highlight Metrics ({data.hero.metrics.length})
            </p>
            <AddButton
              label="Add Metric"
              variant="secondary"
              onClick={() =>
                onChange({
                  ...data,
                  hero: {
                    ...data.hero,
                    metrics: [
                      ...data.hero.metrics,
                      { num: "00", label: "New Metric" },
                    ],
                  },
                })
              }
            />
          </div>
          {data.hero.metrics.map((m, idx) => (
            <CollapsibleItem
              key={idx}
              badge={m.num}
              title={m.label}
              onMoveUp={
                idx > 0
                  ? () =>
                      onChange({
                        ...data,
                        hero: {
                          ...data.hero,
                          metrics: moveItem(data.hero.metrics, idx, idx - 1),
                        },
                      })
                  : undefined
              }
              onMoveDown={
                idx < data.hero.metrics.length - 1
                  ? () =>
                      onChange({
                        ...data,
                        hero: {
                          ...data.hero,
                          metrics: moveItem(data.hero.metrics, idx, idx + 1),
                        },
                      })
                  : undefined
              }
              onDelete={() =>
                onChange({
                  ...data,
                  hero: {
                    ...data.hero,
                    metrics: data.hero.metrics.filter((_, i) => i !== idx),
                  },
                })
              }
            >
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <Field
                  label="Number"
                  value={m.num}
                  onChange={(v) => {
                    const next = [...data.hero.metrics];
                    next[idx] = { ...m, num: v };
                    onChange({
                      ...data,
                      hero: { ...data.hero, metrics: next },
                    });
                  }}
                />
                <div className="sm:col-span-2">
                  <Field
                    label="Label"
                    value={m.label}
                    onChange={(v) => {
                      const next = [...data.hero.metrics];
                      next[idx] = { ...m, label: v };
                      onChange({
                        ...data,
                        hero: { ...data.hero, metrics: next },
                      });
                    }}
                  />
                </div>
              </div>
            </CollapsibleItem>
          ))}
        </div>
      </SectionCard>

      <SectionCard
        title="Before & After Comparison Copy"
        description="Text and labels beside the scroll wiper on /projects."
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field
            label="Tag"
            value={data.craftSection.tag}
            onChange={(v) =>
              onChange({
                ...data,
                craftSection: { ...data.craftSection, tag: v },
              })
            }
          />
          <Field
            label="CTA Label"
            value={data.craftSection.ctaLabel}
            onChange={(v) =>
              onChange({
                ...data,
                craftSection: { ...data.craftSection, ctaLabel: v },
              })
            }
          />
        </div>
        <Field
          label="Heading"
          value={data.craftSection.heading}
          onChange={(v) =>
            onChange({
              ...data,
              craftSection: { ...data.craftSection, heading: v },
            })
          }
        />
        <TextArea
          label="Description"
          value={data.craftSection.copy}
          onChange={(v) =>
            onChange({
              ...data,
              craftSection: { ...data.craftSection, copy: v },
            })
          }
        />
        <StringListEditor
          label="Wiper Study Tab Labels"
          items={data.craftSection.wiperLabels}
          onChange={(next) =>
            onChange({
              ...data,
              craftSection: { ...data.craftSection, wiperLabels: next },
            })
          }
        />
      </SectionCard>

      <SectionCard title="Closing Band">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field
            label="Heading"
            value={data.closingBand.title}
            onChange={(v) =>
              onChange({
                ...data,
                closingBand: { ...data.closingBand, title: v },
              })
            }
          />
          <Field
            label="CTA Label"
            value={data.closingBand.ctaLabel}
            onChange={(v) =>
              onChange({
                ...data,
                closingBand: { ...data.closingBand, ctaLabel: v },
              })
            }
          />
        </div>
      </SectionCard>
    </div>
  );
}

export function ContactPageEditor({
  data,
  onChange,
}: {
  data: ContactPageCmsData;
  onChange: (next: ContactPageCmsData) => void;
}) {
  return (
    <SectionCard
      title="Contact Page (/contact)"
      description="All headline copy and contact details displayed on the Contact page."
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field
          label="Eyebrow"
          value={data.eyebrow}
          onChange={(v) => onChange({ ...data, eyebrow: v })}
        />
        <Field
          label="Main Title"
          value={data.title}
          onChange={(v) => onChange({ ...data, title: v })}
        />
      </div>
      <TextArea
        label="Lead Paragraph"
        value={data.lead}
        onChange={(v) => onChange({ ...data, lead: v })}
      />
      <Field
        label="Office Section Label"
        value={data.officeLabel}
        onChange={(v) => onChange({ ...data, officeLabel: v })}
      />
      <TextArea
        label="Office Address (Fallback)"
        rows={2}
        value={data.address}
        onChange={(v) => onChange({ ...data, address: v })}
      />
      <Field
        label="Office Google Maps URL (Fallback)"
        type="url"
        placeholder="https://maps.google.com/..."
        value={data.addressMapUrl || ""}
        onChange={(v) => onChange({ ...data, addressMapUrl: v })}
      />
      <div className="border-t border-zinc-800/80 pt-4">
        <LocationsListEditor
          title="Contact Page Locations & Map Links"
          items={data.locations || []}
          onChange={(locations) => onChange({ ...data, locations })}
        />
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field
          label="Email Label"
          value={data.emailLabel}
          onChange={(v) => onChange({ ...data, emailLabel: v })}
        />
        <Field
          label="Email Address"
          type="email"
          value={data.email}
          onChange={(v) => onChange({ ...data, email: v })}
        />
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field
          label="Phone Label"
          value={data.phoneLabel}
          onChange={(v) => onChange({ ...data, phoneLabel: v })}
        />
        <Field
          label="Phone Number"
          value={data.phone}
          onChange={(v) => onChange({ ...data, phone: v })}
        />
      </div>
      <Field
        label="Working Hours"
        value={data.hours}
        onChange={(v) => onChange({ ...data, hours: v })}
      />
    </SectionCard>
  );
}
