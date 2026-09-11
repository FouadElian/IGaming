export const SITE_NAME = "BRRR Games";

export function contactEmail(): string {
  return process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "info@brrrgames.com";
}

export type NavLink = {
  label: string;
  href: string;
};

export type NavLeaf = {
  label: string;
  slug: string;
};

export const gamesNav: NavLink[] = [
  { label: "All", href: "/games" },
  { label: "Slots", href: "/games?cat=slots" },
  { label: "Instant win games", href: "/games?cat=instant-win" },
  { label: "Scratchcards", href: "/games?cat=scratchcards" },
];

export const mainNav: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "News", href: "/news" },
  { label: "Contact", href: "/contact" },
  { label: "Studio", href: "/studio" },
  { label: "Partners", href: "/partners" },
  { label: "Careers", href: "/careers" },
];

/** Kept for leftover routes that are no longer in the primary nav. */
export const products: NavLeaf[] = [
  { label: "Online Casino", slug: "online-casino" },
  { label: "Sportsbook", slug: "sportsbook" },
  { label: "Crypto Casino", slug: "crypto-casino" },
  { label: "Affiliate System", slug: "affiliate-system" },
  { label: "Agent System", slug: "agent-system" },
  { label: "Game Aggregator", slug: "game-aggregator" },
  { label: "Telegram Casino", slug: "telegram-casino" },
  { label: "Sweepstakes Casino", slug: "sweepstakes-casino" },
];

export const solutions: NavLeaf[] = [
  { label: "Casino API", slug: "casino-api" },
  { label: "Turnkey", slug: "turnkey" },
  { label: "Legal Services", slug: "legal-services" },
  { label: "Gamification & Loyalty", slug: "gamification-and-loyalty" },
  { label: "Betting API", slug: "betting-api" },
  { label: "AML & KYC", slug: "aml-kyc" },
];

export const partnersNav: NavLeaf[] = [
  { label: "Game Providers", slug: "game-providers" },
  { label: "Partners", slug: "partners" },
];

export const company: NavLeaf[] = [
  { label: "About Us", slug: "about-us" },
  { label: "Blog", slug: "blog" },
  { label: "Events", slug: "events" },
  { label: "Careers", slug: "careers" },
];

export const legalLinks = [
  { label: "Terms and Conditions", slug: "terms-and-conditions" },
  { label: "Privacy Policy", slug: "privacy-policy" },
  { label: "Cookie Policy", slug: "cookie-policy" },
  { label: "Responsible Gaming", slug: "responsible-gaming" },
  {
    label: "Intellectual Property Disclaimer",
    slug: "intellectual-property-disclaimer",
  },
] as const;

export const socialLinks = [
  { label: "Instagram", href: "#", icon: "instagram" as const },
  { label: "Facebook", href: "#", icon: "facebook" as const },
  { label: "LinkedIn", href: "#", icon: "linkedin" as const },
  { label: "YouTube", href: "#", icon: "youtube" as const },
] as const;

export function legalHref(slug: string): string {
  return `/legal/${slug}`;
}

export function productHref(slug: string): string {
  return `/products/${slug}`;
}

export function solutionHref(slug: string): string {
  return `/solutions/${slug}`;
}

export function partnerHref(slug: string): string {
  return `/partners/${slug}`;
}

export function companyHref(slug: string): string {
  return `/company/${slug}`;
}

const productSlugs = new Set<string>(products.map((p) => p.slug));
const solutionSlugs = new Set<string>(solutions.map((s) => s.slug));
const partnerSlugs = new Set<string>(partnersNav.map((p) => p.slug));
const companySlugs = new Set<string>(company.map((c) => c.slug));
const legalSlugs = new Set<string>(legalLinks.map((l) => l.slug));

export function isValidProductSlug(slug: string): boolean {
  return productSlugs.has(slug);
}

export function isValidSolutionSlug(slug: string): boolean {
  return solutionSlugs.has(slug);
}

export function isValidPartnerSlug(slug: string): boolean {
  return partnerSlugs.has(slug);
}

export function isValidCompanySlug(slug: string): boolean {
  return companySlugs.has(slug);
}

export function isValidLegalSlug(slug: string): boolean {
  return legalSlugs.has(slug);
}

export function labelForProductSlug(slug: string): string | undefined {
  return products.find((p) => p.slug === slug)?.label;
}

export function labelForSolutionSlug(slug: string): string | undefined {
  return solutions.find((s) => s.slug === slug)?.label;
}

export function labelForPartnerSlug(slug: string): string | undefined {
  return partnersNav.find((p) => p.slug === slug)?.label;
}

export function labelForCompanySlug(slug: string): string | undefined {
  return company.find((c) => c.slug === slug)?.label;
}

export function labelForLegalSlug(slug: string): string | undefined {
  return legalLinks.find((l) => l.slug === slug)?.label;
}
