import { ContactSection } from "@/components/ContactSection";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { ProjectsSection } from "@/components/ProjectsSection";
import { SiteFooter } from "@/components/SiteFooter";
import { SkillsExperience } from "@/components/SkillsExperience";
import { loadSiteData } from "@/lib/site-data";
import type { Metadata } from "next";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const data = await loadSiteData();
  return {
    title: data.meta.title,
    description: data.meta.description,
  };
}

export default async function Home() {
  const data = await loadSiteData();

  return (
    <>
      <Navbar brandName={data.meta.brandName} />
      <main>
        <Hero hero={data.hero} />
        <ProjectsSection
          sectionEyebrow={data.projects.sectionEyebrow}
          sectionTitle={data.projects.sectionTitle}
          statsLine={data.projects.statsLine}
          items={data.projects.items}
        />
        <SkillsExperience skills={data.skills} experience={data.experience} />
        <ContactSection contact={data.contact} />
      </main>
      <SiteFooter footer={data.footer} />
    </>
  );
}
