"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Check, Search, X } from "lucide-react";
import type { PortfolioCategory } from "@/types";
import { portfolioProjects } from "@/data/portfolio";
import { Container } from "@/components/ui/container";

const categories: { label: string; value: PortfolioCategory | "all" }[] = [
  { label: "All", value: "all" },
  { label: "Website", value: "website" },
  { label: "SEO", value: "seo" },
  { label: "Paid Ads", value: "paid-ads" },
  { label: "Branding", value: "branding" },
];

export function PortfolioGrid() {
  const [active, setActive] = useState<PortfolioCategory | "all">("all");
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return portfolioProjects.filter((p) => {
      const matchesCategory =
        active === "all" ||
        p.category === active ||
        (active === "seo" && p.category.includes("seo")) ||
        (active === "website" && (p.category.includes("website") || p.category.includes("web"))) ||
        (active === "paid-ads" && (p.category.includes("ad") || p.category.includes("paid")));

      const matchesSearch =
        q === "" ||
        p.title.toLowerCase().includes(q) ||
        p.client.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q)) ||
        p.technologies.some((t) => t.toLowerCase().includes(q));

      return matchesCategory && matchesSearch;
    });
  }, [active, search]);

  return (
    <section className="relative overflow-hidden py-12 lg:py-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-8 left-6 select-none text-[clamp(4.5rem,14vw,14rem)] font-display font-black uppercase tracking-[-0.05em] text-white/[0.02] leading-none z-0"
      >
        SHOWCASE
      </div>

      <Container className="relative z-10">
        {/* Controls: Modern Filter Tabs + Glass Search Bar */}
        <div className="flex flex-col gap-4 border-b border-white/10 pb-6 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="group"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-2"
          >
            {categories.map((cat) => {
              const count = portfolioProjects.filter((p) => {
                if (cat.value === "all") return true;
                if (cat.value === "seo") return p.category.includes("seo");
                if (cat.value === "website")
                  return p.category.includes("website") || p.category.includes("web");
                if (cat.value === "paid-ads")
                  return p.category.includes("ad") || p.category.includes("paid");
                return p.category === cat.value;
              }).length;

              const isSelected = active === cat.value;

              return (
                <button
                  key={cat.value}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setActive(cat.value)}
                  className={`relative inline-flex min-h-[44px] items-center gap-2 rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-colors duration-200 active:scale-[0.98] ${
                    isSelected
                      ? "text-background"
                      : "border border-border/80 bg-surface/65 text-muted-foreground hover:border-primary/40 hover:bg-surface hover:text-foreground"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="portfolio-filter-tab"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 -z-0 rounded-full bg-foreground shadow-md"
                    />
                  )}
                  {isSelected && (
                    <Check className="relative z-10 size-3.5 shrink-0" aria-hidden="true" />
                  )}
                  <span className="relative z-10">{cat.label}</span>
                  <span
                    className={`relative z-10 rounded-full px-2 py-0.5 text-[11px] font-mono font-bold ${
                      isSelected
                        ? "bg-background/15 text-background"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {count}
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
              id="portfolio-search"
              name="q"
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search projects, clients, or tech…"
              aria-label="Search projects"
              className="min-h-[44px] w-full rounded-full border border-border/90 bg-surface/70 py-2.5 pl-10 pr-11 text-sm text-foreground placeholder:text-muted-foreground backdrop-blur-md focus:border-white/60 focus:outline-none focus:ring-2 focus:ring-primary/60"
            />
            {search.length > 0 && (
              <button
                type="button"
                onClick={() => setSearch("")}
                aria-label="Clear search"
                className="absolute right-1.5 top-1/2 -translate-y-1/2 inline-flex size-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-white/10 hover:text-white"
              >
                <X className="size-4" />
              </button>
            )}
          </div>
        </div>

        {/* Result count bar */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
          <p className="text-sm text-muted-foreground" aria-live="polite">
            Showing <span className="font-semibold text-white">{filtered.length}</span> of{" "}
            <span className="font-semibold text-white">{portfolioProjects.length}</span> projects
          </p>
          {(active !== "all" || search.trim() !== "") && (
            <button
              type="button"
              onClick={() => {
                setActive("all");
                setSearch("");
              }}
              className="min-h-[36px] text-xs font-semibold text-primary hover:underline"
            >
              Reset filters
            </button>
          )}
        </div>

        {filtered.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-dashed border-border bg-surface/35 py-14 px-6 text-center">
            <p className="text-base font-display font-bold text-white">
              No projects match your current filter
            </p>
            <p className="mt-1.5 text-sm text-muted-foreground">
              Try another keyword or reset your filters to view all work.
            </p>
            <button
              type="button"
              onClick={() => {
                setActive("all");
                setSearch("");
              }}
              className="mt-5 inline-flex min-h-[44px] items-center rounded-full bg-white px-5 py-2 text-sm font-semibold text-black transition-colors hover:bg-white/90"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-1 gap-7 md:grid-cols-2">
            {filtered.map((project, i) => (
              <motion.div
                key={project.slug}
                layout
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.32,
                  delay: Math.min(i * 0.04, 0.24),
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <Link
                  href={`/portfolio/${project.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#101119]/90 backdrop-blur-sm transition-all duration-200 hover:border-primary/45 hover:bg-[#131520] hover:-translate-y-1 shadow-soft hover:shadow-elevated"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-muted/30">
                    <Image
                      src={project.coverImage}
                      alt={project.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                    />

                    {/* Status Badges */}
                    <div className="absolute top-4 left-4 right-4 z-20 flex items-center justify-between gap-2">
                      <span className="inline-flex items-center rounded-full bg-card/90 backdrop-blur-md px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-foreground border border-border/80 shadow-sm">
                        REAL PROJECT
                      </span>
                      {project.liveUrl && (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 backdrop-blur-md px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-300 border border-emerald-500/40 shadow-sm">
                          <span className="size-1.5 rounded-full bg-emerald-500" />
                          Live
                        </span>
                      )}
                    </div>

                    {/* Circular Hover Arrow */}
                    <div className="absolute inset-0 z-20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
                      <div className="size-14 rounded-full bg-foreground text-background flex items-center justify-center shadow-2xl scale-75 group-hover:scale-100 transition-transform duration-300">
                        <ArrowUpRight className="size-6" />
                      </div>
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="flex flex-1 flex-col p-6 sm:p-7">
                    <div className="flex items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.14em]">
                      <p className="font-semibold text-primary truncate">{project.client}</p>
                      <span className="shrink-0 text-muted-foreground">
                        {project.category.replace("-", " ")}
                      </span>
                    </div>

                    <h2 className="mt-2.5 text-xl sm:text-2xl font-display font-bold text-white">
                      {project.title}
                    </h2>

                    <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-muted-foreground line-clamp-2">
                      {project.summary}
                    </p>

                    {/* Key Results Chips */}
                    {project.results.length > 0 && (
                      <div className="mt-5 grid grid-cols-2 gap-2.5">
                        {project.results.slice(0, 2).map((result) => (
                          <div
                            key={result.label}
                            className="rounded-xl border border-white/8 bg-background/60 px-3.5 py-2"
                          >
                            <div className="font-display text-base sm:text-lg font-bold text-white">
                              {result.value}
                            </div>
                            <div className="mt-0.5 font-mono text-[11px] text-muted-foreground truncate">
                              {result.label}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Tech / Category Tags */}
                    <div className="mt-auto pt-5 flex flex-wrap items-center gap-1.5 border-t border-white/8">
                      {(project.technologies?.length ? project.technologies : project.tags)
                        .slice(0, 3)
                        .map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] font-medium text-muted-foreground"
                          >
                            {tag}
                          </span>
                        ))}
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        )}
      </Container>
    </section>
  );
}
