import type { NavItem, SocialLink } from "@/types";

/**
 * Single source of truth for site-wide constants.
 * Update these values to rebrand the portfolio.
 */

export const SITE = {
  name: "Abusaeed",
  fullName: "Abusaeed Shuvo",
  role: "Full-Stack Web Developer",
  tagline: "I turn ideas into real digital products — faster with AI.",
  description:
    "Full-stack web developer building modern websites, ecommerce platforms, and digital experiences. I combine hands-on full-stack development with AI-assisted workflows to move from idea to deployed product, faster.",
  /** Canonical URL — used for sitemap, OG, JSON-LD. */
  url: "https://abusaeed-portfolio.vercel.app",
  email: "abusaeed.shuvo1439@gmail.com",
  location: "Remote",
  /** ISO timezone for any date display. */
  timezone: "Asia/Dhaka",
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: "Work", href: "#work" },
  { label: "Process", href: "#process" },
  { label: "Skills", href: "#skills" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export const SOCIAL_LINKS: SocialLink[] = [
  {
    label: "GitHub",
    handle: "abusaeed-shuvo",
    href: "https://github.com/abusaeed-shuvo",
    icon: "github",
  },
  {
    label: "LinkedIn",
    handle: "in/abusaeed-shuvo",
    href: "https://www.linkedin.com/in/abusaeed-shuvo",
    icon: "linkedin",
  },
  {
    label: "Email",
    handle: SITE.email,
    href: `mailto:${SITE.email}`,
    icon: "mail",
  },
];

/** Section ordering on the page — kept here so the page composition is declarative. */
export const SECTION_IDS = {
  hero: "hero",
  work: "work",
  process: "process",
  build: "build",
  skills: "skills",
  about: "about",
  others: "others",
  contact: "contact",
} as const;
