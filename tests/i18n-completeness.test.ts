import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { isRtl, locales } from "@/lib/i18n/config";

const root = join(process.cwd(), "messages");

function load(locale: string) {
  return JSON.parse(readFileSync(join(root, `${locale}.json`), "utf8"));
}

const forbiddenEnglishOnLocalizedNova = [
  "Flagship Platform",
  "Flagship platform",
  "Join updates",
  "Explore the architecture",
  "Explore the vision",
  "Join the preview list",
  "Introducing Nova",
  "Intelligent. Adaptive. Limitless.",
  "In Development · Platform Preview",
  "Visual Concept",
];

describe("i18n completeness", () => {
  it("exposes only active locales en/ar/he/fr", () => {
    expect([...locales]).toEqual(["en", "ar", "he", "fr"]);
  });

  it("marks Arabic and Hebrew RTL and English/French LTR", () => {
    expect(isRtl("ar")).toBe(true);
    expect(isRtl("he")).toBe(true);
    expect(isRtl("en")).toBe(false);
    expect(isRtl("fr")).toBe(false);
  });

  it("keeps key route namespaces present in every active locale", () => {
    const required = [
      "nav",
      "home",
      "common",
      "forms",
      "cookies",
      "novaPage",
      "products",
      "aiPage",
      "meta",
    ];
    for (const locale of locales) {
      const messages = load(locale);
      for (const ns of required) {
        expect(messages[ns], `${locale}.${ns}`).toBeTruthy();
      }
    }
  });

  it("translates Nova page marketing copy in ar/he/fr", () => {
    const en = load("en");
    for (const locale of ["ar", "he", "fr"] as const) {
      const messages = load(locale);
      expect(messages.novaPage.hero.eyebrow).not.toBe(en.novaPage.hero.eyebrow);
      expect(messages.novaPage.intro.title).not.toBe(en.novaPage.intro.title);
      expect(messages.novaPage.hero.primaryCta).not.toBe(
        en.novaPage.hero.primaryCta,
      );

      const blob = JSON.stringify(messages.novaPage);
      for (const phrase of forbiddenEnglishOnLocalizedNova) {
        expect(blob.includes(phrase), `${locale} contains "${phrase}"`).toBe(
          false,
        );
      }
    }
  });

  it("uses Arabic for enlarge image label", () => {
    const ar = load("ar");
    expect(ar.common.enlargeImage).toMatch(/تكبير/);
    expect(ar.novaPage.hero.eyebrow).toBe("المنصة الرئيسية");
    expect(ar.novaPage.hero.tagline).toBe("ذكي. متكيّف. بلا حدود.");
    expect(ar.novaPage.hero.primaryCta).toBe("استكشف البنية التقنية");
  });
});
