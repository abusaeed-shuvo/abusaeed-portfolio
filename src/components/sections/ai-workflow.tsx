"use client";

import { useRef, useState } from "react";
import { Lightbulb, Map, Bot, Wrench, Rocket, ArrowRight } from "lucide-react";
import { Section } from "@/components/shared/section";
import { Reveal, RevealGroup, RevealItem } from "@/components/shared/reveal";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "framer-motion";

/**
 * AI-Assisted Development — "Ideas to products. Accelerated by AI."
 *
 * Five stages rendered as an interactive horizontal workflow.
 * Stages are keyboard-focusable buttons; hovering/focusing one raises
 * it and lights its accent. A connecting line sits behind the row
 * (desktop) / vertical line (mobile) so the flow reads as a pipeline.
 */

const STEPS = [
  {
    icon: Lightbulb,
    title: "Idea",
    color: "oklch(0.72 0.19 40)",
    detail:
      "Understand the requirements, goals, user experience, and functionality — what the product must actually do.",
  },
  {
    icon: Map,
    title: "Plan",
    color: "oklch(0.66 0.21 295)",
    detail:
      "Break the idea into features, architecture, components, and concrete implementation tasks.",
  },
  {
    icon: Bot,
    title: "Build with AI",
    color: "oklch(0.78 0.13 210)",
    detail:
      "Use AI coding assistants to accelerate development — generate implementations, explore solutions, cut repetitive work.",
  },
  {
    icon: Wrench,
    title: "Review & Refine",
    color: "oklch(0.72 0.2 335)",
    detail:
      "Test functionality, identify issues, debug, improve the design, and refine the implementation.",
  },
  {
    icon: Rocket,
    title: "Deploy",
    color: "oklch(0.82 0.17 145)",
    detail:
      "Launch the product, evaluate the result with real users, and keep improving it.",
  },
] as const;

export function AiWorkflow() {
  const [activeStep, setActiveStep] = useState<number>(0);
  const reduced = useReducedMotion();
  const listRef = useRef<HTMLUListElement>(null);

  return (
    <Section
      id="process"
      eyebrow="How I work"
      title={
        <>
          Ideas to products.{" "}
          <span className="text-gradient-soft">Accelerated by AI.</span>
        </>
      }
      description="AI helps me move faster from ideas to implementation. I combine AI-assisted coding, technical decisions, testing, debugging, and iteration to build functional digital products."
      className="relative"
    >
      {/* Soft section glow */}
      <div
        className="pointer-events-none absolute inset-x-0 top-1/4 -z-10 mx-auto h-72 max-w-3xl rounded-full opacity-25 blur-3xl"
        style={{ background: "linear-gradient(90deg, var(--violet), var(--cyan))" }}
        aria-hidden="true"
      />

      <Reveal>
        <div className="glass rounded-2xl p-6 sm:p-10">
          {/* Interactive step row */}
          <ul
            ref={listRef}
            className="relative grid gap-6 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4"
            onMouseLeave={() => setActiveStep(0)}
          >
            {/* Connecting line (desktop) */}
            <span
              className="pointer-events-none absolute left-0 right-0 top-8 hidden h-px lg:block"
              style={{
                background:
                  "linear-gradient(90deg, transparent, var(--violet), var(--cyan), var(--pink), var(--lime), transparent)",
                opacity: 0.5,
              }}
              aria-hidden="true"
            />

            {STEPS.map((step, idx) => {
              const Icon = step.icon;
              const isActive = activeStep === idx;
              return (
                <RevealItem key={step.title} className="relative">
                  <li
                    className="relative h-full"
                    style={{ ["--sec" as string]: step.color }}
                  >
                    <button
                      type="button"
                      onMouseEnter={() => setActiveStep(idx)}
                      onFocus={() => setActiveStep(idx)}
                      onClick={() => setActiveStep(idx)}
                      aria-pressed={isActive}
                      className={cn(
                        "group relative flex h-full w-full flex-col items-start gap-3 rounded-xl border p-4 pt-5 text-left transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                        isActive
                          ? "accent-border -translate-y-1 bg-card shadow-lg"
                          : "border-border bg-card/60 hover:bg-card",
                      )}
                    >
                      {/* Step number + icon */}
                      <div className="flex w-full items-center justify-between">
                        <span
                          className={cn(
                            "flex h-11 w-11 items-center justify-center rounded-xl transition-all duration-300",
                            isActive ? "accent-bg accent-glow" : "accent-soft",
                          )}
                        >
                          <Icon
                            className={cn(
                              "h-5 w-5 transition-colors",
                              isActive ? "text-white" : "accent-text",
                            )}
                            aria-hidden="true"
                          />
                        </span>
                        <span className="font-mono text-xs text-muted-foreground">
                          0{idx + 1}
                        </span>
                      </div>

                      <h3 className="text-sm font-semibold">{step.title}</h3>

                      {/* Detail — always rendered for a11y, animated on hover */}
                      <p
                        className={cn(
                          "text-xs leading-relaxed text-muted-foreground transition-all duration-300",
                          !reduced && !isActive &&
                            "lg:max-h-0 lg:opacity-0 lg:[clip-path:inset(0_0_100%_0)]",
                        )}
                      >
                        {step.detail}
                      </p>
                    </button>

                    {/* Arrow between steps (desktop) */}
                    {idx < STEPS.length - 1 && (
                      <ArrowRight
                        className="pointer-events-none absolute -right-3.5 top-8 z-10 hidden h-4 w-4 -translate-y-1/2 text-muted-foreground/60 lg:block"
                        aria-hidden="true"
                      />
                    )}
                  </li>
                </RevealItem>
              );
            })}
          </ul>

          {/* Caption strip */}
          <RevealGroup className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-muted-foreground">
            <RevealItem>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-violet" aria-hidden="true" />
                Every shipped feature is reviewed and tested by me
              </span>
            </RevealItem>
            <RevealItem>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-cyan" aria-hidden="true" />
                AI speeds up the build — it never skips the plan
              </span>
            </RevealItem>
            <RevealItem>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-lime" aria-hidden="true" />
                All three flagship stores below are live in production
              </span>
            </RevealItem>
          </RevealGroup>
        </div>
      </Reveal>
    </Section>
  );
}
