import type { ReactNode } from "react";
import { DM_Mono, Inter } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-inter",
  display: "swap",
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-dm-mono",
  display: "swap",
});

export default function KbpModularKitchenLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className={`${inter.variable} ${dmMono.variable}`}>{children}</div>
  );
}
