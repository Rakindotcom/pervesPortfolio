import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Code2, Megaphone, Search } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/shared/Reveal";

const coreOffers = [
  {
    tag: "01 · PAID",
    title: "Paid Growth",
    icon: Megaphone,
    copy: "Meta, Google and TikTok campaigns connected to landing pages, creative testing, and server-side tracking.",
    bestFor: "E-commerce, local services, and lead generation",
    includes: [
      "Campaign strategy and audience structure",
      "Creative angle testing",
      "Pixel, CAPI, and GA4 tracking",
    ],
    cta: "Explore paid growth",
    href: "#media-buying",
  },
  {
    tag: "02 · SEARCH",
    title: "Search Visibility",
    icon: Search,
    copy: "Technical SEO, content architecture, and local SEO built around how customers actually search.",
    bestFor: "Service businesses, publishers, and growing brands",
    includes: [
      "Technical SEO audit",
      "Topical map and content plan",
      "On-page SEO and internal linking",
    ],
    cta: "Explore SEO services",
    href: "#seo",
  },
  {
    tag: "03 · WEB",
    title: "Website & Conversion",
    icon: Code2,
    copy: "Fast websites designed to explain the offer clearly and turn visits into enquiries.",
    bestFor: "Businesses with a slow, outdated, or low-converting website",
    includes: [
      "UX and page structure",
      "Next.js or e-commerce development",
      "Speed, SEO, and analytics foundations",
    ],
    cta: "Explore website development",
    href: "#website-development",
  },
] as const;

export function ServicesCoreOffers() {
  return (
    <section className="py-16 sm:py-20 lg:py-24">
      <Container>
        <Reveal className="max-w-3xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-primary">
            Core offers
          </p>
          <h2 className="mt-3 text-2xl sm:text-4xl font-display font-bold tracking-tight text-white">
            Start with one of three connected systems
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground">
            Most projects begin in one of these areas, then expand only when the numbers justify it.
          </p>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {coreOffers.map((offer, index) => {
            const Icon = offer.icon;
            return (
              <Reveal key={offer.title} delay={index * 0.06} className="h-full">
                <article className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#101119]/90 p-6 sm:p-7 shadow-soft backdrop-blur-md transition-all duration-200 hover:border-primary/50 hover:bg-[#131520]">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-14 -top-14 size-40 rounded-full bg-primary/10 blur-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />

                  <div className="relative z-10">
                    <div className="flex items-center justify-between gap-3">
                      <div className="inline-flex size-11 items-center justify-center rounded-xl border border-primary/25 bg-primary/10 text-primary">
                        <Icon className="size-5" aria-hidden="true" />
                      </div>
                      <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
                        {offer.tag}
                      </span>
                    </div>

                    <h3 className="mt-5 text-xl sm:text-2xl font-display font-bold text-white">
                      {offer.title}
                    </h3>

                    <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-muted-foreground">
                      {offer.copy}
                    </p>

                    <p className="mt-4 rounded-xl border border-white/8 bg-white/[0.03] px-3.5 py-2.5 text-xs sm:text-sm text-foreground/90">
                      <span className="font-semibold text-white">Best for:</span>{" "}
                      <span className="text-muted-foreground">{offer.bestFor}</span>
                    </p>

                    <ul className="mt-5 space-y-2.5 border-t border-white/10 pt-5">
                      {offer.includes.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-sm text-foreground/90"
                        >
                          <CheckCircle2
                            className="mt-0.5 size-4 shrink-0 text-emerald-400"
                            aria-hidden="true"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="relative z-10 mt-7 border-t border-white/10 pt-5">
                    <Link
                      href={offer.href}
                      className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:border-white hover:bg-white hover:text-black active:scale-[0.98]"
                    >
                      <span>{offer.cta}</span>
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
