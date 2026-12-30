import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema, itemListSchema, webPageSchema } from "@/lib/seo";
import { portfolioProjects } from "@/data/portfolio";
import rawContent from "@/data/writingSamplesContent.json";
import { PortfolioHero } from "@/components/portfolio/PortfolioHero";
import { PortfolioGrid } from "@/components/portfolio/PortfolioGrid";
import { StrategyPlansSection } from "@/components/portfolio/StrategyPlansSection";
import { PaidAdsProofsSection } from "@/components/portfolio/PaidAdsProofsSection";
import { WritingArchiveSection } from "@/components/portfolio/WritingArchiveSection";
import { CTA } from "@/components/home/CTA";

// Build a tiny { title -> slug } lookup on the server so the 1.05 MB content
// JSON is NEVER shipped to the browser bundle.
const writingSlugMap: Record<string, string> = Object.fromEntries(
  Object.values(
    rawContent as Record<string, { slug: string; title: string }>
  ).map((item) => [item.title, item.slug])
);

export const metadata: Metadata = buildMetadata({
  title: "Portfolio | Web Development, Search & Advertising Work",
  description:
    "Explore production websites, Next.js applications, organic search ranking architectures, and paid ad funnels built and optimized by Mahedi Hasan.",
  path: "/portfolio",
});

export default function PortfolioPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Portfolio", path: "/portfolio" },
          ]),
          itemListSchema(
            portfolioProjects.map((p) => ({
              name: p.title,
              path: `/portfolio/${p.slug}`,
            }))
          ),
          webPageSchema({
            name: "Portfolio | Mahedi Hasan",
            description:
              "A collection of website development, SEO, and paid advertising projects delivered for clients across industries.",
            path: "/portfolio",
            breadcrumbPath: "/portfolio",
          }),
        ]}
      />
      <PortfolioHero />
      <PortfolioGrid />
      <PaidAdsProofsSection />
      <StrategyPlansSection />
      <WritingArchiveSection slugMap={writingSlugMap} />
      <CTA />
    </>
  );
}
