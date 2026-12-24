"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";
import { adSpendPricingTiers } from "@/data/services";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/shared/Reveal";

type PricingTab = "paid-media" | "seo" | "websites";

interface PackageCard {
  name: string;
  badge?: string;
  price: string;
  unit?: string;
  summary: string;
  bestFor?: string;
  example?: { spend: string; fee: string; rate: string };
  features: string[];
  cta: string;
  href: string;
  highlighted?: boolean;
}

const tabs: { id: PricingTab; label: string }[] = [
  { id: "paid-media", label: "Paid Media" },
  { id: "seo", label: "SEO Packages" },
  { id: "websites", label: "Website Packages" },
];

const paidMediaExamples: Record<string, { spend: string; fee: string; points: string[] }> = {
  Basic: {
    spend: "$250",
    fee: "$50",
    points: [
      "Transparent 20% management fee",
      "Ad spend paid directly to the platform",
      "No hidden media markup",
      "Scope & reporting cadence confirmed upfront",
    ],
  },
  Pro: {
    spend: "$750",
    fee: "$112.50",
    points: [
      "Lower 15% tier as monthly spend grows",
      "Ad spend paid directly to the platform",
      "No hidden media markup",
      "Scope & reporting cadence confirmed upfront",
    ],
  },
  Premium: {
    spend: "$2,000",
    fee: "$200",
    points: [
      "Lowest 10% tier for higher monthly budgets",
      "Ad spend paid directly to the platform",
      "No hidden media markup",
      "Scope & reporting cadence confirmed upfront",
    ],
  },
};

const paidMediaPackages: PackageCard[] = adSpendPricingTiers.map((tier) => {
  const meta = paidMediaExamples[tier.tier];
  return {
    name: tier.tier,
    badge: `${tier.range} / mo`,
    price: tier.fee,
    unit: "of monthly ad spend",
    summary: tier.focus,
    example: meta ? { spend: meta.spend, fee: meta.fee, rate: tier.fee } : undefined,
    features: meta?.points ?? [],
    cta: `Choose ${tier.tier} package`,
    href: `/contact?plan=${tier.tier.toLowerCase()}`,
    highlighted: tier.tier === "Pro",
  };
});

const seoPackages: PackageCard[] = [
  {
    name: "Essential",
    price: "৳25,000",
    unit: "/ month",
    summary: "Foundational search optimization for steady local and organic growth.",
    bestFor: "Small businesses, single-location sites",
    features: [
      "On-page optimization across core pages",
      "Basic technical SEO fixes & indexation hygiene",
      "Google Search Console & monthly reporting",
      "Free initial audit & consultation included",
    ],
    cta: "Choose Essential SEO",
    href: "/contact?plan=seo-essential",
  },
  {
    name: "Growth",
    price: "৳45,000",
    unit: "/ month",
    summary: "Full technical SEO, content strategy, and authority building for scaling traffic.",
    bestFor: "Growing businesses, multi-page sites",
    features: [
      "Full technical SEO & site architecture",
      "Content strategy & topical authority map",
      "Structured link building & off-page signals",
      "Local SEO & monthly performance reporting",
    ],
    cta: "Choose Growth SEO",
    href: "/contact?plan=seo-growth",
    highlighted: true,
  },
  {
    name: "Ecommerce / Advanced",
    price: "৳75,000",
    unit: "/ month",
    summary: "High-competition SEO combining catalog optimization, authority links, and AI search.",
    bestFor: "Ecommerce stores, competitive industries",
    features: [
      "Product & category page optimization",
      "Advanced editorial link building",
      "AI search optimization (AEO / GEO)",
      "Technical SEO & ongoing Search Console tracking",
    ],
    cta: "Choose Advanced SEO",
    href: "/contact?plan=seo-advanced",
  },
];

const websitePackages: PackageCard[] = [
  {
    name: "Business Website",
    price: "৳45,000",
    summary: "A fast, credible business site or starter store engineered for enquiries.",
    bestFor: "Service businesses, startups & growing brands",
    features: [
      "WordPress Business Site or Shopify Starter Store",
      "Clean responsive UI/UX across mobile & desktop",
      "Lead capture forms & basic CRM integration",
      "On-page SEO basics & launch support",
    ],
    cta: "Start Business Website",
    href: "/contact?plan=web-business",
  },
  {
    name: "Ecommerce / Custom Store",
    price: "৳85,000",
    summary: "Conversion-focused online storefront built for smooth mobile checkout and scaling.",
    bestFor: "Online stores & D2C product brands",
    features: [
      "Custom Shopify or WooCommerce storefront",
      "Payment gateway, shipping & inventory setup",
      "Product schema, speed & conversion optimization",
      "Analytics, Pixel & conversion tracking ready",
    ],
    cta: "Start Ecommerce Build",
    href: "/contact?plan=web-ecommerce",
    highlighted: true,
  },
  {
    name: "Custom Next.js Site",
    price: "৳120,000",
    summary: "Bespoke Next.js & TypeScript architecture built for speed, SEO, and modern brand authority.",
    bestFor: "Tech brands & high-performance marketing sites",
    features: [
      "Custom Next.js, React & TypeScript build",
      "Bespoke design system & smooth interactions",
      "Technical SEO, structured data & sitemap setup",
      "Clean repository handover & launch support",
    ],
    cta: "Start Custom Next.js Build",
    href: "/contact?plan=web-nextjs",
  },
];

