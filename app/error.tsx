"use client";

import { useEffect } from "react";
import Link from "next/link";
import { RotateCcw } from "lucide-react";
import { Container } from "@/components/ui/container";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="flex min-h-[70vh] items-center justify-center py-20">
      <Container className="max-w-lg">
        <div className="rounded-3xl border border-white/10 bg-surface/60 p-8 sm:p-10 text-center backdrop-blur-md shadow-2xl">
          <span className="inline-flex items-center rounded-full border border-error/30 bg-error/10 px-3 py-1 font-mono text-xs font-semibold uppercase tracking-widest text-error">
            Runtime Error
          </span>
          <h1 className="mt-5 font-display text-2xl sm:text-3xl font-black tracking-tight text-white">
            Something went wrong
          </h1>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-muted-foreground">
            An unexpected error occurred while rendering this page. You can retry or return home.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={reset}
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-black transition-all duration-200 hover:bg-white/90 active:scale-[0.98]"
            >
              <RotateCcw className="size-4" />
              <span>Try again</span>
            </button>
            <Link
              href="/"
              className="inline-flex items-center rounded-full border border-border/80 bg-background/60 px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-white/40 hover:text-white"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
