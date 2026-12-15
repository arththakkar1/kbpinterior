import type { Metadata } from "next";
import { Header } from "@/components/navigation/Header";
import { NavigationMenu } from "@/components/navigation/NavigationMenu";
import { Footer } from "@/components/footer/Footer";
import { EnquiryModal } from "@/components/enquiry/EnquiryModal";
import { ProjectsPageClient } from "@/components/projects/ProjectsPageClient";

export const metadata: Metadata = {
  title: "Projects | KBP Interior — Turnkey Portfolio & Built Archive",
  description:
    "Explore KBP Interior's commissioned spaces across Pharmaceuticals & Healthcare, Corporate & Industrial, Real Estate, and Hospitality & Education.",
};

export default function ProjectsPage() {
  return (
    <>
      <Header />
      <NavigationMenu />

      <main id="main">
        <ProjectsPageClient />
      </main>

      <Footer />
      <EnquiryModal />
    </>
  );
}
