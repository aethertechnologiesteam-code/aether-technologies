import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { isRtl, locales } from "@/lib/i18n/config";

const root = join(process.cwd(), "messages");

function load(locale: string) {
  return JSON.parse(readFileSync(join(root, `${locale}.json`), "utf8"));
}

function deepKeys(obj: Record<string, unknown>, prefix = ""): string[] {
  const keys: string[] = [];
  for (const [k, v] of Object.entries(obj)) {
    const path = prefix ? `${prefix}.${k}` : k;
    if (v !== null && typeof v === "object" && !Array.isArray(v)) {
      keys.push(...deepKeys(v as Record<string, unknown>, path));
    } else {
      keys.push(path);
    }
  }
  return keys;
}

describe("i18n completeness", () => {
  it("exposes only active locales en/ar/he", () => {
    expect([...locales]).toEqual(["en", "ar", "he"]);
  });

  it("marks Arabic and Hebrew RTL and English LTR", () => {
    expect(isRtl("ar")).toBe(true);
    expect(isRtl("he")).toBe(true);
    expect(isRtl("en")).toBe(false);
  });

  it("keeps corporate and Academy namespaces in every active locale", () => {
    const required = [
      "nav",
      "home",
      "common",
      "forms",
      "cookies",
      "pages",
      "meta",
      "brand",
      "footer",
      "search",
      "status",
      "notFound",
      "errors",
      "academy",
    ];
    for (const locale of locales) {
      const messages = load(locale);
      for (const ns of required) {
        expect(messages[ns], `${locale}.${ns}`).toBeTruthy();
      }
      expect(messages.novaPage, `${locale} must not include novaPage`).toBeUndefined();
      expect(messages.products, `${locale} must not include products`).toBeUndefined();
      expect(messages.common.home, `${locale}.common.home`).toBeTruthy();
      expect(messages.footer.candidatePrivacy, `${locale}.footer.candidatePrivacy`).toBeTruthy();
      expect(
        messages.footer.academyApplicantPrivacy,
        `${locale}.footer.academyApplicantPrivacy`,
      ).toBeTruthy();
      for (const namespace of [
        "whatWeDo",
        "capabilityDetails",
        "industries",
        "research",
        "company",
        "careers",
        "insights",
        "insightArticle",
        "contact",
        "candidatePrivacy",
        "academyApplicantPrivacy",
      ]) {
        expect(messages.pages[namespace], `${locale}.pages.${namespace}`).toBeTruthy();
      }
    }
  });

  it("matches English key structure across ar/he", () => {
    const enKeys = deepKeys(load("en")).sort();
    for (const locale of ["ar", "he"] as const) {
      const locKeys = deepKeys(load(locale)).sort();
      expect(locKeys).toEqual(enKeys);
    }
  });

  it("uses approved Arabic navigation and hero CTAs", () => {
    const ar = load("ar");
    expect(ar.nav.whatWeDo).toBeTruthy();
    expect(ar.nav.research).toBeTruthy();
    expect(ar.nav.academy).toBeTruthy();
    expect(ar.nav.company).toBeTruthy();
    expect(ar.nav.careers).toBeTruthy();
    expect(ar.nav.insights).toBeTruthy();
    expect(ar.nav.search).toBeTruthy();
    expect(ar.home.hero.primaryCta).toContain("قدرات");
    expect(ar.home.hero.secondaryCta).toContain("Aether");
    expect(ar.common.learnMore).toBe("اعرف المزيد");
    expect(ar.common.readMore).toBe("اقرأ المزيد");
  });

  it("keeps brand names Latin in all locales", () => {
    for (const locale of locales) {
      const messages = load(locale);
      expect(messages.brand.name).toBe("Aether");
      expect(messages.brand.wordmark).toBe("Aether Technologies");
      expect(messages.meta.siteName).toBe("Aether Technologies");
    }
  });

  it("keeps Phase 2 empty states and legal drafts honest", () => {
    const en = load("en");
    expect(en.pages.careers.openings.emptyBody).toBe(
      "There are currently no published openings. New opportunities will appear here when available.",
    );
    expect(en.pages.insights.results.emptyDescription).toContain(
      "No articles are currently published.",
    );
    for (const locale of locales) {
      const messages = load(locale);
      expect(messages.pages.insights.insightArticle).toBeUndefined();
      expect(messages.pages.insightArticle.articles).toEqual({});
      expect(messages.pages.candidatePrivacy.status).toBeTruthy();
      expect(messages.pages.academyApplicantPrivacy.status).toBeTruthy();
      expect(messages.nova).toBeUndefined();
      expect(messages.novaPage).toBeUndefined();
    }
  });

  it("keeps Academy guidance and publication states honest", () => {
    const en = load("en");
    expect(en.academy.employment.conditional).toBe(
      "High-performing participants may be considered for internships and employment opportunities at Aether Technologies or referred to participating partner organizations, subject to performance, eligibility, organizational needs, and role availability.",
    );
    expect(en.academy.findYourPath.disclaimer.body).toContain(
      "This recommendation is informational and does not constitute admission.",
    );
    expect(en.academy.studentProjects.empty.body).toBeTruthy();
    expect(en.academy.scholarships.empty.body).toBeTruthy();
    expect(en.academy.forms.application.status.notConfigured).toBeTruthy();
  });
});
