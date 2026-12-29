"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { RotateCcw, X } from "lucide-react";

/**
 * Cohesive palette matched directly to the portfolio's design tokens
 * (app/globals.css + ScrollProgress.tsx + AmbientBackground.tsx):
 *   - Electric Indigo (primary)
 *   - Soft Violet (ambient orb / scroll gradient)
 *   - Cool Slate Blue (orb-3)
 *   - Emerald (Available badge / scroll gradient end)
 *   - Warm Amber (CSS --color-accent, used sparingly)
 */
const AGENT_PALETTE = [
  { name: "layout", color: "#818cf8" }, // electric indigo (primary)
  { name: "type", color: "#a78bfa" },   // soft violet
  { name: "grid", color: "#60a5fa" },   // cool slate blue
  { name: "card", color: "#34d399" },   // emerald
  { name: "ui", color: "#99aaff" },     // light indigo
  { name: "motion", color: "#8b5cf6" }, // deep violet
  { name: "media", color: "#93c5fd" },  // soft sky-blue
  { name: "accent", color: "#f59e0b" }, // warm amber (--color-accent)
  { name: "nav", color: "#6366f1" },    // indigo
  { name: "sync", color: "#2dd4bf" },   // cool teal-emerald
] as const;

const SWARM_SIZE = 10;

/**
 * Broader selector so hero badges, headlines, copy, buttons, cards, images,
 * and nav links ALL start hidden and assemble genuinely — nothing looks
 * pre-rendered while surrounding elements animate.
 */
const BUILD_SELECTOR = [
  "header nav a",
  "main section h1",
  "main section h2",
  "main section h3",
  "main section p",
  "main section img",
  "main section button",
  "main section a[href]",
  "main section article",
  "main section [class*='rounded-2xl']",
  "main section [class*='rounded-xl']",
  "main section [class*='rounded-full']",
  "main section [aria-hidden][class*='text-white/[0.0']",
  "main section .watermark-heading",
  "footer h2",
  "footer h3",
  "footer p",
  "footer a[href]",
  "footer button",
  "footer [aria-hidden] p",
].join(",");

type AgentCursor = {
  id: number;
  label: string;
  color: string;
  x: number;
  y: number;
  active: boolean;
  clicking: boolean;
};

type WireBox = {
  id: number;
  top: number;
  left: number;
  width: number;
  height: number;
  color: string;
  label: string;
};

type GuideLine = {
  id: number;
  left: number;
  color: string;
};

function getElementLabel(el: HTMLElement): string {
  const tag = el.tagName.toLowerCase();
  const rect = el.getBoundingClientRect();
  const dims = `${Math.round(rect.width)}×${Math.round(rect.height)}`;
  if (el.getAttribute("aria-hidden") === "true" || el.closest("[aria-hidden='true']")) {
    return `BG · ${dims}`;
  }
  if (tag === "h1") return `H1 · ${dims}`;
  if (tag === "h2") return `H2 · ${dims}`;
  if (tag === "h3") return `H3 · ${dims}`;
  if (tag === "p") return `TEXT · ${dims}`;
  if (tag === "img") return `IMG · ${dims}`;
  if (tag === "button") return `BTN · ${dims}`;
  if (tag === "a") return `LINK · ${dims}`;
  if (tag === "article") return `CARD · ${dims}`;
  return `LAYER · ${dims}`;
}

function collectTargets(): HTMLElement[] {
  const nodes = Array.from(document.querySelectorAll<HTMLElement>(BUILD_SELECTOR));
  const candidates: HTMLElement[] = [];

  for (const el of nodes) {
    if (el.closest("[data-swarm-ui]")) continue;
    const rect = el.getBoundingClientRect();
    // Skip zero-size, tiny dots/icons, or full-page wrappers
    if (rect.width < 32 || rect.height < 16) continue;
    if (rect.width > window.innerWidth * 0.98 && rect.height > window.innerHeight * 1.1) {
      continue;
    }
    const style = window.getComputedStyle(el);
    if (style.display === "none" || style.visibility === "hidden") continue;
    candidates.push(el);
  }

  // Deduplicate exact matches and avoid double-animating a child inside an
  // already-selected small interactive element (like a <p> or <span> inside a card button)
  const chosen: HTMLElement[] = [];
  const chosenSet = new Set<HTMLElement>();

  for (const el of candidates) {
    if (chosenSet.has(el)) continue;
    const tag = el.tagName.toLowerCase();
    // Keep major landmarks & direct buttons/headings/images/text; skip nested pill inside button/link
    const insideButtonOrLink =
      el.parentElement?.closest("a[href], button") != null && tag !== "img";
    if (insideButtonOrLink) continue;

    // Avoid hiding a huge section container card that already wraps many children we animate individually
    if (
      (tag === "div" || tag === "article") &&
      el.querySelectorAll("h1, h2, h3, img, button").length >= 3
    ) {
      continue;
    }

    chosenSet.add(el);
    chosen.push(el);
  }

  // Sort in visual reading order (top → bottom, left → right)
  chosen.sort((a, b) => {
    const ra = a.getBoundingClientRect();
    const rb = b.getBoundingClientRect();
    const docTopA = ra.top + window.scrollY;
    const docTopB = rb.top + window.scrollY;
    if (Math.abs(docTopA - docTopB) > 26) return docTopA - docTopB;
    return ra.left - rb.left;
  });

  return chosen.slice(0, 440);
}

