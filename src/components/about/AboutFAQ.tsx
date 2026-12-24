import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { aboutFAQs } from "@/data/faq";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/shared/Reveal";
import { FAQAccordion } from "@/components/shared/FAQAccordion";
import { CopyEmailButton } from "@/components/ui/CopyEmailButton";

export function AboutFAQ() {
  return (
    <section className="relative overflow-x-clip py-16 sm:py-20 lg:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-4 left-4 sm:left-12 select-none text-[clamp(3.75rem,12vw,12rem)] font-display font-black uppercase tracking-[-0.05em] text-white/[0.025] leading-none z-0"
      >
        FAQ
      </div>

      <Container className="relative z-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          <Reveal className="lg:col-span-5 lg:sticky lg:top-28">
            <h2 className="text-2xl sm:text-4xl lg:text-[2.75rem] font-display font-black tracking-tight text-white uppercase">
              /FAQ
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-muted-foreground">
              Straight answers about how we work together before any proposal is sent.
            </p>

            <div className="mt-7 rounded-2xl border border-white/10 bg-[#121318] p-5 sm:p-6">
              <p className="text-sm font-display font-bold text-white">
                Want to discuss your specific setup?
              </p>
              <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-muted-foreground">
                Send your website URL and main goal for a direct reply.
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-2.5">
                <Link
                  href="/contact"
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-semibold text-black transition-colors hover:bg-white/90 active:scale-[0.98]"
                >
                  <span>Start a conversation</span>
                  <ArrowUpRight className="size-3.5" />
                </Link>
                <CopyEmailButton email={siteConfig.author.email} compact />
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-7">
            <FAQAccordion items={aboutFAQs} large />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
