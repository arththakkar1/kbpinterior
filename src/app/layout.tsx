import type { Metadata, Viewport } from "next";
import { MotionConfig } from "motion/react";
import { BackgroundAudioProvider } from "@/components/providers/BackgroundAudioProvider";
import { HpadProvider } from "@/components/providers/HpadProvider";
import { CustomCursor } from "@/components/interactive/CustomCursor";
import "./globals.css";

export const metadata: Metadata = {
  title: "KBP Interior | Architecture, Turnkey Interiors & Contracting",
  description:
    "KBP Interior — Space planning and technical drawings, civil and structural modifications, MEP, custom carpentry, surface finishes, furnishings, hardware, and turnkey project handover.",
  openGraph: {
    type: "website",
    title: "KBP Interior | Architecture & Turnkey Interiors",
    description:
      "First, a drawing. Then, a place to live. 1.4M+ sq. ft. of turnkey interiors & architecture delivered since 1971.",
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
          href="/assets/img/kbp-hero-atrium-colour.webp"
          as="image"
          media="(prefers-reduced-motion: no-preference) and (min-width: 700px)"
        />
        <link
          rel="preload"
          href="/assets/img/kbp-hero-atrium-lines.webp"
          as="image"
          media="(prefers-reduced-motion: no-preference) and (min-width: 700px)"
        />
      </head>
      <body>
        <MotionConfig reducedMotion="user">
          <a className="skip" href="#studio">
            Skip to content
          </a>
          <BackgroundAudioProvider>
            <HpadProvider>
              {children}
              <CustomCursor />
            </HpadProvider>
          </BackgroundAudioProvider>
        </MotionConfig>
      </body>
    </html>
  );
}
