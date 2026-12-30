import type { Metadata } from "next";

const deploymentOrigin = process.env.VERCEL
  ? "https://kbpinterior-opal.vercel.app"
  : "https://insightful-yellow-sandpiper-52.hostingersite.com";

export const siteUrl = new URL(
  process.env.NEXT_PUBLIC_SITE_URL || deploymentOrigin
).origin;

export function pageMetadata(
  path: string,
  title: string,
  description: string,
  image = "/images/hero/hero-atrium-1600.webp"
): Metadata {
  const url = siteUrl + path;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website", siteName: "KBP Interior Projects", locale: "en_IN",
      url, title, description, images: [new URL(image, siteUrl).href],
    },
    twitter: { card: "summary_large_image", title, description, images: [new URL(image, siteUrl).href] },
  };
}
