import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/shared/Reveal";

export function ContactHero() {
  return (
    <section className="relative overflow-hidden border-b border-white/10 pt-12 pb-14 sm:pt-16 sm:pb-16 lg:pt-20 lg:pb-20">
      {/* Subtle studio top spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-72 w-[min(720px,95vw)] -translate-x-1/2 rounded-full bg-primary/14 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-2 left-4 sm:left-12 select-none text-[clamp(3.75rem,13vw,13rem)] font-display font-black uppercase tracking-[-0.05em] text-white/[0.025] leading-none z-0"
      >
        CONTACT
      </div>

      <Container className="relative z-10">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-4 py-1.5 font-mono text-xs font-semibold tracking-wider text-emerald-700 dark:text-emerald-400 backdrop-blur-md">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
              </span>
              <span>Direct Founder Channel</span>
            </div>
          </Reveal>

          <Reveal delay={0.05}>
            <h1 className="mt-5 text-3xl sm:text-5xl lg:text-6xl font-display font-black tracking-tight text-white leading-[1.06] text-balance">
              Let&apos;s build something that actually moves the numbers
            </h1>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="mx-auto mt-5 max-w-2xl text-sm sm:text-base lg:text-lg leading-relaxed text-muted-foreground">
              Share your website, current bottlenecks, or growth goals. Every inquiry comes straight to me — no account managers, no sales scripts.
            </p>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
