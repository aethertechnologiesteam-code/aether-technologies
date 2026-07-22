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
import { Link } from "@/lib/i18n/navigation";
import { cn } from "@/lib/utilities/cn";

export const SEARCH_OPEN_EVENT = "aether:open-search";

type SearchEntry = {
  href: string;
  labelKey: string;
  descriptionKey?: string;
};

type SearchCategory = {
  id: string;
  labelKey: string;
  items: SearchEntry[];
};

const searchIndex: SearchCategory[] = [
  {
    id: "products",
    labelKey: "search.categories.products",
    items: [
      { href: "/nova", labelKey: "search.items.novaOs" },
      { href: "/ai", labelKey: "search.items.aetherIntelligence" },
      { href: "/products", labelKey: "search.items.productCatalog" },
      { href: "/products#work", labelKey: "search.items.aetherWork" },
      { href: "/products#cloud", labelKey: "search.items.aetherCloud" },
    ],
  },
  {
    id: "docs",
    labelKey: "search.categories.docs",
    items: [
      { href: "/developers#documentation", labelKey: "search.items.documentation" },
      { href: "/developers#api-reference", labelKey: "search.items.apiReference" },
      { href: "/developers#design", labelKey: "search.items.designGuidelines" },
      { href: "/developers#samples", labelKey: "search.items.codeSamples" },
    ],
  },
  {
    id: "newsroom",
    labelKey: "search.categories.newsroom",
    items: [
      { href: "/newsroom", labelKey: "search.items.newsroomHome" },
      { href: "/newsroom#press", labelKey: "search.items.pressReleases" },
      { href: "/newsroom#media", labelKey: "search.items.mediaAssets" },
    ],
  },
  {
    id: "research",
    labelKey: "search.categories.research",
    items: [
      { href: "/research", labelKey: "search.items.researchHome" },
      {
        href: "/research#responsible-ai",
        labelKey: "search.items.responsibleAi",
      },
      { href: "/research#publications", labelKey: "search.items.publications" },
    ],
  },
  {
    id: "support",
    labelKey: "search.categories.support",
    items: [
      { href: "/support", labelKey: "search.items.supportHome" },
      { href: "/support#downloads", labelKey: "search.items.downloads" },
      { href: "/support#troubleshooting", labelKey: "search.items.troubleshooting" },
      { href: "/support#status", labelKey: "search.items.serviceStatus" },
    ],
  },
  {
    id: "company",
    labelKey: "search.categories.company",
    items: [
      { href: "/about", labelKey: "search.items.about" },
      { href: "/careers", labelKey: "search.items.careers" },
      { href: "/contact", labelKey: "search.items.contact" },
    ],
  },
];

type SearchOverlayProps = {
  open: boolean;
  onClose: () => void;
};

function messageKey(dotted: string, prefix: string) {
  return dotted.startsWith(`${prefix}.`) ? dotted.slice(prefix.length + 1) : dotted;
}

