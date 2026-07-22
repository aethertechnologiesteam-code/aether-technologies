import type { MetadataRoute } from "next";
import { locales } from "@/lib/i18n/config";
import { absoluteUrl } from "@/lib/utilities/cn";

const routes = [
  "",
  "/about",
  "/products",
  "/nova",
  "/nova-ai-os",
  "/ai",
  "/technology",
  "/security",
  "/developers",
  "/enterprise",
  "/research",
  "/applications",
  "/workflows",
  "/roadmap",
  "/careers",
  "/contact",
  "/newsroom",
  "/support",
  "/cloud",
  "/work",
  "/education",
  "/partners",
  "/industries",
  "/accessibility",
  "/sustainability",
  "/responsible-ai",
  "/leadership",
  "/system-status",
  "/investors",
  "/privacy",
  "/terms",
  "/cookie-policy",
  "/security-reporting",
  "/sign-in",
  "/sign-up",
  "/press",
  "/legal/privacy",
  "/legal/terms",
  "/legal/cookies",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return locales.flatMap((locale) =>
    routes.map((route) => ({
      url: absoluteUrl(`/${locale}${route}`),
      lastModified,
      changeFrequency: route === "" ? "weekly" : "monthly",
      priority:
        route === ""
          ? 1
          : route === "/nova" || route === "/products"
            ? 0.9
            : 0.7,
    })),
  );
}
