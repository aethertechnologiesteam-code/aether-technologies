"use client";

import { useLocale, useTranslations } from "next-intl";
import { useEffect, useId, useRef, useState, useTransition } from "react";
import {
  isLocale,
  localeNames,
  locales,
  type Locale,
} from "@/lib/i18n/config";
import { usePathname, useRouter } from "@/lib/i18n/navigation";
import { cn } from "@/lib/utilities/cn";

const LOCALE_STORAGE_KEY = "aether-locale";
const LOCALE_COOKIE = "NEXT_LOCALE";

function persistLocale(next: Locale) {
  try {
    localStorage.setItem(LOCALE_STORAGE_KEY, next);
  } catch {
    /* ignore quota / private mode */
  }

  const maxAge = 60 * 60 * 24 * 365;
  document.cookie = `${LOCALE_COOKIE}=${encodeURIComponent(next)}; Path=/; Max-Age=${maxAge}; SameSite=Lax`;
}

type LocaleSwitcherProps = {
  className?: string;
};

export function LocaleSwitcher({ className }: LocaleSwitcherProps) {
  const t = useTranslations("common");
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const listboxId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [pending, startTransition] = useTransition();

  useEffect(() => {
    if (!open) return;

    function onPointerDown(event: MouseEvent) {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
      }
    }

    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  // If a stale cookie/localStorage points at a retired locale, recover to default.
  useEffect(() => {
    if (isLocale(locale)) return;
    persistLocale("en");
    const query =
      typeof window !== "undefined" ? window.location.search : "";
    startTransition(() => {
      router.replace(`${pathname}${query}`, { locale: "en" });
    });
  }, [locale, pathname, router]);

  function selectLocale(next: Locale) {
    if (next === locale) {
      setOpen(false);
      return;
    }

    persistLocale(next);
    setOpen(false);

    const query =
      typeof window !== "undefined" ? window.location.search : "";
    const href = `${pathname}${query}`;

    startTransition(() => {
      router.replace(href, { locale: next });
    });
  }

  const current = isLocale(locale) ? locale : "en";

  return (
    <div ref={rootRef} className={cn("relative", className)}>
      <button
        type="button"
        className="inline-flex h-10 min-w-10 items-center justify-center gap-2 rounded-[var(--radius-md)] border border-transparent px-2.5 text-[length:var(--text-small)] font-semibold uppercase tracking-[0.06em] text-[var(--text-secondary)] transition-[background,border-color,color] duration-[var(--motion-fast)] ease-[var(--ease-standard)] hover:border-[var(--border)] hover:bg-[var(--bg-soft)] hover:text-[var(--text)]"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listboxId}
        aria-label={t("language")}
        aria-busy={pending || undefined}
        onClick={() => setOpen((value) => !value)}
      >
        <span aria-hidden="true" className="uppercase tracking-[0.08em]">
          {current}
        </span>
      </button>

      {open ? (
        <ul
          id={listboxId}
          role="listbox"
          aria-label={t("language")}
          className="absolute inset-inline-end-0 z-50 mt-2 min-w-[12.5rem] overflow-hidden rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--bg-elevated)] py-1 shadow-[0_18px_40px_var(--shadow)]"
        >
          {locales.map((code) => {
            const selected = code === current;
            return (
              <li key={code} role="option" aria-selected={selected}>
                <button
                  type="button"
                  className={cn(
                    "flex w-full items-center justify-between gap-3 px-3 py-2.5 text-start text-[length:var(--text-small)] transition-colors duration-[var(--motion-fast)] hover:bg-[var(--bg-soft)]",
                    selected && "bg-[var(--bg-soft)] font-semibold",
                  )}
                  onClick={() => selectLocale(code)}
                >
                  <span>{localeNames[code]}</span>
                  <span className="uppercase tracking-[0.08em] text-[var(--text-muted)]">
                    {code}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
}
