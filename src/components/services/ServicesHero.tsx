import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/shared/Reveal";

export function ServicesHero() {
  return (
    <section className="relative overflow-hidden pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24">
      {/* Subtle studio top spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-80 w-[min(760px,95vw)] -translate-x-1/2 rounded-full bg-primary/14 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-2 left-4 sm:left-12 select-none text-[clamp(3.25rem,13vw,12rem)] font-display font-black uppercase tracking-[-0.05em] text-white/[0.025] leading-none z-0"
      >
        SERVICES
      </div>

      <Container className="relative z-10">
        <div className="mx-auto max-w-4xl text-center">
          <Reveal>
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 font-mono text-xs font-semibold tracking-wider text-primary backdrop-blur-md">
              <span>Websites · SEO · Paid Media</span>
            </div>
          </Reveal>

          <Reveal delay={0.05}>
            <h1 className="mx-auto mt-5 max-w-[20ch] sm:max-w-3xl text-[clamp(1.875rem,5.5vw,3.75rem)] font-display font-black tracking-tight text-white leading-[1.06] text-balance">
              Websites, SEO and ads that work as one growth system
            </h1>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="mx-auto mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-muted-foreground">
              I help growth-stage businesses build fast websites, improve Google and AI-search visibility, and run accountable Meta, Google and TikTok campaigns — without juggling disconnected freelancers.
            </p>
          </Reveal>

          <Reveal delay={0.14}>
            <div className="mt-8 flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3">
              <Link
                href="/contact"
                className="group relative overflow-hidden inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-white px-7 py-3 text-sm font-semibold text-black transition-all duration-200 hover:bg-white/95 active:scale-[0.98] shadow-[0_8px_30px_rgba(255,255,255,0.2)]"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-black/15 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
                />
                <span className="relative z-10">Book a free strategy call</span>
                <ArrowUpRight className="relative z-10 size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>

              <a
                href="#all-services"
                className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-white/15 bg-surface/70 px-6 py-3 text-sm font-semibold text-foreground backdrop-blur-md transition-colors hover:border-white/40 hover:bg-surface hover:text-white active:scale-[0.98]"
              >
                <span>Explore services</span>
                <ArrowDown className="size-4" />
              </a>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
