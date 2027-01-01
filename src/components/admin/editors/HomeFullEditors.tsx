"use client";

import Link from "next/link";

import type {
  FooterLinkItem,
  HomeCopyCmsData,
  HomeEnquiryCmsData,
  HomeHeroCmsData,
  HomeTransitionCmsData,
  HomeTurnkeyCmsData,
  HomeTurnkeyDisciplineItem,
  SiteNavigationCmsData,
  SiteSwitcherItem,
} from "@/lib/cms-defaults";
import type { NavItem } from "@/lib/site-data";
import {
  AddButton,
  CollapsibleItem,
  EmptyState,
  Field,
  MediaUploadInput,
  moveItem,
  ResponsivePhotoField,
  SectionCard,
  StringListEditor,
  TextArea,
} from "../ui";

export function HomeHeroEditor({
  data,
  onChange,
}: {
  data: HomeHeroCmsData;
  onChange: (next: HomeHeroCmsData) => void;
}) {
  return (
    <div className="space-y-6">
      <SectionCard
        title="Hero Headline & Copy"
        description="Primary headline, intro paragraph, button label, and captions at the top of the Home Page."
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field
            label="Headline Line 1"
            value={data.line1}
            onChange={(v) => onChange({ ...data, line1: v })}
          />
          <Field
            label="Headline Line 2"
            value={data.line2}
            onChange={(v) => onChange({ ...data, line2: v })}
          />
        </div>
        <Field
          label="Screen-Reader Brand Prefix"
          value={data.srHeading}
          onChange={(v) => onChange({ ...data, srHeading: v })}
        />
        <TextArea
          label="Intro Description"
          rows={3}
          value={data.intro}
          onChange={(v) => onChange({ ...data, intro: v })}
        />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Field
            label="CTA Button Label"
            value={data.ctaLabel}
            onChange={(v) => onChange({ ...data, ctaLabel: v })}
          />
          <Field
            label="CTA Destination Link"
            value={data.ctaHref}
            onChange={(v) => onChange({ ...data, ctaHref: v })}
            placeholder="/projects"
          />
          <Field
            label="Bottom Caption"
            value={data.caption}
            onChange={(v) => onChange({ ...data, caption: v })}
          />
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field
            label="Touch Reveal Hint"
            value={data.touchHint}
            onChange={(v) => onChange({ ...data, touchHint: v })}
          />
          <Field
            label="Scroll Indicator Label"
            value={data.scrollLabel}
            onChange={(v) => onChange({ ...data, scrollLabel: v })}
          />
        </div>
      </SectionCard>

      <SectionCard
        title="Entry Gate & Sound Prompt"
        description="First-visit gate button and audio cue labels displayed over the Hero."
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Field
            label="Enter Button Label"
            value={data.enterButtonLabel}
            onChange={(v) => onChange({ ...data, enterButtonLabel: v })}
          />
          <Field
            label="Sound On Label"
            value={data.enterSoundOn}
            onChange={(v) => onChange({ ...data, enterSoundOn: v })}
          />
          <Field
            label="Sound Off Label"
            value={data.enterSoundOff}
            onChange={(v) => onChange({ ...data, enterSoundOff: v })}
          />
          <Field
            label="Prompt Label"
            value={data.enterSoundTap}
            onChange={(v) => onChange({ ...data, enterSoundTap: v })}
          />
        </div>
      </SectionCard>

      <SectionCard
        title="Hero Photography & Linework Artwork"
        description="Main atrium photograph plus optional responsive variants and WebGL drawing layers."
      >
        <MediaUploadInput
          label="Primary Hero Image (1600w)"
          value={data.photo}
          onChange={(v) => onChange({ ...data, photo: v })}
        />
        <Field
          label="Image Alt Text"
          value={data.alt}
          onChange={(v) => onChange({ ...data, alt: v })}
        />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <MediaUploadInput
            label="Large Desktop Image (2400w)"
            compact
            value={data.photoLg}
            onChange={(v) => onChange({ ...data, photoLg: v })}
          />
          <MediaUploadInput
            label="4K Image (3840w)"
            compact
            value={data.photo4k}
            onChange={(v) => onChange({ ...data, photo4k: v })}
          />
          <MediaUploadInput
            label="Mobile Portrait Image (9:16)"
            compact
            defaultAspect="9:16"
            value={data.photoPortrait}
            onChange={(v) => onChange({ ...data, photoPortrait: v })}
          />
          <MediaUploadInput
            label="Fallback SVG Linework"
            compact
            value={data.svgDrawing}
            onChange={(v) => onChange({ ...data, svgDrawing: v })}
          />
        </div>
        <div className="grid grid-cols-1 gap-4 border-t border-zinc-800/80 pt-4 sm:grid-cols-2">
          <MediaUploadInput
            label="Sketch Colour Wash (Desktop)"
            compact
            value={data.pencilColour}
            onChange={(v) => onChange({ ...data, pencilColour: v })}
          />
          <MediaUploadInput
            label="Sketch Ink Lines (Desktop)"
            compact
            value={data.pencilLines}
            onChange={(v) => onChange({ ...data, pencilLines: v })}
          />
          <MediaUploadInput
            label="Sketch Colour Wash (Mobile)"
            compact
            value={data.pencilColourSm}
            onChange={(v) => onChange({ ...data, pencilColourSm: v })}
          />
          <MediaUploadInput
            label="Sketch Ink Lines (Mobile)"
            compact
            value={data.pencilLinesSm}
            onChange={(v) => onChange({ ...data, pencilLinesSm: v })}
          />
        </div>
      </SectionCard>
    </div>
  );
}

