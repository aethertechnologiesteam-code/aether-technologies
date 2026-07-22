"use client";

import { useTranslations } from "next-intl";
import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";
import {
  COOKIE_PREFERENCES_OPEN_EVENT,
  CONSENT_VERSION,
  readCookiePreferences,
  setConsent,
  type OptionalConsent,
} from "@/lib/privacy/cookie-consent";
import { Link } from "@/lib/i18n/navigation";
import { cn } from "@/lib/utilities/cn";

type CookiePreferencesProps = {
  open: boolean;
  onClose: () => void;
  onSaved?: () => void;
};

export function CookiePreferences({
  open,
  onClose,
  onSaved,
}: CookiePreferencesProps) {
  const t = useTranslations("cookies.preferences");
  const dialogId = useId();
  const titleId = `${dialogId}-title`;
  const descriptionId = `${dialogId}-description`;
  const panelRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previouslyFocused = useRef<HTMLElement | null>(null);
  const [analytics, setAnalytics] = useState(false);
  const [personalization, setPersonalization] = useState(false);
  const [marketing, setMarketing] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    previouslyFocused.current = document.activeElement as HTMLElement | null;
    const stored = readCookiePreferences();
    setAnalytics(stored.analytics);
    setPersonalization(stored.personalization);
    setMarketing(stored.marketing);
    closeButtonRef.current?.focus();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
      previouslyFocused.current?.focus?.();
    };
  }, [open]);

  const save = useCallback(
    (preferences: OptionalConsent) => {
      setConsent(preferences);
      onSaved?.();
      onClose();
    },
    [onClose, onSaved],
  );

  function handlePanelKeyDown(event: ReactKeyboardEvent<HTMLDivElement>) {
    if (event.key !== "Tab" || !panelRef.current) return;
    const focusable = panelRef.current.querySelectorAll<HTMLElement>(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
    );
    if (focusable.length === 0) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  if (!open) return null;

  const categories = [
    {
      id: "essential",
      locked: true,
      title: t("essential.title"),
      body: t("essential.body"),
      details: t("essential.details"),
    },
    {
      id: "analytics",
      locked: false,
      title: t("analytics.title"),
      body: t("analytics.body"),
      details: t("analytics.details"),
      checked: analytics,
      onChange: setAnalytics,
    },
    {
      id: "personalization",
      locked: false,
      title: t("personalization.title"),
      body: t("personalization.body"),
      details: t("personalization.details"),
      checked: personalization,
      onChange: setPersonalization,
    },
    {
      id: "marketing",
      locked: false,
      title: t("marketing.title"),
      body: t("marketing.body"),
      details: t("marketing.details"),
      checked: marketing,
      onChange: setMarketing,
    },
  ] as const;

  return (
    <div className="fixed inset-0 z-[100] flex items-end justify-center p-0 sm:items-center sm:p-4">
      <button
        type="button"
        className="absolute inset-0 bg-[var(--overlay)]"
        aria-label={t("close")}
        onClick={onClose}
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
        onKeyDown={handlePanelKeyDown}
        className="relative z-[101] max-h-[min(92vh,40rem)] w-full max-w-xl overflow-y-auto rounded-t-[var(--radius-lg)] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-5 shadow-[0_24px_64px_var(--shadow)] sm:rounded-[var(--radius-lg)] sm:p-6"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2
              id={titleId}
              className="font-[family-name:var(--font-display)] text-[length:var(--text-h3)] font-semibold tracking-[-0.02em]"
            >
              {t("title")}
            </h2>
            <p
              id={descriptionId}
              className="mt-2 text-[length:var(--text-small)] text-[var(--text-secondary)]"
            >
              {t("description")}
            </p>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            className="btn btn-secondary min-h-0 px-3 py-2"
            onClick={onClose}
          >
            {t("close")}
          </button>
        </div>

        <p className="mt-4 rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--bg-soft)] px-3 py-2 text-[length:var(--text-caption)] text-[var(--text-muted)]">
          {t("storageNote")} · {t("lastUpdated", { date: CONSENT_VERSION })}
        </p>

        <ul className="mt-6 space-y-4">
          {categories.map((category) => (
            <li
              key={category.id}
              className="border-b border-[var(--border-subtle)] pb-4 last:border-b-0"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  {category.locked ? (
                    <p className="font-semibold text-[var(--text)]">{category.title}</p>
                  ) : (
                    <label
                      htmlFor={`${dialogId}-${category.id}`}
                      className="font-semibold text-[var(--text)]"
                    >
                      {category.title}
                    </label>
                  )}
                  <p className="mt-1 text-[length:var(--text-small)] text-[var(--text-secondary)]">
                    {category.body}
                  </p>
                  <button
                    type="button"
                    className="mt-2 text-[length:var(--text-caption)] font-medium text-[var(--accent)] underline-offset-2 hover:underline"
                    aria-expanded={expanded === category.id}
                    onClick={() =>
                      setExpanded((current) =>
                        current === category.id ? null : category.id,
                      )
                    }
                  >
                    {expanded === category.id ? t("hideDetails") : t("showDetails")}
                  </button>
                  {expanded === category.id ? (
                    <p className="mt-2 text-[length:var(--text-caption)] text-[var(--text-muted)]">
                      {category.details}
                    </p>
                  ) : null}
                </div>
                {category.locked ? (
                  <span className="shrink-0 text-[length:var(--text-caption)] font-semibold uppercase tracking-[0.08em] text-[var(--text-muted)]">
                    {t("alwaysOn")}
                  </span>
                ) : (
                  <input
                    id={`${dialogId}-${category.id}`}
                    type="checkbox"
                    className="mt-1 h-4 w-4 accent-[var(--accent)]"
                    checked={category.checked}
                    onChange={(event) => category.onChange(event.target.checked)}
                  />
                )}
              </div>
            </li>
          ))}
        </ul>

        <p className="mt-4 text-[length:var(--text-caption)] text-[var(--text-muted)]">
          <Link href="/cookie-policy" className="underline underline-offset-2">
            {t("cookiePolicy")}
          </Link>
          {" · "}
          <Link href="/privacy" className="underline underline-offset-2">
            {t("privacyPolicy")}
          </Link>
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            className="btn btn-primary"
            onClick={() =>
              save({ analytics: true, personalization: true, marketing: true })
            }
          >
            {t("acceptAll")}
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() =>
              save({ analytics: false, personalization: false, marketing: false })
            }
          >
            {t("rejectNonEssential")}
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => save({ analytics, personalization, marketing })}
          >
            {t("save")}
          </button>
          <button type="button" className="btn btn-secondary" onClick={onClose}>
            {t("cancel")}
          </button>
        </div>
      </div>
    </div>
  );
}

type CookiePreferencesTriggerProps = {
  className?: string;
  variant?: "link" | "button";
  label?: "trigger" | "manage";
};

export function CookiePreferencesTrigger({
  className,
  variant = "link",
  label = "trigger",
}: CookiePreferencesTriggerProps) {
  const t = useTranslations("cookies.preferences");

  return (
    <button
      type="button"
      className={cn(
        variant === "button" ? "btn btn-secondary" : "",
        variant === "link"
          ? "text-[length:var(--text-caption)] text-[var(--text-muted)] transition-colors hover:text-[var(--text-secondary)]"
          : "",
        className,
      )}
      onClick={() => {
        window.dispatchEvent(new CustomEvent(COOKIE_PREFERENCES_OPEN_EVENT));
      }}
    >
      {t(label)}
    </button>
  );
}

export { COOKIE_PREFERENCES_OPEN_EVENT };