export function SearchOverlay({ open, onClose }: SearchOverlayProps) {
  const tSearch = useTranslations("search");
  const dialogId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const [query, setQuery] = useState("");

  const normalizedQuery = query.trim().toLowerCase();

  const filteredIndex = searchIndex
    .map((category) => ({
      ...category,
      items: category.items.filter((item) => {
        if (!normalizedQuery) return true;
        const label = tSearch(messageKey(item.labelKey, "search")).toLowerCase();
        const description = item.descriptionKey
          ? tSearch(messageKey(item.descriptionKey, "search")).toLowerCase()
          : "";
        return (
          label.includes(normalizedQuery) || description.includes(normalizedQuery)
        );
      }),
    }))
    .filter((category) => category.items.length > 0);

  const resetAndClose = useCallback(() => {
    setQuery("");
    onClose();
  }, [onClose]);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    inputRef.current?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        resetAndClose();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open, resetAndClose]);

  useEffect(() => {
    if (!open || !panelRef.current) return;

    const panel = panelRef.current;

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
  }, [open]);

  function onInputKeyDown(event: ReactKeyboardEvent<HTMLInputElement>) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      panelRef.current
        ?.querySelector<HTMLElement>('a[href], button:not([disabled])')
        ?.focus();
    }
  }

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-start justify-center px-4 pt-[calc(var(--header-h)+1.5rem)] sm:px-6"
      role="presentation"
    >
      <button
        type="button"
        className="absolute inset-0 bg-[var(--overlay)]"
        aria-label={tSearch("close")}
        onClick={resetAndClose}
      />

      <div
        ref={panelRef}
        id={dialogId}
        role="dialog"
        aria-modal="true"
        aria-label={tSearch("title")}
        className="relative z-10 w-full max-w-3xl overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--bg-elevated)] shadow-[0_24px_60px_var(--shadow)]"
      >
        <div className="border-b border-[var(--border)] px-4 py-3 sm:px-5">
          <label htmlFor={`${dialogId}-input`} className="sr-only">
            {tSearch("inputLabel")}
          </label>
          <div className="flex items-center gap-3">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              className="shrink-0 text-[var(--text-muted)]"
            >
              <circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="1.75" />
              <path
                d="M16 16l4.5 4.5"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
              />
            </svg>
            <input
              ref={inputRef}
              id={`${dialogId}-input`}
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              onKeyDown={onInputKeyDown}
              placeholder={tSearch("placeholder")}
              className="min-h-11 flex-1 bg-transparent text-[length:var(--text-body)] text-[var(--text)] outline-none placeholder:text-[var(--text-muted)]"
              autoComplete="off"
              spellCheck={false}
            />
            <button
              type="button"
              className="inline-flex h-9 min-w-9 items-center justify-center rounded-full border border-[var(--border)] text-[var(--text-small)] font-semibold text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-soft)] hover:text-[var(--text)]"
              aria-label={tSearch("close")}
              onClick={resetAndClose}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M6 6l12 12M18 6L6 18"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>
          <p className="mt-2 text-[length:var(--text-caption)] text-[var(--text-muted)]">
            {tSearch("hint")}
          </p>
        </div>

        <div className="max-h-[min(28rem,calc(100vh-var(--header-h)-8rem))] overflow-y-auto px-4 py-4 sm:px-5">
          {filteredIndex.length === 0 ? (
            <p className="py-8 text-center text-[length:var(--text-small)] text-[var(--text-muted)]">
              {tSearch("noResults")}
            </p>
          ) : (
            <div className="space-y-6">
              {filteredIndex.map((category) => (
                <section key={category.id} aria-labelledby={`${dialogId}-${category.id}`}>
                  <h2
                    id={`${dialogId}-${category.id}`}
                    className="eyebrow mb-2"
                  >
                    {tSearch(messageKey(category.labelKey, "search"))}
                  </h2>
                  <ul className="space-y-1">
                    {category.items.map((item) => (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          className={cn(
                            "block rounded-[var(--radius-md)] px-3 py-2.5 transition-colors hover:bg-[var(--bg-soft)]",
                          )}
                          onClick={resetAndClose}
                        >
                          <span className="block text-[length:var(--text-small)] font-semibold text-[var(--text)]">
                            {tSearch(messageKey(item.labelKey, "search"))}
                          </span>
                          {item.descriptionKey ? (
                            <span className="mt-0.5 block text-[length:var(--text-caption)] text-[var(--text-muted)]">
                              {tSearch(messageKey(item.descriptionKey, "search"))}
                            </span>
                          ) : null}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          )}
        </div>

        <div className="border-t border-[var(--border)] px-4 py-3 sm:px-5">
          <p className="text-[length:var(--text-caption)] text-[var(--text-muted)]">
            {tSearch("footerNote")}
          </p>
        </div>
      </div>
    </div>
  );
}

export function useSearchOverlay() {
  const [open, setOpen] = useState(false);

  const openSearch = useCallback(() => setOpen(true), []);
  const closeSearch = useCallback(() => setOpen(false), []);

  useEffect(() => {
    function onCustomOpen() {
      setOpen(true);
    }

    window.addEventListener(SEARCH_OPEN_EVENT, onCustomOpen);
    return () => window.removeEventListener(SEARCH_OPEN_EVENT, onCustomOpen);
  }, []);

  return { open, openSearch, closeSearch };
}
