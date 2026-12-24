"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import type { FAQItem } from "@/types";
import { cn } from "@/lib/utils";

export function FAQAccordion({
  items,
  large = false,
}: {
  items: FAQItem[];
  large?: boolean;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="flex flex-col gap-3">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        return (
          <div
            key={item.question}
            className={cn(
              "relative overflow-hidden rounded-2xl border backdrop-blur-md transition-all duration-200",
              isOpen
                ? "border-primary/45 bg-[#131522]/95 shadow-[0_12px_36px_-14px_rgba(124,58,237,0.3)]"
                : "border-white/10 bg-[#101119]/80 hover:border-white/25 hover:bg-[#121420]/90"
            )}
          >
            {/* Subtle luminous top accent when open */}
            <div
              aria-hidden="true"
              className={cn(
                "pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/70 to-transparent transition-opacity duration-300",
                isOpen ? "opacity-100" : "opacity-0"
              )}
            />

            <h3>
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : index)}
                aria-expanded={isOpen}
                aria-controls={`faq-panel-${index}`}
                className="group flex min-h-[60px] w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
              >
                <span className="flex items-start gap-3.5 sm:items-center">
                  <span
                    className={cn(
                      "mt-0.5 sm:mt-0 font-mono text-xs font-semibold tabular-nums transition-colors duration-200",
                      isOpen ? "text-primary" : "text-muted-foreground/70 group-hover:text-muted-foreground"
                    )}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span
                    className={cn(
                      "font-display font-semibold tracking-tight transition-colors duration-200",
                      isOpen ? "text-white" : "text-foreground/90 group-hover:text-white",
                      large ? "text-base sm:text-lg" : "text-sm sm:text-base"
                    )}
                  >
                    {item.question}
                  </span>
                </span>

                <span
                  className={cn(
                    "flex size-8 shrink-0 items-center justify-center rounded-full border transition-all duration-200",
                    isOpen
                      ? "border-primary/50 bg-primary/15 text-primary"
                      : "border-white/12 bg-white/[0.03] text-muted-foreground group-hover:border-white/30 group-hover:text-white"
                  )}
                >
                  <Plus
                    className={cn(
                      "size-4 transition-transform duration-200",
                      isOpen && "rotate-45"
                    )}
                    aria-hidden="true"
                  />
                </span>
              </button>
            </h3>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={`faq-panel-${index}`}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div className="border-t border-white/8 px-5 pb-5 pt-3.5 sm:px-6 sm:pb-6 sm:pl-[3.6rem] sm:pt-4">
                    <p
                      className={cn(
                        "leading-relaxed text-muted-foreground",
                        large ? "text-sm sm:text-[15px] sm:leading-7" : "text-sm"
                      )}
                    >
                      {item.answer}
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
