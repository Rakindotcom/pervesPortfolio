"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Check, Search, Sparkles, X } from "lucide-react";
import type { Service, ServiceCategory } from "@/types";
import { services } from "@/data/services";
import {
  SERVICE_BEST_FOR,
  SERVICE_CATEGORIES,
  SERVICE_CATEGORY_LABELS,
  SERVICE_PROBLEM_KEYWORDS,
} from "@/data/serviceCategories";
import { Container } from "@/components/ui/container";
import { getLucideIcon } from "@/lib/icons";

type FilterValue = "all" | ServiceCategory;

function getCardCheckpoints(service: Service): string[] {
  const fromDeliverables = (service.deliverables ?? [])
    .map((item) => item.title?.trim())
    .filter((title): title is string => Boolean(title));
  const fromFeatures = (service.features ?? [])
    .map((item) => item.title?.trim())
    .filter((title): title is string => Boolean(title));

  const merged: string[] = [];
  for (const label of [...fromDeliverables, ...fromFeatures]) {
    if (!merged.includes(label)) {
      merged.push(label);
    }
    if (merged.length === 3) break;
  }
  return merged;
}

const popularFallbackLinks = [
  { label: "Meta Ads", href: "/contact?service=meta-ads" },
  { label: "SEO", href: "/contact?service=seo" },
  { label: "Website Development", href: "/contact?service=website-development" },
] as const;

