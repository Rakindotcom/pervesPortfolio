import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/shared/Reveal";
import { BarChart3 } from "lucide-react";

export function CaseStudiesHero() {
  return (
    <section className="relative overflow-hidden border-b border-white/10 pt-12 pb-14 sm:pt-16 sm:pb-16 lg:pt-20 lg:pb-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-72 w-[min(720px,95vw)] -translate-x-1/2 rounded-full bg-primary/14 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-2 left-4 sm:left-12 select-none text-[clamp(3.25rem,12vw,12rem)] font-display font-black uppercase tracking-[-0.05em] text-white/[0.025] leading-none z-0"
      >
        RESULTS
      </div>

      <Container className="relative z-10">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 font-mono text-xs font-semibold tracking-wider text-primary backdrop-blur-md">
              <BarChart3 className="size-3.5" aria-hidden="true" />
              <span>Documented Client Outcomes</span>
            </div>
          </Reveal>

          <Reveal delay={0.05}>
            <h1 className="mt-5 text-3xl sm:text-5xl lg:text-6xl font-display font-black tracking-tight text-white leading-[1.06] text-balance">
              Proven Case Studies &amp; Growth Frameworks
            </h1>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="mx-auto mt-5 max-w-2xl text-sm sm:text-base lg:text-lg leading-relaxed text-muted-foreground">
              In-depth breakdowns of real SEO, paid media, and web engineering engagements. Every study covers the diagnosis, strategy, execution, and verified business outcomes.
            </p>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
