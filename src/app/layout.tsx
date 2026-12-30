import type { Metadata, Viewport } from "next";
import { MotionConfig } from "motion/react";
import { CmsProvider } from "@/components/providers/CmsProvider";
import { BackgroundAudioProvider } from "@/components/providers/BackgroundAudioProvider";
import { HpadProvider } from "@/components/providers/HpadProvider";
import { CustomCursor } from "@/components/interactive/CustomCursor";
import "./globals.css";

export const metadata: Metadata = {
  title: "KBP Interior Projects | Turnkey Interior Execution & Custom Joinery",
  description:
    "Established in 1971 in Ahmedabad. KBP Interior Projects executes homes, corporate offices, hospitality venues, and retail showrooms from approved drawings to final handover.",
  openGraph: {
    type: "website",
    title: "KBP Interior Projects | Turnkey Interior Execution & Custom Joinery",
    description:
      "From approved drawings to final handover. Turnkey interior execution, custom joinery, and factory-made furniture from Ahmedabad since 1971.",
    siteName: "KBP Interior Projects",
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
      lang="en-IN"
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
          href="/images/hero/hero-atrium-colour-1600.webp"
          as="image"
          media="(prefers-reduced-motion: no-preference) and (min-width: 700px)"
        />
        <link
          rel="preload"
          href="/images/hero/hero-atrium-lines-1600.webp"
          as="image"
          media="(prefers-reduced-motion: no-preference) and (min-width: 700px)"
        />
      </head>
      <body>
        <MotionConfig reducedMotion="user">
          <CmsProvider>
            <BackgroundAudioProvider>
              <HpadProvider>
                {children}
                <CustomCursor />
              </HpadProvider>
            </BackgroundAudioProvider>
          </CmsProvider>
        </MotionConfig>
      </body>
    </html>
  );
}