const packageMap: Record<PricingTab, PackageCard[]> = {
  "paid-media": paidMediaPackages,
  seo: seoPackages,
  websites: websitePackages,
};

export function ServicesPricingTiers() {
  const [activeTab, setActiveTab] = useState<PricingTab>("paid-media");
  const currentPackages = packageMap[activeTab];

  return (
    <section
      id="pricing"
      className="scroll-mt-24 border-t border-white/10 bg-surface/25 py-16 sm:py-20 lg:py-24"
    >
      <Container>
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-primary">
            Transparent pricing
          </p>
          <h2 className="mt-3 text-2xl sm:text-4xl font-display font-bold tracking-tight text-white">
            Pricing packages by discipline
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground">
            Paid media is billed as a transparent percentage of monthly ad spend (ad spend goes directly to the platform). SEO and website packages show FrameCipher starting guides.
          </p>
        </Reveal>

        {/* Category Switcher Tabs */}
        <div className="mt-8 flex justify-center">
          <div
            role="tablist"
            aria-label="Pricing package categories"
            className="inline-flex flex-wrap items-center justify-center gap-1.5 rounded-2xl sm:rounded-full border border-white/10 bg-[#101119]/90 p-1.5 backdrop-blur-md"
          >
            {tabs.map((tab) => {
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative min-h-[40px] rounded-xl sm:rounded-full px-3.5 sm:px-5 py-2 text-xs sm:text-sm font-semibold transition-colors duration-200 active:scale-[0.98] ${
                    isSelected
                      ? "text-black"
                      : "text-muted-foreground hover:text-white"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="pricing-category-tab"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 -z-0 rounded-xl sm:rounded-full bg-white shadow-md"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Package-Style Pricing Cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3 lg:items-stretch">
          {currentPackages.map((pkg, idx) => (
            <motion.div
              key={`${activeTab}-${pkg.name}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.32, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="h-full"
            >
              <article
                className={`relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border p-6 sm:p-8 backdrop-blur-md transition-all duration-200 ${
                  pkg.highlighted
                    ? "border-primary/50 bg-gradient-to-b from-primary/[0.09] via-[#12131d] to-[#101119] shadow-[0_18px_50px_-15px_rgba(124,58,237,0.35)]"
                    : "border-white/10 bg-[#101119]/90 shadow-soft hover:border-white/25"
                }`}
              >
                {pkg.highlighted && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent"
                  />
                )}

                <div>
                  {/* Package Header */}
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="font-display text-xl font-bold text-white">
                      {pkg.name}
                    </h3>
                    {pkg.badge && (
                      <span className="rounded-full border border-white/12 bg-white/[0.05] px-3 py-1 font-mono text-[11px] font-semibold text-foreground/90">
                        {pkg.badge}
                      </span>
                    )}
                  </div>

                  <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                    {pkg.summary}
                  </p>

                  {/* Big Package Price Display */}
                  <div className="mt-6 flex items-baseline gap-2 border-y border-white/10 py-5">
                    <span className="font-display text-3xl sm:text-4xl font-black tracking-tight text-white tabular-nums">
                      {pkg.price}
                    </span>
                    {pkg.unit && (
                      <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                        {pkg.unit}
                      </span>
                    )}
                  </div>

                  {/* Optional Best For Box (SEO & Websites) */}
                  {pkg.bestFor && (
                    <div className="mt-5 rounded-2xl border border-white/8 bg-background/60 px-4 py-3 text-xs sm:text-sm">
                      <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-primary block">
                        Best for
                      </span>
                      <span className="mt-1 block text-foreground/90">{pkg.bestFor}</span>
                    </div>
                  )}

                  {/* Optional Worked Example Mini Receipt (Paid Media) */}
                  {pkg.example && (
                    <div className="mt-5 rounded-2xl border border-white/8 bg-background/60 p-4">
                      <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-primary">
                        Worked example
                      </p>
                      <div className="mt-2.5 space-y-1.5 text-xs sm:text-sm">
                        <div className="flex items-center justify-between text-muted-foreground">
                          <span>Monthly ad spend</span>
                          <span className="font-mono font-medium text-foreground">
                            {pkg.example.spend}
                          </span>
                        </div>
                        <div className="flex items-center justify-between text-muted-foreground">
                          <span>Management fee ({pkg.example.rate})</span>
                          <span className="font-mono font-semibold text-white">
                            + {pkg.example.fee}
                          </span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Package Checklist */}
                  <ul className="mt-6 space-y-2.5">
                    {pkg.features.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm text-foreground/85"
                      >
                        <Check
                          className="mt-0.5 size-4 shrink-0 text-emerald-400"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Package CTA */}
                <div className="mt-8 pt-2">
                  <Link
                    href={pkg.href}
                    className={`group inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-all duration-200 active:scale-[0.98] ${
                      pkg.highlighted
                        ? "bg-white text-black hover:bg-white/95 shadow-[0_8px_25px_rgba(255,255,255,0.2)]"
                        : "border border-white/15 bg-white/[0.04] text-white hover:border-white hover:bg-white hover:text-black"
                    }`}
                  >
                    <span>{pkg.cta}</span>
                    <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </div>
              </article>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