export function ServicesGrid() {
  const [activeCategory, setActiveCategory] = useState<FilterValue>("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filterTabs = useMemo(
    () => [
      { id: "all" as const, label: "All Services", count: services.length },
      ...SERVICE_CATEGORIES.map((cat) => ({
        id: cat.id,
        label: cat.label,
        count: services.filter((s) => s.category === cat.id).length,
      })),
    ],
    []
  );

  const filteredServices = useMemo(() => {
    const raw = searchQuery.trim().toLowerCase();
    const tokens = raw.split(/\s+/).filter(Boolean);

    return services.filter((service) => {
      const matchesCategory =
        activeCategory === "all" || service.category === activeCategory;
      if (!matchesCategory) return false;

      if (tokens.length === 0) return true;

      const categoryLabel = SERVICE_CATEGORY_LABELS[service.category] ?? "";
      const bestFor = SERVICE_BEST_FOR[service.slug] ?? "";
      const problemKeywords = (SERVICE_PROBLEM_KEYWORDS[service.slug] ?? []).join(" ");

      const haystack = [
        service.title,
        service.shortTitle,
        service.tagline,
        service.overview,
        categoryLabel,
        bestFor,
        problemKeywords,
      ]
        .join(" ")
        .toLowerCase();

      return tokens.every((token) => haystack.includes(token));
    });
  }, [activeCategory, searchQuery]);

  return (
    <section
      id="all-services"
      className="scroll-mt-24 border-t border-white/10 bg-surface/25 py-16 sm:py-20 lg:py-24"
    >
      <Container>
        <div className="max-w-3xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-primary">
            Full directory
          </p>
          <h2 className="mt-3 text-2xl sm:text-4xl font-display font-bold tracking-tight text-white">
            Explore all services
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground">
            Browse by category, or search by the problem you want to solve.
          </p>
        </div>

        {/* Filter Tabs + Search Bar */}
        <div className="mt-8 flex flex-col gap-4 border-b border-white/10 pb-6 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="group"
            aria-label="Filter services by category"
            className="flex flex-wrap items-center gap-2"
          >
            {filterTabs.map((tab) => {
              const isSelected = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setActiveCategory(tab.id)}
                  className={`relative inline-flex min-h-[44px] items-center gap-2 rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-colors duration-200 active:scale-[0.98] ${
                    isSelected
                      ? "text-black"
                      : "border border-border/80 bg-surface/65 text-muted-foreground hover:border-white/30 hover:bg-surface hover:text-white"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="services-filter-tab"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 -z-0 rounded-full bg-white shadow-md ring-2 ring-white/30"
                    />
                  )}
                  {isSelected && (
                    <Check className="relative z-10 size-3.5 shrink-0" aria-hidden="true" />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                  <span
                    className={`relative z-10 rounded-full px-2 py-0.5 font-mono text-[11px] font-bold ${
                      isSelected
                        ? "bg-black/10 text-black"
                        : "bg-white/10 text-muted-foreground"
                    }`}
                  >
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-80 shrink-0">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-muted-foreground"
              aria-hidden="true"
            />
            <input
              id="services-search"
              name="q"
              type="search"
              placeholder="Search by service or problem…"
              aria-label="Search services"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="min-h-[44px] w-full rounded-full border border-border/90 bg-surface/70 py-2.5 pl-10 pr-11 text-sm text-foreground placeholder:text-muted-foreground backdrop-blur-md focus:border-white/60 focus:outline-none focus:ring-2 focus:ring-primary/60"
            />
            {searchQuery.length > 0 && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
                className="absolute right-1.5 top-1/2 -translate-y-1/2 inline-flex size-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-white/10 hover:text-white"
              >
                <X className="size-4" />
              </button>
            )}
          </div>
        </div>

        {/* Live Result Count */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
          <p className="text-sm text-muted-foreground" aria-live="polite">
            Showing <span className="font-semibold text-white">{filteredServices.length}</span> of{" "}
            <span className="font-semibold text-white">{services.length}</span> services
          </p>
          {(activeCategory !== "all" || searchQuery.trim() !== "") && (
            <button
              type="button"
              onClick={() => {
                setActiveCategory("all");
                setSearchQuery("");
              }}
              className="min-h-[36px] text-xs font-semibold text-primary hover:underline"
            >
              Reset filters
            </button>
          )}
        </div>

        {/* Services Cards Grid */}
        {filteredServices.length > 0 ? (
          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredServices.map((service) => {
              const Icon = getLucideIcon(service.icon);
              const categoryLabel = SERVICE_CATEGORY_LABELS[service.category];
              const bestFor = SERVICE_BEST_FOR[service.slug];
              const checkpoints = getCardCheckpoints(service);

              return (
                <article
                  key={service.slug}
                  id={service.slug}
                  className="scroll-mt-28 group flex h-full flex-col justify-between rounded-2xl border border-border/80 bg-card/75 p-6 shadow-soft backdrop-blur-sm transition-all duration-200 hover:border-white/30 hover:bg-card"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <div className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl border border-primary/25 bg-primary/10 text-primary">
                        <Icon className="size-5" aria-hidden="true" />
                      </div>
                      <span className="rounded-full border border-white/12 bg-surface/80 px-3 py-1 text-xs font-medium text-foreground/85">
                        {categoryLabel}
                      </span>
                    </div>

                    <h3 className="mt-4 text-lg font-display font-bold text-white">
                      {service.shortTitle}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground line-clamp-2">
                      {service.tagline || service.overview}
                    </p>

                    {bestFor && (
                      <p className="mt-3.5 text-xs sm:text-sm leading-snug text-foreground/90">
                        <span className="font-semibold text-white">Best for:</span>{" "}
                        <span className="text-muted-foreground">{bestFor}</span>
                      </p>
                    )}

                    {checkpoints.length > 0 && (
                      <ul className="mt-4 space-y-1.5 border-t border-white/10 pt-4">
                        {checkpoints.map((point) => (
                          <li
                            key={point}
                            className="flex items-start gap-2 text-xs sm:text-sm text-foreground/85"
                          >
                            <Check
                              className="mt-0.5 size-3.5 shrink-0 text-emerald-400"
                              aria-hidden="true"
                            />
                            <span className="leading-snug">{point}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div className="mt-6 border-t border-white/10 pt-4">
                    <Link
                      href={`/contact?service=${service.slug}`}
                      className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-white transition-colors hover:text-primary"
                    >
                      <span>Discuss {service.shortTitle}</span>
                      <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="mt-8 rounded-2xl border border-dashed border-border bg-surface/40 p-8 sm:p-12 text-center">
            <Sparkles className="mx-auto size-8 text-muted-foreground/60" aria-hidden="true" />
            <h3 className="mt-3 text-lg font-display font-bold text-white">
              No services match your search
            </h3>
            <p className="mt-1.5 text-sm text-muted-foreground">
              Try a broader keyword, reset filters, or jump directly to a popular service below.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setActiveCategory("all");
                  setSearchQuery("");
                }}
                className="inline-flex min-h-[44px] items-center rounded-full bg-white px-5 py-2 text-sm font-semibold text-black transition-colors hover:bg-white/90"
              >
                Reset filters
              </button>
              {popularFallbackLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-border bg-card/80 px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-white/40 hover:text-white"
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="size-3.5" />
                </Link>
              ))}
            </div>
          </div>
        )}
      </Container>
    </section>
  );
}
