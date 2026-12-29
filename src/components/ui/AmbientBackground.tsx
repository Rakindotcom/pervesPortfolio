"use client";

import { useEffect, useRef } from "react";

export function AmbientBackground() {
  const spotlightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Only track mouse on desktop devices with fine pointers & no reduced-motion preference
    if (
      typeof window === "undefined" ||
      window.innerWidth < 768 ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    let rafId = 0;
    let latestX = 0;
    let latestY = 0;

    const updateSpotlight = () => {
      rafId = 0;
      const el = spotlightRef.current;
      if (!el) return;
      el.style.transform = `translate3d(${latestX - 300}px, ${latestY - 300}px, 0)`;
      if (el.style.opacity !== "1") {
        el.style.opacity = "1";
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      latestX = e.clientX;
      latestY = e.clientY;
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateSpotlight);
      }
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[-1] overflow-hidden select-none"
    >
      {/* Atmospheric cloud background with subtle animated drift */}
      <div
        className="cloud-bg-layer absolute inset-0 bg-cover bg-center opacity-25 cloud-drift-bg mix-blend-screen"
        style={{ backgroundImage: "url('/cloud-bg.webp')" }}
      />
      <div className="absolute inset-0 bg-background/75" />

      {/* Dynamic interactive mouse spotlight (DOM-driven, zero React re-renders) */}
      <div
        ref={spotlightRef}
        className="hidden md:block absolute left-0 top-0 rounded-full opacity-0 transition-opacity duration-500 will-change-transform"
        style={{
          width: "600px",
          height: "600px",
          background:
            "radial-gradient(circle, rgba(124, 58, 237, 0.08) 0%, rgba(59, 130, 246, 0.04) 40%, transparent 70%)",
        }}
      />

      {/* Floating ambient gradient orbs */}
      <div className="ambient-orb ambient-orb-1 opacity-35" />
      <div className="ambient-orb ambient-orb-2 opacity-35" />
      <div className="ambient-orb ambient-orb-3 opacity-35" />

      {/* Modern subtle tech grid overlay */}
      <div className="tech-grid-overlay absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />

      {/* Subtle top vignette */}
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-primary/5 via-transparent to-transparent opacity-60" />
    </div>
  );
}
