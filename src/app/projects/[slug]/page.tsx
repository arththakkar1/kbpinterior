import { pageMetadata } from "@/lib/seo";
import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { Header } from "@/components/navigation/Header";
import { NavigationMenu } from "@/components/navigation/NavigationMenu";
import { Footer } from "@/components/footer/Footer";
import { EnquiryModal } from "@/components/enquiry/EnquiryModal";
import { ProjectDetailClient } from "@/components/projects/ProjectDetailClient";
import styles from "@/components/projects/ProjectDetail.module.css";
import { getCachedCmsData } from "@/lib/cms-cache";
import { PROJECTS_CATALOG } from "@/lib/site-data";
import { findProjectIndexBySlug, slugifyProjectTitle } from "@/lib/slug";

// Dynamic paths may need the shared pathname provider after cache invalidation.
// Keep generated pages, but allow navigation to wait during regeneration.
export const instant = false;

export async function generateStaticParams() {
  try {
    const cms = await getCachedCmsData();
    if (cms.projects.length > 0) {
      return cms.projects.map((project) => ({ slug: project.slug }));
    }
  } catch {
    // Fall back to static seed slugs if CMS is unreachable at build time
  }
  return PROJECTS_CATALOG.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const cms = await getCachedCmsData();
  const idx = findProjectIndexBySlug(cms.projects, slug);
  const project = idx >= 0 ? cms.projects[idx] : undefined;

  if (!project) {
    return {
      title: "Project Not Found | KBP Interior Projects",
    };
  }

  return pageMetadata(
    `/projects/${encodeURIComponent(project.slug)}`,
    `${project.title} | KBP Interior Projects`,
    project.summary,
    project.coverImage || undefined
  );
}

function ProjectDetailShellFallback() {
  return (
    <div className={styles.loadingShell} aria-busy="true" aria-label="Loading project">
      <div className={styles.loadingBar} />
    </div>
  );
}

async function ProjectDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cms = await getCachedCmsData();
  const catalog = cms.projects;
  const idx = findProjectIndexBySlug(catalog, slug);

  if (idx === -1) {
    notFound();
  }

  const project = catalog[idx];
  if (
    slug !== project.slug &&
    slugifyProjectTitle(project.slug) === project.slug
  ) {
    permanentRedirect(`/projects/${project.slug}`);
  }
  const prevProject =
    catalog[(idx - 1 + catalog.length) % catalog.length];
  const nextProject = catalog[(idx + 1) % catalog.length];

  return (
    <ProjectDetailClient
      project={project}
      prevProject={prevProject}
      nextProject={nextProject}
    />
  );
}

export default function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <>
      <link
        rel="preload"
        href="/assets/fonts/pp-fragment/PPFragment-TextRegular.otf"
        as="font"
        type="font/otf"
        crossOrigin="anonymous"
      />
      <Header />
      <NavigationMenu />

      <main id="main">
        <Suspense fallback={<ProjectDetailShellFallback />}>
          <ProjectDetailContent params={params} />
        </Suspense>
      </main>

      <Footer />
      <EnquiryModal />
    </>
  );
}
