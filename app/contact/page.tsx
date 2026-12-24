import { Suspense } from "react";
import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema, faqSchema, professionalServiceSchema, webPageSchema } from "@/lib/seo";
import { generalFAQs } from "@/data/faq";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/shared/Reveal";
import { ContactHero } from "@/components/contact/ContactHero";
import { ContactForm } from "@/components/contact/ContactForm";
import { OfficeLocationCard } from "@/components/contact/OfficeLocationCard";
import { FAQAccordion } from "@/components/shared/FAQAccordion";

export const metadata: Metadata = buildMetadata({
  title: "Contact Mahedi Hasan | Consultation & Growth Inquiries",
  description:
    "Direct contact channel with Mahedi Hasan, Founder of FrameCipher and former Co-Founder of Riha Web Tech. Request a technical audit, paid advertising review, or custom Next.js development quote.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Contact", path: "/contact" },
          ]),
          professionalServiceSchema(),
          webPageSchema({
            name: "Contact Mahedi Hasan",
            description:
              "Direct contact channel with Mahedi Hasan, Founder of FrameCipher. Request a technical audit, paid advertising review, or custom Next.js development quote.",
            path: "/contact",
            breadcrumbPath: "/contact",
          }),
          faqSchema(generalFAQs),
        ]}
      />
      <ContactHero />

      <section className="py-12 sm:py-16 lg:py-20">
        <Container className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
          <Reveal className="lg:col-span-7 xl:col-span-8">
            <Suspense
              fallback={
                <div className="h-[520px] rounded-3xl border border-white/10 bg-[#101119]/90 p-8 animate-pulse" />
              }
            >
              <ContactForm />
            </Suspense>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-5 xl:col-span-4 lg:sticky lg:top-24">
            <OfficeLocationCard />
          </Reveal>
        </Container>
      </section>

      <section className="border-t border-white/10 py-16 sm:py-20 lg:py-24">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
            <Reveal className="lg:col-span-5 lg:sticky lg:top-28">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                FAQ
              </p>
              <h2 className="mt-3 text-2xl sm:text-4xl font-display font-bold tracking-tight text-white">
                Frequently asked questions
              </h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-muted-foreground">
                Common questions about working together, timelines, project handoffs, and deliverables.
              </p>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-7">
              <FAQAccordion items={generalFAQs} large />
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  );
}
