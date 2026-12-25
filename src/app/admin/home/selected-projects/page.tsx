"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useAdmin } from "@/components/admin/AdminContext";
import { FeaturedProjectsOnlyEditor } from "@/components/admin/editors/HomeEditors";
import { HomeSelectedProjectsHeaderEditor } from "@/components/admin/editors/HomeFullEditors";

export default function AdminHomeSelectedProjectsPage() {
  const { sections, updateKey } = useAdmin();
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-zinc-800/90 bg-zinc-900/40 px-4 py-3 text-xs">
        <p className="text-zinc-400">
          Need to edit full case studies, bento gallery plates, or add new
          archive projects?
        </p>
        <Link
          href="/admin/projects/archive"
          className="inline-flex items-center gap-1.5 font-medium text-white transition hover:text-zinc-300"
        >
          Open Archive Catalog ({sections.projects.length})
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      <HomeSelectedProjectsHeaderEditor
        copy={sections.home_copy}
        onChange={(next) => updateKey("home_copy", next)}
      />

      <FeaturedProjectsOnlyEditor
        selected={sections.home_selected_projects}
        onChangeSelected={(v) => updateKey("home_selected_projects", v)}
        catalog={sections.projects}
      />
    </div>
  );
}
