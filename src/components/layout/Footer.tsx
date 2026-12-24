import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, MessageSquare } from "lucide-react";
import { footerNav, socialLinks } from "@/data/navigation";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/container";
import { socialIconMap as iconMap } from "@/components/ui/social-icons";
import { CopyEmailButton } from "@/components/ui/CopyEmailButton";
import { DhakaLiveClock } from "@/components/layout/FooterActions";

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
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#0b0c11]/90 backdrop-blur-xl">
      {/* Subtle top highlight line */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"
      />

      <Container className="relative z-10 pt-12 pb-6 sm:pt-14 sm:pb-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand & Direct Contact */}
          <div className="sm:col-span-2 lg:col-span-5 lg:pr-10">
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/"
                className="font-display text-xl font-bold tracking-tight text-white"
              >
                {siteConfig.name}
              </Link>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-medium text-emerald-400">
                <span className="size-1.5 rounded-full bg-emerald-400" />
                Available
              </span>
            </div>

            <p className="mt-3.5 max-w-sm text-sm leading-relaxed text-muted-foreground">
              Website developer, Semantic SEO specialist, and digital marketing strategist helping businesses turn traffic into revenue.
            </p>

            {/* Contact & Location */}
            <div className="mt-5 space-y-2.5 text-sm text-muted-foreground">
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={`mailto:${siteConfig.author.email}`}
                  className="inline-flex items-center gap-2 text-foreground/90 transition-colors hover:text-white"
                >
                  <Mail className="size-4 text-muted-foreground" />
                  <span>{siteConfig.author.email}</span>
                </a>
                <CopyEmailButton email={siteConfig.author.email} compact />
              </div>

              <div className="flex items-center gap-2 text-xs sm:text-sm">
                <MapPin className="size-4 shrink-0 text-muted-foreground" />
                <span>
                  {siteConfig.author.location.city}, {siteConfig.author.location.country}
                </span>
                <span className="text-border" aria-hidden>·</span>
                <DhakaLiveClock />
              </div>
            </div>
          </div>

          {/* Navigation Columns */}
          {footerNav.map((col) => (
            <div key={col.title} className="lg:col-span-2">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-white/90">
                {col.title}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {col.items.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-white"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Social Links */}
          <div className="sm:col-span-2 lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white/90">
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
                      className="group inline-flex lg:flex items-center justify-between gap-2.5 rounded-xl border border-white/8 bg-white/[0.02] px-3.5 py-2 text-sm text-muted-foreground transition-all duration-200 hover:border-white/25 hover:bg-white/[0.06] hover:text-white"
                    >
                      <span className="flex items-center gap-2.5">
                        {Icon && (
                          <Icon className="size-4 shrink-0 text-muted-foreground transition-colors group-hover:text-white" />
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

        {/* Bottom Bar */}
        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-5 text-center text-xs text-muted-foreground sm:flex-row sm:text-left">
          <p>© {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-1 font-medium text-foreground/90 transition-colors hover:text-white"
          >
            <span>Start a project</span>
            <ArrowUpRight className="size-3.5" />
          </Link>
        </div>
      </Container>
    </footer>
  );
}
