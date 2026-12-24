import Link from "next/link";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/shared/Reveal";

interface EngagementModel {
  title: string;
  bestFor: string;
  includes: string[];
  cta: string;
  href: string;
}

const models: EngagementModel[] = [
  {
    title: "Launch",
    bestFor: "New businesses, new offers, and first campaigns",
    includes: [
      "Offer and landing-page structure",
      "Tracking setup",
      "First campaign or launch assets",
      "Launch review and next-step plan",
    ],
    cta: "Start a launch project",
    href: "/contact",
  },
  {
    title: "Growth Retainer",
    bestFor: "Growing SMEs and e-commerce brands",
    includes: [
      "Paid media management",
      "Creative angle testing",
      "Ongoing SEO priorities",
      "Monthly reporting and planning",
    ],
    cta: "Discuss a growth retainer",
    href: "/contact",
  },
  {
    title: "Build & Scale",
    bestFor: "Businesses rebuilding their website or growth foundation",
    includes: [
      "Website or e-commerce build",
      "Technical SEO foundation",
      "Analytics and conversion tracking",
      "Launch and optimisation support",
    ],
    cta: "Plan a build",
    href: "/contact",
  },
];

export function ServicesBundles() {
  return (
    <section className="py-16 sm:py-20 lg:py-24">
      <Container>
        <Reveal className="max-w-3xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-primary">
            Engagement models
          </p>
          <h2 className="mt-3 text-2xl sm:text-4xl font-display font-bold tracking-tight text-white">
            Choose the level of support you need
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground">
            Start with a focused project or an ongoing growth partnership. Ad spend is always separate unless explicitly stated.
          </p>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {models.map((model, index) => (
            <Reveal key={model.title} delay={index * 0.06} className="h-full">
              <article className="group flex h-full flex-col justify-between rounded-2xl border border-border/80 bg-card/75 p-6 sm:p-7 shadow-soft backdrop-blur-sm transition-colors hover:border-white/25 hover:bg-card">
                <div>
                  <h3 className="text-xl font-display font-bold text-white">
                    {model.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    <span className="font-semibold text-foreground/95">Best for:</span>{" "}
                    {model.bestFor}
                  </p>

                  <ul className="mt-5 space-y-2.5 border-t border-white/10 pt-5">
                    {model.includes.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-foreground/90"
                      >
                        <CheckCircle2
                          className="mt-0.5 size-4 shrink-0 text-emerald-400"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 border-t border-white/10 pt-5">
                  <Link
                    href={model.href}
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-white/15 bg-surface/80 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:border-white hover:bg-white hover:text-black active:scale-[0.98]"
                  >
                    <span>{model.cta}</span>
                    <ArrowUpRight className="size-4" />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.18}>
          <p className="mt-8 text-center text-sm text-muted-foreground">
            Need one specific service only? Start with a{" "}
            <a
              href="#all-services"
              className="font-semibold text-white underline decoration-white/30 underline-offset-4 transition-colors hover:text-primary hover:decoration-primary"
            >
              single-service engagement
            </a>
            .
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
