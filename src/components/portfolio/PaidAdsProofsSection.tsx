"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Maximize2, X } from "lucide-react";
import {
  PAID_ADS_PROOFS,
  PAID_ADS_PROOF_CATEGORIES,
  type PaidAdsProof,
} from "@/data/paidAdsProofs";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/shared/Reveal";

type CategoryId = (typeof PAID_ADS_PROOF_CATEGORIES)[number]["id"];

export function PaidAdsProofsSection() {
  const [category, setCategory] = useState<CategoryId>("all");
  const [lightbox, setLightbox] = useState<PaidAdsProof | null>(null);

  const filtered =
    category === "all"
      ? PAID_ADS_PROOFS
      : PAID_ADS_PROOFS.filter((p) => p.category === category);

  useEffect(() => {
    if (!lightbox) return;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightbox]);

  return (
    <section
      id="paid-ads-proofs"
      className="relative overflow-hidden border-t border-border py-14 sm:py-20 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-6 left-6 select-none text-[clamp(3.75rem,12vw,12rem)] font-display font-black uppercase tracking-[-0.05em] text-white/[0.025] leading-none z-0"
      >
        ADS
      </div>

      <Container className="relative z-10">
        <Reveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-primary">
              Verified First-Party Reporting · {PAID_ADS_PROOFS.length} Snapshots
            </p>
            <h2 className="mt-2.5 text-2xl sm:text-4xl font-display font-black tracking-tight text-foreground uppercase">
              /META ADS PROOF ARCHIVE
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-muted-foreground">
              Direct Meta Ads Manager screenshots across website purchase scaling runs, A/B split tests, and multi-campaign Messenger + sales accounts. Click any snapshot to zoom.
            </p>
          </div>

          {/* Filter Pills */}
          <div
            role="tablist"
            aria-label="Filter Meta Ads proof snapshots"
            className="inline-flex w-fit flex-wrap items-center gap-1 rounded-2xl sm:rounded-full border border-border bg-card/90 p-1 shadow-soft"
          >
            {PAID_ADS_PROOF_CATEGORIES.map((cat) => {
              const active = category === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(cat.id)}
                  className={`relative rounded-xl sm:rounded-full px-3.5 py-2 text-xs sm:text-sm font-semibold transition-colors ${
                    active ? "text-background" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="ads-proof-filter-tab"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 -z-0 rounded-xl sm:rounded-full bg-foreground shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{cat.label}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((proof) => (
            <button
              key={proof.id}
              type="button"
              onClick={() => setLightbox(proof)}
              className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card/85 text-left shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/45 hover:shadow-elevated"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted/40">
                <Image
                  src={proof.image}
                  alt={proof.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-background/0 opacity-0 transition-all duration-200 group-hover:bg-background/25 group-hover:opacity-100">
                  <span className="inline-flex size-10 items-center justify-center rounded-full bg-foreground text-background shadow-lg">
                    <Maximize2 className="size-4" />
                  </span>
                </div>
              </div>

              <div className="flex flex-1 flex-col p-4 sm:p-5">
                <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  <span>{proof.period}</span>
                  <span>{proof.structure}</span>
                </div>

                <h3 className="mt-2 font-display text-sm sm:text-base font-bold leading-snug text-foreground">
                  {proof.title}
                </h3>

                <div className="mt-auto pt-4">
                  <div className="grid grid-cols-3 gap-2 rounded-xl border border-border/80 bg-surface/70 p-2.5 text-center">
                    <div className="min-w-0">
                      <p className="truncate font-mono text-[11px] font-bold text-foreground">
                        {proof.metric}
                      </p>
                      <p className="text-[9px] uppercase text-muted-foreground">Result</p>
                    </div>
                    <div className="min-w-0 border-x border-border/70 px-1">
                      <p className="truncate font-mono text-[11px] font-bold text-primary">
                        {proof.cost}
                      </p>
                      <p className="text-[9px] uppercase text-muted-foreground">Cost</p>
                    </div>
                    <div className="min-w-0">
                      <p className="truncate font-mono text-[11px] font-bold text-foreground">
                        {proof.spend}
                      </p>
                      <p className="text-[9px] uppercase text-muted-foreground">Spend</p>
                    </div>
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>
      </Container>

      {/* Lightbox Zoom Modal */}
      <AnimatePresence>
        {lightbox && (
          <div className="fixed inset-0 z-[95] flex items-center justify-center p-3 sm:p-6">
            <motion.button
              type="button"
              aria-label="Close snapshot preview"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setLightbox(null)}
              className="fixed inset-0 bg-background/80 backdrop-blur-sm"
            />

            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="ads-lightbox-title"
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 w-full max-w-5xl overflow-hidden rounded-3xl border border-border bg-card shadow-elevated"
            >
              <div className="flex items-start justify-between gap-4 border-b border-border px-5 py-4">
                <div className="min-w-0">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-primary">
                    {lightbox.period} · {lightbox.structure} · {lightbox.spend} spend
                  </p>
                  <h3
                    id="ads-lightbox-title"
                    className="mt-0.5 font-display text-base sm:text-lg font-bold text-foreground"
                  >
                    {lightbox.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setLightbox(null)}
                  aria-label="Close preview"
                  className="inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-border bg-surface text-foreground transition-colors hover:bg-muted"
                >
                  <X className="size-4" />
                </button>
              </div>

              <div className="relative aspect-[16/10] max-h-[68dvh] w-full bg-surface">
                <Image
                  src={lightbox.image}
                  alt={lightbox.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 1024px"
                  className="object-contain p-2 sm:p-4"
                />
              </div>

              <div className="border-t border-border px-5 py-3.5 text-xs sm:text-sm text-muted-foreground">
                <strong className="text-foreground">
                  {lightbox.metric} · {lightbox.cost}:
                </strong>{" "}
                {lightbox.caption}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
