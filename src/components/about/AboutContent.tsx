import Link from "next/link";
import { ArrowUpRight, Clock, Globe, MapPin } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/shared/Reveal";

const disciplines = [
  {
    number: "01",
    tag: "Web",
    title: "WEBSITE DEVELOPMENT",
    description:
      "Fast Next.js, TypeScript, WordPress, and Shopify builds engineered around clarity, Core Web Vitals, and conversion.",
    href: "/services#website-development",
  },
  {
    number: "02",
    tag: "Organic Search",
    title: "SEMANTIC SEO & AI SEARCH",
    description:
      "Technical SEO, topical authority maps, and generative engine optimization (GEO) built to compound search visibility.",
    href: "/services#seo",
  },
  {
    number: "03",
    tag: "Paid Media",
    title: "PERFORMANCE MARKETING",
    description:
      "Meta, Google, and TikTok campaigns connected to landing pages, GA4, Pixel, and server-side CAPI tracking.",
    href: "/services#media-buying",
  },
] as const;

const principles = [
  {
    title: "STANDARD OF CRAFT",
    description:
      "Every deliverable — from keyword architecture to production code — clears a real commercial bar before shipping.",
  },
  {
    title: "NOTHING HIDDEN",
    description:
      "Honest reporting, direct founder communication, and clear numbers on what works and what needs to change.",
  },
  {
    title: "AHEAD OF THE CURVE",
    description:
      "Built for how Google search, AI answers, and modern ad retrieval algorithms work today — not outdated playbooks.",
  },
  {
    title: "BUILT TO LAST",
    description:
      "Clean, sustainable technical foundations that protect your brand and compound returns over time.",
  },
] as const;

