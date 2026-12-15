import { Header } from "@/components/navigation/Header";
import { NavigationMenu } from "@/components/navigation/NavigationMenu";
import { HeroSection } from "@/components/hero/HeroSection";
import { FounderSection } from "@/components/sections/FounderSection";
import { DepartmentsSection } from "@/components/sections/DepartmentsSection";
import { DepartmentDrawer } from "@/components/sections/DepartmentDrawer";
import { SelectedProjects } from "@/components/sections/SelectedProjects";
import { LearningSection } from "@/components/sections/LearningSection";
import { RealtySection } from "@/components/sections/RealtySection";
import { ConstructionTransition } from "@/components/sections/ConstructionTransition";
import { ConstructionBeforeAfter } from "@/components/sections/ConstructionSection";
import { TurnkeySection } from "@/components/sections/TurnkeySection";
import { ClientsSection } from "@/components/sections/ClientsSection";
import { FinalEnquirySection } from "@/components/sections/FinalEnquirySection";
import { Footer } from "@/components/footer/Footer";
import { EnquiryModal } from "@/components/enquiry/EnquiryModal";

export default function HomePage() {
  return (
    <>
      <Header />
      <NavigationMenu />

      <main id="main">
        <HeroSection />
        <FounderSection />
        <DepartmentsSection />
        <SelectedProjects />
        <LearningSection />
        <RealtySection />
        <ConstructionTransition />
        <ConstructionBeforeAfter>
          <TurnkeySection />
        </ConstructionBeforeAfter>
        <ClientsSection />
        <FinalEnquirySection />
      </main>

      <Footer />
      <DepartmentDrawer />
      <EnquiryModal />
    </>
  );
}
