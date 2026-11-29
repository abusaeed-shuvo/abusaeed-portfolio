"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Sparkles, ShoppingBag, Bot, Globe, ChevronDown } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { SITE } from "@/constants/site";
import { AuroraBackground } from "@/components/shared/aurora-background";
import { cn } from "@/lib/utils";

const ROTATING_WORDS = [
  "websites",
  "online stores",
  "web apps",
  "real products",
];

const BADGES = [
  { icon: ShoppingBag, label: "E-commerce", color: "oklch(0.72 0.19 40)" },
  { icon: Globe, label: "Full-Stack Web", color: "oklch(0.66 0.21 295)" },
  { icon: Bot, label: "AI-Assisted", color: "oklch(0.78 0.13 210)" },
];

const TERMINAL_LINES = [
  [
    { text: "$ ", cls: "text-muted-foreground" },
    { text: "new idea", cls: "text-foreground" },
  ],
  [
    { text: "→ plan ", cls: "text-violet" },
    { text: "features · architecture · components", cls: "text-muted-foreground" },
  ],
  [
    { text: "→ build ", cls: "text-cyan" },
    { text: "full-stack + AI-assisted implementation", cls: "text-muted-foreground" },
  ],
  [
    { text: "→ review ", cls: "text-coral" },
    { text: "test · debug · refine", cls: "text-muted-foreground" },
  ],
  [
    { text: "→ deploy ", cls: "text-lime" },
    { text: "shipped to production ✓", cls: "text-lime" },
  ],
];

/** Rotating word — swaps with a CSS slide, respects reduced motion. */
function RotatingWord() {
  const [index, setIndex] = useState(0);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const id = setInterval(
      () => setIndex((i) => (i + 1) % ROTATING_WORDS.length),
      2400,
    );
    return () => clearInterval(id);
  }, [reduced]);

  const word = reduced ? "real products" : ROTATING_WORDS[index];

  return (
    <span
      className="text-gradient block animate-[wordIn_0.45s_ease]"
      key={word}
    >
      {word}
    </span>
  );
}

/**
 * Hero — animated, colorful first impression.
 * Aurora gradient background, floating specialty badges, rotating
 * headline word, CTAs, and a "idea → product" terminal motif.
 */
export function Hero() {
  const reduced = useReducedMotion();

  return (
    <section
      id="hero"
      className="relative overflow-hidden pt-16 pb-16 md:pt-24 md:pb-24"
    >
      <AuroraBackground />

      {/* Subtle dot grid overlay */}
      <div
        className="dot-grid pointer-events-none absolute inset-0 -z-10 opacity-40"
        style={{
          maskImage: "radial-gradient(ellipse 70% 60% at 50% 30%, black, transparent)",
          WebkitMaskImage:
            "radial-gradient(ellipse 70% 60% at 50% 30%, black, transparent)",
        }}
        aria-hidden="true"
      />

      <div className="container-page">
        <div className="mx-auto max-w-5xl">
          {/* Availability badge */}
          <div
            className={cn(
              "glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs text-muted-foreground",
              !reduced && "animate-float-slow",
            )}
          >
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-lime" />
            </span>
            Available for new projects
          </div>

          {/* Headline */}
          <motion.h1
            initial={reduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 text-fluid-3xl font-bold tracking-tight"
          >
            I turn ideas into <RotatingWord />
          </motion.h1>

          {/* Role line */}
          <motion.p
            initial={reduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 text-fluid-lg font-medium text-foreground/85"
          >
            {SITE.fullName} — {SITE.role}
          </motion.p>

          {/* Subtext */}
          <motion.p
            initial={reduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 max-w-2xl text-fluid-base text-muted-foreground"
          >
            I build modern websites, ecommerce platforms, and digital experiences
            using full-stack development and AI-assisted workflows — moving from
            ideas to functional, deployed products faster.
          </motion.p>

          {/* Specialty badges */}
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 flex flex-wrap gap-2.5"
          >
            {BADGES.map(({ icon: Icon, label, color }, idx) => (
              <span
                key={label}
                className={cn(
                  "glass inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium",
                  !reduced && idx % 2 === 0 && "animate-float",
                )}
                style={{
                  boxShadow: `0 6px 20px -8px ${color}`,
                }}
              >
                <Icon className="h-3.5 w-3.5" style={{ color }} aria-hidden="true" />
                {label}
              </span>
            ))}
          </motion.div>

          {/* CTAs */}
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.26, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <Link
              href="#work"
              className="btn-gradient group inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              Explore My Projects
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
            </Link>
            <Link
              href="#contact"
              className="glass inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all duration-200 hover:bg-accent/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              <Sparkles className="h-4 w-4 text-violet" aria-hidden="true" />
              Let&apos;s Work Together
            </Link>
          </motion.div>

          {/* Idea → product terminal */}
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
            className="mt-14 max-w-xl"
          >
            <div className="gradient-border overflow-hidden shadow-xl shadow-violet/10">
              <div className="flex items-center gap-2 border-b border-border px-4 py-2.5">
                <span className="h-3 w-3 rounded-full bg-coral/80" aria-hidden="true" />
                <span className="h-3 w-3 rounded-full bg-lime/60" aria-hidden="true" />
                <span className="h-3 w-3 rounded-full bg-violet/70" aria-hidden="true" />
                <span className="ml-2 inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
                  <Bot className="h-3.5 w-3.5" aria-hidden="true" />
                  idea → product
                </span>
              </div>
              <pre className="overflow-x-auto p-4 font-mono text-xs leading-loose sm:text-sm">
                <code>
                  {TERMINAL_LINES.map((line, i) => (
                    <span key={i} className="block">
                      {line.map(({ text, cls }, j) => (
                        <span key={j} className={cls}>
                          {text}
                        </span>
                      ))}
                    </span>
                  ))}
                  <span className="inline-block h-3.5 w-2 animate-blink bg-violet align-middle" aria-hidden="true" />
                </code>
              </pre>
            </div>
          </motion.div>

          {/* Scroll hint */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.6 }}
            className="mt-12 flex justify-center"
          >
            <Link
              href="#work"
              aria-label="Scroll to featured projects"
              className="flex flex-col items-center gap-1 text-muted-foreground transition-colors hover:text-foreground"
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.2em]">scroll</span>
              <ChevronDown
                className={cn("h-4 w-4", !reduced && "animate-bounce")}
                aria-hidden="true"
              />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
