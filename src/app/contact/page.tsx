import { pageMetadata } from "@/lib/seo";
import { Header } from "@/components/navigation/Header";
import { NavigationMenu } from "@/components/navigation/NavigationMenu";
import { Footer } from "@/components/footer/Footer";
import { EnquiryModal } from "@/components/enquiry/EnquiryModal";
import { ContactPageClient } from "@/components/contact/ContactPageClient";

export const metadata = pageMetadata(
  "/contact",
  "Contact | KBP Interior Projects",
  "Enquire with KBP Interior Projects for residential, commercial, hospitality, and retail & showroom turnkey interior execution across Ahmedabad and India.",
);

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