export function AboutContent() {
  const office = siteConfig.agency.office;

  return (
    <>
      {/* 1. Home-Style Full-Width Interactive Discipline Rows (mirrors Home Services) */}
      <section className="relative overflow-hidden py-14 sm:py-20 lg:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-4 left-4 sm:left-12 select-none text-[clamp(3.75rem,12vw,12rem)] font-display font-black uppercase tracking-[-0.05em] text-white/[0.025] leading-none z-0"
        >
          CRAFT
        </div>

        <Container className="relative z-10">
          <Reveal className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-2xl sm:text-4xl lg:text-[2.75rem] xl:text-5xl font-display font-black tracking-tight text-white uppercase">
                /WHAT I BUILD
              </h2>
              <p className="mt-3 max-w-lg text-base sm:text-lg leading-relaxed text-muted-foreground">
                One connected capability set across web engineering, search systems, and paid acquisition.
              </p>
            </div>

            <Link
              href="/services"
              className="group inline-flex shrink-0 items-center gap-2 rounded-full border border-border/80 bg-surface/80 backdrop-blur-md px-5 py-2.5 text-sm font-semibold text-foreground transition-all duration-200 hover:border-white/40 hover:bg-white hover:text-black active:scale-[0.98]"
            >
              <span>Explore Services</span>
              <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </Reveal>

          <div className="mt-10 divide-y divide-border/60 border-y border-border/60">
            {disciplines.map((item, idx) => (
              <Reveal key={item.number} delay={idx * 0.06}>
                <Link
                  href={item.href}
                  className="group flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-6 sm:py-8 transition-all duration-300 sm:hover:px-4 hover:bg-white/[0.02]"
                >
                  <div className="max-w-2xl">
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-mono text-muted-foreground">
                        {item.number}
                      </span>
                      <span className="rounded-full bg-white/5 border border-white/10 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                        {item.tag}
                      </span>
                    </div>
                    <h3 className="mt-2 text-xl sm:text-2xl lg:text-3xl font-display font-black tracking-tight text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm sm:text-base leading-relaxed text-muted-foreground">
                      {item.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-end shrink-0">
                    <div className="size-10 sm:size-12 rounded-full border border-border/80 bg-surface/60 flex items-center justify-center transition-all duration-200 group-hover:border-white group-hover:bg-white group-hover:text-black">
                      <ArrowUpRight className="size-4 sm:size-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* 2. FrameCipher HQ + Principles (mirrors Home Process giant faded number cards) */}
      <section className="relative overflow-hidden py-14 sm:py-20 lg:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-4 left-4 sm:left-12 select-none text-[clamp(3.75rem,12vw,12rem)] font-display font-black uppercase tracking-[-0.05em] text-white/[0.025] leading-none z-0"
        >
          STUDIO
        </div>

        <Container className="relative z-10">
          {/* Obsidian FrameCipher Showcase Card */}
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#121318] p-6 sm:p-10 lg:p-12 shadow-2xl">
              {/* Top luminous hairline & subtle corner glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-primary/10 blur-3xl"
              />

              <div className="relative z-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
                {/* Left: Brand & Story */}
                <div className="lg:col-span-7">
                  <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                    FrameCipher · Est. 2021
                  </p>
                  <h2 className="mt-3 text-2xl sm:text-4xl font-display font-black tracking-tight text-white uppercase">
                    /FRAMECIPHER HQ
                  </h2>
                  <p className="mt-4 max-w-xl text-sm sm:text-base leading-relaxed text-muted-foreground">
                    After co-founding <strong className="font-semibold text-white">Riha Web Tech</strong> (2022 – July 2025), I now lead{" "}
                    <a
                      href="https://framecipher.info"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-white underline decoration-primary/60 underline-offset-4 transition-colors hover:text-primary"
                    >
                      FrameCipher
                    </a>{" "}
                    full-time as Founder &amp; Web Architect — partnering with growth-stage businesses in Bangladesh and worldwide.
                  </p>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <a
                      href="https://framecipher.info"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex min-h-[42px] items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-2 text-xs sm:text-sm font-semibold text-white transition-colors hover:border-white hover:bg-white hover:text-black active:scale-[0.98]"
                    >
                      <Globe className="size-4" />
                      <span>Visit framecipher.info</span>
                      <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  </div>
                </div>

                {/* Right: Clean Structured Location Card */}
                <div className="lg:col-span-5">
                  <a
                    href={office.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-background/70 p-5 sm:p-6 backdrop-blur-md transition-all duration-200 hover:border-primary/50 hover:bg-background/90"
                  >
                    <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-4">
                      <div className="flex items-center gap-2.5">
                        <span className="flex size-9 shrink-0 items-center justify-center rounded-xl border border-primary/25 bg-primary/10 text-primary">
                          <MapPin className="size-4" />
                        </span>
                        <div>
                          <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-primary">
                            Office Location
                          </p>
                          <p className="text-sm font-display font-bold text-white">
                            Dhaka, Bangladesh
                          </p>
                        </div>
                      </div>

                      <span className="inline-flex items-center gap-1 rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 font-mono text-[11px] font-semibold text-foreground/90 transition-colors group-hover:border-white group-hover:bg-white group-hover:text-black">
                        <span>Maps</span>
                        <ArrowUpRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>

                    <div className="mt-4 space-y-1 text-sm leading-relaxed">
                      <p className="font-semibold text-white">
                        6th Floor, Eurasia Building
                      </p>
                      <p className="text-muted-foreground">
                        Khan Polli Jame Masjid, Matikata ECB Chattar, Dhaka 1206, Bangladesh
                      </p>
                    </div>

                    <div className="mt-4 flex items-center gap-2 border-t border-white/10 pt-3.5 font-mono text-[11px] text-muted-foreground">
                      <Clock className="size-3.5 shrink-0 text-primary" />
                      <span>Sat – Thu · 9:00 AM – 7:00 PM (GMT+6)</span>
                    </div>
                  </a>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Home Process-Style 4 Operating Principles Cards */}
          <div className="mt-8 grid gap-4 sm:gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {principles.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.06}>
                <article className="group relative flex h-full min-h-48 flex-col justify-between overflow-hidden rounded-2xl border border-border bg-surface/60 p-6 backdrop-blur-md transition-all duration-200 hover:border-white/30 hover:bg-surface">
                  <p
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-2 -top-5 select-none font-display text-[5.5rem] font-bold leading-none tracking-tighter text-white/[0.05] transition-colors duration-300 group-hover:text-white/[0.1]"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <div className="relative z-10">
                    <span className="text-xs font-mono text-muted-foreground">
                      PRINCIPLE 0{index + 1}
                    </span>
                    <h3 className="mt-3 text-lg sm:text-xl font-display font-black uppercase leading-tight tracking-tight text-white">
                      {item.title}
                    </h3>
                  </div>
                  <p className="relative z-10 mt-4 text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
