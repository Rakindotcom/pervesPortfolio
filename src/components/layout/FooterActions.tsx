"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export function DhakaLiveClock() {
  const [time, setTime] = useState<string>("");

  useEffect(() => {
    const format = () =>
      new Intl.DateTimeFormat("en-US", {
        timeZone: "Asia/Dhaka",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      }).format(new Date());

    setTime(format());
    const id = window.setInterval(() => setTime(format()), 30_000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <span className="font-mono text-xs text-muted-foreground tabular-nums">
      {time ? `${time} GMT+6` : "GMT+6"}
    </span>
  );
}

export function BackToTopButton() {
  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <button
      type="button"
      onClick={handleScrollTop}
      className="group inline-flex items-center gap-1.5 rounded-full border border-border/80 bg-card/80 px-3.5 py-1.5 font-mono text-[11px] font-medium text-foreground/85 transition-all duration-200 hover:border-primary/50 hover:bg-muted hover:text-foreground active:scale-95"
      aria-label="Scroll back to top"
    >
      <span>Back to top</span>
      <ArrowUp className="size-3.5 transition-transform duration-200 group-hover:-translate-y-0.5" />
    </button>
  );
}
