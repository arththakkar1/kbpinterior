import { pageMetadata } from "@/lib/seo";
import { Header } from "@/components/navigation/Header";
import { NavigationMenu } from "@/components/navigation/NavigationMenu";
import { Footer } from "@/components/footer/Footer";
import { EnquiryModal } from "@/components/enquiry/EnquiryModal";
import { ProjectsPageClient } from "@/components/projects/ProjectsPageClient";

export const metadata = pageMetadata(
  "/projects",
  "Projects | KBP Interior Projects — Completed Interior Projects",
  "Explore KBP Interior Projects' completed residential, commercial, hospitality, and retail & showroom projects executed from approved drawings to final handover.",
);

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
