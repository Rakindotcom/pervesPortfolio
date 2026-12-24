import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { FAQItem } from "@/types";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/shared/Reveal";
import { FAQAccordion } from "@/components/shared/FAQAccordion";
import { CopyEmailButton } from "@/components/ui/CopyEmailButton";

const servicesFAQs: FAQItem[] = [
  {
    question: "Do I need every service, or can I start with one?",
    answer:
      "Start with one. We will identify the biggest bottleneck first and expand only when there is a clear reason.",
  },
  {
    question: "Is ad spend included in the management fee?",
    answer:
      "No. Ad spend is paid directly to the advertising platform. The management fee is separate and agreed before work begins.",
  },
  {
    question: "Do you work with businesses outside Bangladesh?",
    answer:
      "Yes, selected international projects are accepted when the scope, timezone, and communication process are a good fit.",
  },
  {
    question: "How will I know what is working?",
    answer:
      "Tracking and reporting are agreed at the start, so spend, enquiries, sales, and next actions can be reviewed clearly.",
  },
  {
    question: "Can you improve our existing website instead of rebuilding it?",
    answer:
      "Often, yes. The audit will show whether targeted fixes are enough or whether a rebuild is the better investment.",
  },
  {
    question: "What happens after I contact you?",
    answer:
      "Share your website, current marketing, and main goal. You will get a clear recommendation for the smallest useful next step.",
  },
];

export function ServicesFAQ() {
  return (
    <section className="relative overflow-x-clip border-t border-white/10 py-16 sm:py-20 lg:py-24">
      <Container>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Left Sticky Editorial Column */}
          <Reveal className="lg:col-span-5 lg:sticky lg:top-28">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-primary">
              FAQ
            </p>
            <h2 className="mt-3 text-2xl sm:text-4xl font-display font-bold tracking-tight text-white">
              Questions before we start
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-muted-foreground">
              Straight answers on scope, ad spend, tracking, and how projects start — no fluff.
            </p>

            {/* Quick Direct Help Card */}
            <div className="mt-7 rounded-2xl border border-white/10 bg-[#101119]/90 p-5 sm:p-6 backdrop-blur-md">
              <p className="text-sm font-display font-bold text-white">
                Still have a specific question?
              </p>
              <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-muted-foreground">
                Send your website URL and main goal — I&apos;ll reply directly with a practical recommendation.
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-2.5">
                <Link
                  href="/contact"
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-semibold text-black transition-colors hover:bg-white/90 active:scale-[0.98]"
                >
                  <span>Ask directly</span>
                  <ArrowUpRight className="size-3.5" />
                </Link>
                <CopyEmailButton email={siteConfig.author.email} compact />
              </div>
            </div>
          </Reveal>

          {/* Right Modern Accordion Column */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <FAQAccordion items={servicesFAQs} large />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
