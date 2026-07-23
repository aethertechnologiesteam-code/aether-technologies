import type { MetadataRoute } from "next";
import { academyPrograms, academySchools } from "@/data/academy";
import { publishedInsightArticles } from "@/data/insights";
import { locales } from "@/lib/i18n/config";
import { absoluteUrl } from "@/lib/utilities/cn";

const routes = [
  "",
  "/company",
  "/what-we-do",
  "/artificial-intelligence",
  "/software-engineering",
  "/cloud-infrastructure",
  "/cybersecurity",
  "/data-analytics",
  "/enterprise-technology",
  "/developer-platforms",
  "/industries",
  "/research",
  "/careers",
  "/insights",
  "/contact",
  "/privacy",
  "/terms",
  "/cookies",
  "/accessibility",
  "/candidate-privacy",
  "/academy/applicant-privacy",
  "/academy",
  "/academy/find-your-path",
  "/academy/programs",
  "/academy/learning-paths",
  "/academy/schools",
  "/academy/high-school-students",
  "/academy/high-school-graduates",
  "/academy/university-students",
  "/academy/university-graduates",
  "/academy/professionals",
  "/academy/career-changers",
  "/academy/aether-employees",
  "/academy/organizations",
  "/academy/internships",
  "/academy/employee-development",
  "/academy/professional-training",
  "/academy/enterprise-training",
  "/academy/career-services",
  "/academy/admissions",
  "/academy/scholarships",
  "/academy/student-projects",
  "/academy/faq",
  "/academy/apply",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return locales.flatMap((locale) => [
    ...routes.map((route) => ({
      url: absoluteUrl(`/${locale}${route}`),
      lastModified,
      changeFrequency: (route === "" ? "weekly" : "monthly") as
        | "weekly"
        | "monthly",
      priority:
        route === ""
          ? 1
          : route === "/company" ||
              route === "/what-we-do" ||
              route === "/academy"
            ? 0.9
            : 0.7,
    })),
    ...publishedInsightArticles.map((article) => ({
      url: absoluteUrl(`/${locale}/insights/${article.slug}`),
      lastModified: new Date(`${article.publicationDate}T00:00:00Z`),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...academyPrograms.map((program) => ({
      url: absoluteUrl(`/${locale}/academy/programs/${program.slug}`),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...academySchools.map((school) => ({
      url: absoluteUrl(`/${locale}/academy/schools/${school.slug}`),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ]);
}
