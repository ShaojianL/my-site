/**
 * Single source of truth for application route paths.
 * Import from here instead of hard-coding URL strings.
 */
export const AppRoutes = {
  home: "/",
  activitiesSelection: "/activities_selection",
  research: "/research",
  employment: "/employment",
  projects: "/projects",
} as const;

export type AppRoute = (typeof AppRoutes)[keyof typeof AppRoutes];
