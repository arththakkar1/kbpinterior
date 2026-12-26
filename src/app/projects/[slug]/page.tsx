import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Header } from "@/components/navigation/Header";
import { NavigationMenu } from "@/components/navigation/NavigationMenu";
import { Footer } from "@/components/footer/Footer";
import { EnquiryModal } from "@/components/enquiry/EnquiryModal";
import { ProjectDetailClient } from "@/components/projects/ProjectDetailClient";
import styles from "@/components/projects/ProjectDetail.module.css";
import { PROJECTS_CATALOG } from "@/lib/site-data";

export function generateStaticParams() {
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
  const project = PROJECTS_CATALOG.find((item) => item.slug === slug);

  if (!project) {
    return {
      title: "Project Not Found | KBP Interior Projects",
    };
  }

  return {
    title: `${project.title} (${project.code}) | KBP Interior Projects`,
    description: project.summary,
  };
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
  const idx = PROJECTS_CATALOG.findIndex((item) => item.slug === slug);

  if (idx === -1) {
    notFound();
  }

  const project = PROJECTS_CATALOG[idx];
  const prevProject =
    PROJECTS_CATALOG[(idx - 1 + PROJECTS_CATALOG.length) % PROJECTS_CATALOG.length];
  const nextProject = PROJECTS_CATALOG[(idx + 1) % PROJECTS_CATALOG.length];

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
