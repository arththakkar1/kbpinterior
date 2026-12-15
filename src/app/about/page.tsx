import type { Metadata } from "next";
import { Header } from "@/components/navigation/Header";
import { NavigationMenu } from "@/components/navigation/NavigationMenu";
import { Footer } from "@/components/footer/Footer";
import { EnquiryModal } from "@/components/enquiry/EnquiryModal";
import { AboutPageClient } from "@/components/about/AboutPageClient";

export const metadata: Metadata = {
  title: "About Us | KBP Interior Projects — Founded in 1971",
  description:
    "Founded in 1971 in Ahmedabad, KBP Interior Projects delivers single-source turnkey interior & exterior contracting across Pan-India with 1.4M+ sq. ft. executed, 200+ specialists, and two in-house factories.",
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
