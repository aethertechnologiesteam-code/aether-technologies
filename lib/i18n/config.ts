/**
 * Only locales listed in `locales` are routed, selectable, and considered active.
 * Every active locale must have complete, professional translations — never expose
 * incomplete locales in the language selector.
 */
export const locales = ["en", "ar", "he", "fr"] as const;

export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

/** Alias — every active locale is fully translated by definition. */
export const fullyTranslatedLocales: readonly Locale[] = locales;

/**
 * Future locale architecture (message file scaffolding may exist).
 * Not routed and not shown in the UI until translations are complete.
 */
export const plannedLocales = [
  "es",
  "de",
  "it",
  "pt-BR",
  "tr",
  "ja",
  "ko",
  "zh-CN",
] as const;

export const localeNames: Record<Locale, string> = {
  en: "English",
  ar: "العربية",
  he: "עברית",
  fr: "Français",
};

export const rtlLocales: Locale[] = ["ar", "he"];

export function isRtl(locale: Locale) {
  return rtlLocales.includes(locale);
}

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export function isSelectableLocale(value: string): value is Locale {
  return isLocale(value);
}
