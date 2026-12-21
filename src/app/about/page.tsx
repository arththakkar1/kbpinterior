import type { Metadata } from "next";
import { Header } from "@/components/navigation/Header";
import { NavigationMenu } from "@/components/navigation/NavigationMenu";
import { Footer } from "@/components/footer/Footer";
import { EnquiryModal } from "@/components/enquiry/EnquiryModal";
import { AboutPageClient } from "@/components/about/AboutPageClient";

export const metadata: Metadata = {
  title: "About | KBP Interior Projects — Heritage, Factories & Turnkey Craft",
  description:
    "Established in 1971 in Ahmedabad, KBP Interior Projects delivers single-source turnkey execution across India — 1.4M+ sq. ft. completed, 200+ specialists, two manufacturing units, and the KBP Modular Kitchens division.",
};

export default function AboutPage() {
  return (
    <>
      <Header />
      <NavigationMenu />

      <main id="main">
        <AboutPageClient />
      </main>

      <Footer />
      <EnquiryModal />
    </>
  );
}
