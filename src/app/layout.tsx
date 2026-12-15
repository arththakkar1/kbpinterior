import type { Metadata, Viewport } from "next";
import { MotionConfig } from "motion/react";
import { HpadProvider } from "@/components/providers/HpadProvider";
import { HpadSprite } from "@/components/svg/HpadSymbols";
import { CustomCursor } from "@/components/interactive/CustomCursor";
import "./globals.css";

export const metadata: Metadata = {
  title: "KBP Interior | Architecture, Interior & Design Studio",
  description:
    "KBP Interior — Design, Create, Deliver. Architecture, interiors, landscape, styling and visions; land and realty; turnkey construction.",
  icons: {
    icon: [{ url: "/assets/logos/kbp-original.png", type: "image/png" }],
  },
  openGraph: {
    type: "website",
    title: "KBP Interior | Architecture & Interior Design",
    description:
      "First, a drawing. Then, a place to live. More than 3,000 projects since 1989.",
    siteName: "KBP Interior",
    locale: "en_IN",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#1E1E20",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-studio="design"
      data-theme="hero"
      data-hero="drawing"
      suppressHydrationWarning
    >
      <head>
        <link
          rel="preload"
          href="/assets/fonts/pp-fragment/PPFragment-SansRegular.otf"
          as="font"
          type="font/otf"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/assets/fonts/pp-fragment/PPFragment-SerifRegular.otf"
          as="font"
          type="font/otf"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/assets/fonts/pp-fragment/PPFragment-GlareLight.otf"
          as="font"
          type="font/otf"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/assets/img/kbp-hero-colour.webp"
          as="image"
          media="(prefers-reduced-motion: no-preference) and (min-width: 700px)"
        />
        <link
          rel="preload"
          href="/assets/img/kbp-hero-lines.webp"
          as="image"
          media="(prefers-reduced-motion: no-preference) and (min-width: 700px)"
        />
      </head>
      <body>
        <MotionConfig reducedMotion="user">
          <HpadSprite />
          <a className="skip" href="#studio">
            Skip to content
          </a>
          <HpadProvider>
            {children}
            <CustomCursor />
          </HpadProvider>
        </MotionConfig>
      </body>
    </html>
  );
}
