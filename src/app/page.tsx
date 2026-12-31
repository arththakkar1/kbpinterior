import { Header } from "@/components/navigation/Header";
import { NavigationMenu } from "@/components/navigation/NavigationMenu";
import { HeroSection } from "@/components/hero/HeroSection";
import { FounderSection } from "@/components/sections/FounderSection";
import { DepartmentsSection } from "@/components/sections/DepartmentsSection";
import { SelectedProjects } from "@/components/sections/SelectedProjects";
import { ConstructionTransition } from "@/components/sections/ConstructionTransition";
import { ConstructionBeforeAfter } from "@/components/sections/ConstructionSection";
import { TurnkeySection } from "@/components/sections/TurnkeySection";
import { InfiniteLogoCarousel } from "@/components/sections/InfiniteLogoCarousel";
import { ClientsSection } from "@/components/sections/ClientsSection";
import { FinalEnquirySection } from "@/components/sections/FinalEnquirySection";
import { Footer } from "@/components/footer/Footer";
import { EnquiryModal } from "@/components/enquiry/EnquiryModal";

import { getCachedCmsData } from "@/lib/cms-cache";
import { pageMetadata, siteUrl } from "@/lib/seo";

export async function generateMetadata() {
  const { site_seo } = await getCachedCmsData();
  return pageMetadata("/", site_seo.homeTitle,
    "KBP Interior Projects delivers turnkey interiors and custom joinery for homes, offices, hotels and retail & showroom spaces across India, from Ahmedabad since 1971.");
}

export default async function HomePage() {
  const { footer_contact: office } = await getCachedCmsData();
  const business = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "KBP Interior Projects",
    url: siteUrl,
    telephone: office.phone,
    email: office.email,
    address: office.address,
    image: siteUrl + "/images/hero/hero-atrium-1600.webp",
  };
  return (
    <>
        <link
          rel="preload"
          href="/images/hero/hero-atrium-colour-1600.webp"
          as="image"
          media="(prefers-reduced-motion: no-preference) and (min-width: 768px) and (hover: hover) and (pointer: fine)"
        />
        <link
          rel="preload"
          href="/images/hero/hero-atrium-lines-1600.webp"
          as="image"
          media="(prefers-reduced-motion: no-preference) and (min-width: 768px) and (hover: hover) and (pointer: fine)"
        />
      <script type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(business).replace(/</g, "\\u003c") }}
      />
      <Header />
      <NavigationMenu />

      <main id="main">
        <HeroSection />
        <FounderSection />
        <DepartmentsSection />
        <SelectedProjects />
        <ConstructionTransition />
        <ConstructionBeforeAfter>
          <TurnkeySection />
        </ConstructionBeforeAfter>
        <InfiniteLogoCarousel />
        <ClientsSection />
        <FinalEnquirySection />
      </main>

      <Footer />
      <EnquiryModal />
    </>
  );
}
