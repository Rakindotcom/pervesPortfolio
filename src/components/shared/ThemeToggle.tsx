"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import { cn } from "@/lib/utils";

export function ThemeToggle({ className }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isDark = !mounted || resolvedTheme !== "light";

  const handleToggle = () => {
    setTheme(isDark ? "light" : "dark");
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className={cn(
        "relative inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-border/80 bg-surface/70 text-foreground/85 backdrop-blur-md transition-all duration-200 hover:border-primary/50 hover:bg-muted hover:text-foreground active:scale-95",
        className
      )}
    >
      {mounted ? (
        isDark ? (
          <Sun className="size-4 transition-transform duration-300" />
        ) : (
          <Moon className="size-4 transition-transform duration-300" />
        )
      ) : (
        <span className="size-4" aria-hidden="true" />
      )}
    </button>
  );
}
