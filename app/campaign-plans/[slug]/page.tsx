import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Check,
  ChevronRight,
  Layers,
  MessageSquare,
  ShieldCheck,
  X,
} from "lucide-react";
import {
  STRATEGY_PLANS,
  getStrategyPlanBySlug,
  getStrategyPlanSlugs,
} from "@/data/strategyPlans";
import { Container } from "@/components/ui/container";
import { buildMetadata } from "@/lib/seo";

type BasePlan = (typeof STRATEGY_PLANS)[number];

type PlanData = {
  slug: string;
  client: string;
  industry: string;
  date: string;
  status: string;
  docPages: number;
  sourceNote: string;
  clientContext: string;
  title: string;
  subtitle: string;
  summary: string;
  highlights: BasePlan["highlights"];
  tags: BasePlan["tags"];
  confirmItems: BasePlan["confirmItems"];
  summaryBullets: BasePlan["summaryBullets"];
  productsTitle: string;
  products: BasePlan["products"];
  productsFootnote?: string;
  competitors: BasePlan["competitors"];
  standoutAds: BasePlan["standoutAds"];
  patterns: BasePlan["patterns"];
  coreLine: string;
  coreLineEn: string;
  trustPoints: BasePlan["trustPoints"];
  pillars: BasePlan["pillars"];
  formats: BasePlan["formats"];
  fiveBeats: BasePlan["fiveBeats"];
  creatives: BasePlan["creatives"];
  adCopies: BasePlan["adCopies"];
  inboxRules: BasePlan["inboxRules"];
  dos: BasePlan["dos"];
  donts: BasePlan["donts"];
  nextSteps: BasePlan["nextSteps"];
  productAngles?: { product: string; angle: string; hero: string; support: string }[];
  suggestedSets?: { focus: string; items: string; total: string }[];
  campaignStructure?: {
    intro: string;
    adSets: { name: string; audience: string; ads: string; daily: string; d7: string; d14: string }[];
    totalRow: { daily: string; d7: string; d14: string };
    paymentNote: string;
  };
  budgetRules?: string[];
  kpis?: { metric: string; tells: string; action: string }[];
  angles?: { code: string; name: string; audience: string; message: string; creatives: string }[];
  comboHighlight?: { title: string; regularTotal: string; items: string[]; note: string };
  calendar?: {
    week1: { day: string; work: string; output: string }[];
    week2: { day: string; work: string; output: string }[];
  };
  referenceLibraryIds?: { ad: string; page: string; since: string; format: string; id: string }[];
  copyThisAvoidThat?: {
    copyThis: { item: string; ref: string; version: string }[];
    avoidThat: string[];
  };
};

export async function generateStaticParams() {
  return getStrategyPlanSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const plan = getStrategyPlanBySlug(slug);
  if (!plan) {
    return buildMetadata({
      title: "Strategy Blueprint Not Found",
      description: "The requested campaign plan could not be found.",
      path: `/campaign-plans/${slug}`,
    });
  }
  return buildMetadata({
    title: `${plan.client} — ${plan.title}`,
    description: plan.subtitle,
    path: `/campaign-plans/${slug}`,
  });
}

function MetaItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="p-4 sm:p-5 border-b border-border">
      <dt className="text-xs font-semibold text-muted-foreground">{label}</dt>
      <dd className="mt-1.5 text-sm sm:text-base font-medium leading-relaxed text-foreground">
        {value}
      </dd>
    </div>
  );
}

