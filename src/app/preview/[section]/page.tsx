import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Inter } from "next/font/google";
import { SectionPreviewClient } from "@/components/preview/SectionPreviewClient";
import {
  PREVIEW_SECTIONS,
  PREVIEW_SECTION_MAP,
} from "@/components/preview/sections";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["300", "400", "500", "600"],
});

// Dynamic paths may need the shared pathname provider after cache invalidation.
// Keep generated pages, but allow navigation to wait during regeneration.
export const instant = false;

export function generateStaticParams() {
  return PREVIEW_SECTIONS.map((s) => ({ section: s.id }));
}

export const metadata: Metadata = {
  title: "Section Preview | KBP CMS",
  robots: { index: false, follow: false },
};

async function PreviewContent({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const { section } = await params;
  if (!PREVIEW_SECTION_MAP.has(section)) {
    notFound();
  }
  return <SectionPreviewClient section={section} />;
}

export default function SectionPreviewPage({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  return (
    <div className={inter.variable}>
      <Suspense fallback={<div style={{ minHeight: "100vh", background: "#141416" }} />}>
        <PreviewContent params={params} />
      </Suspense>
    </div>
  );
}