function createInitialAgents(): AgentCursor[] {
  const vw = typeof window !== "undefined" ? window.innerWidth : 1280;
  const vh = typeof window !== "undefined" ? window.innerHeight : 720;

  return Array.from({ length: SWARM_SIZE }, (_, idx) => {
    const meta = AGENT_PALETTE[idx % AGENT_PALETTE.length];
    return {
      id: idx,
      label: `${meta.name}-${String(idx + 1).padStart(2, "0")}`,
      color: meta.color,
      x: vw * (0.1 + ((idx * 0.17) % 0.8)),
      y: vh * (0.14 + ((idx * 0.21) % 0.68)),
      active: true,
      clicking: false,
    };
  });
}

export function AgenticSwarmBuild() {
  const pathname = usePathname();
  const [phase, setPhase] = useState<"idle" | "building" | "done" | "dismissed">("idle");
  const [agents, setAgents] = useState<AgentCursor[]>([]);
  const [boxes, setBoxes] = useState<WireBox[]>([]);
  const [guides, setGuides] = useState<GuideLine[]>([]);
  const [builtCount, setBuiltCount] = useState(0);
  const [totalCount, setTotalCount] = useState(0);
  const [activeAgentsCount, setActiveAgentsCount] = useState(0);

  const runIdRef = useRef(0);
  const timersRef = useRef<number[]>([]);
  const observerRef = useRef<IntersectionObserver | null>(null);
  const builtSetRef = useRef<WeakSet<HTMLElement>>(new WeakSet());
  const boxIdRef = useRef(0);
  const guideIdRef = useRef(0);
  const agentCursorIdxRef = useRef(0);
  const allTargetsRef = useRef<HTMLElement[]>([]);

  const clearScheduled = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
    if (observerRef.current) {
      observerRef.current.disconnect();
      observerRef.current = null;
    }
  }, []);

  const restoreElement = useCallback((el: HTMLElement) => {
    delete el.dataset.swarmEl;
    el.style.removeProperty("opacity");
    el.style.removeProperty("transform");
    el.style.removeProperty("transition");
    el.style.removeProperty("will-change");
    el.style.removeProperty("filter");
  }, []);

  const primeHidden = useCallback((el: HTMLElement) => {
    el.dataset.swarmEl = "hidden";
    el.style.willChange = "opacity, transform";
    el.style.transition = "none";
    el.style.opacity = "0";
    el.style.transform = "translate3d(0, 10px, 0) scale(0.975)";
  }, []);

  const restoreAllElements = useCallback(() => {
    allTargetsRef.current.forEach((el) => restoreElement(el));
    allTargetsRef.current = [];
  }, [restoreElement]);

  const schedule = useCallback((fn: () => void, ms: number) => {
    const id = window.setTimeout(fn, ms);
    timersRef.current.push(id);
    return id;
  }, []);

  /**
   * Two-stage reel-faithful assembly for each element:
   *   1) Agent cursor flies to empty slot & draws a shaded wireframe blueprint box
   *      (real component stays hidden during this blueprint beat!)
   *   2) Real component materializes inside the box, then box dissolves cleanly.
   */
  const assembleElement = useCallback(
    (el: HTMLElement, runId: number, startDelayMs: number) => {
      if (runIdRef.current !== runId || builtSetRef.current.has(el)) return;
      builtSetRef.current.add(el);

      const agentIdx = agentCursorIdxRef.current % SWARM_SIZE;
      agentCursorIdxRef.current += 1;
      const agentMeta = AGENT_PALETTE[agentIdx % AGENT_PALETTE.length];

      // Stage 1: Cursor arrives & draws wireframe blueprint while element is still hidden
      schedule(() => {
        if (runIdRef.current !== runId) {
          restoreElement(el);
          return;
        }

        const rect = el.getBoundingClientRect();
        const inViewport =
          rect.bottom >= -40 &&
          rect.top <= window.innerHeight + 60 &&
          rect.width > 0 &&
          rect.height > 0;

        if (inViewport) {
          const targetX = Math.max(
            20,
            Math.min(window.innerWidth - 52, rect.left + Math.min(rect.width * 0.42, 160))
          );
          const targetY = Math.max(
            20,
            Math.min(window.innerHeight - 40, rect.top + Math.min(rect.height * 0.48, 38))
          );

          // Move assigned multiplayer cursor to this empty blueprint slot
          setAgents((prev) =>
            prev.map((a) =>
              a.id === agentIdx
                ? { ...a, x: targetX, y: targetY, active: true, clicking: true }
                : a
            )
          );
          schedule(() => {
            if (runIdRef.current !== runId) return;
            setAgents((prev) =>
              prev.map((a) => (a.id === agentIdx ? { ...a, clicking: false } : a))
            );
          }, 210);

          // Gracefully fade cursor out after it finishes placing this slot
          schedule(() => {
            if (runIdRef.current !== runId) return;
            setAgents((prev) =>
              prev.map((a) =>
                a.id === agentIdx && a.x === targetX && a.y === targetY
                  ? { ...a, active: false, clicking: false }
                  : a
              )
            );
          }, 1050);

          // Draw wireframe blueprint bounding box around the empty target area
          const bId = ++boxIdRef.current;
          const label = getElementLabel(el);
          setBoxes((prev) => [
            ...prev.slice(-8),
            {
              id: bId,
              top: rect.top,
              left: rect.left,
              width: rect.width,
              height: rect.height,
              color: agentMeta.color,
              label,
            },
          ]);

          schedule(() => {
            if (runIdRef.current !== runId) return;
            setBoxes((prev) => prev.filter((b) => b.id !== bId));
          }, 680);

          // Flash subtle vertical alignment guide in electric indigo (brand-matched)
          if (rect.left > 16 && rect.left < window.innerWidth - 80 && bId % 4 === 0) {
            const gId = ++guideIdRef.current;
            setGuides((prev) => [
              ...prev.slice(-2),
              { id: gId, left: rect.left, color: "#818cf8" },
            ]);
            schedule(() => {
              if (runIdRef.current !== runId) return;
              setGuides((prev) => prev.filter((g) => g.id !== gId));
            }, 720);
          }
        }

        // Stage 2: Materialize the real DOM element inside the wireframe box (~190ms beat)
        schedule(() => {
          if (runIdRef.current !== runId) {
            restoreElement(el);
            return;
          }

          el.dataset.swarmEl = "true";
          el.style.transition =
            "opacity 320ms cubic-bezier(0.22, 1, 0.36, 1), transform 360ms cubic-bezier(0.22, 1, 0.36, 1)";
          el.style.opacity = "1";
          el.style.transform = "translate3d(0, 0, 0) scale(1)";

          setBuiltCount((prev) => prev + 1);

          // Strip inline styles once settled so native hover/Framer Motion stay untouched
          schedule(() => {
            if (runIdRef.current === runId) {
              restoreElement(el);
            }
          }, 400);
        }, inViewport ? 190 : 0);
      }, startDelayMs);
    },
    [restoreElement, schedule]
  );

  const startBuild = useCallback(() => {
    if (typeof window === "undefined") return;

    clearScheduled();
    restoreAllElements();

    const runId = ++runIdRef.current;
    builtSetRef.current = new WeakSet();
    agentCursorIdxRef.current = 0;

    // Wait cleanly after React hydration completes before mutating any DOM styles
    schedule(() => {
      if (runIdRef.current !== runId) return;
      const targets = collectTargets();
      allTargetsRef.current = targets;

      if (targets.length === 0) {
        setPhase("done");
        return;
      }

      // Immediately hide ALL targets so nothing looks pre-rendered!
      targets.forEach((el) => primeHidden(el));

      setAgents(createInitialAgents());
      setBoxes([]);
      setGuides([]);
      setBuiltCount(0);
      setTotalCount(targets.length);
      setActiveAgentsCount(SWARM_SIZE);
      setPhase("building");

      const vh = window.innerHeight;
      const visibleNow: HTMLElement[] = [];
      const belowFold: HTMLElement[] = [];

      targets.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < vh * 1.05 && rect.bottom > -20) {
          visibleNow.push(el);
        } else {
          belowFold.push(el);
        }
      });

      // Blank-canvas opening beat (240ms) where agent swarm hovers before drawing
      visibleNow.forEach((el, idx) => {
        const delay = 240 + idx * 78;
        assembleElement(el, runId, delay);
      });

      // Observe below-the-fold targets so scrolling genuinely builds each section live
      if (belowFold.length > 0 && "IntersectionObserver" in window) {
        const io = new IntersectionObserver(
          (entries) => {
            if (runIdRef.current !== runId) return;
            let localIdx = 0;
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                const el = entry.target as HTMLElement;
                io.unobserve(el);
                if (!builtSetRef.current.has(el)) {
                  assembleElement(el, runId, 40 + localIdx * 65);
                  localIdx += 1;
                }
              }
            });
          },
          { rootMargin: "0px 0px -24px 0px", threshold: 0.02 }
        );
        observerRef.current = io;
        belowFold.forEach((el) => io.observe(el));
      }

      // Safety fallback: after 45s or if above-the-fold completes, transition HUD to Replay pill
      const initialDoneMs = 240 + visibleNow.length * 78 + 900;
      schedule(() => {
        if (runIdRef.current !== runId) return;
        // Guarantee every above-the-fold element is visible even if interrupted
        visibleNow.forEach((el) => restoreElement(el));
        setActiveAgentsCount(0);
        setPhase("done");
      }, Math.min(Math.max(initialDoneMs, 2400), 5200));
    }, 280);
  }, [assembleElement, clearScheduled, primeHidden, restoreAllElements, restoreElement, schedule]);

  const handleSkip = useCallback(() => {
    runIdRef.current += 1;
    clearScheduled();
    restoreAllElements();
    setAgents([]);
    setBoxes([]);
    setGuides([]);
    setActiveAgentsCount(0);
    setBuiltCount((prev) => Math.max(prev, totalCount));
    setPhase("done");
  }, [clearScheduled, restoreAllElements, totalCount]);

  const handleReplay = useCallback(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    schedule(() => startBuild(), 260);
  }, [schedule, startBuild]);

  useEffect(() => {
    startBuild();
    return () => {
      runIdRef.current += 1;
      clearScheduled();
      restoreAllElements();
    };
  }, [pathname, startBuild, clearScheduled, restoreAllElements]);

  if (phase === "dismissed" || phase === "idle") return null;

  const progress =
    totalCount > 0 ? Math.min(100, Math.round((builtCount / totalCount) * 100)) : 0;

  return (
    <div
      data-swarm-ui="true"
      className="pointer-events-none fixed inset-0 z-[80] overflow-hidden select-none"
    >
      <div aria-hidden="true">
        {/* Subtle vertical electric-indigo alignment guide lines */}
        {guides.map((g) => (
          <div
            key={g.id}
            className="swarm-guide fixed inset-y-0 w-px"
            style={{
              left: `${g.left}px`,
              background: `linear-gradient(to bottom, transparent 0%, ${g.color}80 18%, ${g.color}55 82%, transparent 100%)`,
            }}
          />
        ))}

        {/* Blueprint wireframe bounding boxes drawn BEFORE each component materializes */}
        {boxes.map((box) => (
          <div
            key={box.id}
            className="swarm-wire-box fixed rounded-[6px]"
            style={{
              top: `${box.top}px`,
              left: `${box.left}px`,
              width: `${box.width}px`,
              height: `${box.height}px`,
              border: `1px solid ${box.color}`,
              background: `linear-gradient(135deg, ${box.color}1c 0%, ${box.color}0a 50%, ${box.color}14 100%)`,
              boxShadow: `0 0 0 1px ${box.color}26, 0 0 18px ${box.color}1a`,
            }}
          >
            {/* Subtle diagonal blueprint corner handles */}
            <span
              className="absolute -left-[3px] -top-[3px] h-[6px] w-[6px] rounded-[1px] border bg-background"
              style={{ borderColor: box.color }}
            />
            <span
              className="absolute -right-[3px] -top-[3px] h-[6px] w-[6px] rounded-[1px] border bg-background"
              style={{ borderColor: box.color }}
            />
            <span
              className="absolute -bottom-[3px] -left-[3px] h-[6px] w-[6px] rounded-[1px] border bg-background"
              style={{ borderColor: box.color }}
            />
            <span
              className="absolute -bottom-[3px] -right-[3px] h-[6px] w-[6px] rounded-[1px] border bg-background"
              style={{ borderColor: box.color }}
            />
            {/* Compact dimension / layer tag */}
            <span
              className="absolute -top-5 left-0 whitespace-nowrap rounded px-1.5 py-[1px] font-mono text-[9px] font-semibold tracking-wider text-zinc-950 shadow-sm"
              style={{ backgroundColor: box.color }}
            >
              {box.label}
            </span>
          </div>
        ))}

        {/* Theme-matched multiplayer AI agent cursors */}
        {agents.map((agent) => (
          <div
            key={agent.id}
            className="swarm-cursor fixed left-0 top-0 will-change-transform"
            style={{
              transform: `translate3d(${agent.x}px, ${agent.y}px, 0) scale(${agent.clicking ? 0.86 : 1})`,
              opacity: agent.active ? 1 : 0,
              transition:
                "transform 340ms cubic-bezier(0.22, 1, 0.36, 1), opacity 300ms ease",
            }}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              className="drop-shadow-[0_2px_8px_rgba(0,0,0,0.65)]"
            >
              <path
                d="M4.5 3.5L19.5 11.2L12.1 12.9L9.8 20.5L4.5 3.5Z"
                fill={agent.color}
                stroke="#0a0a0f"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
            </svg>
            <span
              className="ml-3 -mt-1 inline-block rounded-full px-1.5 py-[1px] font-mono text-[9px] font-semibold leading-tight text-zinc-950 shadow-md"
              style={{ backgroundColor: agent.color }}
            >
              {agent.label}
            </span>
          </div>
        ))}
      </div>

      {/* Floating bottom glass HUD pill — matched to portfolio surface/border/ScrollProgress palette */}
      <div className="pointer-events-auto fixed bottom-5 left-1/2 z-[90] -translate-x-1/2">
        {phase === "building" ? (
          <div className="flex items-center gap-3 rounded-full border border-border/80 bg-surface/85 px-3.5 py-2 text-xs text-foreground shadow-2xl backdrop-blur-md">
            <div className="flex items-center -space-x-1">
              {AGENT_PALETTE.slice(0, 5).map((a) => (
                <span
                  key={a.name}
                  className="h-2.5 w-2.5 rounded-full border border-background shadow-sm"
                  style={{ backgroundColor: a.color }}
                />
              ))}
            </div>

            <span className="whitespace-nowrap font-mono text-[11px] font-medium text-foreground tabular-nums">
              {activeAgentsCount || SWARM_SIZE} agents
            </span>

            <div className="hidden h-1.5 w-24 overflow-hidden rounded-full bg-muted sm:block">
              <div
                className="h-full rounded-full bg-gradient-to-r from-primary via-violet-400 to-emerald-400 transition-[width] duration-200"
                style={{ width: `${progress}%` }}
              />
            </div>

            <span className="whitespace-nowrap font-mono text-[11px] text-muted-foreground tabular-nums">
              {builtCount} / {totalCount} layers
            </span>

            <button
              type="button"
              onClick={handleSkip}
              className="ml-1 rounded-full border border-border bg-secondary/70 px-2 py-0.5 font-mono text-[10px] text-muted-foreground transition hover:border-primary/50 hover:text-foreground"
            >
              Skip
            </button>
          </div>
        ) : (
          <div className="hidden sm:flex items-center gap-1.5 rounded-full border border-border/70 bg-surface/80 px-2.5 py-1.5 text-[11px] text-muted-foreground shadow-xl backdrop-blur-md transition hover:border-primary/40">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            <button
              type="button"
              onClick={handleReplay}
              className="flex items-center gap-1.5 px-1 font-mono text-[10px] font-medium tracking-wide text-foreground/90 transition hover:text-primary"
              title="Replay multi-agent build animation"
            >
              <RotateCcw className="h-3 w-3" />
              Replay Build
            </button>
            <button
              type="button"
              onClick={() => setPhase("dismissed")}
              className="ml-0.5 rounded-full p-0.5 text-muted-foreground transition hover:bg-secondary hover:text-foreground"
              aria-label="Hide build animation control"
            >
              <X className="h-3 w-3" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
