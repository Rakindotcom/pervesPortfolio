import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { buildMetadata, webPageSchema } from "@/lib/seo";
import { Hero } from "@/components/home/Hero";
import { FeaturedProjects } from "@/components/home/FeaturedProjects";
import { SkillsSection } from "@/components/about/SkillsSection";
import { ExperienceSection } from "@/components/home/ExperienceSection";
import { Services } from "@/components/home/Services";
import { Process } from "@/components/home/Process";
import { CTA } from "@/components/home/CTA";
import { JsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = buildMetadata({
  title: siteConfig.title,
  description: siteConfig.description,
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={[
          webPageSchema({
            name: siteConfig.title,
            description: siteConfig.description,
            path: "/",
          }),
        ]}
      />
      <Hero />
      <FeaturedProjects />
      <SkillsSection />
      <ExperienceSection />
      <Services />
      <Process />
      <CTA />
    </>
  );
}
