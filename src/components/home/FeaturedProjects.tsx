"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { getFeaturedProjects } from "@/data/portfolio";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/shared/Reveal";

export function FeaturedProjects() {
  const projects = getFeaturedProjects();
  const tabs = ["Website", "SEO", "Ads"] as const;
  type TabType = (typeof tabs)[number];
  const [activeTab, setActiveTab] = useState<TabType>("Website");

  if (projects.length === 0) return null;

  const filteredProjects = projects.filter((p) => {
    if (activeTab === "SEO") {
      return p.category === "seo" || p.category.toLowerCase().includes("seo");
    }
    if (activeTab === "Website") {
      return p.category === "website" || p.category.toLowerCase().includes("web");
    }
    if (activeTab === "Ads") {
      return p.category === "paid-ads" || p.category.toLowerCase().includes("ad");
    }
    return true;
  });

  return (
    <section id="work" className="relative py-14 sm:py-20 lg:py-24 overflow-hidden">
      {/* 1. Giant Faint Watermark behind the section */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-4 left-4 sm:left-12 select-none text-[clamp(3.75rem,12vw,12rem)] font-display font-black uppercase tracking-[-0.05em] text-white/[0.025] leading-none z-0"
      >
        PORTFOLIO
      </div>

      <Container className="relative z-10">
        {/* 2. Top Header Row with /SELECTED WORK and View All Work Button */}
        <Reveal className="flex flex-col items-start justify-between gap-5 sm:gap-6 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-2xl sm:text-4xl lg:text-[2.75rem] xl:text-5xl font-display font-black tracking-tight text-white uppercase">
              /SELECTED WORK
            </h2>
            <p className="mt-3 max-w-lg text-base sm:text-lg leading-relaxed text-muted-foreground">
              A curated selection of high-impact web development, revenue-generating paid campaigns, and semantic SEO frameworks.
            </p>
          </div>

          <Link
            href="/portfolio"
            className="group inline-flex shrink-0 items-center gap-2 rounded-full border border-border/80 bg-surface/80 backdrop-blur-md px-5 py-2.5 text-sm font-semibold text-foreground transition-all duration-300 hover:border-white/40 hover:bg-white hover:text-black hover:scale-105 shadow-sm"
          >
            <span>View All Work</span>
            <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </Reveal>

        {/* 3. Filter Tabs with Linear/Vercel sliding layoutId pill */}
        <Reveal delay={0.1} className="mt-8 flex flex-wrap items-center gap-2">
          {tabs.map((tab) => {
            const count = projects.filter((p) => {
              if (tab === "SEO") return p.category.includes("seo");
              if (tab === "Website") return p.category.includes("website") || p.category.includes("web");
              if (tab === "Ads") return p.category.includes("ad");
              return true;
            }).length;

            const isActive = activeTab === tab;

            return (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`relative inline-flex items-center gap-2 rounded-full px-5 py-2 text-xs sm:text-sm font-semibold transition-colors duration-200 active:scale-[0.98] ${
                  isActive
                    ? "text-background"
                    : "bg-surface/60 text-muted-foreground hover:bg-surface hover:text-foreground border border-border/60"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="featured-work-tab"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 -z-0 rounded-full bg-foreground shadow-lg"
                  />
                )}
                <span className="relative z-10">{tab}</span>
                <span
                  className={`relative z-10 rounded-full px-2 py-0.5 text-[10px] font-mono font-bold ${
                    isActive ? "bg-background/15 text-background" : "bg-muted text-muted-foreground"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </Reveal>

        {/* 4. Project Cards Grid */}
        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
          {filteredProjects.slice(0, 4).map((project, i) => (
            <motion.div
              key={`${activeTab}-${project.slug}`}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.38, delay: Math.min(i * 0.06, 0.2), ease: [0.22, 1, 0.36, 1] }}
            >
              <Link
                href={`/portfolio/${project.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border/80 bg-surface/40 backdrop-blur-sm transition-all duration-300 hover:border-white/30 hover:bg-surface/80 hover:-translate-y-1 shadow-soft hover:shadow-elevated"
              >
                {/* Image Mockup with Status Badges and Circular Hover Arrow */}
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
                    <span className="font-semibold text-primary truncate">{project.client}</span>
                    <span className="shrink-0 text-muted-foreground">
                      {project.category.replace("-", " ")}
                    </span>
                  </div>

                  <h3 className="mt-2 text-xl sm:text-2xl font-display font-bold text-white transition-colors group-hover:text-white">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm sm:text-base leading-relaxed text-muted-foreground line-clamp-2">
                    {project.summary}
                  </p>

                  {/* Measurable ROI Chips (shown for SEO & Paid Ads case results) */}
                  {project.results.length > 0 && (
                    <div className="mt-4 grid grid-cols-2 gap-2.5">
                      {project.results.slice(0, 2).map((result) => (
                        <div
                          key={result.label}
                          className="rounded-xl border border-white/8 bg-background/50 px-3.5 py-2"
                        >
                          <div className="font-display text-base sm:text-lg font-bold text-white">
                            {result.value}
                          </div>
                          <div className="mt-0.5 text-[11px] font-mono text-muted-foreground truncate">
                            {result.label}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Tech Stack & Category Pill Tags */}
                  <div className="mt-auto pt-5 flex flex-wrap items-center gap-2">
                    {(project.technologies?.length ? project.technologies : project.tags)
                      ?.slice(0, 3)
                      .map((t) => (
                        <span
                          key={t}
                          className="rounded-full bg-surface px-3 py-1 font-mono text-[11px] font-medium text-muted-foreground border border-border/60"
                        >
                          {t}
                        </span>
                      ))}
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
