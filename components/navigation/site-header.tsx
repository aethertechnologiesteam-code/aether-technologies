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
import { AetherLogo } from "@/components/brand/aether-logo";
import { LocaleSwitcher } from "@/components/locale/locale-switcher";
import {
  SearchOverlay,
  useSearchOverlay,
} from "@/components/search/search-overlay";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import {
  isMegaMenuGroup,
  primaryNav,
  type MegaMenuGroup,
  type PrimaryNavItem,
} from "@/data/navigation";
import { Link } from "@/lib/i18n/navigation";
import { cn } from "@/lib/utilities/cn";

function navKey(dotted: string) {
  return dotted.startsWith("nav.") ? dotted.slice(4) : dotted;
}

function columnKey(dotted: string) {
  return navKey(dotted);
}

export function SiteHeader() {
  const tNav = useTranslations("nav");
  const tCommon = useTranslations("common");
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const { open: searchOpen, openSearch, closeSearch } = useSearchOverlay();
  const mobileSheetId = useId();
  const mobileCloseRef = useRef<HTMLButtonElement>(null);
  const mobileOpenRef = useRef<HTMLButtonElement>(null);
  const mobilePanelRef = useRef<HTMLDivElement>(null);
  const menuButtonRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 12);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    mobileCloseRef.current?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMobileOpen(false);
        setMobileExpanded(null);
        requestAnimationFrame(() => mobileOpenRef.current?.focus());
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  useEffect(() => {
    if (!mobileOpen || !mobilePanelRef.current) return;

    const panel = mobilePanelRef.current;

    function trapFocus(event: KeyboardEvent) {
      if (event.key !== "Tab") return;
      const focusable = panel.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])',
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

    panel.addEventListener("keydown", trapFocus);
    return () => panel.removeEventListener("keydown", trapFocus);
  }, [mobileOpen]);

  useEffect(() => {
    if (!openMenu) return;
    const menuId = openMenu;

    function onPointerDown(event: MouseEvent) {
      const target = event.target as Node;
      const button = menuButtonRefs.current[menuId];
      const panel = document.getElementById(`mega-${menuId}`);
      if (button?.contains(target) || panel?.contains(target)) return;
      setOpenMenu(null);
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpenMenu(null);
        menuButtonRefs.current[menuId]?.focus();
      }
    }

    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [openMenu]);

  const toggleMenu = useCallback((id: string) => {
    setOpenMenu((current) => (current === id ? null : id));
  }, []);

  function onMenuKeyDown(
    event: ReactKeyboardEvent<HTMLButtonElement>,
    group: MegaMenuGroup,
  ) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setOpenMenu(group.id);
      requestAnimationFrame(() => {
        document
          .querySelector<HTMLElement>(`#mega-${group.id} a`)
          ?.focus();
      });
    }
    if (event.key === "Escape") {
      setOpenMenu(null);
    }
  }

  function closeMobile() {
    setMobileOpen(false);
    setMobileExpanded(null);
    requestAnimationFrame(() => mobileOpenRef.current?.focus());
  }

  function megaGridClass(columnCount: number) {
    if (columnCount >= 6) {
      return "grid-cols-2 sm:grid-cols-3 xl:grid-cols-6";
    }
    if (columnCount >= 4) {
      return "grid-cols-2 lg:grid-cols-4";
    }
    return "grid-cols-1 sm:grid-cols-2";
  }

  function renderMegaPanel(group: MegaMenuGroup, expanded: boolean) {
    if (!expanded) return null;

    return (
      <div
        id={`mega-${group.id}`}
        role="region"
        aria-label={tNav(navKey(group.labelKey))}
        className={cn(
          "mega-panel mega-panel-center absolute top-[calc(100%+0.45rem)] z-50 w-[min(42rem,calc(100vw-2rem))] rounded-[var(--radius-md)] p-4 sm:p-5",
        )}
      >
        <div
          className={cn(
            "grid gap-x-5 gap-y-5",
            megaGridClass(group.columns.length),
          )}
        >
          {group.columns.map((column) => (
            <div key={column.titleKey} className="min-w-0">
              <p className="mega-column-title">
                {tNav(columnKey(column.titleKey))}
              </p>
              <ul className="space-y-0.5">
                {column.items.map((item) => (
                  <li key={`${column.titleKey}-${item.href}`}>
                    <Link
                      href={item.href}
                      className="group/item block rounded-[var(--radius-sm)] px-1.5 py-1.5 transition-colors hover:bg-[var(--bg-soft)]"
                      onClick={() => setOpenMenu(null)}
                    >
                      <span className="block text-[length:var(--text-small)] font-semibold leading-snug text-[var(--text)] transition-colors group-hover/item:text-[var(--accent)]">
                        {tNav(navKey(item.labelKey))}
                      </span>
                      {item.descriptionKey ? (
                        <span className="mt-0.5 block text-[length:var(--text-caption)] leading-snug text-[var(--text-muted)]">
                          {tNav(navKey(item.descriptionKey))}
                        </span>
                      ) : null}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-40 transition-[background,border-color] duration-[var(--motion-standard)] ease-[var(--ease-standard)]",
          scrolled
            ? "border-b border-[var(--border-subtle)] bg-[var(--background-primary)]"
            : "border-b border-transparent bg-[var(--background-primary)]",
        )}
      >
        <Container className="relative flex h-[var(--header-h)] items-center gap-3">
          <AetherLogo priority showWordmark className="shrink-0" />

          <nav
            aria-label={tNav("mainNavigation")}
            className="hidden min-w-0 flex-1 items-center justify-center gap-0.5 xl:flex xl:gap-1"
          >
            {primaryNav.map((item) => {
              if (!isMegaMenuGroup(item)) {
                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    className="rounded-[var(--radius-md)] px-3 py-2 text-[length:var(--text-nav)] font-medium tracking-[-0.01em] text-[var(--text-secondary)] transition-colors hover:text-[var(--text)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)] xl:px-3.5"
                    onClick={() => setOpenMenu(null)}
                  >
                    {tNav(navKey(item.labelKey))}
                  </Link>
                );
              }

              const expanded = openMenu === item.id;
              return (
                <div key={item.id} className="relative">
                  <button
                    ref={(node) => {
                      menuButtonRefs.current[item.id] = node;
                    }}
                    type="button"
                    className={cn(
                      "rounded-[var(--radius-md)] px-3 py-2 text-[length:var(--text-nav)] font-medium tracking-[-0.01em] text-[var(--text-secondary)] transition-colors hover:text-[var(--text)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)] xl:px-3.5",
                      expanded && "text-[var(--text)]",
                    )}
                    aria-expanded={expanded}
                    aria-haspopup="true"
                    aria-controls={`mega-${item.id}`}
                    onClick={() => toggleMenu(item.id)}
                    onKeyDown={(event) => onMenuKeyDown(event, item)}
                  >
                    {tNav(navKey(item.labelKey))}
                  </button>
                </div>
              );
            })}
          </nav>

          {/* Mega panels anchored to header container so RTL/LTR centering stays stable */}
          {primaryNav.map((item) =>
            isMegaMenuGroup(item) && openMenu === item.id ? (
              <div key={`panel-${item.id}`} className="contents">
                {renderMegaPanel(item, true)}
              </div>
            ) : null,
          )}

          <div className="ms-auto hidden items-center gap-1 xl:flex">
            <button
              type="button"
              className="btn-icon"
              aria-label={tNav("search")}
              onClick={openSearch}
            >
              <svg
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <circle
                  cx="11"
                  cy="11"
                  r="6.5"
                  stroke="currentColor"
                  strokeWidth="1.75"
                />
                <path
                  d="M16 16l4.5 4.5"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                />
              </svg>
            </button>
            <LocaleSwitcher />
            <ThemeToggle />
            <ButtonLink
              href="/contact"
              variant="ghost"
              className="site-header-cta ms-1 text-[var(--text-secondary)] hover:text-[var(--text)]"
            >
              {tNav("contactCta")}
            </ButtonLink>
          </div>

          <div className="ms-auto flex items-center gap-2 xl:hidden">
            <button
              type="button"
              className="inline-flex h-10 min-w-10 items-center justify-center rounded-[var(--radius-md)] border border-[var(--border)]"
              aria-label={tNav("search")}
              onClick={openSearch}
            >
              <svg
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <circle
                  cx="11"
                  cy="11"
                  r="6.5"
                  stroke="currentColor"
                  strokeWidth="1.75"
                />
                <path
                  d="M16 16l4.5 4.5"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                />
              </svg>
            </button>
            <button
              ref={mobileOpenRef}
              type="button"
              className="inline-flex h-10 min-w-10 items-center justify-center rounded-[var(--radius-md)] border border-[var(--border)]"
              aria-expanded={mobileOpen}
              aria-controls={mobileSheetId}
              aria-label={tNav("openMenu")}
              onClick={() => setMobileOpen(true)}
            >
              <span className="sr-only">{tNav("openMenu")}</span>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M4 7h16M4 12h16M4 17h16"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>
        </Container>

        {mobileOpen ? (
          <div
            className="fixed inset-0 z-50 xl:hidden"
            role="dialog"
            aria-modal="true"
            aria-label={tNav("mainNavigation")}
          >
            <button
              type="button"
              className="absolute inset-0 bg-[var(--overlay)]"
              aria-label={tNav("closeMenu")}
              onClick={closeMobile}
            />
            <div
              ref={mobilePanelRef}
              id={mobileSheetId}
              className="absolute inset-block-0 inset-inline-end-0 flex w-full max-w-[28rem] flex-col border-s border-[var(--border-strong)] bg-[var(--bg)] shadow-[0_0_48px_var(--shadow)]"
            >
              <div className="flex h-[var(--header-h)] items-center gap-3 border-b border-[var(--border)] px-4">
                <AetherLogo className="me-auto min-w-0" showWordmark />
                <button
                  ref={mobileCloseRef}
                  type="button"
                  className="inline-flex h-10 min-w-10 items-center justify-center rounded-[var(--radius-md)] border border-[var(--border)]"
                  aria-label={tNav("closeMenu")}
                  onClick={closeMobile}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path
                      d="M6 6l12 12M18 6L6 18"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                    />
                  </svg>
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-4 py-5">
                <div
                  className="mb-5 flex flex-wrap items-center gap-2"
                  role="group"
                  aria-label={`${tCommon("theme")}, ${tCommon("language")}`}
                >
                  <LocaleSwitcher />
                  <ThemeToggle />
                  <ButtonLink
                    href="/contact"
                    variant="secondary"
                    className="min-h-10"
                    onClick={closeMobile}
                  >
                    {tNav("contactCta")}
                  </ButtonLink>
                </div>

                <div className="space-y-2">
                  {primaryNav.map((item: PrimaryNavItem) => {
                    if (!isMegaMenuGroup(item)) {
                      return (
                        <Link
                          key={item.id}
                          href={item.href}
                          className="block overflow-hidden rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--bg-elevated)] px-4 py-3.5 text-start text-[1.05rem] font-semibold text-[var(--text)]"
                          onClick={closeMobile}
                        >
                          {tNav(navKey(item.labelKey))}
                        </Link>
                      );
                    }

                    const expanded = mobileExpanded === item.id;
                    return (
                      <div
                        key={item.id}
                        className="overflow-hidden rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--bg-elevated)]"
                      >
                        <button
                          type="button"
                          className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-start text-[1.05rem] font-semibold text-[var(--text)]"
                          aria-expanded={expanded}
                          aria-controls={`mobile-section-${item.id}`}
                          onClick={() =>
                            setMobileExpanded((current) =>
                              current === item.id ? null : item.id,
                            )
                          }
                        >
                          <span>{tNav(navKey(item.labelKey))}</span>
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            aria-hidden="true"
                            className={cn(
                              "shrink-0 text-[var(--text-muted)] transition-transform duration-[var(--motion-fast)]",
                              expanded && "rotate-180",
                            )}
                          >
                            <path
                              d="M6 9l6 6 6-6"
                              stroke="currentColor"
                              strokeWidth="1.75"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </button>

                        {expanded ? (
                          <div
                            id={`mobile-section-${item.id}`}
                            className="border-t border-[var(--border)] bg-[var(--bg)] px-3 pb-3 pt-2"
                          >
                            {item.columns.map((column) => (
                              <div key={column.titleKey} className="mb-3 last:mb-0">
                                <p className="mega-column-title mb-1 px-2">
                                  {tNav(columnKey(column.titleKey))}
                                </p>
                                <ul className="space-y-0.5">
                                  {column.items.map((link) => (
                                    <li key={`${column.titleKey}-${link.href}`}>
                                      <Link
                                        href={link.href}
                                        className="block rounded-[var(--radius-md)] px-2 py-2.5 text-[length:var(--text-small)] font-semibold text-[var(--text)]"
                                        onClick={closeMobile}
                                      >
                                        {tNav(navKey(link.labelKey))}
                                      </Link>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            ))}
                          </div>
                        ) : null}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        ) : null}
      </header>

      <SearchOverlay open={searchOpen} onClose={closeSearch} />
    </>
  );
}
