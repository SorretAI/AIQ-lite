import site from "../config/site.json";

export const LEVELS = ["free", "pass", "member", "builder", "owner"] as const;
export type Level = (typeof LEVELS)[number];

export const FEATURES = {
  take_message: "free",
  pictures: "free",
  motion: "free",
  platform_sizes: "free",
  share: "free",
  capture: "free",
  publish: "free",
  report: "free",
  all_looks: "pass",
  page_edit: "pass",
  voices: "pass",
  postiz: "owner",
  admin: "owner"
} as const;
export type Feature = keyof typeof FEATURES;

export interface SiteConfig {
  alpha_only?: boolean;
  [key: string]: unknown;
}

export function allows(level: string, feature: string, current: SiteConfig): boolean {
  const levelIndex = (LEVELS as readonly string[]).indexOf(level);
  if (levelIndex < 0) return false;
  if (!Object.hasOwn(FEATURES, feature)) return false;
  const needed = FEATURES[feature as Feature];
  const neededIndex = (LEVELS as readonly string[]).indexOf(needed);
  if (levelIndex < neededIndex) return false;
  if (
    current?.alpha_only === true &&
    (feature === "capture" || feature === "publish") &&
    level !== "owner"
  ) {
    return false;
  }
  return true;
}

export function siteFor(env: { ALPHA_ONLY?: string }): SiteConfig & typeof site {
  return {
    ...site,
    alpha_only: site.alpha_only === true || env?.ALPHA_ONLY === "true"
  };
}
