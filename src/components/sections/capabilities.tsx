import { Section } from "@/components/shared/section";
import { Reveal, RevealGroup, RevealItem } from "@/components/shared/reveal";
import { Icon } from "@/components/shared/icon";
import { Tag } from "@/components/shared/tag";
import { CAPABILITIES } from "@/data/capabilities";

/**
 * What I Build — colorful capability cards, each with its own accent.
 */
export function Capabilities() {
  return (
    <Section
      id="build"
      eyebrow="What I build"
      title={
        <>
          Products I take from{" "}
          <span className="text-gradient-soft">idea to launch.</span>
        </>
      }
      description="Backed by the live projects in this portfolio — not just familiarity."
    >
      <RevealGroup className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {CAPABILITIES.map((capability) => (
          <RevealItem key={capability.title}>
            <article
              className="group surface surface-hover relative h-full overflow-hidden p-6"
              style={{ ["--sec" as string]: capability.color }}
            >
              {/* Accent top line — expands on hover */}
              <span
                className="accent-bg absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100"
                aria-hidden="true"
              />
              {/* Corner glow on hover */}
              <span
                className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-25"
                style={{ background: capability.color }}
                aria-hidden="true"
              />

              <div className="accent-soft flex h-11 w-11 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110">
                <Icon name={capability.icon} className="accent-text" size={22} />
              </div>

              <h3 className="mt-4 text-fluid-lg font-semibold">{capability.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                {capability.description}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {capability.examples.map((example) => (
                  <Tag key={example} variant="outline">
                    {example}
                  </Tag>
                ))}
              </div>
            </article>
          </RevealItem>
        ))}
      </RevealGroup>
    </Section>
  );
}
