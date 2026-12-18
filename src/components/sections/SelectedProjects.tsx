"use client";

import { useRouter } from "next/navigation";
import { PROJECTS_CATALOG, SELECTED_PROJECTS } from "@/lib/site-data";
import { useHpad } from "@/components/providers/HpadProvider";
import { CurvedShowcase } from "@/components/sections/CurvedShowcase";

export function SelectedProjects() {
  const router = useRouter();
  const { navigateToProject } = useHpad();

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
        href: `/projects/${p.slug}`,
      }))}
      label="Selected Projects · 01 — 07"
      sectionId="work"
      chapter="work"
      bed="play"
      ctaLabel="See all projects"
      ctaHref="/projects"
      onItemSelect={(item) => {
        try {
          sessionStorage.setItem("kbp-project-return-target", "selected-projects");
          sessionStorage.setItem("kbp-selected-projects-scroll", String(window.scrollY));
        } catch {
          // ignore
        }
        const matched = PROJECTS_CATALOG.find((c) => c.slug === item.id);
        if (matched) {
          navigateToProject({
            slug: matched.slug,
            title: matched.title,
            code: matched.code,
            subtitle: `${matched.sectorLabel} · ${matched.location}`,
            coverImage: matched.coverImage,
            direction: "forward",
          });
          return;
        }
        router.push(`/projects/${item.id}`);
      }}
    />
  );
}
