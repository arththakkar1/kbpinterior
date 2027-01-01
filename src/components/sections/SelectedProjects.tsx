"use client";

import { useRouter } from "next/navigation";
import { useCms } from "@/components/providers/CmsProvider";
import { useHpad } from "@/components/providers/HpadProvider";
import { CurvedShowcase } from "@/components/sections/CurvedShowcase";

export function SelectedProjects() {
  const router = useRouter();
  const { cms } = useCms();
  const { navigateToProject } = useHpad();

  const items = cms.home_selected_projects;

  return (
    <CurvedShowcase
      items={items.map((p) => {
        const matched = cms.projects.find((c) => c.slug === p.slug);
        return {
          id: p.slug,
          name: p.name,
          code: "",
          image: p.image,
          mobileImage: p.mobileImage || matched?.coverImageMobile,
          mobileAspect: p.mobileAspect || matched?.coverImageMobileAspect,
          alt: p.alt,
          width: p.width,
          height: p.height,
          fx: p.fx,
          href: `/projects/${p.slug}`,
        };
      })}
      label={`${cms.home_copy.selectedProjectsPrefix || "Selected projects · 01 —"} ${String(items.length).padStart(2, "0")}`}
      sectionId="work"
      chapter="work"
      bed="play"
      ctaLabel={cms.home_copy.selectedProjectsCta || "See all projects"}
      ctaHref={cms.home_copy.selectedProjectsHref || "/projects"}
      onItemSelect={(item) => {
        try {
          sessionStorage.setItem("kbp-project-return-target", "selected-projects");
          sessionStorage.setItem("kbp-selected-projects-scroll", String(window.scrollY));
        } catch {
          // ignore
        }
        const matched = cms.projects.find((c) => c.slug === item.id);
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
