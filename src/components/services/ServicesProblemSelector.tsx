import Link from "next/link";
import {
  ArrowUpRight,
  Gauge,
  Network,
  Search,
  TrendingUp,
} from "lucide-react";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/shared/Reveal";

const problems = [
  {
    number: "01",
    icon: TrendingUp,
    title: "I need more leads or sales",
    description:
      "For businesses that need predictable enquiries or online orders without wasting ad spend.",
    links: [
      { name: "Meta Ads", href: "#meta-ads" },
      { name: "Google Ads", href: "#google-ads" },
      { name: "Landing Pages / Website Marketing", href: "#website-marketing" },
      { name: "Analytics & Tracking", href: "#analytics-tracking" },
    ],
    cta: "See the lead-generation path",
    href: "#media-buying",
  },
  {
    number: "02",
    icon: Gauge,
    title: "My website is slow or not converting",
    description:
      "For businesses whose website looks outdated, loads slowly, or fails to turn visitors into enquiries.",
    links: [
      { name: "Website Development", href: "#website-development" },
      { name: "Technical SEO", href: "#technical-seo" },
      { name: "CRO", href: "#cro" },
      { name: "Analytics & Tracking", href: "#analytics-tracking" },
    ],
    cta: "Fix my website",
    href: "#website-development",
  },
  {
    number: "03",
    icon: Search,
    title: "Customers can’t find us on Google",
    description:
      "For businesses that need stronger search, local, and AI-answer visibility.",
    links: [
      { name: "SEO", href: "#seo" },
      { name: "Technical SEO", href: "#technical-seo" },
      { name: "Local SEO", href: "#local-seo" },
      { name: "SEO Content Writing", href: "#seo-content-writing" },
    ],
    cta: "Improve search visibility",
    href: "#seo",
  },
  {
    number: "04",
    icon: Network,
    title: "Our marketing feels disconnected",
    description:
      "For brands tired of separate freelancers, inconsistent messaging, and reporting that does not connect to revenue.",
    links: [
      { name: "Marketing Strategy", href: "#marketing-strategy" },
      { name: "Media Buying", href: "#media-buying" },
      { name: "Creative Content", href: "#creative-content" },
      { name: "Content Marketing", href: "#content-marketing" },
    ],
    cta: "Build one growth plan",
    href: "#marketing-strategy",
  },
] as const;

export function ServicesProblemSelector() {
  return (
    <section className="border-t border-white/10 bg-surface/25 py-16 sm:py-20 lg:py-24">
      <Container>
        <Reveal className="max-w-3xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-primary">
            Start here
          </p>
          <h2 className="mt-3 text-2xl sm:text-4xl font-display font-bold tracking-tight text-white">
            What is holding your growth back?
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground">
            You do not need every service. Start with the bottleneck that is costing you customers, then choose the smallest system that fixes it.
          </p>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          {problems.map((problem, index) => {
            const Icon = problem.icon;
            return (
              <Reveal key={problem.number} delay={index * 0.05} className="h-full">
                <article className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#101119]/90 p-6 sm:p-7 shadow-soft backdrop-blur-md transition-all duration-200 hover:border-primary/45 hover:bg-[#131520]">
                  {/* Subtle top accent line on hover */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/70 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />

                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex size-10 items-center justify-center rounded-xl border border-primary/25 bg-primary/10 text-primary transition-colors group-hover:bg-primary/20">
                        <Icon className="size-5" aria-hidden="true" />
                      </span>
                      <span className="font-mono text-xs font-semibold tracking-widest text-muted-foreground">
                        {problem.number}
                      </span>
                    </div>

                    <h3 className="mt-5 text-xl font-display font-bold text-white">
                      {problem.title}
                    </h3>
                    <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-muted-foreground">
                      {problem.description}
                    </p>

                    <div className="mt-6 border-t border-white/10 pt-5">
                      <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                        Relevant services
                      </p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {problem.links.map((item) => (
                          <Link
                            key={item.href + item.name}
                            href={item.href}
                            className="inline-flex min-h-[36px] items-center rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-foreground/90 transition-colors hover:border-primary/60 hover:bg-primary/10 hover:text-white"
                          >
                            {item.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="mt-7 border-t border-white/10 pt-4">
                    <Link
                      href={problem.href}
                      className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-white transition-colors hover:text-primary"
                    >
                      <span>{problem.cta}</span>
                      <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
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
