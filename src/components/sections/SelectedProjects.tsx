"use client";

import { useRouter } from "next/navigation";
import { useHpad } from "@/components/providers/HpadProvider";
import { CurvedShowcase } from "@/components/sections/CurvedShowcase";

export function SelectedProjects() {
  const router = useRouter();
  const { cms } = useHpad();

  return (
    <CurvedShowcase
      items={cms.homeSelectedProjects.items.map((p) => ({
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
      label={cms.homeSelectedProjects.sectionLabel}
      sectionId="work"
      chapter="work"
      bed="play"
      ctaLabel={cms.homeSelectedProjects.ctaLabel}
      ctaHref="/projects"
      onItemSelect={(item) => router.push(item.href || "/projects")}
    />
  );
}
