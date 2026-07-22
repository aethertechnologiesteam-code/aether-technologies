import { beforeEach, describe, expect, it, vi } from "vitest";

const store = new Map<string, string>();

vi.stubGlobal("localStorage", {
  getItem: (key: string) => store.get(key) ?? null,
  setItem: (key: string, value: string) => {
    store.set(key, value);
  },
  removeItem: (key: string) => {
    store.delete(key);
  },
  clear: () => store.clear(),
});

vi.stubGlobal("window", {
  dispatchEvent: vi.fn(),
  localStorage: globalThis.localStorage,
});

describe("cookie consent", () => {
  beforeEach(() => {
    store.clear();
    vi.resetModules();
  });

  it("defaults to no decision and blocks optional categories", async () => {
    const consent = await import("@/lib/privacy/cookie-consent");
    expect(consent.getConsent()).toBeNull();
    expect(consent.hasConsent("essential")).toBe(true);
    expect(consent.hasConsent("analytics")).toBe(false);
    expect(consent.hasConsent("personalization")).toBe(false);
    expect(consent.hasConsent("marketing")).toBe(false);
  });

  it("accept-all enables optional categories", async () => {
    const consent = await import("@/lib/privacy/cookie-consent");
    consent.setConsent({
      analytics: true,
      personalization: true,
      marketing: true,
    });
    expect(consent.hasConsent("analytics")).toBe(true);
    expect(consent.hasConsent("personalization")).toBe(true);
    expect(consent.hasConsent("marketing")).toBe(true);
  });

  it("reject non-essential keeps optional off", async () => {
    const consent = await import("@/lib/privacy/cookie-consent");
    consent.setConsent({
      analytics: false,
      personalization: false,
      marketing: false,
    });
    expect(consent.hasCookieConsentDecision()).toBe(true);
    expect(consent.hasConsent("analytics")).toBe(false);
    expect(consent.hasConsent("marketing")).toBe(false);
  });

  it("custom save persists mixed preferences", async () => {
    const consent = await import("@/lib/privacy/cookie-consent");
    consent.setConsent({
      analytics: true,
      personalization: false,
      marketing: false,
    });
    const stored = consent.getConsent();
    expect(stored?.analytics).toBe(true);
    expect(stored?.personalization).toBe(false);
    expect(stored?.essential).toBe(true);
  });

  it("resetConsent clears stored decision", async () => {
    const consent = await import("@/lib/privacy/cookie-consent");
    consent.setConsent({
      analytics: true,
      personalization: true,
      marketing: false,
    });
    consent.resetConsent();
    expect(consent.getConsent()).toBeNull();
  });
});
