"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown, ChevronRight, ArrowRight, ArrowUpRight } from "lucide-react";
import { mainNav, serviceMegaMenuGroups } from "@/data/navigation";
import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { getLucideIcon } from "@/lib/icons";
import { ThemeToggle } from "@/components/shared/ThemeToggle";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMobileMenu, setOpenMobileMenu] = useState<string | null>(null);
  const [openMegaMenu, setOpenMegaMenu] = useState<string | null>(null);
  const [selectedMegaGroup, setSelectedMegaGroup] = useState<(typeof serviceMegaMenuGroups)[number]["label"]>(serviceMegaMenuGroups[0].label);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll when the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  // Close the desktop mega menu as soon as navigation completes. The header
  // persists across App Router transitions, so this cannot rely on remounting.
  useEffect(() => {
    setOpenMegaMenu(null);
    setMobileOpen(false);
    setSelectedMegaGroup(serviceMegaMenuGroups[0].label);
  }, [pathname]);

  // Close menus on Escape key for keyboard accessibility
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenMegaMenu(null);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const isActivePath = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      {/* Layout spacer matching the initial header height so page top spacing stays unchanged */}
      <div className="h-18 w-full shrink-0" aria-hidden="true" />
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 w-full transition-all duration-300",
          scrolled ? "px-3 pt-3 sm:px-6" : "px-0 pt-0"
        )}
      >
        <div
          className={cn(
            "relative z-[60] mx-auto transition-all duration-300",
            scrolled
              ? "max-w-5xl rounded-full border border-border/80 bg-card/90 px-4 sm:px-5 shadow-elevated backdrop-blur-xl"
              : "w-full max-w-[88rem] px-4 sm:px-7 lg:px-10 xl:px-12"
          )}
        >
        <nav
          className={cn(
            "flex items-center justify-between transition-all duration-300",
            scrolled ? "h-14 py-1.5" : "h-18 py-3"
          )}
          aria-label="Main navigation"
        >
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 font-display text-xl sm:text-2xl font-bold tracking-tight text-foreground"
          >
            <span>{siteConfig.shortName}</span>
            <span
              className="relative flex size-2"
              title="Available for new projects"
              aria-hidden="true"
            >
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
            </span>
          </Link>

          {/* Desktop nav with sliding active pill indicator */}
          <ul className="hidden items-center gap-0.5 rounded-full border border-border/60 bg-surface/60 p-1 backdrop-blur-md lg:flex">
            {mainNav.map((item) => {
              const active = isActivePath(item.href);
              return (
                <li
                  key={item.href}
                  className="relative"
                  onMouseEnter={() => {
                    if (item.children) {
                      setOpenMegaMenu(item.label);
                      setSelectedMegaGroup(serviceMegaMenuGroups[0].label);
                    }
                  }}
                  onMouseLeave={() => item.children && setOpenMegaMenu(null)}
                >
                  <Link
                    href={item.href}
                    onClick={() => setOpenMegaMenu(null)}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "relative flex items-center gap-1 whitespace-nowrap rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors duration-200",
                      active
                        ? "text-foreground"
                        : "text-muted-foreground hover:text-foreground"
                    )}
                    aria-expanded={item.children ? openMegaMenu === item.label : undefined}
                    aria-haspopup={item.children ? "true" : undefined}
                  >
                    {active && (
                      <motion.span
                        layoutId="active-header-nav-pill"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        className="absolute inset-0 -z-0 rounded-full bg-card border border-border/80 shadow-sm"
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                    {item.children && (
                      <ChevronDown
                        className={cn(
                          "relative z-10 size-3.5 transition-transform",
                          openMegaMenu === item.label && "rotate-180"
                        )}
                      />
                    )}
                  </Link>

                <AnimatePresence>
                  {item.children && openMegaMenu === item.label && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.15 }}
                      className="fixed left-1/2 top-[4.5rem] z-50 w-[min(1120px,calc(100vw-2rem))] -translate-x-1/2 overflow-hidden rounded-2xl border border-border bg-card p-3 shadow-elevated"
                    >
                      <div className="grid min-h-[380px] grid-cols-[0.85fr_1.15fr] xl:grid-cols-[0.85fr_1.15fr_0.9fr] gap-3">
                        <div className="max-h-[min(70vh,620px)] overflow-y-auto rounded-xl bg-muted/50 p-2">
                          <div className="px-3 pb-2 pt-2 text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">Explore services</div>
                          <div className="space-y-1">
                            {serviceMegaMenuGroups.map((group) => {
                              const Icon = getLucideIcon(group.icon);
                              const active = selectedMegaGroup === group.label;
                              return (
                                <button
                                  key={group.label}
                                  type="button"
                                  onMouseEnter={() => setSelectedMegaGroup(group.label)}
                                  onFocus={() => setSelectedMegaGroup(group.label)}
                                  className={cn("flex w-full items-center gap-3 rounded-xl px-4 py-4 text-left transition-colors", active ? "bg-card shadow-soft" : "hover:bg-card/70")}
                                >
                                  <Icon className={cn("size-5 shrink-0", active ? "text-primary" : "text-muted-foreground")} />
                                  <span className="min-w-0 flex-1 text-sm font-semibold text-card-foreground">{group.label}</span>
                                  <ChevronRight className={cn("size-4 shrink-0", active ? "text-primary" : "text-muted-foreground")} />
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        {(() => {
                          const group = serviceMegaMenuGroups.find((entry) => entry.label === selectedMegaGroup) ?? serviceMegaMenuGroups[0];
                          return (
                            <div className="max-h-[min(70vh,620px)] overflow-y-auto px-3 py-2">
                              <div className="flex items-center justify-between border-b border-border pb-4">
                                <div>
                                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">{group.label}</p>
                                  <p className="mt-1 text-sm text-muted-foreground">{group.description}</p>
                                </div>
                                <Link href={group.href} onClick={() => setOpenMegaMenu(null)} className="rounded-full p-2 text-muted-foreground hover:bg-muted hover:text-foreground" aria-label={`View all ${group.label} services`}>
                                  <ArrowRight className="size-4" />
                                </Link>
                              </div>
                              <div className="mt-2 divide-y divide-border">
                                {group.items.map((child) => (
                                  <Link key={child.href} href={child.href} onClick={() => setOpenMegaMenu(null)} className="group flex items-center justify-between gap-4 py-4 transition-colors">
                                    <span>
                                      <span className="block text-base font-medium text-card-foreground group-hover:text-primary">{child.label}</span>
                                      <span className="mt-1 block text-sm text-muted-foreground">{child.description}</span>
                                    </span>
                                    <ChevronRight className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary" />
                                  </Link>
                                ))}
                              </div>
                            </div>
                          );
                        })()}

                        <div className="relative hidden overflow-hidden rounded-xl bg-gradient-to-br from-primary/10 via-primary/5 to-accent/20 p-6 xl:block">
                          <div className="absolute -right-10 -top-10 size-36 rounded-full bg-primary/15 blur-2xl" />
                          <div className="relative flex h-full flex-col justify-between">
                            <div>
                              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">Topical growth system</p>
                              <h3 className="mt-4 text-xl font-display font-bold tracking-tight text-card-foreground">Build a connected marketing engine.</h3>
                              <p className="mt-3 text-sm leading-6 text-muted-foreground">Start with the service that matches your goal, then connect search, content, paid media, and conversion into one clear growth path.</p>
                            </div>
                            <Link href="/services" onClick={() => setOpenMegaMenu(null)} className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-foreground hover:text-primary">Explore all services <ArrowRight className="size-4" /></Link>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
              );
            })}
          </ul>

          <div className="hidden items-center gap-2.5 lg:flex">
            <ThemeToggle />
            <Link
              href="/contact"
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full bg-foreground font-semibold text-background transition-all duration-300 hover:scale-[1.03] hover:opacity-90 shadow-sm",
                scrolled ? "px-4 py-1.5 text-xs sm:text-sm" : "px-5 py-2.5 text-sm"
              )}
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="size-4" />
            </Link>
          </div>

          {/* Mobile controls */}
          <div className="flex items-center gap-1.5 lg:hidden">
            <ThemeToggle />
            <button
              type="button"
              className="relative z-[60] inline-flex size-9 items-center justify-center rounded-full border border-border/70 bg-surface/80 text-foreground transition-colors hover:bg-muted"
              onClick={() => setMobileOpen((v) => !v)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
            >
              {mobileOpen ? <X className="size-4" /> : <Menu className="size-4" />}
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile backdrop & floating glass menu sheet */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.button
              type="button"
              aria-label="Close navigation menu"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-40 bg-background/60 backdrop-blur-sm lg:hidden"
            />
            <motion.div
              id="mobile-nav"
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className={cn(
                "fixed inset-x-3 z-50 max-h-[calc(100dvh-6rem)] overflow-y-auto overscroll-contain rounded-3xl border border-border/80 bg-card/95 p-4 shadow-elevated backdrop-blur-xl sm:inset-x-6 lg:hidden",
                scrolled ? "top-[4.75rem]" : "top-[4.75rem]"
              )}
            >
              <ul className="flex flex-col gap-1">
                {mainNav.map((item) => {
                  const active = isActivePath(item.href);
                  return (
                    <li key={item.href}>
                      {item.children ? (
                        <button
                          type="button"
                          onClick={() =>
                            setOpenMobileMenu((current) =>
                              current === item.label ? null : item.label
                            )
                          }
                          aria-expanded={openMobileMenu === item.label}
                          className={cn(
                            "flex min-h-[48px] w-full items-center justify-between rounded-2xl px-4 py-3 text-left text-base font-medium transition-colors hover:bg-muted",
                            active ? "bg-muted/80 text-foreground" : "text-foreground/90"
                          )}
                        >
                          <span>{item.label}</span>
                          <ChevronDown
                            className={cn(
                              "size-4 text-muted-foreground transition-transform duration-200",
                              openMobileMenu === item.label && "rotate-180 text-foreground"
                            )}
                          />
                        </button>
                      ) : (
                        <Link
                          href={item.href}
                          onClick={() => setMobileOpen(false)}
                          aria-current={active ? "page" : undefined}
                          className={cn(
                            "flex min-h-[48px] items-center justify-between rounded-2xl px-4 py-3 text-base font-medium transition-colors",
                            active
                              ? "border border-border/80 bg-muted font-semibold text-foreground"
                              : "text-foreground/90 hover:bg-muted"
                          )}
                        >
                          <span>{item.label}</span>
                          {active && <span className="size-2 rounded-full bg-primary" />}
                        </Link>
                      )}
                      {item.children && openMobileMenu === item.label && (
                        <div className="mt-1.5 ml-3 space-y-2 border-l border-border pl-3 pb-1">
                          {item.label === "Services"
                            ? serviceMegaMenuGroups.map((group) => (
                                <div
                                  key={group.label}
                                  className="rounded-2xl bg-surface/80 p-2"
                                >
                                  <Link
                                    href={group.href}
                                    onClick={() => setMobileOpen(false)}
                                    className="block rounded-xl px-3 py-2 text-sm font-semibold text-foreground"
                                  >
                                    {group.label}
                                  </Link>
                                  <div className="grid gap-0.5">
                                    {group.items.map((child) => (
                                      <Link
                                        key={child.href}
                                        href={child.href}
                                        onClick={() => setMobileOpen(false)}
                                        className="rounded-xl px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-card hover:text-foreground"
                                      >
                                        {child.label}
                                      </Link>
                                    ))}
                                  </div>
                                </div>
                              ))
                            : item.children.map((child) => (
                                <Link
                                  key={child.href}
                                  href={child.href}
                                  onClick={() => setMobileOpen(false)}
                                  className="block rounded-xl px-3 py-2.5 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                                >
                                  {child.label}
                                </Link>
                              ))}
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>

              <div className="mt-4 border-t border-border pt-4">
                <div className="mb-3 flex items-center justify-between px-1 text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-2 font-medium text-emerald-600 dark:text-emerald-400">
                    <span className="size-2 rounded-full bg-emerald-500" />
                    Available for projects
                  </span>
                  <span className="font-mono text-[11px]">{siteConfig.author.location.city}</span>
                </div>
                <Button
                  asChild
                  className="h-12 w-full rounded-full bg-foreground text-sm font-semibold text-background shadow-sm hover:opacity-90"
                >
                  <Link
                    href="/contact"
                    onClick={() => setMobileOpen(false)}
                    className="inline-flex items-center justify-center gap-1.5"
                  >
                    <span>Start a Project</span>
                    <ArrowUpRight className="size-4" />
                  </Link>
                </Button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
      </header>
    </>
  );
}
