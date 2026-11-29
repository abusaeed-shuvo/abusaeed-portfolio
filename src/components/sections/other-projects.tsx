import { ArrowUpRight, Github } from "lucide-react";
import { Section } from "@/components/shared/section";
import { Reveal, RevealGroup, RevealItem } from "@/components/shared/reveal";
import { Tag } from "@/components/shared/tag";
import { ProjectStatusBadge } from "@/components/shared/project-status-badge";
import { PROJECTS } from "@/data/projects";

/**
 * Other Projects — compact treatment for earlier and experimental work.
 * New ecommerce builds remain the primary showcase; these stay in the
 * story with honest status labels (shipped / in-development / experimental).
 */
export function OtherProjects() {
  return (
    <Section
      id="others"
      eyebrow="Other projects"
      title={
        <>
          Earlier builds &{" "}
          <span className="text-gradient-soft">experiments.</span>
        </>
      }
      description="Side projects, prototypes, and earlier client work — labeled honestly by status. Less relevant to my current focus, but part of the journey."
    >
      <RevealGroup className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {PROJECTS.map((project) => (
          <RevealItem key={project.slug}>
            <article className="surface surface-hover group flex h-full flex-col gap-2.5 p-5">
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-sm font-semibold leading-snug">
                  {project.title}
                </h3>
                <ProjectStatusBadge status={project.status} />
              </div>

              <p className="line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                {project.summary}
              </p>

              <div className="mt-auto flex flex-wrap gap-1 pt-1">
                {project.technologies.slice(0, 3).map((tech) => (
                  <Tag key={tech} variant="outline">
                    {tech}
                  </Tag>
                ))}
                {project.technologies.length > 3 && (
                  <Tag variant="outline">+{project.technologies.length - 3}</Tag>
                )}
              </div>

              <div className="flex items-center gap-3 pt-2 text-xs">
                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-violet transition-colors hover:text-pink"
                  >
                    Live site
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                )}
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <Github className="h-3 w-3" aria-hidden="true" />
                    GitHub
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                )}
              </div>
            </article>
          </RevealItem>
        ))}
      </RevealGroup>
    </Section>
  );
}
