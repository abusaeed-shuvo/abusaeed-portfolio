import Link from "next/link";
import { Github, Linkedin, Mail, Heart } from "lucide-react";
import { NAV_ITEMS, SITE, SOCIAL_LINKS } from "@/constants/site";

/** Map social icon string keys to Lucide components. */
const SOCIAL_ICONS = {
  github: Github,
  linkedin: Linkedin,
  mail: Mail,
} as const;

/**
 * Site footer — brand, nav, socials, and a quiet copyright line.
 * Sticks to the bottom via the root layout's flex column.
 */
export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-border">
      <div className="container-page py-12">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          {/* Brand + tagline */}
          <div className="max-w-sm space-y-3">
            <Link
              href="#hero"
              className="inline-flex items-center gap-2 text-sm font-semibold"
              aria-label={`${SITE.name} — back to top`}
            >
              <span
                className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-violet to-pink font-mono text-sm text-white"
                aria-hidden="true"
              >
                {SITE.name.charAt(0)}
              </span>
              {SITE.name}
            </Link>
            <p className="text-sm text-muted-foreground">{SITE.tagline}</p>
            {/* Socials */}
            <div className="flex gap-2 pt-1">
              {SOCIAL_LINKS.map((social) => {
                const Icon = SOCIAL_ICONS[social.icon as keyof typeof SOCIAL_ICONS];
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target={social.href.startsWith("mailto:") ? undefined : "_blank"}
                    rel="noopener noreferrer"
                    aria-label={`${social.label} (opens in a new tab)`}
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-border text-muted-foreground transition-all duration-200 hover:border-violet/50 hover:text-violet"
                  >
                    {Icon && <Icon className="h-4 w-4" aria-hidden="true" />}
                  </a>
                );
              })}
            </div>
          </div>

          {/* Nav */}
          <nav className="grid grid-cols-2 gap-x-10 gap-y-2" aria-label="Footer">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Contact quick line */}
          <div className="space-y-2 text-sm">
            <p className="label-mono">Get in touch</p>
            <a
              href={`mailto:${SITE.email}`}
              className="block break-all text-muted-foreground transition-colors hover:text-foreground"
            >
              {SITE.email}
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-border pt-6 sm:flex-row">
          <p className="text-xs text-muted-foreground">
            © {year} {SITE.fullName}. All rights reserved.
          </p>
          <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
            Built with
            <Heart className="h-3 w-3 text-pink" aria-hidden="true" />
            and AI-assisted workflows
          </p>
        </div>
      </div>
    </footer>
  );
}
