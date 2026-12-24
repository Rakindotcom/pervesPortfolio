import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  ChevronRight,
  Quote,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import { getCaseStudyBySlug, caseStudies } from "@/data/caseStudies";
import { buildMetadata, breadcrumbSchema, caseStudySchema, webPageSchema } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/shared/Reveal";
import { CTA } from "@/components/home/CTA";

interface Props {
  params: Promise<{ slug: string }>;
}

function normalizeCaseStudyText(value: string) {
  return value
    .replaceAll("â€œ", "“")
    .replaceAll("â€ ", "”")
    .replaceAll("â€™", "’")
    .replaceAll("â€“", "–")
    .replaceAll("â€”", "—")
    .replaceAll("â€¢", "•")
    .replaceAll("â†’", "→")
    .replaceAll("TuÄŸberk", "Tuğberk")
    .replaceAll("GÃ¼bÃ¼r", "Gübür")
    .replaceAll("\u00e2\u20ac\u0153", "\u201c")
    .replaceAll("\u00e2\u20ac\u009d", "\u201d")
    .replaceAll("\u00e2\u20ac\u2122", "\u2019")
    .replaceAll("\u00e2\u20ac\u2013", "\u2013")
    .replaceAll("\u00e2\u20ac\u2014", "\u2014")
    .replaceAll("\u00e2\u20ac\u2022", "\u2022")
    .replaceAll("\u00e2\u2020\u2122", "\u2192")
    .replaceAll("Tu\u00c4\u0178berk", "Tu\u011fberk")
    .replaceAll("G\u00c3\u00bcb\u00c3\u00bcr", "G\u00fcb\u00fcr");
}

const H2_HEADINGS = new Set([
  "Client Snapshot",
  "Portfolio Snapshot",
  "The Challenge",
  "Strategy & Execution",
  "Results: Google Search Console",
  "Results: Domain Authority & Keyword Footprint",
  "Results: Organic Traffic Trend",
  "Keyword Rankings Achieved",
  "Real-World SERP Visibility",
  "Where the Campaign Stood at the 5-Month Mark",
  "Results Summary",
  "Conclusion",
  "Why Andromeda Changes the Playbook",
  "The Common Thread",
]);

const EYEBROW_LINES = new Set([
  "CASE STUDY",
  "SEO CASE STUDY",
  "CONTEXT",
  "CLOSING",
  "FACEBOOK & INSTAGRAM ADS PORTFOLIO",
]);

const H3_HEADINGS = new Set([
  "Central Entity",
  "Source Context",
  "Central Search Intent",
  "Attribute columns used across all 10 pillars:",
]);

function renderCaseStudyContent(value: string) {
  const lines = normalizeCaseStudyText(value).split(/\r?\n/);

  return lines.map((line, index) => {
    const trimmed = line.trim();
    if (!trimmed) return <div key={`space-${index}`} className="h-3" aria-hidden="true" />;

    if (EYEBROW_LINES.has(trimmed)) {
      return (
        <p
          key={index}
          className="mt-8 first:mt-0 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-primary"
        >
          {trimmed}
        </p>
      );
    }

    if (H2_HEADINGS.has(trimmed)) {
      return (
        <h2
          key={index}
          className="mt-12 first:mt-0 flex items-center gap-3 border-b border-white/10 pb-3 font-display text-xl font-bold tracking-tight text-white sm:text-2xl"
        >
          <span className="h-5 w-1 shrink-0 rounded-full bg-primary" aria-hidden="true" />
          <span>{trimmed}</span>
        </h2>
      );
    }

    const numberedHeading = trimmed.match(/^(\d+)\.\s+(.+)$/);
    if (numberedHeading) {
      return (
        <h2
          key={index}
          className="mt-10 first:mt-0 flex items-center gap-3 border-b border-white/10 pb-3 font-display text-lg font-bold tracking-tight text-white sm:text-xl"
        >
          <span className="flex size-7 shrink-0 items-center justify-center rounded-lg border border-primary/30 bg-primary/10 font-mono text-xs font-bold text-primary">
            {numberedHeading[1].padStart(2, "0")}
          </span>
          <span>{numberedHeading[2]}</span>
        </h2>
      );
    }

    if (H3_HEADINGS.has(trimmed)) {
      return (
        <h3
          key={index}
          className="mt-7 font-display text-base font-bold text-white sm:text-lg"
        >
          {trimmed}
        </h3>
      );
    }

    if (trimmed.startsWith("•") || trimmed.startsWith("\u2022")) {
      return (
        <div key={index} className="flex gap-3 pl-2 text-muted-foreground">
          <span className="text-primary" aria-hidden="true">•</span>
          <span>{trimmed.slice(1).trim()}</span>
        </div>
      );
    }

    if (/^\d+\.\t/.test(line)) {
      const [number, ...parts] = line.split("\t");
      return (
        <div key={index} className="flex gap-3 pl-2 text-muted-foreground">
          <span className="font-mono font-semibold text-primary">{number}</span>
          <span>{parts.join(" ")}</span>
        </div>
      );
    }

    if (line.includes("\t")) {
      const cells = line.split("\t");
      return (
        <div
          key={index}
          className="my-2 grid gap-2 rounded-xl border border-white/10 bg-background/60 px-4 py-3 text-sm md:grid-cols-[1fr_1.4fr_1.8fr]"
        >
          {cells.map((cell, cellIndex) => (
            <span
              key={`${index}-${cellIndex}`}
              className={cellIndex === 0 ? "font-semibold text-white" : "text-muted-foreground"}
            >
              {cell}
            </span>
          ))}
        </div>
      );
    }

    return (
      <p key={index} className="text-sm sm:text-base leading-relaxed text-muted-foreground">
        {trimmed}
      </p>
    );
  });
}

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const cs = getCaseStudyBySlug(slug);
  if (!cs) return {};

  return buildMetadata({
    title: cs.metaTitle,
    description: cs.metaDescription,
    path: `/case-studies/${cs.slug}`,
    ogImage: cs.coverImage,
  });
}

