"use client";

import Image from "next/image";
import { ExternalLink, Check, Sparkles, ArrowUpRight } from "lucide-react";
import { Section } from "@/components/shared/section";
import { Reveal, RevealGroup, RevealItem } from "@/components/shared/reveal";
import { Tag } from "@/components/shared/tag";
import { FEATURED_SHOWCASE } from "@/data/featured-projects";
import type { FeaturedProject } from "@/types";
import { cn } from "@/lib/utils";

/**
 * Featured Projects — the flagship showcase.
 *
 * Layout: one large hero card (Fooler City, the Bangla storefront),
 * then a two-column grid for TakaTop and BanglaBazar. Each card has its
 * own accent identity, real screenshots, verified features, and
 * interactive hover states.
 */
export function FeaturedProjects() {
  const [lead, ...rest] = FEATURED_SHOWCASE;

  return (
    <Section
      id="work"
      eyebrow="Featured projects"
      title={
        <>
          Live products,{" "}
          <span className="text-gradient-soft">not mockups.</span>
        </>
      }
      description="Real, deployed platforms you can visit right now. Every feature listed below was verified on the live site — nothing exaggerated."
      innerClassName="space-y-10"
    >
      {/* Lead card — Fooler City */}
      <Reveal>
        <LeadCard project={lead} />
      </Reveal>

      {/* Two supporting cards */}
      <RevealGroup className="grid gap-6 lg:grid-cols-2">
        {rest.map((project) => (
          <RevealItem key={project.slug}>
            <CompactCard project={project} />
          </RevealItem>
        ))}
      </RevealGroup>
    </Section>
  );
}

/** Category badge + AI-assisted chip shared by both card types. */
function CardBadges({ project }: { project: FeaturedProject }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span
        className="inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold text-white"
        style={{
          background: `linear-gradient(100deg, ${project.gradient[0]}, ${project.gradient[1]})`,
        }}
      >
        {project.category}
      </span>
      {project.aiAssisted && (
        <span className="glass inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium text-muted-foreground">
          <Sparkles className="h-3 w-3 text-cyan" aria-hidden="true" />
          AI-assisted build
        </span>
      )}
    </div>
  );
}

/** Live site button — external link with clear leaving affordance. */
function LiveButton({ href, large }: { href: string; large?: boolean }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "btn-gradient inline-flex items-center gap-2 rounded-full font-semibold",
        large ? "px-5 py-2.5 text-sm" : "px-4 py-2 text-xs",
      )}
    >
      <ExternalLink className={large ? "h-4 w-4" : "h-3.5 w-3.5"} aria-hidden="true" />
      Visit Live Site
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}

function LeadCard({ project }: { project: FeaturedProject }) {
  return (
    <article
      className="group gradient-border relative overflow-hidden rounded-2xl transition-shadow duration-300 hover:accent-glow"
      style={{ ["--sec" as string]: project.color }}
    >
      {/* Decorative corner glow */}
      <div
        className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full opacity-20 blur-3xl transition-opacity duration-500 group-hover:opacity-40"
        style={{
          background: project.gradient[0],
        }}
        aria-hidden="true"
      />

      <div className="grid gap-0 lg:grid-cols-[1.15fr_1fr]">
        {/* Screenshot — zooms subtly on hover */}
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="relative block overflow-hidden p-3 pb-0 sm:p-5 sm:pb-0"
          aria-label={`Open ${project.title} live site in a new tab`}
        >
          <div className="overflow-hidden rounded-lg">
            <Image
              src={project.screenshot}
              alt={project.screenshotAlt}
              width={1280}
              height={800}
              priority
              sizes="(max-width: 1024px) 100vw, 640px"
              className="w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            />
          </div>
          <p className="mt-2 pb-2 text-center font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
            fooler-city.vercel.app — real screenshot
          </p>
        </a>

        {/* Content */}
        <div className="flex flex-col justify-center gap-4 p-6 sm:p-8">
          <CardBadges project={project} />

          <div>
            <h3 className="text-fluid-xl font-bold leading-tight">
              {project.title}
            </h3>
            {project.localTitle && (
              <p className="mt-1 text-sm text-muted-foreground">
                {project.localTitle}
              </p>
            )}
          </div>

          <p className="text-fluid-sm text-muted-foreground">{project.summary}</p>

          <ul className="grid gap-2 sm:grid-cols-2">
            {project.features.slice(0, 6).map((feature) => (
              <li key={feature} className="flex items-start gap-2 text-xs text-foreground/85">
                <Check
                  className="mt-0.5 h-3.5 w-3.5 shrink-0"
                  style={{ color: project.color }}
                  aria-hidden="true"
                />
                {feature}
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-1.5">
            {project.technologies.map((tech) => (
              <Tag key={tech} variant="outline">
                {tech}
              </Tag>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <LiveButton href={project.liveUrl} large />
          </div>
        </div>
      </div>
    </article>
  );
}

function CompactCard({ project }: { project: FeaturedProject }) {
  return (
    <article
      className="group gradient-border relative flex h-full flex-col overflow-hidden rounded-2xl transition-shadow duration-300 hover:accent-glow"
      style={{ ["--sec" as string]: project.color }}
    >
      {/* Screenshot with hover zoom */}
      <a
        href={project.liveUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="relative block overflow-hidden p-3 pb-0"
        aria-label={`Open ${project.title} live site in a new tab`}
      >
        <div className="overflow-hidden rounded-lg">
          <Image
            src={project.screenshot}
            alt={project.screenshotAlt}
            width={1280}
            height={800}
            sizes="(max-width: 1024px) 100vw, 560px"
            className="w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.05]"
          />
        </div>
        <span
          className="absolute right-5 top-5 flex h-8 w-8 items-center justify-center rounded-full text-white opacity-0 shadow-lg transition-all duration-300 group-hover:opacity-100"
          style={{ background: project.color }}
          aria-hidden="true"
        >
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </a>

      <div className="flex flex-1 flex-col gap-3.5 p-6">
        <CardBadges project={project} />

        <h3 className="text-fluid-lg font-bold leading-tight">{project.title}</h3>

        <p className="text-fluid-sm text-muted-foreground">{project.summary}</p>

        <ul className="space-y-1.5">
          {project.features.slice(0, 4).map((feature) => (
            <li key={feature} className="flex items-start gap-2 text-xs text-foreground/85">
              <Check
                className="mt-0.5 h-3.5 w-3.5 shrink-0"
                style={{ color: project.color }}
                aria-hidden="true"
              />
              {feature}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-2">
          <div className="flex flex-wrap gap-1.5">
            {project.technologies.slice(0, 4).map((tech) => (
              <Tag key={tech} variant="outline">
                {tech}
              </Tag>
            ))}
          </div>
          <LiveButton href={project.liveUrl} />
        </div>
      </div>
    </article>
  );
}