export function HomeDepartmentsHeaderEditor({
  copy,
  onChange,
}: {
  copy: HomeCopyCmsData;
  onChange: (next: HomeCopyCmsData) => void;
}) {
  return (
    <SectionCard
      title="Departments Section Label"
      description="Top kicker label displayed over the horizontal Departments showcase."
    >
      <Field
        label="Kicker Label"
        value={copy.departmentsKicker}
        onChange={(v) => onChange({ ...copy, departmentsKicker: v })}
        placeholder="Departments"
      />
    </SectionCard>
  );
}

export function HomeSelectedProjectsHeaderEditor({
  copy,
  onChange,
}: {
  copy: HomeCopyCmsData;
  onChange: (next: HomeCopyCmsData) => void;
}) {
  return (
    <SectionCard
      title="Section Heading & Button"
      description="Text and link displayed above and below the Home Page Selected Projects carousel."
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Field
          label="Label Prefix"
          value={copy.selectedProjectsPrefix}
          onChange={(v) => onChange({ ...copy, selectedProjectsPrefix: v })}
          hint="Auto-appends the current card count (e.g. 07)."
        />
        <Field
          label="Button Label"
          value={copy.selectedProjectsCta}
          onChange={(v) => onChange({ ...copy, selectedProjectsCta: v })}
        />
        <Field
          label="Button Destination"
          value={copy.selectedProjectsHref}
          onChange={(v) => onChange({ ...copy, selectedProjectsHref: v })}
        />
      </div>
    </SectionCard>
  );
}

export function HomeBeforeAfterHeaderEditor({
  copy,
  onChange,
}: {
  copy: HomeCopyCmsData;
  onChange: (next: HomeCopyCmsData) => void;
}) {
  return (
    <SectionCard
      title="Before & After Section Header & Labels"
      description="Logo mark, headline, subline, and photo caption labels for the comparison band."
    >
      <TextArea
        label="Headline (use Enter for line break)"
        rows={2}
        value={copy.beforeAfterHeadline}
        onChange={(v) => onChange({ ...copy, beforeAfterHeadline: v })}
      />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field
          label="Sublabel Left"
          value={copy.beforeAfterSubLeft}
          onChange={(v) => onChange({ ...copy, beforeAfterSubLeft: v })}
        />
        <Field
          label="Sublabel Right"
          value={copy.beforeAfterSubRight}
          onChange={(v) => onChange({ ...copy, beforeAfterSubRight: v })}
        />
        <Field
          label="Before Caption"
          value={copy.beforeLabel}
          onChange={(v) => onChange({ ...copy, beforeLabel: v })}
        />
        <Field
          label="After Caption"
          value={copy.afterLabel}
          onChange={(v) => onChange({ ...copy, afterLabel: v })}
        />
      </div>
      <MediaUploadInput
        label="Section Brand Mark Logo"
        compact
        value={copy.beforeAfterMark}
        onChange={(v) => onChange({ ...copy, beforeAfterMark: v })}
      />
    </SectionCard>
  );
}

