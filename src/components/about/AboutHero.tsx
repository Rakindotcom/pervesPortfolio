import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Download, MapPin } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/shared/Reveal";
import { CopyEmailButton } from "@/components/ui/CopyEmailButton";
import { siteConfig } from "@/config/site";

export function AboutHero() {
  const office = siteConfig.agency.office;

  return (
    <section className="relative overflow-hidden pb-14 pt-6 sm:pb-20 sm:pt-10 lg:pb-24 lg:pt-12">
      {/* Home-matched radial ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(ellipse_60%_50%_at_50%_18%,rgba(124,58,237,0.14),transparent_70%)]"
      />

      <Container className="relative z-10">
        {/* 1. Giant Home-Style Outline + Solid Display Title */}
        <Reveal className="text-center select-none pointer-events-none">
          <h1 className="flex flex-wrap items-center justify-center gap-x-3 sm:gap-x-6 lg:gap-x-7 font-display text-[clamp(2.75rem,9vw,8.5rem)] font-black uppercase leading-[0.9] tracking-[-0.04em]">
            <span className="text-stroke-white">ABOUT</span>
            <span className="text-white drop-shadow-[0_10px_30px_rgba(0,0,0,0.5)]">MAHEDI</span>
          </h1>
        </Reveal>

        {/* 2. Home-Inspired Split: Left Bio & Actions + Right Studio Portrait */}
        <div className="mt-8 sm:mt-12 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal delay={0.08} className="lg:col-span-7 text-center lg:text-left">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-border/80 bg-surface/80 backdrop-blur-md px-4 py-2 text-xs font-semibold tracking-wide text-foreground shadow-sm">
              <span className="relative flex size-2.5">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex size-2.5 rounded-full bg-emerald-500" />
              </span>
              <span>Founder, FrameCipher · Ex Co-Founder, Riha Web Tech</span>
            </div>

            <h2 className="mt-5 font-display text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-white leading-tight">
              Website Developer, Semantic SEO Specialist &amp; Digital Marketer
            </h2>

            <p className="mt-4 max-w-2xl mx-auto lg:mx-0 text-sm sm:text-base lg:text-lg leading-relaxed text-muted-foreground">
              Most businesses hire one person for the website, another for SEO, and a third for ads — and nothing connects. I engineer and connect all three so your website, search visibility, and paid funnels run as one revenue engine.
            </p>

            {/* Primary Actions */}
            <div className="mt-6 flex flex-wrap items-center justify-center lg:justify-start gap-3">
              <Link
                href="/contact"
                className="group relative overflow-hidden inline-flex min-h-[46px] items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition-all duration-200 hover:bg-white/95 active:scale-[0.98] shadow-[0_8px_25px_rgba(255,255,255,0.2)]"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-black/15 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
                />
                <span className="relative z-10">Let&apos;s collaborate</span>
                <ArrowUpRight className="relative z-10 size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>

              <a
                href="/cv/mahedi-hasan-cv.pdf"
                download="mahedi-hasan-cv.pdf"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-border/80 bg-surface/60 backdrop-blur-sm px-5 py-3 text-sm font-medium text-foreground transition-colors hover:border-white/40 hover:bg-surface hover:text-white active:scale-[0.98]"
              >
                <span>Download CV</span>
                <Download className="size-4" />
              </a>

              <CopyEmailButton email={siteConfig.author.email} compact className="min-h-[42px] px-3.5" />
            </div>

            {/* Home-Style Single-Line Metrics Strip */}
            <div className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-x-4 gap-y-2 sm:gap-x-7 border-t border-white/10 pt-6">
              <div className="flex items-baseline gap-1.5">
                <span className="font-display text-2xl sm:text-3xl font-black tracking-tight text-white tabular-nums">
                  4+
                </span>
                <span className="text-xs sm:text-sm font-semibold text-muted-foreground">
                  Years Exp
                </span>
              </div>
              <span className="text-border select-none" aria-hidden>•</span>
              <div className="flex items-baseline gap-1.5">
                <span className="font-display text-2xl sm:text-3xl font-black tracking-tight text-white tabular-nums">
                  50+
                </span>
                <span className="text-xs sm:text-sm font-semibold text-muted-foreground">
                  Projects
                </span>
              </div>
              <span className="text-border select-none" aria-hidden>•</span>
              <div className="flex items-baseline gap-1.5">
                <span className="font-display text-2xl sm:text-3xl font-black tracking-tight text-white tabular-nums">
                  ৳30L+
                </span>
                <span className="text-xs sm:text-sm font-semibold text-muted-foreground">
                  Revenue
                </span>
              </div>
            </div>
          </Reveal>

          {/* Right: Editorial Transparent Cutout Portrait (Home-matched studio depth, no box crop) */}
          <Reveal delay={0.14} className="lg:col-span-5">
            <div className="relative mx-auto flex flex-col items-center max-w-[300px] sm:max-w-[360px] lg:max-w-[440px]">
              {/* Studio radial rim light */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-4 top-6 bottom-10 -z-20 rounded-full bg-[radial-gradient(circle_at_50%_40%,rgba(124,58,237,0.28),rgba(99,102,241,0.08)_50%,transparent_72%)] blur-2xl"
              />

              {/* Subtle back silhouette shadow for depth */}
              <div
                aria-hidden="true"
                className="pointer-events-none select-none absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,#000_72%,transparent_100%)]"
              >
                <div className="relative w-full aspect-square">
                  <Image
                    src="/mahedi-hasan-transparent.webp"
                    alt=""
                    fill
                    aria-hidden
                    sizes="(max-width: 640px) 300px, (max-width: 1024px) 360px, 440px"
                    className="object-contain object-top translate-y-2 scale-[1.04] brightness-0 opacity-55 blur-[10px]"
                  />
                </div>
              </div>

              {/* Clean foreground transparent portrait with soft bottom fade */}
              <div className="relative w-full aspect-square [mask-image:linear-gradient(to_bottom,#000_82%,transparent_100%)]">
                <Image
                  src="/mahedi-hasan-transparent.webp"
                  alt={`${siteConfig.author.name}, Founder of FrameCipher`}
                  fill
                  priority
                  sizes="(max-width: 640px) 300px, (max-width: 1024px) 360px, 440px"
                  className="object-contain object-top drop-shadow-[0_20px_40px_rgba(0,0,0,0.8)] contrast-[1.03] brightness-[1.02]"
                />
              </div>

              {/* Minimal floating location pill under portrait */}
              <a
                href={office.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group -mt-4 relative z-20 inline-flex items-center gap-2 rounded-full border border-white/12 bg-[#121318]/90 px-4 py-2 text-xs font-medium text-muted-foreground backdrop-blur-md shadow-lg transition-colors hover:border-primary/50 hover:text-white"
              >
                <MapPin className="size-3.5 shrink-0 text-primary" />
                <span>ECB Chattar, Dhaka 1206</span>
                <ArrowUpRight className="size-3.5 shrink-0 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100 group-hover:text-primary" />
              </a>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
