import type { Viewport } from "next";
import { MotionConfig } from "motion/react";
import { CmsProvider } from "@/components/providers/CmsProvider";
import { BackgroundAudioProvider } from "@/components/providers/BackgroundAudioProvider";
import { HpadProvider } from "@/components/providers/HpadProvider";
import { CustomCursor } from "@/components/interactive/CustomCursor";
import "./globals.css";

import { getCachedCmsData } from "@/lib/cms-cache";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#1E1E20",
};

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const cms = await getCachedCmsData();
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
      </head>
      <body>
        <MotionConfig reducedMotion="user">
          <CmsProvider initialCms={cms}>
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
