"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, BookOpen, FileText, Search, Video, X } from "lucide-react";
import rawContent from "@/data/writingSamplesContent.json";
import {
  contentWritingSamples,
  slugifyWritingSample,
  videoScriptSamples,
  type WritingSample,
} from "@/data/writingWork";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/shared/Reveal";

type ArchiveTab = "content" | "scripts";

type SampleMeta = {
  slug: string;
  title: string;
  wordCount?: number;
};

const contentEntries = Object.values(rawContent as Record<string, SampleMeta>);
const slugByTitle = new Map(contentEntries.map((item) => [item.title, item.slug]));

function getInternalHref(sample: WritingSample): string {
  const exactSlug = slugByTitle.get(sample.title);
  if (exactSlug) return `/writing-samples/${exactSlug}`;
  if (sample.url.startsWith("/writing-samples/")) return sample.url;
  return `/writing-samples/${slugifyWritingSample(sample.title)}`;
}

export function WritingArchiveSection() {
  const [tab, setTab] = useState<ArchiveTab>("content");
  const [category, setCategory] = useState<string>("All");
  const [search, setSearch] = useState("");

  const activeList: WritingSample[] =
    tab === "content" ? contentWritingSamples : videoScriptSamples;

  const categories = useMemo(() => {
    const uniq = Array.from(new Set(activeList.map((item) => item.category)));
    return ["All", ...uniq];
  }, [activeList]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return activeList.filter((item) => {
      const matchesCat = category === "All" || item.category === category;
      const matchesSearch =
        q === "" ||
        item.title.toLowerCase().includes(q) ||
        item.client.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [activeList, category, search]);

  const handleTabChange = (nextTab: ArchiveTab) => {
    setTab(nextTab);
    setCategory("All");
    setSearch("");
  };

  return (
    <section
      id="writing-samples"
      className="relative overflow-hidden border-t border-border py-14 sm:py-20 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-6 left-6 select-none text-[clamp(3.75rem,12vw,12rem)] font-display font-black uppercase tracking-[-0.05em] text-white/[0.025] leading-none z-0"
      >
        WRITING
      </div>

      <Container className="relative z-10">
        <Reveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-primary">
              Published Archive · {contentWritingSamples.length + videoScriptSamples.length} Samples
            </p>
            <h2 className="mt-2.5 text-2xl sm:text-4xl font-display font-black tracking-tight text-foreground uppercase">
              /CONTENT &amp; SCRIPTS
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-muted-foreground">
              Read all 71 delivered blogs, service pages, product copy, ad copy, content strategy blueprints, and video/ad scripts directly on this website.
            </p>
          </div>

          {/* Primary Tabs: Content Writing vs Video Scripts */}
          <div
            role="tablist"
            aria-label="Writing archive categories"
            className="inline-flex w-fit flex-wrap items-center gap-1 rounded-2xl sm:rounded-full border border-border bg-card/90 p-1 shadow-soft"
          >
            <button
              type="button"
              role="tab"
              aria-selected={tab === "content"}
              onClick={() => handleTabChange("content")}
              className={`relative inline-flex items-center gap-2 rounded-xl sm:rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-colors ${
                tab === "content" ? "text-background" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {tab === "content" && (
                <motion.span
                  layoutId="writing-archive-tab"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  className="absolute inset-0 -z-0 rounded-xl sm:rounded-full bg-foreground shadow-sm"
                />
              )}
              <BookOpen className="relative z-10 size-3.5" />
              <span className="relative z-10">Content Writing ({contentWritingSamples.length})</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === "scripts"}
              onClick={() => handleTabChange("scripts")}
              className={`relative inline-flex items-center gap-2 rounded-xl sm:rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-colors ${
                tab === "scripts" ? "text-background" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {tab === "scripts" && (
                <motion.span
                  layoutId="writing-archive-tab"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  className="absolute inset-0 -z-0 rounded-xl sm:rounded-full bg-foreground shadow-sm"
                />
              )}
              <Video className="relative z-10 size-3.5" />
              <span className="relative z-10">Video Scripts ({videoScriptSamples.length})</span>
            </button>
          </div>
        </Reveal>

        {/* Sub-category Pills + Search */}
        <div className="mt-8 flex flex-col gap-4 border-b border-border pb-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-1.5">
            {categories.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    active
                      ? "bg-primary text-primary-foreground shadow-sm"
                      : "border border-border bg-surface/70 text-muted-foreground hover:border-primary/40 hover:text-foreground"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72 shrink-0">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
            <input
              id="writing-search"
              name="writing-search"
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search topic or client…"
              aria-label="Search writing samples"
              className="min-h-[40px] w-full rounded-full border border-border bg-card/80 py-2 pl-9 pr-9 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
            />
            {search.length > 0 && (
              <button
                type="button"
                onClick={() => setSearch("")}
                aria-label="Clear writing search"
                className="absolute right-1.5 top-1/2 -translate-y-1/2 inline-flex size-7 items-center justify-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground"
              >
                <X className="size-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* All cards open INSIDE this website (/writing-samples/[slug]) */}
        {filtered.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-dashed border-border bg-surface/40 p-10 text-center text-sm text-muted-foreground">
            No writing samples match your filter.
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((sample) => (
              <Link
                key={`${tab}-${sample.title}`}
                href={getInternalHref(sample)}
                className="group flex h-full flex-col justify-between rounded-2xl border border-border bg-card/80 p-4 sm:p-5 shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/45 hover:bg-card"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full border border-border/80 bg-muted/60 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                      {sample.category}
                    </span>
                    <ArrowRight className="size-4 shrink-0 text-muted-foreground transition-transform duration-200 group-hover:translate-x-1 group-hover:text-primary" />
                  </div>
                  <h3 className="mt-3 text-sm sm:text-base font-display font-semibold leading-snug text-foreground group-hover:text-primary transition-colors">
                    {sample.title}
                  </h3>
                </div>

                <div className="mt-4 flex items-center gap-1.5 text-xs text-muted-foreground">
                  <FileText className="size-3.5 shrink-0" />
                  <span className="truncate">{sample.client}</span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </Container>
    </section>
  );
}
