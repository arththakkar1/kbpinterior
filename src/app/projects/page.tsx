import type { Metadata } from "next";
import { Header } from "@/components/navigation/Header";
import { NavigationMenu } from "@/components/navigation/NavigationMenu";
import { Footer } from "@/components/footer/Footer";
import { EnquiryModal } from "@/components/enquiry/EnquiryModal";
import { ProjectsPageClient } from "@/components/projects/ProjectsPageClient";

export const metadata: Metadata = {
  title: "Projects | KBP Interior Projects — Built Archive & Turnkey Monograph",
  description:
    "Explore KBP Interior Projects' completed projects across Residential, Commercial, Hospitality, and Retail — executed from issued drawings through precision handover.",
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
