import { pageMetadata } from "@/lib/seo";
import { Header } from "@/components/navigation/Header";
import { NavigationMenu } from "@/components/navigation/NavigationMenu";
import { Footer } from "@/components/footer/Footer";
import { EnquiryModal } from "@/components/enquiry/EnquiryModal";
import { AboutPageClient } from "@/components/about/AboutPageClient";

export const metadata = pageMetadata(
  "/about",
  "About KBP Interior Projects | The Pawar Family & Our Work",
  "Bansilal P. Pawar began the journey behind KBP in Ahmedabad in 1974, establishing MBP Interior Furniture in 1990 and his first workshop in 2002. Kishor B. Pawar and Rahul B. Pawar carry the legacy forward at KBP Interior Projects.",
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
