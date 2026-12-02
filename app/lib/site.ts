import { AppRoutes } from "./routes";

/**
 * Single source of truth for site-wide content: identity strings and
 * the section registry used by both navigation and page titles.
 */
export const SITE_NAME = "Shaojian Liang";
export const SITE_TAGLINE = "Software developer";
export const LINKEDIN_URL =
  "https://www.linkedin.com/in/wilson-liang-92419a288/";

export const SiteSections = {
  research: { href: AppRoutes.research, title: "Research" },
  employment: { href: AppRoutes.employment, title: "Employment" },
  projects: { href: AppRoutes.projects, title: "Projects" },
} as const;
