"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { RotateCcw, X } from "lucide-react";

const CUR_SVG =
  '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 2l18 8-7.5 2.5L11 21z" fill="currentColor" stroke="rgba(255,255,255,.92)" stroke-width="1"/></svg>';

/**
 * Palette matched directly to the portfolio's brand tokens
 * (electric indigo, violet, slate blue, emerald, warm amber).
 */
const SWARM_PAL = [
  "#818cf8",
  "#a78bfa",
  "#60a5fa",
  "#34d399",
  "#99aaff",
  "#f59e0b",
  "#2dd4bf",
];

const BUILDER_NAMES: readonly [string, string, string][] = [
  ["Mahedi", "#818cf8", "#0b0c14"],
  ["Layout", "#60a5fa", "#04121c"],
  ["SEO", "#34d399", "#03140c"],
  ["Ads", "#f59e0b", "#1a1102"],
  ["Motion", "#a78bfa", "#120a24"],
];

const PART_SELECTOR = [
  "header nav > a",
  "header nav ul",
  "main section h1",
  "main section h2",
  "main section h3",
  "main section p",
  "main section img",
  "main section article",
  "main section a[href]",
  "main section button",
  "main section [aria-hidden][class*='text-white/[0.0']",
  "footer h2",
  "footer h3",
  "footer p",
  "footer a[href]",
  "footer button",
  "footer [aria-hidden] p",
].join(",");

type BuildUnit = {
  el: HTMLElement;
  hero: boolean;
  isMedia: boolean;
  built: boolean;
};

type BuilderJob = {
  unit: BuildUnit;
  x: number;
  y: number;
  w: number;
  h: number;
  fx: number;
  fy: number;
  elapsed: number;
  scale: number;
  revealed: boolean;
};

type BuilderState = {
  box: HTMLDivElement;
  cur: HTMLDivElement;
  size: HTMLElement;
  job: BuilderJob | null;
  x: number | null;
  y: number | null;
  idleAt: number;
};

type SwarmDot = {
  el: HTMLDivElement;
  x: number;
  y: number;
  vx: number;
  vy: number;
  angle: number;
  group: number;
  phase: number;
  radius: number;
  ox: number;
  oy: number;
};

type SwarmGroup = {
  tx: number;
  ty: number;
  next: number;
};

function easeInOutCubic(p: number): number {
  return p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
}

function lerp(a: number, b: number, p: number): number {
  return a + (b - a) * p;
}

function collectUnits(): BuildUnit[] {
  const nodes = Array.from(document.querySelectorAll<HTMLElement>(PART_SELECTOR));
  const units: BuildUnit[] = [];
  const chosen = new Set<HTMLElement>();

  for (const el of nodes) {
    if (el.closest("[data-swarm-ui]")) continue;
    if (chosen.has(el)) continue;

    // Skip elements nested inside an already-selected card/button/link (except imgs)
    const tag = el.tagName.toLowerCase();
    const isMedia = tag === "img";
    if (!isMedia && el.parentElement?.closest("a[href], button")) continue;

    // Avoid clipping an entire section wrapper card that already holds headings/buttons
    if (
      tag === "article" &&
      el.querySelectorAll("h1, h2, h3, img, button").length >= 3
    ) {
      continue;
    }

    const style = window.getComputedStyle(el);
    if (style.display === "none" || style.visibility === "hidden") continue;

    const rect = el.getBoundingClientRect();
    if (rect.width < 28 || rect.height < 14) continue;

    const inHero =
      el.closest("header") != null ||
      (el.closest("main > section") === document.querySelector("main > section"));

    chosen.add(el);
    units.push({ el, hero: inHero, isMedia, built: false });
  }

  return units;
}

