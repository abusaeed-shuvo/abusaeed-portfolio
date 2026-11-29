/**
 * Core domain types for the portfolio.
 * Strongly typed — no `any`, no untyped shapes.
 */

export type ProjectStatus = "shipped" | "in-development" | "archived" | "experimental";

export type ProjectCategory = "featured" | "archived" | "experimental";

export interface ProjectHighlight {
  /** Short label, e.g. "Agentic workflow orchestration" */
  label: string;
  /** One-sentence detail of what was built or how. */
  detail: string;
}

export interface ProjectChallenge {
  /** The problem. */
  problem: string;
  /** The engineering decision that solved it. */
  approach: string;
}

export interface Project {
  /** Stable slug, used as React key and anchor target. */
  slug: string;
  title: string;
  /** One-line summary used in cards. */
  summary: string;
  /** Longer paragraph for the detail view. */
  description: string;
  category: ProjectCategory;
  status: ProjectStatus;
  /** Tech stack tags, e.g. ["Next.js", "Prisma", "PostgreSQL"]. */
  technologies: string[];
  /** Architecture highlights — what is interesting under the hood. */
  architectureHighlights: ProjectHighlight[];
  /** Challenges solved — problem → approach pairs. */
  challenges: ProjectChallenge[];
  /** Optional screenshot paths under /public. Degrades gracefully when missing. */
  screenshots?: string[];
  /** Optional GitHub repository URL. */
  github?: string;
  /** Optional live demo URL. */
  demo?: string;
  /** Year shipped or started. */
  year: number;
}

export type SkillCategoryKey =
  | "frontend"
  | "backend"
  | "ai-assisted"
  | "tools-deployment"
  | "other";

export interface SkillCategory {
  key: SkillCategoryKey;
  label: string;
  /** Short description of how this category is used in practice. */
  blurb: string;
  /** Skill names. Display only — NO progress bars. */
  skills: string[];
  /** CSS color for the category accent. */
  color: string;
  /** Lucide icon name for the category. */
  icon: string;
}

export interface Capability {
  title: string;
  description: string;
  icon: string;
  /** Concrete examples of what this capability covers. */
  examples: string[];
  /** CSS color for the card accent (oklch/hex). */
  color: string;
}

/** A showcase project — the three live ecommerce builds. */
export interface FeaturedProject {
  /** Stable slug, used as React key. */
  slug: string;
  title: string;
  /** Bengali/local name if the product has one. */
  localTitle?: string;
  /** Category badge line, e.g. "E-commerce | Retail | Bangla Web Experience". */
  category: string;
  /** Short, compelling one-liner for the card. */
  summary: string;
  /** Longer paragraph describing what the product does. */
  description: string;
  /** Verified features — only things that actually exist on the live site. */
  features: string[];
  /** Verified tech stack. */
  technologies: string[];
  /** Screenshot path under /public. */
  screenshot: string;
  /** Alt text for the screenshot. */
  screenshotAlt: string;
  /** Second screenshot (optional). */
  screenshotSecondary?: string;
  /** Live site URL. */
  liveUrl: string;
  /** GitHub repo URL — only if a public repo actually exists. */
  githubUrl?: string;
  /** Accent color for the card identity. */
  color: string;
  /** Gradient stops for the card's decorative background. */
  gradient: [string, string];
  /** True when AI-assisted tooling was part of the build workflow. */
  aiAssisted: boolean;
}

export interface SocialLink {
  label: string;
  href: string;
  icon: string;
  /** Optional handle shown next to the label. */
  handle?: string;
}

export interface NavItem {
  label: string;
  href: string;
}