const sections: { key: "problem" | "research" | "planning" | "strategy" | "execution"; label: string }[] = [
  { key: "problem", label: "Problem" },
  { key: "research", label: "Research" },
  { key: "planning", label: "Planning" },
  { key: "strategy", label: "Strategy" },
  { key: "execution", label: "Execution" },
];

export default async function CaseStudyDetailPage({ params }: Props) {
  const { slug } = await params;
  const cs = getCaseStudyBySlug(slug);
  if (!cs) notFound();

  const related = cs.relatedCaseStudies
    .map((s) => getCaseStudyBySlug(s))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));
  const moreStudies =
    related.length > 0
      ? related.slice(0, 3)
      : caseStudies.filter((item) => item.slug !== cs.slug).slice(0, 3);

  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Case Studies", path: "/case-studies" },
            { name: cs.title, path: `/case-studies/${cs.slug}` },
          ]),
          caseStudySchema(cs),
          webPageSchema({
            name: cs.metaTitle,
            description: cs.metaDescription,
            path: `/case-studies/${cs.slug}`,
            breadcrumbPath: `/case-studies/${cs.slug}`,
          }),
        ]}
      />

      {/* Hero Header */}
      <section className="relative overflow-hidden pt-10 pb-10 sm:pt-14 lg:pt-16 lg:pb-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 h-72 w-[min(720px,95vw)] -translate-x-1/2 rounded-full bg-primary/14 blur-[110px]"
        />

        <Container className="relative z-10">
          {/* Top Bar: Back Button + Breadcrumbs */}
          <Reveal className="mb-8 flex flex-wrap items-center justify-between gap-3 sm:mb-10">
            <Link
              href="/case-studies"
              className="inline-flex min-h-[38px] items-center gap-2 rounded-full border border-white/12 bg-[#101119]/80 px-4 py-1.5 text-xs font-semibold text-foreground backdrop-blur-md transition-colors hover:border-white/40 hover:text-white"
            >
              <ArrowLeft className="size-3.5" />
              <span>All Case Studies</span>
            </Link>

            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-2 font-mono text-xs text-muted-foreground"
            >
              <Link href="/" className="transition-colors hover:text-white">
                Home
              </Link>
              <ChevronRight className="size-3.5 opacity-50" aria-hidden="true" />
              <Link href="/case-studies" className="transition-colors hover:text-white">
                Case Studies
              </Link>
              <ChevronRight className="size-3.5 opacity-50" aria-hidden="true" />
              <span className="font-semibold uppercase text-primary">
                {cs.category.replace("-", " ")}
              </span>
            </nav>
          </Reveal>

          <div className="mx-auto max-w-4xl text-center">
            <Reveal delay={0.04}>
              <div className="inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 font-mono text-xs font-semibold tracking-wider text-primary backdrop-blur-md">
                <span className="size-2 rounded-full bg-emerald-400" />
                <span className="text-white">{cs.client}</span>
                <span className="text-white/30" aria-hidden="true">·</span>
                <span>{cs.industry}</span>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <h1 className="mt-5 font-display text-3xl font-black leading-[1.08] tracking-tight text-white sm:text-4xl lg:text-5xl xl:text-[3.5rem] text-balance">
                {cs.title}
              </h1>
            </Reveal>

            <Reveal delay={0.12}>
              <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                {cs.summary}
              </p>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Cover Image */}
      <section className="pb-10 sm:pb-14">
        <Container>
          <Reveal className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-white/10 bg-[#101119] shadow-2xl sm:rounded-3xl">
            <Image
              src={cs.coverImage}
              alt={cs.title}
              fill
              sizes="100vw"
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-60" />
            <div className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/75 px-3.5 py-2 font-mono text-[11px] font-semibold text-white backdrop-blur-md sm:bottom-6 sm:left-6">
              <ShieldCheck className="size-4 text-emerald-400" aria-hidden="true" />
              <span>Verified Client Case Study</span>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Metadata Bar */}
      <section className="pb-12 sm:pb-16">
        <Container>
          <dl className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {[
              { label: "Client", value: cs.client },
              { label: "Industry", value: cs.industry },
              { label: "Timeline", value: cs.timeline },
              { label: "Primary Discipline", value: cs.tools[0] ?? "SEO Systems" },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-white/10 bg-[#101119]/90 p-4 sm:p-5 backdrop-blur-md"
              >
                <dt className="font-mono text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.16em] text-primary">
                  {item.label}
                </dt>
                <dd className="mt-1.5 font-display text-sm sm:text-base font-bold text-white">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* Key Metrics */}
      {cs.metrics.length > 0 && (
        <section className="border-y border-white/10 bg-surface/25 py-12 sm:py-16">
          <Container>
            <Reveal className="mb-8">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                Measured outcomes
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Before &amp; after impact
              </h2>
            </Reveal>

            <div className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
              {cs.metrics.map((m, i) => (
                <Reveal
                  key={m.label}
                  delay={i * 0.05}
                  className="rounded-2xl border border-white/10 bg-[#101119]/90 p-5 sm:p-6 backdrop-blur-md"
                >
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                    {m.label}
                  </p>
                  <p className="mt-2 font-display text-2xl sm:text-3xl font-black text-emerald-400 tabular-nums">
                    {m.change}
                  </p>
                  <p className="mt-2 inline-flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
                    <span className="line-through opacity-70">{m.before}</span>
                    <span className="text-primary" aria-hidden="true">→</span>
                    <span className="font-semibold text-white">{m.after}</span>
                  </p>
                </Reveal>
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* Rich Full Content */}
      {cs.fullContent && (
        <section className="py-12 sm:py-16">
          <Container className="max-w-4xl">
            <article className="case-study-rich-content rounded-3xl border border-white/10 bg-[#101119]/90 p-6 backdrop-blur-md shadow-xl sm:p-9 lg:p-12">
              {renderCaseStudyContent(cs.fullContent)}
            </article>
          </Container>
        </section>
      )}

      {/* Performance Snapshots */}
      {cs.screenshots.length > 0 && (
        <section className="py-12 sm:py-16">
          <Container>
            <Reveal className="mb-8 max-w-2xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                Visual proof
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Performance snapshots
              </h2>
              <p className="mt-2 text-sm sm:text-base text-muted-foreground">
                First-party reporting and campaign evidence from the engagement.
              </p>
            </Reveal>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {cs.screenshots.map((screenshot, index) => (
                <Reveal key={screenshot} delay={Math.min(index * 0.04, 0.2)}>
                  <figure className="overflow-hidden rounded-2xl border border-white/10 bg-[#0d0e14] shadow-xl">
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <Image
                        src={screenshot}
                        alt={
                          cs.screenshotCaptions?.[index] ??
                          `${cs.title} performance snapshot ${index + 1}`
                        }
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-contain p-3"
                      />
                    </div>
                    {cs.screenshotCaptions?.[index] && (
                      <figcaption className="border-t border-white/10 bg-[#101119] px-5 py-3.5 text-xs sm:text-sm text-muted-foreground">
                        {cs.screenshotCaptions[index]}
                      </figcaption>
                    )}
                  </figure>
                </Reveal>
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* Client Snapshot */}
      {cs.snapshot && (
        <section className="py-12 sm:py-16">
          <Container className="max-w-4xl">
            <Reveal>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                Context
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Client snapshot
              </h2>
              <dl className="mt-6 divide-y divide-white/10 overflow-hidden rounded-2xl border border-white/10 bg-[#101119]/90 backdrop-blur-md">
                {cs.snapshot.map((item) => (
                  <div
                    key={item.label}
                    className="grid gap-1.5 px-5 py-4 sm:px-6 md:grid-cols-[13rem_1fr]"
                  >
                    <dt className="font-mono text-xs font-semibold uppercase tracking-wider text-primary md:pt-0.5">
                      {item.label}
                    </dt>
                    <dd className="text-sm sm:text-base text-foreground/90">{item.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </Container>
        </section>
      )}

      {/* Local Site Architecture Silos */}
      {cs.silos && (
        <section className="border-y border-white/10 bg-surface/25 py-12 sm:py-16">
          <Container className="max-w-5xl">
            <Reveal>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                Architecture
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Local site architecture
              </h2>
              <p className="mt-3 max-w-3xl text-sm sm:text-base text-muted-foreground">
                Organized as a hub-and-spoke structure where each child page matched specific service intent and passed topical relevance back through deliberate internal links.
              </p>
            </Reveal>

            <div className="mt-7 overflow-hidden rounded-2xl border border-white/10 bg-[#101119]/90 backdrop-blur-md">
              <div className="hidden grid-cols-[1fr_1.15fr_1.8fr] gap-4 border-b border-white/10 bg-surface px-5 py-3.5 font-mono text-xs font-semibold uppercase tracking-wider text-primary md:grid">
                <span>Silo</span>
                <span>Hierarchy</span>
                <span>Service pages</span>
              </div>
              <div className="divide-y divide-white/10">
                {cs.silos.map((silo) => (
                  <div
                    key={silo.name}
                    className="grid gap-2 px-5 py-4 md:grid-cols-[1fr_1.15fr_1.8fr] md:gap-4"
                  >
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-primary md:hidden">
                        Silo
                      </span>
                      <p className="text-sm font-bold text-white">{silo.name}</p>
                    </div>
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground md:hidden">
                        Hierarchy
                      </span>
                      <p className="text-sm text-muted-foreground">{silo.hierarchy}</p>
                    </div>
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground md:hidden">
                        Service pages
                      </span>
                      <p className="text-sm text-muted-foreground">{silo.pages}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Container>
        </section>
      )}

      {/* Search Console Results Table */}
      {cs.performanceRows && (
        <section className="py-12 sm:py-16">
          <Container className="max-w-5xl">
            <Reveal>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                First-party data
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Search Console results
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-muted-foreground">
                The phased rollout produced a compounding visibility curve across monitoring snapshots.
              </p>
            </Reveal>

            <div className="mt-7 overflow-x-auto rounded-2xl border border-white/10 bg-[#101119]/90 backdrop-blur-md">
              <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                <thead className="border-b border-white/10 bg-surface font-mono text-xs font-semibold uppercase tracking-wider text-primary">
                  <tr>
                    <th scope="col" className="px-4 py-3.5">Snapshot</th>
                    <th scope="col" className="px-4 py-3.5">Date range</th>
                    <th scope="col" className="px-4 py-3.5">Clicks</th>
                    <th scope="col" className="px-4 py-3.5">Impressions</th>
                    <th scope="col" className="px-4 py-3.5">CTR</th>
                    <th scope="col" className="px-4 py-3.5">Position</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {cs.performanceRows.map((row) => (
                    <tr
                      key={`${row.date}-${row.range}`}
                      className="transition-colors hover:bg-white/[0.02]"
                    >
                      <th scope="row" className="px-4 py-3.5 font-semibold text-white">
                        {row.date}
                      </th>
                      <td className="px-4 py-3.5 text-muted-foreground">{row.range}</td>
                      <td className="px-4 py-3.5 font-mono font-semibold text-white">
                        {row.clicks}
                      </td>
                      <td className="px-4 py-3.5 font-mono text-muted-foreground">
                        {row.impressions}
                      </td>
                      <td className="px-4 py-3.5 font-mono text-muted-foreground">{row.ctr}</td>
                      <td className="px-4 py-3.5 font-mono font-semibold text-emerald-400">
                        {row.position}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {cs.resultReadout && (
              <div className="mt-6 space-y-3 text-sm sm:text-base text-muted-foreground">
                {cs.resultReadout.map((item) => (
                  <p key={item}>{item}</p>
                ))}
              </div>
            )}
          </Container>
        </section>
      )}

      {/* Additional Measurement */}
      {cs.additionalResults && (
        <section className="border-y border-white/10 bg-surface/25 py-12 sm:py-16">
          <Container className="max-w-4xl">
            <Reveal>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                Supporting signals
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Additional measurement
              </h2>
              <ul className="mt-6 space-y-3">
                {cs.additionalResults.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm sm:text-base text-muted-foreground"
                  >
                    <CheckCircle2
                      className="mt-1 size-4 shrink-0 text-emerald-400"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </Container>
        </section>
      )}

      {/* Keyword-level Rankings */}
      {cs.rankingGroups && (
        <section className="py-12 sm:py-16">
          <Container className="max-w-5xl">
            <Reveal>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                SERP positions
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Keyword-level rankings
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-muted-foreground">
                Independently tracked Google positions showing how service pages and supporting content performed across the campaign.
              </p>
            </Reveal>

            <div className="mt-8 space-y-8">
              {cs.rankingGroups.map((group) => (
                <div key={group.title}>
                  <h3 className="font-display text-lg font-bold text-white sm:text-xl">
                    {group.title}
                  </h3>
                  <div className="mt-4 overflow-x-auto rounded-2xl border border-white/10 bg-[#101119]/90 backdrop-blur-md">
                    <table className="w-full min-w-[520px] border-collapse text-left text-sm">
                      <thead className="border-b border-white/10 bg-surface font-mono text-xs font-semibold uppercase tracking-wider text-primary">
                        <tr>
                          <th scope="col" className="px-4 py-3.5">Target</th>
                          <th scope="col" className="px-4 py-3.5">URL</th>
                          <th scope="col" className="px-4 py-3.5">Position</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/10">
                        {group.rows.map((row) => (
                          <tr
                            key={row.target}
                            className="transition-colors hover:bg-white/[0.02]"
                          >
                            <th scope="row" className="px-4 py-3.5 font-semibold text-white">
                              {row.target}
                            </th>
                            <td className="px-4 py-3.5 font-mono text-xs text-muted-foreground">
                              {row.url ?? "Blog target"}
                            </td>
                            <td className="px-4 py-3.5 font-mono font-bold text-emerald-400">
                              {row.position}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  {group.note && (
                    <p className="mt-3 text-xs sm:text-sm text-muted-foreground">{group.note}</p>
                  )}
                </div>
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* Execution Timeline */}
      {cs.timelineSteps && (
        <section className="border-y border-white/10 bg-surface/25 py-12 sm:py-16">
          <Container className="max-w-4xl">
            <Reveal>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                Rollout
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Execution timeline
              </h2>
              <ol className="mt-6 space-y-3">
                {cs.timelineSteps.map((step, index) => (
                  <li
                    key={step}
                    className="flex items-start gap-4 rounded-2xl border border-white/10 bg-[#101119]/90 p-4 sm:p-5"
                  >
                    <span className="flex size-7 shrink-0 items-center justify-center rounded-lg border border-primary/30 bg-primary/10 font-mono text-xs font-bold text-primary">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="text-sm sm:text-base leading-relaxed text-muted-foreground">
                      {step}
                    </span>
                  </li>
                ))}
              </ol>
            </Reveal>
          </Container>
        </section>
      )}

      {/* Scope Pages */}
      {cs.scopePages && (
        <section className="py-12 sm:py-16">
          <Container className="max-w-5xl">
            <Reveal>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                Published assets
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Scope of work: {cs.scopePages.length} pages published
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-muted-foreground">
                Every page targeted a dedicated local search intent across the topical silos.
              </p>
              <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {cs.scopePages.map((page, index) => (
                  <div
                    key={page}
                    className="rounded-xl border border-white/10 bg-[#101119]/90 px-4 py-3 text-sm text-foreground"
                  >
                    <span className="mr-2 font-mono text-xs text-primary">
                      {String(index + 1).padStart(2, "0")}.
                    </span>
                    {page}
                  </div>
                ))}
              </div>
            </Reveal>
          </Container>
        </section>
      )}

      {/* Why It Worked */}
      {cs.whyItWorked && (
        <section className="border-y border-white/10 bg-surface/25 py-12 sm:py-16">
          <Container className="max-w-4xl">
            <Reveal>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                Analysis
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Why it worked
              </h2>
              <ul className="mt-6 space-y-3">
                {cs.whyItWorked.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm sm:text-base text-muted-foreground"
                  >
                    <CheckCircle2
                      className="mt-1 size-4 shrink-0 text-primary"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </Container>
        </section>
      )}

      {/* Structured Breakdown (Problem/Research/Planning/Strategy/Execution) */}
      {!cs.fullContent && (
        <section className="py-12 sm:py-16 lg:py-20">
          <Container className="max-w-4xl space-y-5">
            {sections.map((s, i) => (
              <Reveal key={s.key} delay={i * 0.05}>
                <article className="rounded-2xl border border-white/10 bg-[#101119]/90 p-6 backdrop-blur-md sm:rounded-3xl sm:p-8">
                  <div className="flex items-center gap-3">
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-primary/25 bg-primary/10 font-mono text-xs font-bold text-primary">
                      0{i + 1}
                    </span>
                    <h2 className="font-display text-lg font-bold text-white sm:text-2xl">
                      {cs.sectionLabels?.[s.key] ?? s.label}
                    </h2>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base lg:text-lg">
                    {cs[s.key] as string}
                  </p>
                </article>
              </Reveal>
            ))}
          </Container>
        </section>
      )}

      {/* Tools Used (proper H2 hierarchy) */}
      {cs.tools.length > 0 && (
        <section className="border-t border-white/10 bg-surface/25 py-12 sm:py-14">
          <Container className="max-w-4xl">
            <Reveal>
              <h2 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                <Wrench className="size-3.5" aria-hidden="true" />
                <span>Tools &amp; platforms used</span>
              </h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {cs.tools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-full border border-white/10 bg-[#101119]/90 px-3.5 py-1.5 font-mono text-xs font-medium text-foreground/90"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </Reveal>
          </Container>
        </section>
      )}

      {/* Lessons Learned */}
      {cs.lessonsLearned.length > 0 && (
        <section className="py-12 sm:py-16">
          <Container className="max-w-4xl">
            <Reveal>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                Lessons
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Key takeaways
              </h2>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {cs.lessonsLearned.map((lesson) => (
                  <li
                    key={lesson}
                    className="flex items-start gap-3 rounded-2xl border border-white/10 bg-[#101119]/90 p-4 text-sm text-muted-foreground sm:p-5"
                  >
                    <CheckCircle2
                      className="mt-0.5 size-4 shrink-0 text-emerald-400"
                      aria-hidden="true"
                    />
                    <span>{lesson}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </Container>
        </section>
      )}

      {/* Client Testimonial */}
      {cs.testimonial && (
        <section className="border-t border-white/10 bg-surface/25 py-14 sm:py-16">
          <Container className="max-w-3xl text-center">
            <Reveal className="rounded-3xl border border-white/10 bg-[#101119]/90 p-7 backdrop-blur-md shadow-xl sm:p-10">
              <Quote className="mx-auto size-8 text-primary/40" aria-hidden="true" />
              <blockquote className="mt-4 text-base font-medium leading-relaxed text-white sm:text-xl">
                &ldquo;{cs.testimonial.quote}&rdquo;
              </blockquote>
              <div className="mt-5 text-xs font-semibold text-muted-foreground sm:text-sm">
                <span className="text-white">{cs.testimonial.author}</span> ·{" "}
                {cs.testimonial.role}
              </div>
            </Reveal>
          </Container>
        </section>
      )}

      {/* More Case Studies */}
      {moreStudies.length > 0 && (
        <section className="border-t border-white/10 py-14 sm:py-20">
          <Container>
            <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                  Continue reading
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  More case studies
                </h2>
              </div>
              <Link
                href="/case-studies"
                className="inline-flex min-h-[40px] w-fit items-center gap-2 rounded-full border border-white/12 bg-[#101119]/80 px-4 py-2 text-xs font-semibold text-foreground transition-colors hover:border-white/40 hover:text-white"
              >
                <span>View all studies</span>
                <ArrowUpRight className="size-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {moreStudies.map((study) => (
                <Link
                  key={study.slug}
                  href={`/case-studies/${study.slug}`}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#101119]/90 transition-all duration-200 hover:-translate-y-1 hover:border-primary/45 hover:bg-[#131520]"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-muted/30">
                    <Image
                      src={study.coverImage}
                      alt={study.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-primary">
                      {study.client} · {study.industry}
                    </p>
                    <h3 className="mt-1.5 font-display text-lg font-bold text-white line-clamp-1">
                      {study.title}
                    </h3>
                    <p className="mt-1.5 text-xs text-muted-foreground line-clamp-2 sm:text-sm">
                      {study.summary}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </Container>
        </section>
      )}

      <CTA />
    </>
  );
}
