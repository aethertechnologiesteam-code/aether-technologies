/** Official brand marks — theme-aware logos. */
export const brandAssets = {
  aether: {
    symbol: {
      light: "/brand/aether/aether-logo-on-light.png",
      dark: "/brand/aether/aether-logo-on-dark.png",
    },
    logo: {
      onLight: "/brand/aether/aether-logo-on-light.png",
      onDark: "/brand/aether/aether-logo-on-dark.png",
    },
  },
} as const;

/**
 * Single source of truth for editorial photography.
 * Files live only under /public/media/final/.
 */
export const mediaFinal = {
  corporateHero: "/media/final/01-corporate-hero.jpg",
  corporateHeroCard: "/media/final/01-corporate-hero-card.jpg",
  companyAbout: "/media/final/02-company-about.jpg",
  softwareEngineering: "/media/final/03-software-engineering.jpg",
  artificialIntelligence: "/media/final/04-artificial-intelligence.jpg",
  cloudInfrastructure: "/media/final/05-cloud-infrastructure.jpg",
  cybersecurity: "/media/final/06-cybersecurity.jpg",
  dataAnalytics: "/media/final/07-data-analytics.jpg",
  researchEnvironment: "/media/final/08-research-environment.jpg",
  academyHero: "/media/final/09-academy-hero.jpg",
  academyAppliedProjects: "/media/final/10-academy-applied-projects.jpg",
  workplaceReadiness: "/media/final/11-workplace-readiness.jpg",
  careerMentorship: "/media/final/12-career-mentorship.jpg",
} as const;

type MediaSpec = {
  src: string;
  aspectRatio: string;
  objectPosition: string;
  quality: 90 | 95 | 100;
  sizes: string;
  priority?: boolean;
  width?: number;
  height?: number;
};

/**
 * Section → asset registry.
 * Paths always resolve through mediaFinal.
 *
 * Asset 10 is registered for Applied Learning and Project Types, but those
 * sections must not both render it on the same view (adjacent-section rule).
 * Asset 12 is shared by Mentorship and Career Services (separate pages).
 */
export const mediaRegistry = {
  homepageHero: {
    src: mediaFinal.corporateHeroCard,
    /** Intrinsic pixel size of 01-corporate-hero-card.jpg (10:11). */
    width: 1222,
    height: 1344,
    aspectRatio: "10 / 11",
    objectPosition: "50% 50%",
    quality: 95,
    priority: true,
    sizes: "(min-width: 1280px) 38vw, (min-width: 1024px) 44vw, 100vw",
  },
  companyAbout: {
    src: mediaFinal.companyAbout,
    aspectRatio: "8 / 5",
    objectPosition: "center center",
    quality: 90,
    sizes: "(min-width: 1024px) 38vw, 100vw",
  },
  softwareEngineering: {
    src: mediaFinal.softwareEngineering,
    aspectRatio: "8 / 5",
    objectPosition: "center center",
    quality: 90,
    sizes: "(min-width: 1280px) 72rem, (min-width: 1024px) 80vw, 100vw",
  },
  artificialIntelligence: {
    src: mediaFinal.artificialIntelligence,
    aspectRatio: "8 / 5",
    objectPosition: "center center",
    quality: 90,
    sizes: "(min-width: 1024px) 34vw, 100vw",
  },
  cloudInfrastructure: {
    src: mediaFinal.cloudInfrastructure,
    aspectRatio: "8 / 5",
    objectPosition: "center center",
    quality: 90,
    sizes: "(min-width: 1024px) 36vw, 100vw",
  },
  cybersecurity: {
    src: mediaFinal.cybersecurity,
    aspectRatio: "8 / 5",
    objectPosition: "center center",
    quality: 90,
    sizes: "(min-width: 1024px) 34vw, 100vw",
  },
  dataAnalytics: {
    src: mediaFinal.dataAnalytics,
    aspectRatio: "8 / 5",
    objectPosition: "center center",
    quality: 90,
    sizes: "(min-width: 1024px) 36vw, 100vw",
  },
  research: {
    src: mediaFinal.researchEnvironment,
    aspectRatio: "4 / 3",
    objectPosition: "center center",
    quality: 90,
    sizes: "(min-width: 1024px) 34vw, 100vw",
  },
  academyHero: {
    src: mediaFinal.academyHero,
    aspectRatio: "4 / 3",
    objectPosition: "center center",
    quality: 90,
    priority: true,
    sizes: "(min-width: 1280px) 38vw, (min-width: 1024px) 42vw, 100vw",
  },
  appliedLearning: {
    src: mediaFinal.academyAppliedProjects,
    aspectRatio: "8 / 5",
    objectPosition: "center center",
    quality: 90,
    sizes: "(min-width: 1024px) 32vw, 100vw",
  },
  projectTypes: {
    src: mediaFinal.academyAppliedProjects,
    aspectRatio: "8 / 5",
    objectPosition: "center center",
    quality: 90,
    sizes: "(min-width: 1024px) 32vw, 100vw",
  },
  workplaceReadiness: {
    src: mediaFinal.workplaceReadiness,
    aspectRatio: "8 / 5",
    objectPosition: "center center",
    quality: 90,
    sizes: "(min-width: 1024px) 34vw, 100vw",
  },
  mentorship: {
    src: mediaFinal.careerMentorship,
    aspectRatio: "4 / 3",
    objectPosition: "center center",
    quality: 90,
    sizes: "(min-width: 1024px) 36vw, 100vw",
  },
  careerServices: {
    src: mediaFinal.careerMentorship,
    aspectRatio: "4 / 3",
    objectPosition: "center center",
    quality: 90,
    sizes: "(min-width: 1024px) 32vw, 100vw",
  },
} as const satisfies Record<string, MediaSpec>;

export type CapabilityMediaId =
  | "artificialIntelligence"
  | "softwareEngineering"
  | "cloudInfrastructure"
  | "cybersecurity"
  | "dataAnalytics";

export const capabilityMedia: Record<
  CapabilityMediaId,
  MediaSpec & { placement: "aside" | "band" | "flip" }
> = {
  artificialIntelligence: {
    ...mediaRegistry.artificialIntelligence,
    placement: "aside",
  },
  softwareEngineering: {
    ...mediaRegistry.softwareEngineering,
    placement: "band",
  },
  cloudInfrastructure: {
    ...mediaRegistry.cloudInfrastructure,
    placement: "flip",
  },
  cybersecurity: {
    ...mediaRegistry.cybersecurity,
    placement: "aside",
  },
  dataAnalytics: {
    ...mediaRegistry.dataAnalytics,
    placement: "flip",
  },
};

export type ThemeMode = "light" | "dark";

export function resolveAetherLogoSrc(theme: ThemeMode): string {
  return theme === "dark"
    ? brandAssets.aether.symbol.dark
    : brandAssets.aether.symbol.light;
}
