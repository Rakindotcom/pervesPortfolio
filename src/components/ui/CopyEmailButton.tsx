"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/utils";

export function CopyEmailButton({
  email,
  className,
  compact = false,
}: {
  email: string;
  className?: string;
  compact?: boolean;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback: open mailto if clipboard API is unavailable
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={copied ? "Email copied to clipboard" : `Copy ${email} to clipboard`}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-border/80 bg-surface/70 text-xs font-mono font-medium text-muted-foreground transition-all duration-200 hover:border-white/35 hover:text-white active:scale-[0.97]",
        compact ? "px-2.5 py-1" : "px-3.5 py-2",
        copied && "border-emerald-500/40 bg-emerald-500/10 text-emerald-400 hover:border-emerald-500/50 hover:text-emerald-300",
        className
      )}
    >
      {copied ? (
        <>
          <Check className="size-3.5 shrink-0" />
          <span>Copied</span>
        </>
      ) : (
        <>
          <Copy className="size-3.5 shrink-0" />
          <span>{compact ? "Copy" : email}</span>
        </>
      )}
    </button>
  );
}
