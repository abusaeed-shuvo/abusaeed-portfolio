"use client";

import { useState, useEffect } from "react";
import { Github, Linkedin, Mail, Copy, Check, ArrowUpRight, CalendarClock } from "lucide-react";
import { Section } from "@/components/shared/section";
import { Reveal } from "@/components/shared/reveal";
import { SITE, SOCIAL_LINKS } from "@/constants/site";
import { cn } from "@/lib/utils";

const SOCIAL_ICONS = {
  github: Github,
  linkedin: Linkedin,
  mail: Mail,
} as const;

const SOCIAL_COLORS = {
  github: "oklch(0.66 0.21 295)",
  linkedin: "oklch(0.68 0.16 250)",
  mail: "oklch(0.72 0.19 40)",
} as const;

const REASONS = [
  "Website development",
  "Ecommerce projects",
  "Web applications",
  "Digital products",
  "Collaboration",
];

/**
 * Contact — gradient panel with real contact info only.
 * Email button has a full interaction cycle: copy → success → reset.
 */
export function Contact() {
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState(false);

  // Auto-reset the copy button state after a moment.
  useEffect(() => {
    if (!copied && !error) return;
    const id = setTimeout(() => {
      setCopied(false);
      setError(false);
    }, 2000);
    return () => clearTimeout(id);
  }, [copied, error]);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(SITE.email);
      setCopied(true);
    } catch {
      // Clipboard unavailable (permissions / non-secure context) — fall
      // back to opening the mail client so the action still does something.
      setError(true);
      window.location.href = `mailto:${SITE.email}`;
    }
  }

  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title={
        <>
          Let&apos;s build{" "}
          <span className="text-gradient-soft">something real.</span>
        </>
      }
      description="Have a website, ecommerce idea, or an interesting development project? I'd like to hear about it. I usually reply within a day."
      className="relative"
    >
      {/* Background glow */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 mx-auto h-64 max-w-4xl rounded-full opacity-20 blur-3xl"
        style={{ background: "linear-gradient(90deg, var(--violet), var(--pink))" }}
        aria-hidden="true"
      />

      {/* Reasons chips */}
      <Reveal>
        <div className="flex flex-wrap gap-2">
          {REASONS.map((reason, idx) => (
            <span
              key={reason}
              className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm text-foreground/90"
            >
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{
                  backgroundColor: ["var(--violet)", "var(--blue)", "var(--cyan)", "var(--pink)", "var(--coral)"][idx % 5],
                }}
                aria-hidden="true"
              />
              {reason}
            </span>
          ))}
        </div>
      </Reveal>

      {/* Email panel */}
      <Reveal delay={0.05}>
        <div className="gradient-border mt-6 flex flex-col gap-4 rounded-2xl p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div className="flex items-center gap-4">
            <span className="accent-soft flex h-12 w-12 shrink-0 items-center justify-center rounded-xl" style={{ ["--sec" as string]: "var(--violet)" }}>
              <Mail className="h-5 w-5 text-violet" aria-hidden="true" />
            </span>
            <div>
              <p className="text-fluid-lg font-semibold">Email me directly</p>
              <p className="font-mono text-sm text-muted-foreground break-all">
                {SITE.email}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${SITE.email}`}
              className="btn-gradient inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold"
            >
              Send Email
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={copyEmail}
              aria-live="polite"
              className={cn(
                "glass inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium transition-all duration-200 active:scale-[0.98]",
                copied && "border-lime/50 text-lime",
                error && "border-coral/50 text-coral",
              )}
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4" aria-hidden="true" />
                  Copied
                </>
              ) : error ? (
                "Opening mail app…"
              ) : (
                <>
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  Copy Address
                </>
              )}
            </button>
          </div>
        </div>
      </Reveal>

      {/* Social cards */}
      <Reveal delay={0.1}>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {SOCIAL_LINKS.map((social) => {
            const Icon = SOCIAL_ICONS[social.icon as keyof typeof SOCIAL_ICONS];
            const color = SOCIAL_COLORS[social.icon as keyof typeof SOCIAL_COLORS];
            return (
              <a
                key={social.label}
                href={social.href}
                target={social.href.startsWith("mailto:") ? undefined : "_blank"}
                rel="noopener noreferrer"
                className="surface surface-hover group flex flex-col justify-between gap-5 p-5"
                style={{ ["--sec" as string]: color }}
              >
                <div className="flex items-start justify-between">
                  <span className="accent-soft flex h-10 w-10 items-center justify-center rounded-lg transition-transform duration-300 group-hover:scale-110">
                    {Icon && <Icon className="accent-text" size={20} aria-hidden="true" />}
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 text-muted-foreground transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:accent-text"
                    aria-hidden="true"
                  />
                </div>
                <div>
                  <p className="font-semibold">{social.label}</p>
                  {social.handle && (
                    <p className="mt-0.5 font-mono text-xs text-muted-foreground break-all">
                      {social.handle}
                    </p>
                  )}
                </div>
              </a>
            );
          })}
        </div>
      </Reveal>

      {/* Response-time note */}
      <Reveal delay={0.15}>
        <p className="mt-8 flex items-center justify-center gap-2 text-center text-sm text-muted-foreground">
          <CalendarClock className="h-4 w-4" aria-hidden="true" />
          Typically replies within a day — timezone {SITE.timezone}.
        </p>
      </Reveal>
    </Section>
  );
}
