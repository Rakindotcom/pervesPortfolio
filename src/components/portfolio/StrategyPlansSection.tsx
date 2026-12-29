"use client";

import Link from "next/link";
import { ArrowRight, FileText, Layers } from "lucide-react";
import { STRATEGY_PLANS } from "@/data/strategyPlans";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/shared/Reveal";

export function StrategyPlansSection() {
  return (
    <section
      id="strategy-plans"
      className="relative overflow-hidden border-t border-border py-14 sm:py-20 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-6 left-6 select-none text-[clamp(3.75rem,12vw,12rem)] font-display font-black uppercase tracking-[-0.05em] text-white/[0.025] leading-none z-0"
      >
        PLANNING
      </div>

      <Container className="relative z-10">
        <Reveal className="max-w-3xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-primary">
            Strategy &amp; Campaign Blueprints
          </p>
          <h2 className="mt-2.5 text-2xl sm:text-4xl font-display font-black tracking-tight text-foreground uppercase">
            /PLANNING &amp; STRATEGY
          </h2>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-muted-foreground">
            Complete pre-launch paid media and content blueprints with Meta Ads Library competitor audits, pricing benchmarks, ad-set budgets, Roman Bangla copy, and launch checklists.
          </p>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {STRATEGY_PLANS.map((plan, index) => (
            <article
              key={plan.slug}
              className="group flex h-full flex-col justify-between rounded-3xl border border-border bg-card/85 p-6 sm:p-8 shadow-soft backdrop-blur-sm transition-all duration-200 hover:border-primary/45 hover:shadow-elevated"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-primary">
                    <Layers className="size-3" />
                    {plan.status}
                  </span>
                  <span className="font-mono text-[11px] text-muted-foreground tabular-nums">
                    {plan.docPages} pages · {plan.date} · #{String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <p className="mt-4 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                  {plan.client} · {plan.industry}
                </p>

                <h3 className="mt-1.5 font-display text-xl sm:text-2xl font-bold tracking-tight text-foreground">
                  <Link
                    href={`/campaign-plans/${plan.slug}`}
                    className="transition-colors hover:text-primary"
                  >
                    {plan.title}
                  </Link>
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                  {plan.subtitle}
                </p>

                {/* Highlight KPI Grid */}
                <div className="mt-6 grid grid-cols-2 gap-2.5">
                  {plan.highlights.map((h) => (
                    <div
                      key={h.label}
                      className="rounded-2xl border border-border/80 bg-surface/70 px-3.5 py-2.5"
                    >
                      <div className="font-display text-sm sm:text-base font-bold text-foreground">
                        {h.value}
                      </div>
                      <div className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                        {h.label}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Tags */}
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {plan.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-border/70 bg-muted/60 px-2.5 py-1 font-mono text-[11px] text-muted-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-7 border-t border-border pt-5">
                <Link
                  href={`/campaign-plans/${plan.slug}`}
                  className="group/btn inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm font-semibold text-background shadow-sm transition-all duration-200 hover:opacity-90 active:scale-[0.98]"
                >
                  <FileText className="size-4" />
                  <span>Read Full Blueprint</span>
                  <ArrowRight className="size-4 transition-transform duration-200 group-hover/btn:translate-x-1" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
