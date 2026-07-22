import { describe, expect, it } from "vitest";
import {
  defaultLocale,
  fullyTranslatedLocales,
  isLocale,
  isRtl,
  isSelectableLocale,
  locales,
  plannedLocales,
} from "@/lib/i18n/config";

describe("i18n config", () => {
  it("only exposes fully functional locales in the active set", () => {
    expect([...locales]).toEqual(["en", "ar", "he", "fr"]);
    expect(fullyTranslatedLocales).toEqual(locales);
  });

  it("keeps planned locales out of the active/selectable set", () => {
    for (const code of plannedLocales) {
      expect(isLocale(code)).toBe(false);
      expect(isSelectableLocale(code)).toBe(false);
    }
  });

  it("marks Arabic and Hebrew as RTL", () => {
    expect(isRtl("ar")).toBe(true);
    expect(isRtl("he")).toBe(true);
    expect(isRtl("en")).toBe(false);
    expect(isRtl("fr")).toBe(false);
  });

  it("validates locale codes", () => {
    expect(isLocale("en")).toBe(true);
    expect(isLocale("xx")).toBe(false);
    expect(defaultLocale).toBe("en");
  });
});
