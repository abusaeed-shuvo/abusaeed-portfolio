import { Check, Compass } from "lucide-react";
import { Section } from "@/components/shared/section";
import { Reveal } from "@/components/shared/reveal";

/**
 * About Me — personal, authentic, no invented claims.
 * Focus: what I build, how I work, and what I care about.
 */
const PRINCIPLES = [
  "Design and build user interfaces that work on every screen.",
  "Implement real frontend and backend functionality — carts, orders, integrations.",
  "Use AI-assisted tools to move faster, then review and refine everything.",
  "Ship to production and keep improving what's already live.",
];

export function About() {
  return (
    <Section
      id="about"
      eyebrow="About me"
      title={
        <>
          I build things that{" "}
          <span className="text-gradient-soft">actually get used.</span>
        </>
      }
    >
      <Reveal>
        <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr]">
          {/* Narrative */}
          <div className="space-y-5 text-fluid-base text-muted-foreground">
            <p>
              I&apos;m <span className="font-medium text-foreground">Abusaeed Shuvo</span>, a
              full-stack web developer who enjoys turning ideas into functional
              digital products. I work across frontend development, backend
              functionality, ecommerce, and automation — using AI-assisted
              development tools to accelerate my workflow.
            </p>
            <p>
              My focus is not just making something look good. I want to build
              experiences that <span className="font-medium text-foreground">work</span>, solve
              real problems, and can actually be used. The three stores
              featured on this page are live products with real catalogs,
              carts, and ordering flows — the best proof of how I build.
            </p>
            <p className="text-fluid-sm">
              When I take on a project, I start from the requirements, plan the
              architecture, build with AI-accelerated workflows, then review,
              test, and refine until it&apos;s ready to deploy.
            </p>
          </div>

          {/* How I work card */}
          <Reveal delay={0.1}>
            <div className="gradient-border h-full rounded-2xl p-6">
              <p className="label-mono flex items-center gap-2">
                <Compass className="h-4 w-4 text-violet" aria-hidden="true" />
                What that means in practice
              </p>
              <ul className="mt-4 space-y-3">
                {PRINCIPLES.map((principle) => (
                  <li key={principle} className="flex items-start gap-2.5 text-sm text-foreground/85">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-lime" aria-hidden="true" />
                    {principle}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </Reveal>
    </Section>
  );
}
