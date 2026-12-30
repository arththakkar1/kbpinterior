import type { Metadata } from "next";
import { Header } from "@/components/navigation/Header";
import { NavigationMenu } from "@/components/navigation/NavigationMenu";
import { Footer } from "@/components/footer/Footer";
import { EnquiryModal } from "@/components/enquiry/EnquiryModal";
import { ContactPageClient } from "@/components/contact/ContactPageClient";

export const metadata: Metadata = {
  title: "Contact | KBP Interior Projects",
  description:
    "Enquire with KBP Interior Projects for residential, commercial, hospitality, and retail turnkey interior execution across Ahmedabad and India.",
};

export default function ContactPage() {
  return (
    <>
      <Header />
      <NavigationMenu />

      <main id="main">
        <ContactPageClient />
      </main>

      <Footer />
      <EnquiryModal />
    </>
  );
}
