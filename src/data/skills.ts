import type { SkillCategory } from "@/types";

/**
 * Categorized skills — grouped the way clients actually ask about them.
 * Only technologies and tools genuinely used in the portfolio's projects
 * and workflow. Display only — NO progress bars.
 */
export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    key: "frontend",
    label: "Frontend Development",
    blurb: "Responsive, interactive UIs for the web — the layer visitors touch.",
    icon: "Layout",
    color: "oklch(0.66 0.21 295)",
    skills: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS"],
  },
  {
    key: "backend",
    label: "Backend Development",
    blurb: "APIs, data, and the server-side logic behind working products.",
    icon: "Server",
    color: "oklch(0.68 0.16 250)",
    skills: ["Node.js", "PHP", "REST APIs", "MySQL", "PostgreSQL"],
  },
  {
    key: "ai-assisted",
    label: "AI-Assisted Development",
    blurb: "AI coding agents inside a real engineering workflow — reviewed, tested, refined.",
    icon: "Bot",
    color: "oklch(0.78 0.13 210)",
    skills: [
      "AI Coding Agents",
      "AI-Assisted Implementation",
      "Prompt Engineering",
      "Debugging",
      "Code Review",
      "Iterative Development",
    ],
  },
  {
    key: "tools-deployment",
    label: "Tools & Deployment",
    blurb: "Version control, environments, and shipping to production.",
    icon: "Rocket",
    color: "oklch(0.72 0.19 40)",
    skills: ["Git", "GitHub", "Linux", "Vercel", "Docker"],
  },
  {
    key: "other",
    label: "Other Development",
    blurb: "Additional languages and platforms I build with.",
    icon: "Boxes",
    color: "oklch(0.72 0.2 335)",
    skills: ["Kotlin", "Android Development", "Python"],
  },
];
