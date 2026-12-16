import type { Metadata } from "next";
import { Header } from "@/components/navigation/Header";
import { NavigationMenu } from "@/components/navigation/NavigationMenu";
import { Footer } from "@/components/footer/Footer";
import { EnquiryModal } from "@/components/enquiry/EnquiryModal";
import { ContactPageClient } from "@/components/contact/ContactPageClient";

export const metadata: Metadata = {
  title: "Contact Us | KBP Interior",
  description:
    "Connect with KBP Interior for residential, commercial, hospitality, and retail turnkey interior commissions.",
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
