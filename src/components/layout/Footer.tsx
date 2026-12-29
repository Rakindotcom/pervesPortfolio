import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, MessageSquare } from "lucide-react";
import { footerNav, socialLinks } from "@/data/navigation";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/container";
import { socialIconMap as iconMap } from "@/components/ui/social-icons";
import { CopyEmailButton } from "@/components/ui/CopyEmailButton";
import { BackToTopButton, DhakaLiveClock } from "@/components/layout/FooterActions";

export function Footer() {
  const allSocials = [
    ...socialLinks.map((s) => ({
      platform: s.platform === "Twitter" ? "X (Twitter)" : s.platform,
      href: s.href,
      icon: s.icon,
    })),
    {
      platform: "WhatsApp",
      href: siteConfig.author.whatsapp,
      icon: "WhatsApp",
    },
  ];

  return (
    <footer className="relative overflow-hidden border-t border-border bg-surface/85 backdrop-blur-xl">
      {/* Subtle top gradient accent hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent"
      />

      {/* Soft ambient glow behind the CTA */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 -z-0 h-64 w-[min(760px,90vw)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-[100px]"
      />

      <Container className="relative z-10 pt-14 sm:pt-18 lg:pt-20">
        {/* 1. Big Modern CTA Header Row */}
        <div className="flex flex-col justify-between gap-8 border-b border-border pb-12 sm:pb-14 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
              </span>
              Available for new projects
            </span>

            <h2 className="mt-5 font-display text-[clamp(2rem,4.5vw,3.75rem)] font-black leading-[1.03] tracking-[-0.03em] text-foreground">
              Let&apos;s build something{" "}
              <span className="text-primary">
                that converts.
              </span>
            </h2>

            <p className="mt-4 max-w-lg text-sm sm:text-base leading-relaxed text-muted-foreground">
              High-performance websites, Semantic SEO systems, and paid-media funnels engineered as one connected growth engine.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3.5 text-sm font-semibold text-background shadow-md transition-all duration-200 hover:scale-[1.02] hover:opacity-90 active:scale-[0.98]"
            >
              <span>Start a Project</span>
              <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
            <CopyEmailButton
              email={siteConfig.author.email}
              className="min-h-[48px] bg-card/80 shadow-sm backdrop-blur-md"
            />
          </div>
        </div>

        {/* 2. Clean Minimal Info & Navigation Grid */}
        <div className="grid grid-cols-1 gap-10 py-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand & Live Local Info */}
          <div className="sm:col-span-2 lg:col-span-5 lg:pr-10">
            <Link
              href="/"
              className="font-display text-xl font-bold tracking-tight text-foreground"
            >
              {siteConfig.name}
            </Link>

            <div className="mt-5 space-y-2.5 text-sm text-muted-foreground">
              <a
                href={`mailto:${siteConfig.author.email}`}
                className="inline-flex items-center gap-2 text-foreground/90 transition-colors hover:text-primary"
              >
                <Mail className="size-4 text-muted-foreground" />
                <span>{siteConfig.author.email}</span>
              </a>

              <div className="flex items-center gap-2 text-xs sm:text-sm">
                <MapPin className="size-4 shrink-0 text-muted-foreground" />
                <span>
                  {siteConfig.author.location.city}, {siteConfig.author.location.country}
                </span>
                <span className="text-border" aria-hidden="true">·</span>
                <DhakaLiveClock />
              </div>
            </div>
          </div>

          {/* Navigation Columns */}
          {footerNav.map((col) => (
            <div key={col.title} className="lg:col-span-2">
              <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-foreground/85">
                {col.title}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {col.items.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Social Connect Pills */}
          <div className="sm:col-span-2 lg:col-span-3">
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-foreground/85">
              Connect
            </h3>
            <ul className="mt-4 flex flex-wrap gap-2 lg:flex-col lg:gap-2">
              {allSocials.map((social) => {
                const Icon =
                  social.icon === "WhatsApp"
                    ? MessageSquare
                    : iconMap[social.icon];
                return (
                  <li key={social.platform}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer nofollow"
                      className="group inline-flex lg:flex items-center justify-between gap-2.5 rounded-xl border border-border/80 bg-card/70 px-3.5 py-2 text-sm text-muted-foreground transition-all duration-200 hover:border-primary/40 hover:bg-muted/70 hover:text-foreground"
                    >
                      <span className="flex items-center gap-2.5">
                        {Icon && (
                          <Icon className="size-4 shrink-0 text-muted-foreground transition-colors group-hover:text-foreground" />
                        )}
                        <span>{social.platform}</span>
                      </span>
                      <ArrowUpRight className="size-3.5 opacity-50 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* 3. Utility Bar */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-border py-5 text-center text-xs text-muted-foreground sm:flex-row sm:text-left">
          <p>© {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
          <BackToTopButton />
        </div>
      </Container>

      {/* 4. Giant Edge-to-Edge Signature Watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none overflow-hidden px-2 pt-2 leading-none"
      >
        <p className="-mb-[0.16em] text-center font-display text-[clamp(3.2rem,14.5vw,15rem)] font-black uppercase tracking-[-0.05em] text-foreground/[0.045] [mask-image:linear-gradient(to_bottom,#000_25%,transparent_100%)]">
          {siteConfig.name}
        </p>
      </div>
    </footer>
  );
}