export default async function CampaignPlanDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const rawPlan = getStrategyPlanBySlug(slug);
  if (!rawPlan) notFound();

  const plan = rawPlan as unknown as PlanData;
  const currentIndex = STRATEGY_PLANS.findIndex((p) => p.slug === plan.slug);
  const nextPlan =
    currentIndex >= 0 && currentIndex < STRATEGY_PLANS.length - 1
      ? STRATEGY_PLANS[currentIndex + 1]
      : STRATEGY_PLANS[0];

  return (
    <div className="min-h-screen overflow-x-hidden">
      {/* 1. Hero */}
      <section className="relative overflow-hidden border-b border-border pt-10 pb-14 sm:pt-14 sm:pb-16 lg:pt-16 lg:pb-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 left-1/2 h-80 w-[min(780px,95vw)] -translate-x-1/2 rounded-full bg-primary/12 blur-[110px]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-6 top-8 select-none font-display text-[clamp(5rem,14vw,12rem)] font-black tracking-tighter text-white/[0.025] leading-none"
        >
          PLAN
        </span>

        <Container className="relative z-10">
          {/* Breadcrumb + Back */}
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-border pb-5">
            <nav
              aria-label="Breadcrumb"
              className="flex min-w-0 items-center gap-2 overflow-x-auto whitespace-nowrap text-xs text-muted-foreground"
            >
              <Link href="/" className="shrink-0 hover:text-foreground transition-colors">
                Home
              </Link>
              <ChevronRight className="size-3.5 shrink-0" aria-hidden="true" />
              <Link
                href="/portfolio#strategy-plans"
                className="shrink-0 hover:text-foreground transition-colors"
              >
                Portfolio
              </Link>
              <ChevronRight className="size-3.5 shrink-0" aria-hidden="true" />
              <span className="shrink-0 font-medium text-primary">{plan.client}</span>
            </nav>

            <Link
              href="/portfolio#strategy-plans"
              className="inline-flex min-h-[38px] shrink-0 items-center gap-2 rounded-full border border-border bg-card/80 px-4 text-xs font-medium text-foreground transition-colors hover:border-primary/40 hover:bg-muted"
            >
              <ArrowLeft className="size-3.5" />
              <span>All Strategy Plans</span>
            </Link>
          </div>

          <div className="max-w-5xl space-y-5">
            <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl font-black leading-[1.02] tracking-tight text-foreground">
              <span className="block">{plan.client}</span>
              <span className="block text-primary">{plan.title}</span>
            </h1>

            <p className="max-w-3xl text-base sm:text-lg leading-relaxed text-muted-foreground">
              {plan.subtitle}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-semibold text-background shadow-sm transition-all hover:opacity-90"
              >
                <span>Book a Strategy Call</span>
                <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card/80 px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:border-primary/40 hover:bg-muted"
              >
                <span>Explore Services</span>
              </Link>
            </div>
          </div>

          {/* Highlight KPI Grid */}
          <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {plan.highlights.map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-border bg-card/90 p-5 shadow-soft"
              >
                <p className="font-display text-lg sm:text-2xl font-bold text-foreground tabular-nums">
                  {item.value}
                </p>
                <p className="mt-1.5 text-xs font-medium text-muted-foreground">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 2. Executive Dossier & Positioning */}
      <section className="border-b border-border py-14 sm:py-20">
        <Container>
          <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
            <div className="space-y-6 lg:col-span-7">
              <div className="rounded-3xl border border-border bg-card/90 p-6 sm:p-9 shadow-soft">
                <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-wider text-primary">
                  Core Positioning Line
                </p>
                <blockquote className="font-display text-xl sm:text-3xl font-bold leading-snug text-foreground">
                  {plan.coreLine}
                </blockquote>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-muted-foreground">
                  {plan.coreLineEn}
                </p>

                <ul className="mt-6 grid gap-3 border-t border-border pt-6">
                  {plan.summaryBullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="grid grid-cols-[auto_1fr] gap-3 text-sm sm:text-base leading-relaxed text-foreground/85"
                    >
                      <Check
                        className="mt-1 size-4 shrink-0 text-emerald-500"
                        strokeWidth={2.5}
                        aria-hidden="true"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex items-start gap-3 rounded-2xl border border-amber-500/30 bg-amber-500/10 p-5 text-sm text-foreground/90">
                <AlertTriangle className="mt-0.5 size-4 shrink-0 text-amber-500" />
                <p className="leading-relaxed">
                  <strong className="font-semibold text-foreground">
                    Pre-Launch Planning Document:
                  </strong>{" "}
                  This blueprint documents strategy, competitor research, creative structure, and ad
                  copy prepared before launch ({plan.date}). No post-launch ROAS or live results are
                  claimed. Items awaiting client confirmation remain marked{" "}
                  <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs font-semibold">
                    [CONFIRM]
                  </code>
                  .
                </p>
              </div>
            </div>

            <div className="overflow-hidden rounded-3xl border border-border bg-card/90 shadow-soft lg:col-span-5">
              <div className="border-b border-border p-6 sm:p-8">
                <h2 className="font-display text-xl sm:text-2xl font-bold text-foreground">
                  Executive Dossier
                </h2>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-muted-foreground">
                  {plan.summary}
                </p>
              </div>

              <div className="grid sm:grid-cols-2 sm:divide-x sm:divide-border">
                <MetaItem label="Client" value={plan.client} />
                <MetaItem label="Industry" value={plan.industry} />
              </div>
              <div className="grid sm:grid-cols-2 sm:divide-x sm:divide-border">
                <MetaItem label="Timeline" value={plan.date} />
                <MetaItem label="Document Length" value={`${plan.docPages} Pages`} />
              </div>

              <div className="border-b border-border bg-surface/50 p-5 sm:p-6">
                <p className="text-xs font-semibold text-muted-foreground">Core Trust Points</p>
                <div className="mt-3.5 grid gap-2.5">
                  {plan.trustPoints.map((tp) => (
                    <div
                      key={tp}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-foreground/90"
                    >
                      <ShieldCheck className="mt-0.5 size-4 shrink-0 text-primary" />
                      <span>{tp}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-5 sm:p-6">
                <p className="text-xs font-semibold text-muted-foreground">Blueprint Focus Areas</p>
                <p className="mt-2 text-sm leading-relaxed text-foreground/90">
                  {plan.tags.join(" · ")}
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 3. Products / Price Benchmark */}
      <section className="border-b border-border py-14 sm:py-20">
        <Container className="space-y-6">
          <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-foreground">
            {plan.productsTitle}
          </h2>

          <div className="overflow-x-auto rounded-2xl border border-border bg-card shadow-soft">
            <table className="w-full min-w-[560px] text-left text-sm">
              <thead className="border-b border-border bg-muted/70 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                <tr>
                  <th className="px-6 py-4">Product / Seller</th>
                  <th className="px-6 py-4">Price</th>
                  <th className="px-6 py-4">Note</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {plan.products.map((p) => (
                  <tr key={p.name}>
                    <td className="px-6 py-4 font-medium text-foreground">{p.name}</td>
                    <td className="whitespace-nowrap px-6 py-4 font-mono font-semibold tabular-nums text-foreground">
                      {p.price}
                    </td>
                    <td className="px-6 py-4 text-muted-foreground">{p.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {plan.productsFootnote && (
            <p className="text-sm leading-relaxed text-muted-foreground">{plan.productsFootnote}</p>
          )}
        </Container>
      </section>

      {/* 4. Competitor Audit & Winning Patterns */}
      <section className="border-b border-border py-14 sm:py-20">
        <Container className="space-y-10">
          <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-foreground">
            Competitor Research &amp; Repeating Patterns
          </h2>

          <div className="overflow-x-auto rounded-2xl border border-border bg-card shadow-soft">
            <table className="w-full min-w-[680px] text-left text-sm">
              <thead className="border-b border-border bg-muted/70 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                <tr>
                  <th className="px-6 py-4">Page</th>
                  <th className="px-6 py-4">Followers</th>
                  <th className="px-6 py-4">Active Ads</th>
                  <th className="px-6 py-4">Pattern</th>
                  <th className="px-6 py-4">CTA</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {plan.competitors.map((c) => (
                  <tr key={c.page}>
                    <td className="px-6 py-4 font-medium text-foreground">{c.page}</td>
                    <td className="whitespace-nowrap px-6 py-4 tabular-nums text-muted-foreground">
                      {c.followers}
                    </td>
                    <td className="whitespace-nowrap px-6 py-4 font-mono font-semibold tabular-nums text-foreground">
                      {c.ads}
                    </td>
                    <td className="px-6 py-4 text-muted-foreground">{c.pattern}</td>
                    <td className="whitespace-nowrap px-6 py-4 text-xs text-muted-foreground">
                      {c.cta}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {plan.standoutAds.map((ad, idx) => (
              <article
                key={ad.ad}
                className="rounded-2xl border border-border bg-card p-6 sm:p-7 shadow-soft"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-primary">{ad.page}</span>
                  <span className="font-mono text-xs text-muted-foreground tabular-nums">
                    {String(idx + 1).padStart(2, "0")} · Since {ad.since}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-lg sm:text-xl font-bold text-foreground">
                  {ad.ad}
                </h3>
                <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-muted-foreground">
                  {ad.lesson}
                </p>
              </article>
            ))}
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {plan.patterns.map((p, idx) => (
              <div key={p.title} className="rounded-2xl border border-border bg-card p-6 shadow-soft">
                <span className="font-mono text-xs text-muted-foreground tabular-nums">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-2.5 font-display text-lg font-bold text-foreground">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 5. Content Pillars, 5-Beat & Formats */}
      <section className="border-b border-border py-14 sm:py-20">
        <Container className="space-y-10">
          <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-foreground">
            Content Pillars, Formats &amp; 5-Beat Structure
          </h2>

          <div className="overflow-x-auto rounded-2xl border border-border bg-card shadow-soft">
            <table className="w-full min-w-[620px] text-left text-sm">
              <thead className="border-b border-border bg-muted/70 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                <tr>
                  <th className="px-6 py-4">Pillar</th>
                  <th className="px-6 py-4">Share</th>
                  <th className="px-6 py-4">Job</th>
                  <th className="px-6 py-4">Example</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {plan.pillars.map((pillar) => (
                  <tr key={pillar.name}>
                    <td className="px-6 py-4 font-medium text-foreground">{pillar.name}</td>
                    <td className="whitespace-nowrap px-6 py-4 font-mono font-semibold tabular-nums text-foreground">
                      {pillar.share}
                    </td>
                    <td className="px-6 py-4 text-muted-foreground">{pillar.job}</td>
                    <td className="px-6 py-4 text-muted-foreground">{pillar.example}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {plan.fiveBeats.map((b, idx) => (
              <div key={b.time} className="rounded-2xl border border-border bg-card p-5 shadow-soft">
                <span className="font-mono text-xs text-primary tabular-nums">
                  0{idx + 1} · {b.time}
                </span>
                <h3 className="mt-2 font-display text-base font-bold text-foreground">{b.beat}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">{b.desc}</p>
              </div>
            ))}
          </div>

          <div className="overflow-x-auto rounded-2xl border border-border bg-card shadow-soft">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="border-b border-border bg-muted/70 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                <tr>
                  <th className="px-6 py-4">Format</th>
                  <th className="px-6 py-4">Spec</th>
                  <th className="px-6 py-4">Best For</th>
                  <th className="px-6 py-4">Role</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {plan.formats.map((f) => (
                  <tr key={f.format}>
                    <td className="px-6 py-4 font-medium text-foreground">{f.format}</td>
                    <td className="px-6 py-4 text-muted-foreground">{f.spec}</td>
                    <td className="px-6 py-4 text-muted-foreground">{f.bestFor}</td>
                    <td className="whitespace-nowrap px-6 py-4 text-xs font-medium text-foreground">
                      {f.role}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {plan.productAngles && (
            <div className="grid gap-6 md:grid-cols-2">
              {plan.productAngles.map((pa) => (
                <div
                  key={pa.product}
                  className="rounded-2xl border border-border bg-card p-6 sm:p-7 shadow-soft"
                >
                  <h3 className="font-display text-lg font-bold text-foreground">{pa.product}</h3>
                  <p className="mt-1 text-xs font-semibold text-primary">{pa.angle}</p>
                  <p className="mt-3 text-sm leading-relaxed text-foreground/85">
                    <strong className="font-semibold text-foreground">Hero:</strong> {pa.hero}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    <strong className="font-semibold text-foreground/90">Support:</strong>{" "}
                    {pa.support}
                  </p>
                </div>
              ))}
            </div>
          )}

          {plan.suggestedSets && (
            <div className="overflow-x-auto rounded-2xl border border-border bg-card shadow-soft">
              <table className="w-full min-w-[520px] text-left text-sm">
                <thead className="border-b border-border bg-muted/70 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  <tr>
                    <th className="px-6 py-4">Suggested Focus</th>
                    <th className="px-6 py-4">Products</th>
                    <th className="px-6 py-4">Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {plan.suggestedSets.map((s) => (
                    <tr key={s.focus}>
                      <td className="px-6 py-4 font-medium text-foreground">{s.focus}</td>
                      <td className="px-6 py-4 text-muted-foreground">{s.items}</td>
                      <td className="whitespace-nowrap px-6 py-4 font-mono font-semibold tabular-nums text-foreground">
                        {s.total}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Container>
      </section>

      {/* 6. Campaign Structure (Mai Mai) OR Content Angles (Derma Ghor) */}
      {plan.campaignStructure && (
        <section className="border-b border-border py-14 sm:py-20">
          <Container className="space-y-10">
            <div className="max-w-3xl">
              <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-foreground">
                Campaign Structure, Scaling Rules &amp; KPIs
              </h2>
              <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                {plan.campaignStructure.intro}
              </p>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-border bg-card shadow-soft">
              <table className="w-full min-w-[680px] text-left text-sm">
                <thead className="border-b border-border bg-muted/70 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  <tr>
                    <th className="px-6 py-4">Ad Set</th>
                    <th className="px-6 py-4">Audience Angle</th>
                    <th className="px-6 py-4">Ads</th>
                    <th className="px-6 py-4">Daily</th>
                    <th className="px-6 py-4">7 Days</th>
                    <th className="px-6 py-4">14 Days</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {plan.campaignStructure.adSets.map((as) => (
                    <tr key={as.name}>
                      <td className="px-6 py-4 font-medium text-foreground">{as.name}</td>
                      <td className="px-6 py-4 text-muted-foreground">{as.audience}</td>
                      <td className="whitespace-nowrap px-6 py-4 text-muted-foreground">{as.ads}</td>
                      <td className="whitespace-nowrap px-6 py-4 font-mono font-semibold tabular-nums text-foreground">
                        {as.daily}
                      </td>
                      <td className="whitespace-nowrap px-6 py-4 font-mono tabular-nums text-foreground/85">
                        {as.d7}
                      </td>
                      <td className="whitespace-nowrap px-6 py-4 font-mono tabular-nums text-foreground/85">
                        {as.d14}
                      </td>
                    </tr>
                  ))}
                  <tr className="bg-primary/10 font-semibold text-foreground">
                    <td className="px-6 py-4" colSpan={3}>
                      Total (All 5 Ad Sets — Ad Spend Only)
                    </td>
                    <td className="px-6 py-4 font-mono tabular-nums">
                      {plan.campaignStructure.totalRow.daily}
                    </td>
                    <td className="px-6 py-4 font-mono tabular-nums">
                      {plan.campaignStructure.totalRow.d7}
                    </td>
                    <td className="px-6 py-4 font-mono tabular-nums">
                      {plan.campaignStructure.totalRow.d14}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {plan.campaignStructure.paymentNote}
            </p>

            <div className="grid gap-6 lg:grid-cols-2">
              {plan.budgetRules && (
                <div className="rounded-3xl border border-border bg-card p-6 sm:p-8 shadow-soft">
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-foreground">
                    Six Budget Rules
                  </h3>
                  <ul className="mt-5 space-y-3 border-t border-border pt-5">
                    {plan.budgetRules.map((rule) => (
                      <li
                        key={rule}
                        className="grid grid-cols-[auto_1fr] gap-3 text-sm sm:text-base text-foreground/85"
                      >
                        <Check className="mt-1 size-4 shrink-0 text-emerald-500" strokeWidth={2.5} />
                        <span>{rule}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {plan.kpis && (
                <div className="rounded-3xl border border-border bg-card p-6 sm:p-8 shadow-soft">
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-foreground">
                    What We Measure
                  </h3>
                  <ul className="mt-5 space-y-4 border-t border-border pt-5">
                    {plan.kpis.map((k) => (
                      <li key={k.metric} className="border-b border-border pb-3 last:border-b-0 last:pb-0">
                        <p className="font-display text-base font-bold text-foreground">{k.metric}</p>
                        <p className="mt-0.5 text-sm text-muted-foreground">{k.tells}</p>
                        <p className="mt-1 text-xs font-semibold text-primary">{k.action}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </Container>
        </section>
      )}

      {plan.angles && (
        <section className="border-b border-border py-14 sm:py-20">
          <Container className="space-y-8">
            <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-foreground">
              Four Content Angles (Single SKU Testing)
            </h2>
            <div className="grid gap-6 md:grid-cols-2">
              {plan.angles.map((a) => (
                <div key={a.code} className="rounded-2xl border border-border bg-card p-6 sm:p-7 shadow-soft">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold text-primary">{a.code}</span>
                    <span className="text-xs text-muted-foreground">{a.creatives}</span>
                  </div>
                  <h3 className="mt-3 font-display text-xl font-bold text-foreground">{a.name}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{a.audience}</p>
                  <p className="mt-3 text-sm sm:text-base leading-relaxed text-foreground/85">
                    {a.message}
                  </p>
                </div>
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* 7. Creative Batch & Roman Bangla Copy */}
      <section className="border-b border-border py-14 sm:py-20">
        <Container className="space-y-10">
          <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-foreground">
            First Creative Batch ({plan.creatives.length}) &amp; Roman Bangla Copy
          </h2>

          <div className="overflow-x-auto rounded-2xl border border-border bg-card shadow-soft">
            <table className="w-full min-w-[620px] text-left text-sm">
              <thead className="border-b border-border bg-muted/70 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                <tr>
                  <th className="px-5 py-4">#</th>
                  <th className="px-5 py-4">Creative</th>
                  <th className="px-5 py-4">Details</th>
                  <th className="px-5 py-4">Format</th>
                  <th className="px-5 py-4">Stage / Ad Set</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {plan.creatives.map((cr) => (
                  <tr key={cr.num}>
                    <td className="px-5 py-4 font-mono text-xs text-muted-foreground tabular-nums">
                      {String(cr.num).padStart(2, "0")}
                    </td>
                    <td className="px-5 py-4 font-medium text-foreground">{cr.name}</td>
                    <td className="px-5 py-4 text-muted-foreground">{cr.detail}</td>
                    <td className="whitespace-nowrap px-5 py-4 text-muted-foreground">{cr.format}</td>
                    <td className="whitespace-nowrap px-5 py-4 text-xs font-medium text-foreground">
                      {cr.stage}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {plan.comboHighlight && (
            <div className="rounded-3xl border border-primary/30 bg-primary/10 p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="inline-flex items-center gap-2.5 font-display text-xl font-bold text-foreground">
                  <Layers className="size-5 text-primary" />
                  <span>{plan.comboHighlight.title}</span>
                </h3>
                <span className="font-mono text-sm font-semibold tabular-nums text-foreground">
                  Regular total: {plan.comboHighlight.regularTotal}
                </span>
              </div>
              <ul className="mt-4 space-y-2 text-sm sm:text-base text-foreground/90">
                {plan.comboHighlight.items.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
              <p className="mt-4 text-xs text-muted-foreground">{plan.comboHighlight.note}</p>
            </div>
          )}

          <div className="grid gap-6 md:grid-cols-2">
            {plan.adCopies.map((copy) => (
              <div key={copy.label} className="rounded-2xl border border-border bg-card p-6 sm:p-7 shadow-soft">
                <p className="inline-flex items-center gap-2 text-xs font-semibold text-primary">
                  <MessageSquare className="size-4 shrink-0" />
                  <span>{copy.label}</span>
                </p>
                <p className="mt-4 text-sm sm:text-base leading-relaxed text-foreground/90">
                  {copy.text}
                </p>
              </div>
            ))}
          </div>

          <div className="rounded-3xl border border-border bg-card p-6 sm:p-8 shadow-soft">
            <h3 className="font-display text-xl font-bold text-foreground">
              Inbox Conversion Playbook
            </h3>
            <ul className="mt-4 space-y-3 border-t border-border pt-4">
              {plan.inboxRules.map((rule) => (
                <li key={rule} className="grid grid-cols-[auto_1fr] gap-3 text-sm sm:text-base text-foreground/85">
                  <Check className="mt-1 size-4 shrink-0 text-emerald-500" strokeWidth={2.5} />
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* 8. Calendar / Reference IDs / Copy This Avoid That */}
      {(plan.calendar || plan.referenceLibraryIds || plan.copyThisAvoidThat) && (
        <section className="border-b border-border py-14 sm:py-20">
          <Container className="space-y-12">
            {plan.calendar && (
              <div className="space-y-6">
                <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-foreground">
                  Two-Week Shoot &amp; Publish Calendar
                </h2>
                <div className="grid gap-6 lg:grid-cols-2">
                  {[
                    { title: "Week 1 — Produce", rows: plan.calendar.week1 },
                    { title: "Week 2 — Publish", rows: plan.calendar.week2 },
                  ].map((week) => (
                    <div key={week.title} className="rounded-3xl border border-border bg-card p-6 sm:p-7 shadow-soft">
                      <h3 className="inline-flex items-center gap-2 font-display text-lg font-bold text-foreground">
                        <Calendar className="size-4 text-primary" />
                        <span>{week.title}</span>
                      </h3>
                      <div className="mt-5 space-y-4 border-t border-border pt-4">
                        {week.rows.map((row) => (
                          <div key={row.day} className="border-b border-border pb-3.5 last:border-b-0 last:pb-0">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <span className="text-xs font-semibold text-foreground">{row.day}</span>
                              <span className="text-xs font-semibold text-primary">{row.output}</span>
                            </div>
                            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                              {row.work}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {plan.referenceLibraryIds && (
              <div className="space-y-6">
                <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-foreground">
                  Meta Ads Library Reference IDs
                </h2>
                <div className="overflow-x-auto rounded-2xl border border-border bg-card shadow-soft">
                  <table className="w-full min-w-[660px] text-left text-sm">
                    <thead className="border-b border-border bg-muted/70 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      <tr>
                        <th className="px-5 py-4">Ad</th>
                        <th className="px-5 py-4">Page</th>
                        <th className="px-5 py-4">Since</th>
                        <th className="px-5 py-4">Format</th>
                        <th className="px-5 py-4">Library ID</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                      {plan.referenceLibraryIds.map((ref) => (
                        <tr key={ref.id}>
                          <td className="px-5 py-4 text-foreground">{ref.ad}</td>
                          <td className="whitespace-nowrap px-5 py-4 text-muted-foreground">{ref.page}</td>
                          <td className="whitespace-nowrap px-5 py-4 text-muted-foreground">{ref.since}</td>
                          <td className="whitespace-nowrap px-5 py-4 text-muted-foreground">{ref.format}</td>
                          <td className="whitespace-nowrap px-5 py-4 font-mono text-xs tabular-nums text-foreground">
                            {ref.id}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {plan.copyThisAvoidThat && (
              <div className="space-y-6">
                <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-foreground">
                  Copy This vs. Avoid That
                </h2>
                <div className="overflow-x-auto rounded-2xl border border-border bg-card shadow-soft">
                  <table className="w-full min-w-[580px] text-left text-sm">
                    <thead className="border-b border-border bg-muted/70 text-xs font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                      <tr>
                        <th className="px-5 py-4">Copy This</th>
                        <th className="px-5 py-4">Reference</th>
                        <th className="px-5 py-4">Derma Ghor Version</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                      {plan.copyThisAvoidThat.copyThis.map((row) => (
                        <tr key={row.item}>
                          <td className="px-5 py-4 font-medium text-foreground">{row.item}</td>
                          <td className="px-5 py-4 text-muted-foreground">{row.ref}</td>
                          <td className="px-5 py-4 text-foreground/85">{row.version}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className="rounded-2xl border border-rose-500/25 bg-rose-500/10 p-6 sm:p-7">
                  <h3 className="font-display text-lg font-bold text-rose-600 dark:text-rose-400">
                    Avoid That
                  </h3>
                  <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                    {plan.copyThisAvoidThat.avoidThat.map((item) => (
                      <li key={item} className="grid grid-cols-[auto_1fr] gap-2.5 text-sm text-foreground/85">
                        <X className="mt-0.5 size-4 shrink-0 text-rose-500" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </Container>
        </section>
      )}

      {/* 9. Checklist, Do/Do Not & Next Steps */}
      <section className="border-b border-border py-14 sm:py-20">
        <Container className="space-y-8">
          <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-foreground">
            Before Launch Checklist &amp; Next Steps
          </h2>

          <div className="rounded-2xl border border-amber-500/30 bg-amber-500/10 p-6 sm:p-7">
            <h3 className="font-display text-lg font-bold text-foreground">
              Items to Confirm Before Launch [CONFIRM]
            </h3>
            <ul className="mt-4 space-y-2 text-sm sm:text-base text-foreground/90">
              {plan.confirmItems.map((item, idx) => (
                <li key={item}>
                  {idx + 1}. {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-emerald-500/25 bg-emerald-500/10 p-6 sm:p-7">
              <h3 className="font-display text-lg font-bold text-emerald-700 dark:text-emerald-400">
                Do
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm sm:text-base text-foreground/90">
                {plan.dos.map((d) => (
                  <li key={d} className="grid grid-cols-[auto_1fr] gap-2.5">
                    <Check className="mt-1 size-4 shrink-0 text-emerald-500" strokeWidth={2.5} />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-rose-500/25 bg-rose-500/10 p-6 sm:p-7">
              <h3 className="font-display text-lg font-bold text-rose-600 dark:text-rose-400">
                Do Not
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm sm:text-base text-foreground/90">
                {plan.donts.map((d) => (
                  <li key={d} className="grid grid-cols-[auto_1fr] gap-2.5">
                    <X className="mt-1 size-4 shrink-0 text-rose-500" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-border bg-card shadow-soft">
            <table className="w-full min-w-[520px] text-left text-sm">
              <thead className="border-b border-border bg-muted/70 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                <tr>
                  <th className="px-6 py-4">Step</th>
                  <th className="px-6 py-4">Action</th>
                  <th className="px-6 py-4">Owner</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {plan.nextSteps.map((ns) => (
                  <tr key={ns.step}>
                    <td className="px-6 py-4 font-mono text-xs text-muted-foreground tabular-nums">
                      0{ns.step}
                    </td>
                    <td className="px-6 py-4 text-foreground/90">{ns.action}</td>
                    <td className="whitespace-nowrap px-6 py-4 text-xs font-medium text-muted-foreground">
                      {ns.owner}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="text-xs leading-relaxed text-muted-foreground">
            <strong className="font-semibold text-foreground">Sources:</strong> {plan.sourceNote}
          </p>
        </Container>
      </section>

      {/* 10. Next Blueprint */}
      {nextPlan && nextPlan.slug !== plan.slug && (
        <section className="py-14 sm:py-20">
          <Container>
            <div className="flex flex-col gap-6 rounded-3xl border border-border bg-card p-8 sm:p-10 shadow-soft lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-3xl">
                <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-wider text-primary">
                  Next Strategy Blueprint
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-foreground">
                  {nextPlan.client}: {nextPlan.title}
                </h3>
                <p className="mt-2 text-xs text-muted-foreground">
                  {nextPlan.industry} · {nextPlan.docPages}-Page Blueprint · {nextPlan.date}
                </p>
              </div>
              <Link
                href={`/campaign-plans/${nextPlan.slug}`}
                className="group inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-full bg-foreground px-7 text-sm font-semibold text-background shadow-sm transition-all hover:opacity-90"
              >
                <span>Read next blueprint</span>
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </Container>
        </section>
      )}
    </div>
  );
}
