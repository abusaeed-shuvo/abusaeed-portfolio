import type { Capability } from "@/types";

/**
 * What I Build — the kinds of products I ship.
 * Written in plain language, backed by the live projects in this portfolio.
 */
export const CAPABILITIES: Capability[] = [
  {
    title: "Websites & Landing Pages",
    description:
      "Fast, responsive marketing sites and landing pages designed around the brand — like the storefronts and product pages I ship end-to-end.",
    icon: "Globe",
    examples: ["Business websites", "Product pages", "Content-managed sites"],
    color: "oklch(0.66 0.21 295)",
  },
  {
    title: "Ecommerce Platforms",
    description:
      "Full online stores: catalogs, categories, carts, checkout, and ordering — proven by three live shops covering retail, digital goods, and multi-category marketplaces.",
    icon: "ShoppingCart",
    examples: ["Product catalogs", "Cart & checkout", "Order tracking"],
    color: "oklch(0.72 0.19 40)",
  },
  {
    title: "Digital Product Stores",
    description:
      "Stores built around instant delivery — game top-ups, gift cards, subscriptions, and recharge services with purchase flows made for digital goods.",
    icon: "Zap",
    examples: ["Gaming top-ups", "Gift cards", "Subscriptions"],
    color: "oklch(0.68 0.16 250)",
  },
  {
    title: "Web Applications",
    description:
      "Interactive web apps with real functionality — dashboards, booking systems, and tools that do a job, not just display content.",
    icon: "AppWindow",
    examples: ["Dashboards", "Booking systems", "Internal tools"],
    color: "oklch(0.78 0.13 210)",
  },
  {
    title: "AI-Assisted Builds",
    description:
      "Projects accelerated with AI coding agents — I plan the architecture, review every line, debug, and refine until the product works in production.",
    icon: "Bot",
    examples: ["Prototyping", "Feature scaffolding", "Refactoring"],
    color: "oklch(0.72 0.2 335)",
  },
  {
    title: "Integrations & Automation",
    description:
      "Connecting products to the services they need — payments, messaging channels like WhatsApp, third-party APIs, and scripted workflows.",
    icon: "Workflow",
    examples: ["Payment methods", "API integrations", "Workflow automation"],
    color: "oklch(0.82 0.17 145)",
  },
];
