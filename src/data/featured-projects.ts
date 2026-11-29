import type { FeaturedProject } from "@/types";

/**
 * The three live flagship builds — highest priority showcase.
 *
 * Every feature and technology listed here was verified against the
 * live websites (browsed + HTML inspected) before being added:
 *   - Fooler City   → https://fooler-city.vercel.app   (lang="bn", Tailwind + Next.js)
 *   - TakaTop       → https://taka-top.vercel.app      (Next.js, Geist UI)
 *   - BanglaBazar   → https://web-store-psi.vercel.app (Next.js, Geist UI)
 *
 * No GitHub repos are linked because none are public — do not add
 * repo links unless they actually exist.
 */
export const FEATURED_SHOWCASE: FeaturedProject[] = [
  {
    slug: "fooler-city",
    title: "Fooler City",
    localTitle: "ফুলের সিটি",
    category: "E-commerce | Retail | Bangla Web Experience",
    summary:
      "A Bengali online flower shop for artificial flowers, bouquets, and home decoration — with a fully Bangla shopping experience.",
    description:
      "A complete storefront built for a Bangla-speaking audience. Customers browse collections by category (bouquets, artificial and paper flowers, vases, wall decor, gift items, wedding decoration), view product details in Bangla, add items to the cart, and order with cash-on-delivery across Bangladesh. The UI ships with an EN/BN language toggle, Eid & festival collections, wishlist, order tracking, and free-delivery messaging for Dhaka orders over ৳1,000.",
    features: [
      "Product browsing with 12+ shop categories",
      "Cart & wishlist",
      "Product details with ৳ pricing and discount badges",
      "Order tracking page",
      "EN / BN language toggle",
      "Cash-on-delivery flow with free-delivery banner",
    ],
    technologies: ["Next.js", "React", "Tailwind CSS", "Vercel"],
    screenshot: "/screenshots/fooler-city.jpg",
    screenshotAlt:
      "Fooler City homepage — Bengali flower shop hero with product categories and rose imagery",
    screenshotSecondary: "/screenshots/fooler-city-2.jpg",
    liveUrl: "https://fooler-city.vercel.app/",
    color: "oklch(0.72 0.2 335)",
    gradient: ["oklch(0.72 0.19 335)", "oklch(0.78 0.14 120)"],
    aiAssisted: true,
  },
  {
    slug: "taka-top",
    title: "TakaTop",
    category: "Digital Commerce | Gaming | Online Services",
    summary:
      "Digital services store for game top-ups, gift cards, and subscriptions — delivered instantly across Bangladesh.",
    description:
      "An ecommerce platform focused on digital products: Free Fire diamonds, PUBG UC, Netflix, YouTube Premium, ChatGPT Plus, Steam and Google Play gift cards, and mobile recharge. Shoppers browse nine service categories, see ৳ pricing with discount badges, and complete a purchase flow built for instant digital delivery, with accounts, order history, and WhatsApp support built in.",
    features: [
      "9 digital product categories",
      "Purchase flow with instant delivery positioning",
      "Accounts, log in & order history",
      "৳ pricing with discount badges",
      "Product search across games & gift cards",
      "WhatsApp support channel",
    ],
    technologies: ["Next.js", "React", "Tailwind CSS", "Vercel"],
    screenshot: "/screenshots/taka-top.jpg",
    screenshotAlt:
      "TakaTop homepage — gift cards banner, category icons, and popular digital products grid",
    screenshotSecondary: "/screenshots/taka-top-2.jpg",
    liveUrl: "https://taka-top.vercel.app/",
    color: "oklch(0.66 0.21 295)",
    gradient: ["oklch(0.66 0.22 295)", "oklch(0.7 0.16 230)"],
    aiAssisted: true,
  },
  {
    slug: "banglabazar",
    title: "BanglaBazar",
    category: "E-commerce | Multi-category Store | Digital Products",
    summary:
      "A multi-category online storefront mixing digital products, gaming, electronics, gadgets, and lifestyle goods in one shop.",
    description:
      "A general-purpose marketplace storefront that combines game top-ups and gift cards with physical goods — electronics, gadgets and accessories, home & lifestyle, and beauty products. It runs the full retail flow: search, shop-by-category navigation, flash sales, add-to-cart, checkout with cash on delivery plus bKash / Nagad / Rocket payments, and order tracking.",
    features: [
      "8+ product categories — digital to electronics",
      "Search & shop-by-category navigation",
      "Add to cart & checkout flow",
      "Flash sale section with discount badges",
      "Cash on delivery + bKash / Nagad / Rocket",
      "Order tracking & customer accounts",
    ],
    technologies: ["Next.js", "React", "Tailwind CSS", "Vercel"],
    screenshot: "/screenshots/banglabazar.jpg",
    screenshotAlt:
      "BanglaBazar homepage — shop by category tiles and flash sale product cards with prices",
    screenshotSecondary: "/screenshots/banglabazar-2.jpg",
    liveUrl: "https://web-store-psi.vercel.app/",
    color: "oklch(0.72 0.18 40)",
    gradient: ["oklch(0.72 0.19 40)", "oklch(0.68 0.17 250)"],
    aiAssisted: true,
  },
];