export function HomeTransitionEditor({
  data,
  onChange,
}: {
  data: HomeTransitionCmsData;
  onChange: (next: HomeTransitionCmsData) => void;
}) {
  return (
    <div className="space-y-6">
      <SectionCard
        title="Full-Bleed Interlude Banner"
        description="Parallax pavilion banner between Selected Projects and the horizontal handoff band."
      >
        <Field
          label="Headline"
          value={data.interludeHeadline}
          onChange={(v) => onChange({ ...data, interludeHeadline: v })}
        />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Field
            label="Primary Button (Opens Enquiry)"
            value={data.interludePrimaryCta}
            onChange={(v) => onChange({ ...data, interludePrimaryCta: v })}
          />
          <Field
            label="Secondary Button Label"
            value={data.interludeSecondaryCta}
            onChange={(v) => onChange({ ...data, interludeSecondaryCta: v })}
          />
          <Field
            label="Secondary Button Link"
            value={data.interludeSecondaryHref}
            onChange={(v) => onChange({ ...data, interludeSecondaryHref: v })}
          />
        </div>
        <ResponsivePhotoField
          label="Banner Image"
          desktopLabel="Desktop Large (16:9 · 1600w)"
          mobileLabel="Mobile Portrait (9:16)"
          desktopValue={data.interludeImageLg}
          mobileValue={data.interludeMobileImage || ""}
          mobileAspect={data.interludeMobileAspect}
          onDesktopChange={(v) => onChange({ ...data, interludeImageLg: v })}
          onMobileChange={(v) =>
            onChange({ ...data, interludeMobileImage: v })
          }
          onMobileAspectChange={(v) =>
            onChange({ ...data, interludeMobileAspect: v })
          }
        />
        <MediaUploadInput
          label="Fallback Image (1080w)"
          compact
          value={data.interludeImage}
          onChange={(v) => onChange({ ...data, interludeImage: v })}
        />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field
            label="Image Alt Text"
            value={data.interludeAlt}
            onChange={(v) => onChange({ ...data, interludeAlt: v })}
          />
          <Field
            label="Focal Position (CSS object-position)"
            value={data.interludeObjectPosition}
            onChange={(v) => onChange({ ...data, interludeObjectPosition: v })}
            placeholder="66% 50%"
          />
        </div>
      </SectionCard>

      <SectionCard
        title="Horizontal Planning → Handover Panels"
        description="Two-panel wipe transition leading into the Before & After section."
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field
            label="Left Panel Headline"
            value={data.fromLine}
            onChange={(v) => onChange({ ...data, fromLine: v })}
          />
          <Field
            label="Right Panel Headline"
            value={data.toLine}
            onChange={(v) => onChange({ ...data, toLine: v })}
          />
        </div>
        <Field
          label="Right Panel Subtitle"
          value={data.toSub}
          onChange={(v) => onChange({ ...data, toSub: v })}
        />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field
            label="Right Panel Link Label"
            value={data.toLinkLabel}
            onChange={(v) => onChange({ ...data, toLinkLabel: v })}
          />
          <Field
            label="Right Panel Link URL"
            value={data.toLinkHref}
            onChange={(v) => onChange({ ...data, toLinkHref: v })}
          />
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <MediaUploadInput
            label="Left Panel Logo Mark"
            compact
            value={data.fromMark}
            onChange={(v) => onChange({ ...data, fromMark: v })}
          />
          <MediaUploadInput
            label="Right Panel Logo Mark"
            compact
            value={data.toMark}
            onChange={(v) => onChange({ ...data, toMark: v })}
          />
        </div>
      </SectionCard>
    </div>
  );
}

