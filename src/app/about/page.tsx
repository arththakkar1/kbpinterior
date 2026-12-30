import { pageMetadata } from "@/lib/seo";
import { Header } from "@/components/navigation/Header";
import { NavigationMenu } from "@/components/navigation/NavigationMenu";
import { Footer } from "@/components/footer/Footer";
import { EnquiryModal } from "@/components/enquiry/EnquiryModal";
import { AboutPageClient } from "@/components/about/AboutPageClient";

export const metadata = pageMetadata(
  "/about",
  "About KBP Interior Projects | The Pawar Family & Our Work",
  "Banshi P. Pawar founded KBP in Ahmedabad in 1971. His sons Rahul B. Pawar and Kishor B. Pawar now lead the family’s turnkey interior business across India.",
);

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
