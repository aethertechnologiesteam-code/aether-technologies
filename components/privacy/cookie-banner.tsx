"use client";

import { useTranslations } from "next-intl";
import { useCallback, useEffect, useId, useState } from "react";
import {
  COOKIE_PREFERENCES_OPEN_EVENT,
  hasCookieConsentDecision,
  setConsent,
} from "@/lib/privacy/cookie-consent";
import { CookiePreferences } from "@/components/privacy/cookie-preferences";
import { Link } from "@/lib/i18n/navigation";

export function CookieBanner() {
  const t = useTranslations("cookies.banner");
  const bannerId = useId();
  const [ready, setReady] = useState(false);
  const [bannerVisible, setBannerVisible] = useState(false);
  const [preferencesOpen, setPreferencesOpen] = useState(false);

  useEffect(() => {
    setReady(true);
    setBannerVisible(!hasCookieConsentDecision());

    function openPreferences() {
      setPreferencesOpen(true);
    }

    window.addEventListener(COOKIE_PREFERENCES_OPEN_EVENT, openPreferences);
    return () =>
      window.removeEventListener(COOKIE_PREFERENCES_OPEN_EVENT, openPreferences);
  }, []);

  const dismissBanner = useCallback(() => {
    setBannerVisible(false);
  }, []);

  function acceptAll() {
    setConsent({ analytics: true, personalization: true, marketing: true });
    dismissBanner();
  }

  function closeEssentialOnly() {
    setConsent({ analytics: false, personalization: false, marketing: false });
    dismissBanner();
  }

  if (!ready || !bannerVisible) {
    return (
      <CookiePreferences
        open={preferencesOpen}
        onClose={() => setPreferencesOpen(false)}
        onSaved={dismissBanner}
      />
    );
  }

  return (
    <>
      <div
        id={bannerId}
        role="region"
        aria-label={t("label")}
        className="cookie-banner fixed inset-x-0 bottom-0 z-[90] border-t border-[var(--border-subtle)] bg-[var(--bg-elevated)] shadow-[0_-16px_48px_var(--shadow)]"
      >
        <div className="container-wide flex flex-col gap-5 py-5 sm:py-6 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
          <div className="min-w-0 max-w-3xl flex-1">
            <div className="flex items-start justify-between gap-3">
              <h2 className="font-[family-name:var(--font-display)] text-[length:var(--text-h4)] font-semibold tracking-[-0.02em] text-[var(--text)]">
                {t("title")}
              </h2>
              <button
                type="button"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--border-subtle)] text-[var(--text-muted)] transition-colors hover:bg-[var(--bg-soft)] hover:text-[var(--text)] lg:hidden"
                aria-label={t("closeEssential")}
                onClick={closeEssentialOnly}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M6 6l12 12M18 6L6 18"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
            </div>
            <p className="mt-2 max-w-2xl text-[length:var(--text-small)] leading-relaxed text-[var(--text-secondary)]">
              {t("body")}
            </p>
            <p className="mt-2 text-[length:var(--text-caption)] text-[var(--text-muted)]">
              {t("summary")}{" "}
              <Link
                href="/cookie-policy"
                className="font-medium text-[var(--text-secondary)] underline decoration-[var(--border-strong)] underline-offset-2 hover:text-[var(--text)]"
              >
                {t("cookiePolicyLink")}
              </Link>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            <button
              type="button"
              className="btn btn-primary min-h-11 px-5"
              onClick={acceptAll}
            >
              {t("accept")}
            </button>
            <button
              type="button"
              className="btn btn-secondary min-h-11 px-5"
              onClick={() => setPreferencesOpen(true)}
            >
              {t("manage")}
            </button>
            <button
              type="button"
              className="hidden h-11 w-11 items-center justify-center rounded-[var(--radius-md)] border border-[var(--border-subtle)] text-[var(--text-muted)] transition-colors hover:bg-[var(--bg-soft)] hover:text-[var(--text)] lg:inline-flex"
              aria-label={t("closeEssential")}
              onClick={closeEssentialOnly}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M6 6l12 12M18 6L6 18"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>

      <CookiePreferences
        open={preferencesOpen}
        onClose={() => setPreferencesOpen(false)}
        onSaved={dismissBanner}
      />
    </>
  );
}
