"use client";

import { useTranslations } from "next-intl";
import { useEffect, useId, useRef, useState } from "react";
import { academyNavItems } from "@/data/academy";
import { Link, usePathname } from "@/lib/i18n/navigation";
import { cn } from "@/lib/utilities/cn";

export function AcademyContextHeader() {
  const t = useTranslations("academy.chrome");
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (!open) return;
    firstLinkRef.current?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        requestAnimationFrame(() => toggleRef.current?.focus());
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  function closeMenu() {
    setOpen(false);
  }

  return (
    <div className="sticky top-[var(--header-h)] z-30 border-b border-[var(--border-subtle)] bg-[var(--surface-academy)]">
      <div className="container-wide">
        <div className="flex min-h-[var(--academy-header-h)] items-center gap-4 lg:gap-6">
          <Link
            href="/academy"
            className="flex min-w-0 shrink-0 items-center gap-2.5 py-2"
            aria-label={t("academyHome")}
          >
            <span
              aria-hidden="true"
              className="h-6 w-0.5 bg-[var(--accent-primary)]"
            />
            <span className="min-w-0">
              <span className="block truncate font-[family-name:var(--font-display)] text-[length:var(--text-small)] font-semibold tracking-[-0.01em] sm:text-[length:var(--text-h4)]">
                {t("name")}
              </span>
              <span className="hidden truncate text-[length:var(--text-caption)] text-[var(--text-muted)] sm:block">
                {t("division")}
              </span>
            </span>
          </Link>

          <nav
            className="ms-auto hidden min-w-0 xl:block"
            aria-label={t("navigationLabel")}
          >
            <ul className="flex items-center gap-0.5">
              {academyNavItems.map((item) => {
                const active =
                  pathname === item.href ||
                  pathname.startsWith(`${item.href}/`);
                return (
                  <li key={item.id}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "inline-flex min-h-10 items-center border-b-2 px-2.5 text-[length:var(--text-caption)] font-semibold tracking-[-0.01em] transition-colors xl:px-3 xl:text-[length:var(--text-small)]",
                        active
                          ? "border-[var(--accent-primary)] text-[var(--text-primary)]"
                          : "border-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)]",
                      )}
                    >
                      {t(`nav.${item.id}`)}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <Link
            href="/"
            className="hidden min-h-10 shrink-0 items-center whitespace-nowrap text-[length:var(--text-caption)] font-semibold text-[var(--text-secondary)] underline-offset-4 hover:text-[var(--text-primary)] hover:underline xl:inline-flex"
          >
            {t("corporateSite")}
          </Link>

          <button
            ref={toggleRef}
            type="button"
            className="ms-auto inline-flex h-10 min-w-10 items-center justify-center rounded-[var(--radius-md)] border border-[var(--border-subtle)] text-[var(--text-secondary)] xl:hidden"
            aria-expanded={open}
            aria-controls={menuId}
            aria-label={open ? t("closeMenu") : t("openMenu")}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M6 6l12 12M18 6L6 18"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                />
              </svg>
            ) : (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M4 7h16M4 12h16M4 17h16"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                />
              </svg>
            )}
          </button>
        </div>

        {open ? (
          <nav
            id={menuId}
            className="border-t border-[var(--border-subtle)] py-4 xl:hidden"
            aria-label={t("navigationLabel")}
          >
            <ul className="grid sm:grid-cols-2">
              {academyNavItems.map((item, index) => {
                const active =
                  pathname === item.href ||
                  pathname.startsWith(`${item.href}/`);
                return (
                  <li key={item.id}>
                    <Link
                      ref={index === 0 ? firstLinkRef : undefined}
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "flex min-h-12 items-center border-s-2 px-4 text-[length:var(--text-small)] font-semibold",
                        active
                          ? "border-[var(--accent-primary)] bg-[var(--background-secondary)] text-[var(--text-primary)]"
                          : "border-transparent text-[var(--text-secondary)]",
                      )}
                      onClick={closeMenu}
                    >
                      {t(`nav.${item.id}`)}
                    </Link>
                  </li>
                );
              })}
              <li className="sm:col-span-2">
                <Link
                  href="/"
                  className="flex min-h-12 items-center border-s-2 border-transparent px-4 text-[length:var(--text-small)] font-semibold text-[var(--text-secondary)]"
                  onClick={closeMenu}
                >
                  {t("corporateSite")}
                </Link>
              </li>
            </ul>
          </nav>
        ) : null}
      </div>
    </div>
  );
}
