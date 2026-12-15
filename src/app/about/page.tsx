import type { Metadata } from "next";
import { Header } from "@/components/navigation/Header";
import { NavigationMenu } from "@/components/navigation/NavigationMenu";
import { Footer } from "@/components/footer/Footer";
import { EnquiryModal } from "@/components/enquiry/EnquiryModal";
import { AboutPageClient } from "@/components/about/AboutPageClient";

export const metadata: Metadata = {
  title: "About Us | KBP Interior Projects — Design · Create · Deliver",
  description:
    "Founded in 1971 in Ahmedabad by Kishor B. Pawar, KBP Interior Projects delivers single-source turnkey execution across India with 1.4M+ sq. ft. delivered, 200+ specialists, two factories, and HAFELE X KBP at Shilaj Circle.",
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