export function HomeTurnkeyEditor({
  data,
  onChange,
}: {
  data: HomeTurnkeyCmsData;
  onChange: (next: HomeTurnkeyCmsData) => void;
}) {
  const disciplines = data.disciplines || [];
  const addDiscipline = () => {
    const nextNum = String(disciplines.length + 1).padStart(2, "0");
    onChange({
      ...data,
      disciplines: [
        ...disciplines,
        {
          id: `disc-${Date.now()}`,
          number: nextNum,
          title: "New Discipline",
          summary: "",
          items: [],
        },
      ],
    });
  };

  return (
    <div className="space-y-6">
      <SectionCard
        title="Turnkey Scope Header & CTA"
        description="Left-column summary and enquiry button beside the numbered discipline ledger."
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field
            label="Kicker"
            value={data.kicker}
            onChange={(v) => onChange({ ...data, kicker: v })}
          />
          <Field
            label="Heading"
            value={data.heading}
            onChange={(v) => onChange({ ...data, heading: v })}
          />
        </div>
        <TextArea
          label="Lead Paragraph"
          rows={3}
          value={data.lead}
          onChange={(v) => onChange({ ...data, lead: v })}
        />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field
            label="Default Brief Status"
            value={data.defaultStatus}
            onChange={(v) => onChange({ ...data, defaultStatus: v })}
          />
          <Field
            label="Primary Button Label"
            value={data.ctaLabel}
            onChange={(v) => onChange({ ...data, ctaLabel: v })}
          />
        </div>
      </SectionCard>

      <SectionCard
        title="Turnkey Disciplines Ledger"
        description="Add, edit, reorder, duplicate, or remove disciplines and their deliverable bullet lists."
        action={<AddButton label="Add Discipline" onClick={addDiscipline} />}
      >
        {disciplines.length === 0 ? (
          <EmptyState
            title="No disciplines configured"
            description="Add a turnkey discipline to display on the Home Page."
            actionLabel="Add Discipline"
            onAction={addDiscipline}
          />
        ) : (
          <div className="space-y-3">
            {disciplines.map((d: HomeTurnkeyDisciplineItem, idx: number) => (
              <CollapsibleItem
                key={`${d.id}-${idx}`}
                badge={d.number}
                title={d.title}
                subtitle={`${(d.items || []).length} deliverables · ${d.summary}`}
                defaultOpen={idx === 0}
                onMoveUp={
                  idx > 0
                    ? () =>
                        onChange({
                          ...data,
                          disciplines: moveItem(disciplines, idx, idx - 1),
                        })
                    : undefined
                }
                onMoveDown={
                  idx < disciplines.length - 1
                    ? () =>
                        onChange({
                          ...data,
                          disciplines: moveItem(disciplines, idx, idx + 1),
                        })
                    : undefined
                }
                onDuplicate={() => {
                  const next = [...disciplines];
                  next.splice(idx + 1, 0, {
                    ...d,
                    id: `disc-${Date.now()}`,
                    title: `${d.title} (Copy)`,
                    items: [...(d.items || [])],
                  });
                  onChange({ ...data, disciplines: next });
                }}
                onDelete={() =>
                  onChange({
                    ...data,
                    disciplines: disciplines.filter((_, i) => i !== idx),
                  })
                }
              >
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <Field
                    label="Number"
                    value={d.number}
                    onChange={(v) => {
                      const next = [...disciplines];
                      next[idx] = { ...d, number: v };
                      onChange({ ...data, disciplines: next });
                    }}
                  />
                  <div className="sm:col-span-2">
                    <Field
                      label="Title"
                      value={d.title}
                      onChange={(v) => {
                        const next = [...disciplines];
                        next[idx] = { ...d, title: v };
                        onChange({ ...data, disciplines: next });
                      }}
                    />
                  </div>
                </div>
                <TextArea
                  label="Summary"
                  rows={2}
                  value={d.summary}
                  onChange={(v) => {
                    const next = [...disciplines];
                    next[idx] = { ...d, summary: v };
                    onChange({ ...data, disciplines: next });
                  }}
                />
                <StringListEditor
                  label="Deliverable Items"
                  items={d.items || []}
                  onChange={(nextItems) => {
                    const next = [...disciplines];
                    next[idx] = { ...d, items: nextItems };
                    onChange({ ...data, disciplines: next });
                  }}
                  placeholder="Enter scope deliverable..."
                />
              </CollapsibleItem>
            ))}
          </div>
        )}
      </SectionCard>
    </div>
  );
}

export function HomeEnquiryEditor({
  data,
  onChange,
}: {
  data: HomeEnquiryCmsData;
  onChange: (next: HomeEnquiryCmsData) => void;
}) {
  return (
    <SectionCard
      title="Final Enquiry Band"
      description="Closing call-to-action banner right above the global footer on the Home Page."
    >
      <Field
        label="Headline"
        value={data.headline}
        onChange={(v) => onChange({ ...data, headline: v })}
      />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field
          label="CTA Button Label"
          value={data.ctaLabel}
          onChange={(v) => onChange({ ...data, ctaLabel: v })}
        />
        <Field
          label="Bottom Caption"
          value={data.caption}
          onChange={(v) => onChange({ ...data, caption: v })}
        />
      </div>
      <ResponsivePhotoField
        label="Background Image"
        desktopValue={data.image}
        mobileValue={data.mobileImage || ""}
        mobileAspect={data.mobileAspect}
        onDesktopChange={(v) => onChange({ ...data, image: v })}
        onMobileChange={(v) => onChange({ ...data, mobileImage: v })}
        onMobileAspectChange={(v) => onChange({ ...data, mobileAspect: v })}
      />
      <Field
        label="Image Alt Text"
        value={data.imageAlt}
        onChange={(v) => onChange({ ...data, imageAlt: v })}
      />
    </SectionCard>
  );
}

