import { Section } from "@/components/shared/section";
import { Reveal, RevealGroup, RevealItem } from "@/components/shared/reveal";
import { Icon } from "@/components/shared/icon";
import { SKILL_CATEGORIES } from "@/data/skills";

/**
 * Skills & Technologies — five color-coded category cards.
 * Each card gets its own accent color and icon; chips are visual,
 * scannable pills instead of giant text lists.
 */
export function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Skills & technologies"
      title={
        <>
          The stack behind{" "}
          <span className="text-gradient-soft">the products.</span>
        </>
      }
      description="Grouped the way real projects are organized. Only tools I genuinely use — most of them power the live sites in this portfolio."
    >
      <RevealGroup className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {SKILL_CATEGORIES.map((category, idx) => (
          <RevealItem
            key={category.key}
            className={idx === 0 ? "sm:col-span-2 lg:col-span-1" : undefined}
          >
            <article
              className="group surface surface-hover relative h-full overflow-hidden p-6"
              style={{ ["--sec" as string]: category.color }}
            >
              {/* Hover corner glow */}
              <span
                className="pointer-events-none absolute -bottom-10 -right-10 h-28 w-28 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-25"
                style={{ background: category.color }}
                aria-hidden="true"
              />

              <div className="flex items-center gap-3">
                <span className="accent-soft flex h-10 w-10 items-center justify-center rounded-lg transition-transform duration-300 group-hover:scale-110">
                  <Icon name={category.icon} className="accent-text" size={20} />
                </span>
                <div>
                  <h3 className="text-base font-semibold leading-tight">
                    {category.label}
                  </h3>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {category.blurb}
                  </p>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="inline-flex items-center rounded-full border border-border bg-secondary px-2.5 py-1 text-xs font-medium transition-colors duration-200 group-hover:accent-border"
                  >
                    <span
                      className="mr-1.5 h-1.5 w-1.5 rounded-full"
                      style={{ backgroundColor: category.color }}
                      aria-hidden="true"
                    />
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          </RevealItem>
        ))}
      </RevealGroup>
    </Section>
  );
}
