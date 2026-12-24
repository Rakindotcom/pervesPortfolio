import { BarChart3, ListChecks, Rocket, ScanSearch } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/shared/Reveal";

const steps = [
  {
    number: "01",
    icon: ScanSearch,
    title: "Audit",
    description:
      "Check the website, tracking, ads, and search visibility before recommending spend.",
  },
  {
    number: "02",
    icon: ListChecks,
    title: "Prioritise",
    description:
      "Fix the biggest bottleneck first instead of buying every service at once.",
  },
  {
    number: "03",
    icon: Rocket,
    title: "Build & launch",
    description:
      "Ship the page, campaign, content, or technical fix with tracking in place.",
  },
  {
    number: "04",
    icon: BarChart3,
    title: "Measure & improve",
    description:
      "Review what changed, report clearly, and decide the next test.",
  },
] as const;

export function ServicesProcess() {
  return (
    <section className="py-16 sm:py-20 lg:py-24">
      <Container>
        <Reveal className="max-w-3xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-primary">
            How it works
          </p>
          <h2 className="mt-3 text-2xl sm:text-4xl font-display font-bold tracking-tight text-white">
            A clear process, without agency handoffs
          </h2>
        </Reveal>

        <div className="relative mt-10">
          {/* Desktop horizontal pipeline connector */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-10 right-10 top-11 hidden h-px bg-gradient-to-r from-primary/40 via-white/20 to-emerald-400/40 lg:block"
          />

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <Reveal key={step.number} delay={index * 0.06} className="h-full">
                  <article className="relative flex h-full flex-col rounded-2xl border border-white/10 bg-[#101119]/90 p-6 backdrop-blur-md transition-colors hover:border-primary/40">
                    <div className="flex items-center justify-between gap-3">
                      <span className="relative z-10 inline-flex size-10 items-center justify-center rounded-xl border border-primary/30 bg-background text-primary shadow-sm">
                        <Icon className="size-4" aria-hidden="true" />
                      </span>
                      <span className="font-mono text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                        Step {step.number}
                      </span>
                    </div>

                    <h3 className="mt-5 text-lg font-display font-bold text-white">
                      {step.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                      {step.description}
                    </p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
