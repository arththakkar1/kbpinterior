"use client";

import { SELECTED_PROJECTS } from "@/lib/site-data";
import { CurvedShowcase } from "@/components/sections/CurvedShowcase";

export function SelectedProjects() {
  return (
    <CurvedShowcase
      items={SELECTED_PROJECTS.map((p) => ({
        id: p.slug,
        name: p.name,
        code: p.code,
        image: p.image,
        alt: p.alt,
        width: p.width,
        height: p.height,
        fx: p.fx,
        href: p.href,
      }))}
      label="Selected work"
      sectionId="work"
      chapter="work"
      bed="play"
      ctaLabel="Explore all projects"
      ctaHref="https://hpad.co.in/projects.html"
    />
  );
}
