import type { Metadata } from "next";
import { Header } from "@/components/navigation/Header";
import { NavigationMenu } from "@/components/navigation/NavigationMenu";
import { Footer } from "@/components/footer/Footer";
import { EnquiryModal } from "@/components/enquiry/EnquiryModal";
import { AboutPageClient } from "@/components/about/AboutPageClient";

export const metadata: Metadata = {
  title: "About | KBP Interior Projects — History, Factories & Project Process",
  description:
    "Established in 1971 in Ahmedabad, KBP Interior Projects delivers turnkey interior execution across India, supported by two manufacturing units and KBP Modular Kitchens.",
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