export function AgenticSwarmBuild() {
  const pathname = usePathname();
  const [showReplay, setShowReplay] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [replayKey, setReplayKey] = useState(0);

  const engineCleanupRef = useRef<(() => void) | null>(null);

  const handleReplay = useCallback(() => {
    try {
      sessionStorage.removeItem("mh-swarm-intro");
    } catch {
      // ignore storage errors
    }
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    setShowReplay(false);
    setReplayKey((k) => k + 1);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;

    // Clean up any previous run
    if (engineCleanupRef.current) {
      engineCleanupRef.current();
      engineCleanupRef.current = null;
    }

    let cancelled = false;
    let rafId = 0;
    let sweepTimer = 0;
    let safetyTimer = 0;
    let initTimer = 0;

    // Overlay DOM nodes created outside React for 60fps zero-rerender physics
    let introEl: HTMLDivElement | null = null;
    let bpEl: HTMLDivElement | null = null;
    let poolEl: HTMLDivElement | null = null;
    let swarmEl: HTMLDivElement | null = null;
    let observer: IntersectionObserver | null = null;
    let allUnits: BuildUnit[] = [];

    const markBuilt = (u: BuildUnit) => {
      if (u.built) return;
      u.built = true;
      u.el.classList.add("swarm-built");
    };

    const cleanup = () => {
      cancelled = true;
      if (rafId) cancelAnimationFrame(rafId);
      if (sweepTimer) window.clearInterval(sweepTimer);
      if (safetyTimer) window.clearTimeout(safetyTimer);
      if (initTimer) window.clearTimeout(initTimer);
      if (observer) observer.disconnect();

      allUnits.forEach((u) => {
        u.el.classList.remove("swarm-bpart", "swarm-built");
        u.el.style.removeProperty("clip-path");
      });

      introEl?.remove();
      bpEl?.remove();
      poolEl?.remove();
      swarmEl?.remove();

      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };

    // Track scroll velocity for 1x → 4x adaptive build speed
    let scrollX = window.scrollX;
    let scrollY = window.scrollY;
    let scrollVel = 0;
    let lastScrollY = scrollY;
    let lastScrollT = performance.now();
    let vpDirty = true;

    const onScroll = () => {
      scrollX = window.scrollX;
      scrollY = window.scrollY;
      const now = performance.now();
      const v = (Math.abs(scrollY - lastScrollY) / Math.max(8, now - lastScrollT)) * 1000;
      scrollVel = Math.max(scrollVel * 0.7, v);
      lastScrollY = scrollY;
      lastScrollT = now;
    };

    const onResize = () => {
      vpDirty = true;
    };

    // Wait until initial hydration has cleanly finished before mutating DOM classes
    const startAfterHydration = () => {
      initTimer = window.setTimeout(() => {
        if (cancelled) return;

      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onResize, { passive: true });

      // 1. Collect elements & prime them with blur-hidden state
      allUnits = collectUnits();
      allUnits.forEach((u) => u.el.classList.add("swarm-bpart"));

      // 2. Create full-screen monogram intro curtain ("MH")
      let seenIntro = false;
      try {
        seenIntro = sessionStorage.getItem("mh-swarm-intro") === "1";
        sessionStorage.setItem("mh-swarm-intro", "1");
      } catch {
        // ignore storage errors
      }
      const INTRO_MS = seenIntro ? 650 : 1650;

      introEl = document.createElement("div");
      introEl.className = "swarm-intro";
      introEl.setAttribute("aria-hidden", "true");
      introEl.setAttribute("data-swarm-ui", "true");
      introEl.innerHTML = "<b>MH</b>";
      document.body.appendChild(introEl);

      // 3. Create Hero Architectural Blueprint Grid + Pixel Rulers
      bpEl = document.createElement("div");
      bpEl.className = "swarm-bp";
      bpEl.setAttribute("aria-hidden", "true");
      bpEl.setAttribute("data-swarm-ui", "true");
      bpEl.innerHTML =
        '<div class="bp-grid"></div><div class="bp-rh"></div><div class="bp-rv"></div>';
      document.body.appendChild(bpEl);

      // 4. Create document-space Builder Selection Box Pool + Viewport Swarm Layer
      poolEl = document.createElement("div");
      poolEl.className = "swarm-bpool";
      poolEl.setAttribute("aria-hidden", "true");
      poolEl.setAttribute("data-swarm-ui", "true");
      document.body.appendChild(poolEl);

      swarmEl = document.createElement("div");
      swarmEl.className = "swarm-layer";
      swarmEl.setAttribute("aria-hidden", "true");
      swarmEl.setAttribute("data-swarm-ui", "true");
      document.body.appendChild(swarmEl);

      // Use 3 active builders on narrow mobile screens so dimension chips stay crisp & uncluttered
      const activeBuilderNames =
        window.innerWidth < 720 ? BUILDER_NAMES.slice(0, 3) : BUILDER_NAMES;

      const builders: BuilderState[] = activeBuilderNames.map(([name, color, ink]) => {
        const box = document.createElement("div");
        box.className = "swarm-bbox";
        box.style.color = color;
        box.innerHTML =
          '<i class="tl"></i><i class="tr"></i><i class="bl"></i><i class="br"></i><em data-size="0 × 0"></em>';

        const cur = document.createElement("div");
        cur.className = "swarm-bcur";
        cur.style.color = color;
        cur.innerHTML = `${CUR_SVG}<span style="background:${color};color:${ink}" data-name="${name}"></span>`;

        poolEl!.appendChild(box);
        poolEl!.appendChild(cur);

        return {
          box,
          cur,
          size: box.querySelector("em")!,
          job: null,
          x: null,
          y: null,
          idleAt: 0,
        };
      });

      // 5. IntersectionObserver queue (sorted in DOM reading order)
      const queue: { unit: BuildUnit; queuedAt: number }[] = [];
      const seen = new Set<HTMLElement>();

      if ("IntersectionObserver" in window) {
        observer = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (!entry.isIntersecting) return;
              const el = entry.target as HTMLElement;
              if (seen.has(el)) return;
              seen.add(el);
              observer?.unobserve(el);
              const unit = allUnits.find((u) => u.el === el);
              if (unit && !unit.built) {
                queue.push({ unit, queuedAt: performance.now() });
              }
            });
            queue.sort((a, b) =>
              a.unit.el.compareDocumentPosition(b.unit.el) & 4 ? -1 : 1
            );
          },
          { threshold: 0.08 }
        );
        allUnits.forEach((u) => observer!.observe(u.el));
      } else {
        allUnits.forEach(markBuilt);
      }

      // 6. Safety sweep: anything scrolled past above viewport finishes immediately
      sweepTimer = window.setInterval(() => {
        const now = performance.now();
        for (const u of allUnits) {
          if (u.built) continue;
          const r = u.el.getBoundingClientRect();
          if (r.bottom < 0) {
            seen.add(u.el);
            observer?.unobserve(u.el);
            markBuilt(u);
          }
        }
        // Keep queue moving even on giant jumps
        for (let i = queue.length - 1; i >= 0; i--) {
          if (now - queue[i].queuedAt > 6500) {
            markBuilt(queue[i].unit);
            queue.splice(i, 1);
          }
        }
      }, 380);

      // 7. Ambient rotating cursor swarm (18 mobile / 28 desktop)
      let W = window.innerWidth;
      let H = window.innerHeight;
      const COUNT = W < 720 ? 18 : 28;
      const swarm: SwarmDot[] = [];
      const groups: SwarmGroup[] = [0, 1, 2, 3].map(() => ({
        tx: W / 2,
        ty: H / 2,
        next: 0,
      }));

      for (let i = 0; i < COUNT; i++) {
        const s = document.createElement("div");
        s.className = "swarm-sw";
        s.style.color = SWARM_PAL[i % SWARM_PAL.length];
        s.innerHTML = CUR_SVG;
        swarmEl.appendChild(s);
        swarm.push({
          el: s,
          x: W / 2 + (Math.random() - 0.5) * 280,
          y: H / 2 + (Math.random() - 0.5) * 180,
          vx: 0,
          vy: 0,
          angle: 0,
          group: i % 4,
          phase: Math.random() * 6.283,
          radius: 22 + Math.random() * 48,
          ox: (Math.random() - 0.5) * 80,
          oy: (Math.random() - 0.5) * 56,
        });
      }

      const t0 = performance.now();
      let introDone = false;
      let lastBusyAt = t0;
      let bpUntil = 0;
      let speed = 1;
      let lastNow = 0;
      let boost = 1;
      let boostUntil = 0;

      const dispatch = (now: number, sx: number, sy: number) => {
        for (const b of builders) {
          while (!b.job) {
            const next = queue.shift();
            if (!next) return;
            const u = next.unit;
            if (u.built) continue;

            const r = u.el.getBoundingClientRect();
            if (r.width < 2 || r.height < 2 || r.bottom < 0 || r.top > H) {
              markBuilt(u);
              continue;
            }

            const x = r.left + sx;
            const y = r.top + sy;
            let fx = b.x;
            let fy = b.y;
            if (fx === null || fy === null || Math.abs(fy - y) > 650) {
              fx = Math.max(0, x - 180 + Math.random() * 120);
              fy = Math.max(0, y - 140);
            }

            const sizeFactor = Math.min(1, Math.max(0.6, Math.sqrt(r.width * r.height) / 320));
            const sp =
              sizeFactor * (queue.length > 10 ? 0.72 : queue.length > 5 ? 0.86 : 1);

            b.job = {
              unit: u,
              x,
              y,
              w: r.width,
              h: r.height,
              fx,
              fy,
              elapsed: 0,
              scale: sp,
              revealed: false,
            };

            if (bpEl && u.hero) {
              bpUntil = Math.max(bpUntil, now + (2100 * sp) / speed + 450);
              bpEl.classList.add("live");
            }

            b.size.setAttribute(
              "data-size",
              `${Math.round(r.width)} × ${Math.round(r.height)}`
            );
            b.box.classList.toggle("img", u.isMedia);
          }
        }
      };

      const updateBuilder = (b: BuilderState, now: number, dt: number) => {
        const j = b.job;
        if (!j) {
          if (now - b.idleAt > 1200) b.cur.style.opacity = "0";
          return;
        }

        j.elapsed += dt * speed;
        const s = j.scale;
        const M = 560 * s; // move to corner
        const D = 740 * s; // drag selection box open + live clip-path reveal
        const Hd = 440 * s; // brief hold inside frame
        const F = 320 * s; // fade selection box
        const e = j.elapsed;

        let cx = b.x ?? j.fx;
        let cy = b.y ?? j.fy;
        let bw = 0;
        let bh = 0;
        let bo = 0;

        if (e < M) {
          const p = easeInOutCubic(e / M);
          cx = lerp(j.fx, j.x, p);
          cy = lerp(j.fy, j.y, p);
        } else if (e < M + D) {
          const p = easeInOutCubic((e - M) / D);
          bw = j.w * p;
          bh = j.h * p;
          cx = j.x + bw;
          cy = j.y + bh;
          bo = 1;
          if (!j.revealed) {
            j.revealed = true;
            markBuilt(j.unit);
          }
          const cut = (100 - p * 100).toFixed(1) + "%";
          j.unit.el.style.clipPath = `inset(0 ${cut} ${cut} 0)`;
        } else if (e < M + D + Hd) {
          if (j.unit.el.style.clipPath) j.unit.el.style.clipPath = "";
          markBuilt(j.unit);
          const p = easeInOutCubic((e - M - D) / Hd);
          bw = j.w;
          bh = j.h;
          bo = 1;
          cx = j.x + j.w - Math.min(j.w, 120) * 0.45 * p;
          cy = j.y + j.h - Math.min(j.h, 80) * 0.35 * p;
        } else if (e < M + D + Hd + F) {
          if (j.unit.el.style.clipPath) j.unit.el.style.clipPath = "";
          markBuilt(j.unit);
          bw = j.w;
          bh = j.h;
          bo = 1 - (e - M - D - Hd) / F;
          cx = b.x ?? j.x + j.w;
          cy = b.y ?? j.y + j.h;
        } else {
          if (j.unit.el.style.clipPath) j.unit.el.style.clipPath = "";
          markBuilt(j.unit);
          b.job = null;
          b.idleAt = now;
          b.box.style.opacity = "0";
          return;
        }

        b.x = cx;
        b.y = cy;
        b.cur.style.opacity = "1";
        b.cur.style.transform = `translate3d(${cx - 3}px, ${cy - 2}px, 0)`;
        b.box.style.opacity = String(bo);
        b.box.style.transform = `translate3d(${j.x}px, ${j.y}px, 0)`;
        b.box.style.width = `${bw}px`;
        b.box.style.height = `${bh}px`;
      };

      const updateSwarm = (now: number, sx: number, sy: number) => {
        const cx = W / 2;
        const cy = H / 2;
        const active = builders.filter((b) => b.job !== null);
        const busy = !introDone || active.length > 0 || queue.length > 0;

        // Fade ambient swarm out cleanly once no builders are actively constructing
        if (swarmEl) {
          if (busy) {
            lastBusyAt = now;
            if (swarmEl.classList.contains("idle")) {
              swarmEl.classList.remove("idle");
            }
          } else if (now - lastBusyAt > 650 && !swarmEl.classList.contains("idle")) {
            swarmEl.classList.add("idle");
          }
        }

        // Skip cursor physics math completely while hidden/idle (zero CPU drain!)
        if (!busy && now - lastBusyAt > 1350) return;

        if (introDone) {
          for (const g of groups) {
            if (now < g.next) continue;
            g.next = now + 1800 + Math.random() * 2800;
            if (active.length && Math.random() < 0.72) {
              const j = active[Math.floor(Math.random() * active.length)].job!;
              g.tx = j.x - sx + j.w * (0.2 + Math.random() * 0.6);
              g.ty = j.y - sy + j.h * (0.2 + Math.random() * 0.6);
            } else {
              g.tx = W * (0.08 + Math.random() * 0.84);
              g.ty = H * (0.14 + Math.random() * 0.76);
            }
          }
        }

        for (let i = 0; i < swarm.length; i++) {
          const s = swarm[i];
          let tx: number;
          let ty: number;
          let k: number;
          let damp: number;

          if (!introDone) {
            const ga = now * 0.0017 + s.group * 1.5708;
            const gx = cx + Math.cos(ga) * 125;
            const gy = cy + Math.sin(ga) * 72;
            const la = s.phase + now * 0.0052;
            tx = gx + Math.cos(la) * s.radius * 0.5;
            ty = gy + Math.sin(la) * s.radius * 0.35;
            k = 0.021;
            damp = 0.82;
          } else {
            const g = groups[s.group];
            const wob = now * 0.0012 + s.phase;
            tx = g.tx + s.ox + Math.cos(wob) * 18;
            ty = g.ty + s.oy + Math.sin(wob * 1.3) * 14;
            k = 0.0028;
            damp = 0.955;
          }

          s.vx = (s.vx + (tx - s.x) * k) * damp;
          s.vy = (s.vy + (ty - s.y) * k) * damp;
          const sp = Math.sqrt(s.vx * s.vx + s.vy * s.vy);
          if (sp > 10) {
            s.vx *= 10 / sp;
            s.vy *= 10 / sp;
          }
          s.x += s.vx;
          s.y += s.vy;
          if (sp > 0.25) {
            const d =
              ((Math.atan2(s.vy, s.vx) * 180) / Math.PI + 135 - s.angle + 540) % 360 -
              180;
            s.angle += d * 0.12;
          }
          s.el.style.transform = `translate3d(${s.x}px, ${s.y}px, 0) rotate(${s.angle}deg)`;
        }
      };

      const loop = (now: number) => {
        if (cancelled) return;
        const dt = lastNow ? Math.min(100, now - lastNow) : 16;
        lastNow = now;

        scrollVel *= Math.pow(0.9, dt / 16.7);
        const rawTarget = 1 + Math.min(3, Math.max(0, scrollVel - 500) / 700);
        if (rawTarget > 1.4) {
          boost = Math.max(boost, rawTarget);
          boostUntil = now + 2400;
        } else if (now > boostUntil) {
          boost = Math.max(1, boost - dt / 600);
        }
        const targetSpeed = Math.max(rawTarget, boost);
        speed += (targetSpeed - speed) * (targetSpeed > speed ? 0.35 : 0.08);

        if (vpDirty) {
          W = window.innerWidth;
          H = window.innerHeight;
          vpDirty = false;
        }

        if (!introDone && now - t0 > INTRO_MS) {
          introDone = true;
          introEl?.classList.add("gone");
          setShowReplay(true);
        }

        if (bpUntil && now > bpUntil) {
          bpUntil = 0;
          bpEl?.classList.remove("live");
        }

        if (introDone) dispatch(now, scrollX, scrollY);
        for (const b of builders) updateBuilder(b, now, dt);
        updateSwarm(now, scrollX, scrollY);

        rafId = requestAnimationFrame(loop);
      };

      rafId = requestAnimationFrame(loop);

      // Background-tab safety fallback
      safetyTimer = window.setTimeout(() => {
        if (!introDone) {
          introDone = true;
          introEl?.classList.add("gone");
          allUnits.forEach((u) => {
            if (u.el.getBoundingClientRect().top < window.innerHeight) {
              markBuilt(u);
            }
          });
          setShowReplay(true);
        }
      }, 4500);
      }, 650);
    };

    if (document.readyState === "complete") {
      startAfterHydration();
    } else {
      window.addEventListener("load", startAfterHydration, { once: true });
    }

    engineCleanupRef.current = cleanup;
    return () => {
      window.removeEventListener("load", startAfterHydration);
      cleanup();
    };
  }, [pathname, replayKey]);

  if (dismissed || !showReplay) return null;

  return (
    <div
      data-swarm-ui="true"
      className="pointer-events-auto fixed bottom-5 left-1/2 z-[220] hidden -translate-x-1/2 sm:block"
    >
      <div className="flex items-center gap-1.5 rounded-full border border-border/80 bg-surface/85 px-2.5 py-1.5 text-[11px] text-muted-foreground shadow-xl backdrop-blur-md transition hover:border-primary/40">
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
        <button
          type="button"
          onClick={handleReplay}
          className="flex items-center gap-1.5 px-1 font-mono text-[10px] font-medium tracking-wide text-foreground/90 transition hover:text-primary"
          title="Replay full intro & build animation"
        >
          <RotateCcw className="h-3 w-3" />
          Replay Build
        </button>
        <button
          type="button"
          onClick={() => setDismissed(true)}
          className="ml-0.5 rounded-full p-0.5 text-muted-foreground transition hover:bg-secondary hover:text-foreground"
          aria-label="Hide replay button"
        >
          <X className="h-3 w-3" />
        </button>
      </div>
    </div>
  );
}
