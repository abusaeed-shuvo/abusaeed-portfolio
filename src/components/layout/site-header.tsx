"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
  SheetClose,
} from "@/components/ui/sheet";
import { NAV_ITEMS, SITE } from "@/constants/site";
import { ThemeToggle } from "./theme-toggle";
import { cn } from "@/lib/utils";

/**
 * Site header — sticky top, glass backdrop, scroll-spy nav.
 *
 * Desktop: inline anchor nav with an animated active-section pill
 * (IntersectionObserver driven). Mobile: full-height Sheet menu with
 * staggered link entrance; closes automatically after navigation.
 */
export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
      // Clear the active indicator near the top — no section is "current".
      if (window.scrollY < 200) setActive("");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scroll-spy: highlight the nav item for the section currently in view.
  useEffect(() => {
    const ids = NAV_ITEMS.map((item) => item.href.replace("#", ""));
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(`#${entry.target.id}`);
          }
        }
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  // Prevent background scrolling while the mobile menu is open.
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = "";
      };
    }
  }, [open]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300",
        scrolled
          ? "border-b border-border bg-background/75 backdrop-blur-xl"
          : "border-b border-transparent",
      )}
    >
      <div className="container-page flex h-16 items-center justify-between gap-4">
        {/* Brand */}
        <Link
          href="#hero"
          className="group inline-flex items-center gap-2 text-sm font-semibold"
          aria-label={`${SITE.name} — back to top`}
        >
          <span
            className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-violet to-pink font-mono text-sm text-white shadow-md transition-transform duration-300 group-hover:scale-105 group-hover:rotate-3"
            aria-hidden="true"
          >
            {SITE.name.charAt(0)}
          </span>
          <span className="hidden sm:inline">{SITE.name}</span>
        </Link>

        {/* Desktop nav — scroll-spy pill indicator */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {NAV_ITEMS.map((item) => {
            const isActive = active === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "true" : undefined}
                className={cn(
                  "relative rounded-full px-3.5 py-1.5 text-sm transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                  isActive
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {isActive && (
                  <span
                    className="absolute inset-0 -z-10 rounded-full accent-soft transition-all"
                    aria-hidden="true"
                    style={{ ["--sec" as string]: "var(--violet)" }}
                  />
                )}
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right actions */}
        <div className="flex items-center gap-1">
          <ThemeToggle />

          {/* Mobile menu trigger */}
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden"
                aria-label={open ? "Close menu" : "Open menu"}
              >
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-80 border-border bg-background/95 backdrop-blur-xl"
            >
              <SheetTitle className="sr-only">Navigation</SheetTitle>

              <div className="flex h-full flex-col gap-1 pt-8">
                <p className="label-mono mb-4 flex items-center gap-2 px-3">
                  <Sparkles className="h-3.5 w-3.5 text-violet" aria-hidden="true" />
                  Navigate
                </p>
                {NAV_ITEMS.map((item, idx) => (
                  <SheetClose asChild key={item.href}>
                    <Link
                      href={item.href}
                      onClick={(e) => {
                        // Close first (unlocks body scroll), then scroll —
                        // otherwise the scroll happens while the body is
                        // still locked and the page stays where it was.
                        e.preventDefault();
                        setOpen(false);
                        const id = item.href.slice(1);
                        window.setTimeout(() => {
                          document
                            .getElementById(id)
                            ?.scrollIntoView({ behavior: "smooth" });
                        }, 450);
                      }}
                      className={cn(
                        "group flex items-center justify-between rounded-lg px-3 py-3 text-base transition-all duration-200 hover:accent-soft hover:text-foreground active:scale-[0.98]",
                        active === item.href
                          ? "accent-soft font-medium text-foreground"
                          : "text-muted-foreground",
                      )}
                      style={{
                        animation: `fadeSlideIn 0.35s ease ${0.05 + idx * 0.05}s backwards`,
                      }}
                    >
                      {item.label}
                      <span className="font-mono text-xs opacity-40">
                        0{idx + 1}
                      </span>
                    </Link>
                  </SheetClose>
                ))}

                <div className="mt-auto space-y-3 border-t border-border pt-4">
                  <SheetClose asChild>
                    <a
                      href={`mailto:${SITE.email}`}
                      className="btn-gradient block rounded-lg px-3 py-3 text-center text-sm font-semibold"
                    >
                      Let&apos;s work together
                    </a>
                  </SheetClose>
                  <p className="px-1 text-center text-xs text-muted-foreground">
                    {SITE.tagline}
                  </p>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
