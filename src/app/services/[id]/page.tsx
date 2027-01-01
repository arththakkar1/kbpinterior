import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Header } from "@/components/navigation/Header";
import { NavigationMenu } from "@/components/navigation/NavigationMenu";
import { Footer } from "@/components/footer/Footer";
import { EnquiryModal } from "@/components/enquiry/EnquiryModal";
import { ServiceDetailClient } from "@/components/services/ServiceDetailClient";
import styles from "@/components/services/ServiceDetail.module.css";
import { getCachedCmsData } from "@/lib/cms-cache";
import { pageMetadata } from "@/lib/seo";
import { DEPARTMENTS } from "@/lib/site-data";

function findDepartmentIndex(
  list: { id: string }[],
  rawId: string
): number {
  let decoded = rawId;
  try {
    decoded = decodeURIComponent(rawId);
  } catch {
    // Keep raw value if malformed URI sequence
  }
  return list.findIndex((d) => d.id === rawId || d.id === decoded);
}

// Dynamic paths may need the shared pathname provider after cache invalidation.
// Keep generated pages, but allow navigation to wait during regeneration.
export const instant = false;

export async function generateStaticParams() {
  try {
    const cms = await getCachedCmsData();
    if (cms.home_departments.length > 0) {
      return cms.home_departments.map((dept) => ({ id: dept.id }));
    }
  } catch {
    // Fall back to static seed IDs if CMS is unreachable at build time
  }
  return DEPARTMENTS.map((dept) => ({ id: dept.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const cms = await getCachedCmsData();
  const idx = findDepartmentIndex(cms.home_departments, id);
  const dept = idx >= 0 ? cms.home_departments[idx] : undefined;

  if (!dept) {
    return {
      title: "Service Not Found | KBP Interior Projects",
    };
  }

  return pageMetadata(
    `/services/${encodeURIComponent(dept.id)}`,
    `${dept.name} | KBP Interior Projects`,
    dept.description,
    dept.image || undefined
  );
}

function ServiceDetailShellFallback() {
  return (
    <div
      className={styles.loadingShell}
      aria-busy="true"
      aria-label="Loading service"
    >
      <div className={styles.loadingBar} />
    </div>
  );
}

async function ServiceDetailContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const cms = await getCachedCmsData();
  const list = cms.home_departments;
  const idx = findDepartmentIndex(list, id);

  if (idx === -1) {
    notFound();
  }

  const department = list[idx];
  const prevDepartment = list[(idx - 1 + list.length) % list.length];
  const nextDepartment = list[(idx + 1) % list.length];

  return (
    <ServiceDetailClient
      department={department}
      prevDepartment={prevDepartment}
      nextDepartment={nextDepartment}
    />
  );
}

export default function ServiceDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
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
        <Suspense fallback={<ServiceDetailShellFallback />}>
          <ServiceDetailContent params={params} />
        </Suspense>
      </main>

      <Footer />
      <EnquiryModal />
    </>
  );
}
