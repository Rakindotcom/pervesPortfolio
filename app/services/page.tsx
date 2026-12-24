import type { Metadata } from "next";
import { buildMetadata, itemListSchema, webPageSchema, breadcrumbSchema } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { services } from "@/data/services";
import { ServicesHubPage } from "@/views/ServicesHubPage";

const pageTitle = "Services — Websites, SEO & Paid Media | Mahedi Hasan";
const pageDescription =
  "Website development, SEO, and Meta, Google and TikTok advertising for growth-stage businesses. Work directly with Mahedi Hasan, founder of FrameCipher.";

export const metadata: Metadata = buildMetadata({
  title: pageTitle,
  description: pageDescription,
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
          ]),
          itemListSchema(
            services.map((s) => ({ name: s.title, path: `/services#${s.slug}` }))
          ),
          webPageSchema({
            name: pageTitle,
            description: pageDescription,
            path: "/services",
            breadcrumbPath: "/services",
          }),
        ]}
      />
      <ServicesHubPage />
    </>
  );
}