function LinkListEditor({
  title,
  description,
  items,
  onChange,
  addLabel,
}: {
  title: string;
  description?: string;
  items: FooterLinkItem[];
  onChange: (next: FooterLinkItem[]) => void;
  addLabel: string;
}) {
  const addLink = () => onChange([...items, { label: "New Link", href: "/" }]);
  return (
    <SectionCard
      title={title}
      description={description}
      action={<AddButton label={addLabel} variant="secondary" onClick={addLink} />}
    >
      {items.length === 0 ? (
        <EmptyState
          title="No links"
          description="Add a navigation link."
          actionLabel={addLabel}
          onAction={addLink}
        />
      ) : (
        <div className="space-y-2.5">
          {items.map((item, idx) => (
            <CollapsibleItem
              key={`${item.label}-${idx}`}
              badge={String(idx + 1).padStart(2, "0")}
              title={item.label}
              subtitle={item.href}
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
                next.splice(idx + 1, 0, { ...item, label: `${item.label} (Copy)` });
                onChange(next);
              }}
              onDelete={() => onChange(items.filter((_, i) => i !== idx))}
            >
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <Field
                  label="Label"
                  value={item.label}
                  onChange={(v) => {
                    const next = [...items];
                    next[idx] = { ...item, label: v };
                    onChange(next);
                  }}
                />
                <Field
                  label="URL / Anchor"
                  value={item.href}
                  onChange={(v) => {
                    const next = [...items];
                    next[idx] = { ...item, href: v };
                    onChange(next);
                  }}
                />
              </div>
            </CollapsibleItem>
          ))}
        </div>
      )}
    </SectionCard>
  );
}

