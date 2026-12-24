import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/container";

export const metadata: Metadata = {
  title: "Page Not Found | Mahedi Hasan",
  description: "The requested page could not be found.",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center justify-center py-20">
      <Container className="max-w-lg">
        <div className="rounded-3xl border border-white/10 bg-surface/60 p-8 sm:p-10 text-center backdrop-blur-md shadow-2xl">
          <span className="inline-flex items-center rounded-full border border-primary/30 bg-primary/10 px-3 py-1 font-mono text-xs font-semibold uppercase tracking-widest text-primary">
            404 · Not Found
          </span>
          <h1 className="mt-5 font-display text-3xl sm:text-4xl font-black tracking-tight text-white">
            This page doesn&apos;t exist
          </h1>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-muted-foreground">
            The link may be outdated or the page may have moved. Head back home or explore my work.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-black transition-all duration-200 hover:bg-white/90 active:scale-[0.98]"
            >
              <ArrowLeft className="size-4" />
              <span>Back to Home</span>
            </Link>
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-1.5 rounded-full border border-border/80 bg-background/60 px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-white/40 hover:text-white"
            >
              <span>View Portfolio</span>
              <ArrowUpRight className="size-4" />
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
