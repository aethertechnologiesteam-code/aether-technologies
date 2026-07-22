"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useTranslations } from "next-intl";
import {
  useCallback,
  useEffect,
  useId,
  useRef,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";

type ImageLightboxProps = {
  open: boolean;
  onClose: () => void;
  /** Original full-resolution asset path (never a compressed preview URL). */
  src: string;
  alt: string;
  width?: number;
  height?: number;
};

/**
 * Premium theme-aware lightbox — loads original public asset bytes.
 */
export function ImageLightbox({
  open,
  onClose,
  src,
  alt,
  width = 1024,
  height = 576,
}: ImageLightboxProps) {
  const t = useTranslations("common");
  const titleId = useId();
  const closeRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const previouslyFocused = useRef<HTMLElement | null>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    previouslyFocused.current = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      previouslyFocused.current?.focus?.();
    };
  }, [open, onClose]);

  const trapFocus = useCallback(
    (event: ReactKeyboardEvent<HTMLDivElement>) => {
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
    },
    [],
  );

  const duration = reduceMotion ? 0 : 0.26;

  return (
    <AnimatePresence>
      {open ? (
        <div
          key="image-lightbox"
          className="fixed inset-0 z-[120] flex items-center justify-center p-3 sm:p-6"
        >
          <motion.button
            type="button"
            className="absolute inset-0 bg-[color-mix(in_oklab,var(--bg)_18%,rgba(2,6,14,0.72))] dark:bg-[rgba(2,6,14,0.9)]"
            aria-label={t("close")}
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration }}
          />
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            onKeyDown={trapFocus}
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: 8 }}
            transition={{ duration, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-[121] flex max-h-[min(94vh,56rem)] w-full max-w-6xl flex-col overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border-strong)] bg-[var(--bg-elevated)] shadow-[0_40px_100px_var(--shadow)]"
          >
            <div className="flex items-center justify-between gap-3 border-b border-[var(--border-subtle)] px-4 py-3">
              <p
                id={titleId}
                className="truncate text-[length:var(--text-small)] font-medium text-[var(--text)]"
              >
                {alt}
              </p>
              <button
                ref={closeRef}
                type="button"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-sm)] text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-soft)] hover:text-[var(--text)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
                aria-label={t("close")}
                onClick={onClose}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M6 6l12 12M18 6L6 18"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
            </div>
            <div className="flex min-h-0 flex-1 items-center justify-center bg-[var(--bg-soft)] p-3 sm:p-5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={src}
                alt={alt}
                width={width}
                height={height}
                decoding="async"
                fetchPriority="high"
                draggable={false}
                className="lightbox-fullres max-h-[min(82vh,48rem)] w-auto max-w-full select-none object-contain object-center"
                style={{
                  imageRendering: "auto",
                  transform: "none",
                  filter: "none",
                }}
              />
            </div>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
