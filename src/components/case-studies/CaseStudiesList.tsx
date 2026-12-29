"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Check, Search, X } from "lucide-react";
import { caseStudies } from "@/data/caseStudies";
import { Container } from "@/components/ui/container";

type CategoryFilter = "all" | "seo" | "paid-ads" | "branding";

const filterOptions: { id: CategoryFilter; label: string }[] = [
  { id: "all", label: "All Studies" },
  { id: "seo", label: "SEO & Organic" },
  { id: "paid-ads", label: "Paid Media & Ads" },
  { id: "branding", label: "Personal Brand" },
];

export function CaseStudiesList() {
  const [activeFilter, setActiveFilter] = useState<CategoryFilter>("all");
  const [search, setSearch] = useState("");

  const filteredStudies = useMemo(() => {
    const q = search.trim().toLowerCase();
    return caseStudies.filter((cs) => {
      const matchesCategory = activeFilter === "all" || cs.category === activeFilter;
      const matchesSearch =
        q === "" ||
        cs.title.toLowerCase().includes(q) ||
        cs.client.toLowerCase().includes(q) ||
        cs.industry.toLowerCase().includes(q) ||
        cs.summary.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [activeFilter, search]);

  return (
    <section className="relative overflow-hidden py-12 lg:py-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-8 left-6 select-none text-[clamp(4.5rem,13vw,13rem)] font-display font-black uppercase tracking-[-0.05em] text-white/[0.02] leading-none z-0"
      >
        IMPACT
      </div>

      <Container className="relative z-10">
        {/* Filters + Search */}
        <div className="flex flex-col gap-4 border-b border-white/10 pb-6 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="group"
            aria-label="Filter case studies by category"
            className="flex flex-wrap items-center gap-2"
          >
            {filterOptions.map((tab) => {
              const count = caseStudies.filter((cs) => {
                if (tab.id === "all") return true;
                return cs.category === tab.id;
              }).length;

              const isSelected = activeFilter === tab.id;

              return (
                <button
                  key={tab.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`relative inline-flex min-h-[44px] items-center gap-2 rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-colors duration-200 active:scale-[0.98] ${
                    isSelected
                      ? "text-background"
                      : "border border-border/80 bg-surface/65 text-muted-foreground hover:border-primary/40 hover:bg-surface hover:text-foreground"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="case-studies-filter-tab"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 -z-0 rounded-full bg-foreground shadow-md"
                    />
                  )}
                  {isSelected && (
                    <Check className="relative z-10 size-3.5 shrink-0" aria-hidden="true" />
                  )}
                  <span className="relative z-10">{tab.label}</span>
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
              id="case-studies-search"
              name="q"
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search client, industry, or topic…"
              aria-label="Search case studies"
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

        {/* Result Count */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
          <p className="text-sm text-muted-foreground" aria-live="polite">
            Showing <span className="font-semibold text-white">{filteredStudies.length}</span> of{" "}
            <span className="font-semibold text-white">{caseStudies.length}</span> case studies
          </p>
          {(activeFilter !== "all" || search.trim() !== "") && (
            <button
              type="button"
              onClick={() => {
                setActiveFilter("all");
                setSearch("");
              }}
              className="min-h-[36px] text-xs font-semibold text-primary hover:underline"
            >
              Reset filters
            </button>
          )}
        </div>

        {/* Case Studies Grid or Empty State */}
        {filteredStudies.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-dashed border-border bg-surface/35 py-14 px-6 text-center">
            <p className="text-base font-display font-bold text-white">
              No case studies match your search
            </p>
            <p className="mt-1.5 text-sm text-muted-foreground">
              Try a broader term or reset filters to view all published studies.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveFilter("all");
                setSearch("");
              }}
              className="mt-5 inline-flex min-h-[44px] items-center rounded-full bg-white px-5 py-2 text-sm font-semibold text-black transition-colors hover:bg-white/90"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-1 gap-7 md:grid-cols-2">
            {filteredStudies.map((cs, i) => (
              <motion.div
                key={cs.slug}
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
                  href={`/case-studies/${cs.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#101119]/90 backdrop-blur-sm transition-all duration-200 hover:border-primary/45 hover:bg-[#131520] hover:-translate-y-1 shadow-soft hover:shadow-elevated"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-muted/30">
                    <Image
                      src={cs.coverImage}
                      alt={cs.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />

                    {/* Top-Left Badges */}
                    <div className="absolute top-4 left-4 right-4 z-20 flex flex-wrap items-center gap-2">
                      <span className="inline-flex shrink-0 items-center rounded-full bg-card/90 backdrop-blur-md px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-foreground border border-border/80 shadow-sm">
                        CASE STUDY
                      </span>
                      <span className="inline-flex max-w-full items-center truncate rounded-full bg-card/90 backdrop-blur-md px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-primary border border-primary/40 shadow-sm">
                        {cs.industry}
                      </span>
                    </div>

                    {/* Centered Circular Hover Arrow */}
                    <div className="absolute inset-0 z-20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
                      <div className="size-14 rounded-full bg-foreground text-background flex items-center justify-center shadow-2xl scale-75 group-hover:scale-100 transition-transform duration-300">
                        <ArrowUpRight className="size-6" />
                      </div>
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="flex flex-1 flex-col p-6 sm:p-7">
                    <div className="flex items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.14em]">
                      <p className="font-semibold text-primary truncate">{cs.client}</p>
                      <span className="shrink-0 text-muted-foreground">
                        {cs.category.replace("-", " ")}
                      </span>
                    </div>

                    <h2 className="mt-2.5 text-xl sm:text-2xl font-display font-bold text-white">
                      {cs.title}
                    </h2>

                    <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-muted-foreground line-clamp-2">
                      {cs.summary}
                    </p>

                    {/* Key Metrics Chips */}
                    {cs.metrics.length > 0 && (
                      <div className="mt-5 grid grid-cols-2 gap-2.5">
                        {cs.metrics.slice(0, 2).map((m) => (
                          <div
                            key={m.label}
                            className="rounded-xl border border-white/8 bg-background/60 px-3.5 py-2"
                          >
                            <div className="font-display text-base sm:text-lg font-bold text-white">
                              {m.after}
                            </div>
                            <div className="mt-0.5 font-mono text-[11px] text-muted-foreground truncate">
                              {m.label}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Tools / Discipline Tags */}
                    {cs.tools.length > 0 && (
                      <div className="mt-auto pt-5 flex flex-wrap items-center gap-1.5 border-t border-white/8">
                        {cs.tools.slice(0, 3).map((tool) => (
                          <span
                            key={tool}
                            className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] font-medium text-muted-foreground"
                          >
                            <span className="size-1.5 rounded-full bg-emerald-400" />
                            <span className="truncate max-w-[220px]">{tool}</span>
                          </span>
                        ))}
                      </div>
                    )}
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
