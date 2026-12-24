import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/shared/Reveal";
import { CheckCircle2, Shield, Sparkles, Award } from "lucide-react";

const values = [
  {
    title: "Standard of craft",
    description:
      "Every deliverable, from the first keyword map to production code, has to clear a commercial and technical bar before it ships.",
    icon: Award,
  },
  {
    title: "Nothing hidden",
    description:
      "Clear reporting, honest attribution, and straight answers about what is working, what isn't, and what it will take.",
    icon: Shield,
  },
  {
    title: "Ahead of the curve",
    description:
      "Search behaviour keeps shifting across algorithm updates and AI answers. The playbook is reviewed ahead of those changes, not after.",
    icon: Sparkles,
  },
  {
    title: "Built to last",
    description:
      "Only sustainable, ethical methods that protect the brand, survive algorithm shifts, and keep producing returns.",
    icon: CheckCircle2,
  },
];

export function AboutValues() {
  return (
    <section className="border-y border-white/10 bg-surface/25 py-16 sm:py-20 lg:py-24">
      <Container>
        <Reveal className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-primary">
            Principles
          </p>
          <h2 className="mt-3 text-2xl sm:text-4xl font-display font-bold tracking-tight text-white">
            Operating principles
          </h2>
          <p className="mt-3 text-sm sm:text-base lg:text-lg leading-relaxed text-muted-foreground">
            The non-negotiables behind every strategy, build, and client decision.
          </p>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v, i) => {
            const Icon = v.icon;
            return (
              <Reveal key={v.title} delay={i * 0.06} className="h-full">
                <article className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#101119]/90 p-6 backdrop-blur-md shadow-soft transition-all duration-200 hover:border-primary/45 hover:bg-[#131520]">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/70 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="inline-flex size-10 items-center justify-center rounded-xl border border-primary/25 bg-primary/10 text-primary">
                        <Icon className="size-5" aria-hidden="true" />
                      </div>
                      <span className="font-mono text-xs font-semibold text-muted-foreground/70">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <h3 className="mt-5 text-lg font-display font-bold text-white">{v.title}</h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                      {v.description}
                    </p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