export function SiteNavigationEditor({
  data,
  onChange,
}: {
  data: SiteNavigationCmsData;
  onChange: (next: SiteNavigationCmsData) => void;
}) {
  const switcher = data.siteSwitcher || [];
  const addSwitcher = () =>
    onChange({
      ...data,
      siteSwitcher: [
        ...switcher,
        { shortBrand: "KBP", label: "New Site", href: "/" },
      ],
    });

  return (
    <div className="space-y-6">
      <SectionCard
        title="Header Branding & Logos"
        description="Site name, dark/light wordmark logos, footer emblem, and header button label."
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field
            label="Brand Display Text"
            value={data.brandText}
            onChange={(v) => onChange({ ...data, brandText: v })}
          />
          <Field
            label="Header CTA Button Label"
            value={data.headerCtaLabel}
            onChange={(v) => onChange({ ...data, headerCtaLabel: v })}
          />
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <MediaUploadInput
            label="Header Logo (Dark Theme)"
            compact
            value={data.logoDark}
            onChange={(v) => onChange({ ...data, logoDark: v })}
          />
          <MediaUploadInput
            label="Header Logo (Light Theme)"
            compact
            value={data.logoLight}
            onChange={(v) => onChange({ ...data, logoLight: v })}
          />
          <MediaUploadInput
            label="Footer Emblem Logo"
            compact
            value={data.footerLogo}
            onChange={(v) => onChange({ ...data, footerLogo: v })}
          />
        </div>
      </SectionCard>

      <SectionCard
        title="Header Brand Dropdown Switcher"
        description="Links displayed when hovering the top-left KBP Interior Projects logo."
        action={
          <AddButton
            label="Add Switcher Item"
            variant="secondary"
            onClick={addSwitcher}
          />
        }
      >
        <div className="space-y-2.5">
          {switcher.map((s: SiteSwitcherItem, idx: number) => (
            <CollapsibleItem
              key={`${s.label}-${idx}`}
              badge={s.shortBrand}
              title={s.label}
              subtitle={s.href}
              onMoveUp={
                idx > 0
                  ? () =>
                      onChange({
                        ...data,
                        siteSwitcher: moveItem(switcher, idx, idx - 1),
                      })
                  : undefined
              }
              onMoveDown={
                idx < switcher.length - 1
                  ? () =>
                      onChange({
                        ...data,
                        siteSwitcher: moveItem(switcher, idx, idx + 1),
                      })
                  : undefined
              }
              onDelete={() =>
                onChange({
                  ...data,
                  siteSwitcher: switcher.filter((_, i) => i !== idx),
                })
              }
            >
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <Field
                  label="Short Brand"
                  value={s.shortBrand}
                  onChange={(v) => {
                    const next = [...switcher];
                    next[idx] = { ...s, shortBrand: v };
                    onChange({ ...data, siteSwitcher: next });
                  }}
                />
                <Field
                  label="Label"
                  value={s.label}
                  onChange={(v) => {
                    const next = [...switcher];
                    next[idx] = { ...s, label: v };
                    onChange({ ...data, siteSwitcher: next });
                  }}
                />
                <Field
                  label="URL"
                  value={s.href}
                  onChange={(v) => {
                    const next = [...switcher];
                    next[idx] = { ...s, href: v };
                    onChange({ ...data, siteSwitcher: next });
                  }}
                />
              </div>
            </CollapsibleItem>
          ))}
        </div>
      </SectionCard>

      <LinkListEditor
        title="Full-Screen Menu Links"
        description="Items inside the slide-open site navigation menu."
        addLabel="Add Menu Link"
        items={(data.menuLinks || []) as FooterLinkItem[]}
        onChange={(next) =>
          onChange({ ...data, menuLinks: next as NavItem[] })
        }
      />

      <SectionCard
        title="Menu Footer & Enquiry Modal"
        description="Email shown at the bottom of the full-screen menu and copy inside the Enquire pop-up drawer."
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Link href="/admin/global/footer" className="text-sm underline">Edit shared contact details in Global → Footer</Link>
          <Field
            label="Enquiry Modal Title"
            value={data.modalTitle}
            onChange={(v) => onChange({ ...data, modalTitle: v })}
          />
          <Field
            label="Modal Close Button Label"
            value={data.modalCloseLabel}
            onChange={(v) => onChange({ ...data, modalCloseLabel: v })}
          />
          <Field
            label="Modal Footer Line"
            hint="Use {email} for the shared email address."
            value={data.modalFootText}
            onChange={(v) => onChange({ ...data, modalFootText: v })}
          />
        </div>
      </SectionCard>

      <SectionCard
        title="Footer Column Headings & Base Bar Labels"
        description="Headings for the 4 sitemap columns and utility labels along the footer bottom bar."
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Field
            label="Column 1 Heading"
            value={data.footerNavHeading}
            onChange={(v) => onChange({ ...data, footerNavHeading: v })}
          />
          <Field
            label="Column 2 Heading"
            value={data.footerSectorsHeading}
            onChange={(v) => onChange({ ...data, footerSectorsHeading: v })}
          />
          <Field
            label="Column 3 Heading"
            value={data.footerCapabilitiesHeading}
            onChange={(v) =>
              onChange({ ...data, footerCapabilitiesHeading: v })
            }
          />
          <Field
            label="Column 4 Heading"
            value={data.footerOfficeHeading}
            onChange={(v) => onChange({ ...data, footerOfficeHeading: v })}
          />
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Field
            label="Share Button Label"
            value={data.footerShareLabel}
            onChange={(v) => onChange({ ...data, footerShareLabel: v })}
          />
          <Field
            label="Back To Top Label"
            value={data.footerBackToTopLabel}
            onChange={(v) => onChange({ ...data, footerBackToTopLabel: v })}
          />
          <Field
            label="Portfolio Link Label"
            value={data.footerPortfolioLabel}
            onChange={(v) => onChange({ ...data, footerPortfolioLabel: v })}
          />
        </div>
      </SectionCard>

      <LinkListEditor
        title="Footer Column 1 · Navigation Links"
        addLabel="Add Footer Link"
        items={(data.footerLinks || []) as FooterLinkItem[]}
        onChange={(next) =>
          onChange({ ...data, footerLinks: next as NavItem[] })
        }
      />

      <LinkListEditor
        title="Footer Column 2 · Sector Links"
        addLabel="Add Sector Link"
        items={data.footerSectorLinks || []}
        onChange={(next) => onChange({ ...data, footerSectorLinks: next })}
      />

      <LinkListEditor
        title="Footer Column 3 · Capabilities Links"
        addLabel="Add Capability Link"
        items={data.footerPracticeLinks || []}
        onChange={(next) => onChange({ ...data, footerPracticeLinks: next })}
      />
    </div>
  );
}
