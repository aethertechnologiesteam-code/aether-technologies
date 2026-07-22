export const CONSENT_VERSION = "2026-07-22";
export const COOKIE_CONSENT_STORAGE_KEY = `aether-cookie-consent-${CONSENT_VERSION}`;

export const COOKIE_PREFERENCES_OPEN_EVENT = "aether:open-cookie-preferences";

export type ConsentCategory =
  | "essential"
  | "analytics"
  | "personalization"
  | "marketing";

export type ConsentPreferences = {
  version: string;
  essential: true;
  analytics: boolean;
  personalization: boolean;
  marketing: boolean;
  updatedAt: string;
};

export type OptionalConsent = Pick<
  ConsentPreferences,
  "analytics" | "personalization" | "marketing"
>;

const essentialOnly: OptionalConsent = {
  analytics: false,
  personalization: false,
  marketing: false,
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function normalizeConsent(parsed: Record<string, unknown>): ConsentPreferences | null {
  // Support legacy v1 shape: { necessary, analytics, marketing, decidedAt }
  const analytics = parsed.analytics;
  const marketing = parsed.marketing;
  const personalization =
    typeof parsed.personalization === "boolean" ? parsed.personalization : false;
  const essentialOk = parsed.essential === true || parsed.necessary === true;
  const updatedAt =
    typeof parsed.updatedAt === "string"
      ? parsed.updatedAt
      : typeof parsed.decidedAt === "string"
        ? parsed.decidedAt
        : null;

  if (!essentialOk) return null;
  if (typeof analytics !== "boolean" || typeof marketing !== "boolean") return null;
  if (!updatedAt) return null;

  return {
    version: typeof parsed.version === "string" ? parsed.version : CONSENT_VERSION,
    essential: true,
    analytics,
    personalization,
    marketing,
    updatedAt,
  };
}

export function getConsent(): ConsentPreferences | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(COOKIE_CONSENT_STORAGE_KEY);
    if (!raw) {
      // Migrate from previous key if present
      const legacy = localStorage.getItem("aether-cookie-consent-v1");
      if (!legacy) return null;
      const legacyParsed: unknown = JSON.parse(legacy);
      if (!isRecord(legacyParsed)) return null;
      return normalizeConsent(legacyParsed);
    }
    const parsed: unknown = JSON.parse(raw);
    if (!isRecord(parsed)) return null;
    return normalizeConsent(parsed);
  } catch {
    return null;
  }
}

/** @deprecated Prefer getConsent() */
export function readCookieConsent(): ConsentPreferences | null {
  return getConsent();
}

export function setConsent(preferences: OptionalConsent): ConsentPreferences {
  const consent: ConsentPreferences = {
    version: CONSENT_VERSION,
    essential: true,
    analytics: preferences.analytics,
    personalization: preferences.personalization,
    marketing: preferences.marketing,
    updatedAt: new Date().toISOString(),
  };
  localStorage.setItem(COOKIE_CONSENT_STORAGE_KEY, JSON.stringify(consent));
  window.dispatchEvent(
    new CustomEvent("aether:consent-changed", { detail: consent }),
  );
  return consent;
}

/** @deprecated Prefer setConsent() */
export function writeCookieConsent(
  preferences: Partial<OptionalConsent> & {
    analytics: boolean;
    marketing: boolean;
  },
): ConsentPreferences {
  return setConsent({
    analytics: preferences.analytics,
    personalization: preferences.personalization ?? false,
    marketing: preferences.marketing,
  });
}

export function hasConsent(category: ConsentCategory): boolean {
  if (category === "essential") return true;
  const consent = getConsent();
  if (!consent) return false;
  return consent[category] === true;
}

export function hasCookieConsentDecision(): boolean {
  return getConsent() !== null;
}

export function readCookiePreferences(): OptionalConsent {
  const stored = getConsent();
  return stored
    ? {
        analytics: stored.analytics,
        personalization: stored.personalization,
        marketing: stored.marketing,
      }
    : { ...essentialOnly };
}

export function openConsentManager(): void {
  window.dispatchEvent(new CustomEvent(COOKIE_PREFERENCES_OPEN_EVENT));
}

/** @deprecated Prefer openConsentManager() */
export function openCookiePreferences(): void {
  openConsentManager();
}

export function resetConsent(): void {
  localStorage.removeItem(COOKIE_CONSENT_STORAGE_KEY);
  localStorage.removeItem("aether-cookie-consent-v1");
  window.dispatchEvent(new CustomEvent("aether:consent-changed", { detail: null }));
}

/**
 * Integration point for analytics / marketing loaders.
 * Call only after hasConsent(category) is true.
 */
export function canLoadOptionalScript(category: Exclude<ConsentCategory, "essential">) {
  return hasConsent(category);
}

export type CookiePreferences = OptionalConsent;
export type CookieConsent = ConsentPreferences;
