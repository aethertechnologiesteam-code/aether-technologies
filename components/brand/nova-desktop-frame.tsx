"use client";

import { useTheme } from "next-themes";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { useEffect, useState } from "react";
import {
  resolveNovaSceneSrc,
  type NovaScene,
} from "@/lib/assets/registry";
import { ImageLightbox } from "@/components/ui/image-lightbox";
import { StatusPill } from "@/components/ui/status-pill";
import { cn } from "@/lib/utilities/cn";

type NovaDesktopFrameProps = {
  className?: string;
  /** Product chapter still — never reuse hero across chapters */
  scene?: NovaScene;
  size?: "default" | "hero";
  priority?: boolean;
  caption?: string;
};

/**
 * Nova product still frame with scene-mapped assets and lightbox.
 */
export function NovaDesktopFrame({
  className,
  scene = "hero",
  size = "default",
  priority = false,
  caption,
}: NovaDesktopFrameProps) {
  const t = useTranslations("common");
  const tNova = useTranslations("novaPage.uiPreview");
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [open, setOpen] = useState(false);
  const [failed, setFailed] = useState(false);
  const hero = size === "hero";

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    setFailed(false);
  }, [scene, resolvedTheme]);

  const isDark = mounted && resolvedTheme === "dark";
  const theme = isDark ? "dark" : "light";
  const resolved = resolveNovaSceneSrc(scene, theme);
  const displaySrc = failed ? resolved.fallback : resolved.preview;
  const lightboxSrc = failed ? resolved.fallback : resolved.full;
  const label = caption ?? tNova("label");

  return (
    <figure className={cn("relative isolate", className)}>
      <button
        type="button"
        className={cn(
          "group device-frame device-frame--nova relative z-[1] block w-full overflow-hidden rounded-[var(--radius-lg)] border text-start transition-[border-color,box-shadow] duration-[var(--motion-standard)] ease-[var(--ease-standard)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--focus-ring)]",
          hero
            ? "border-[color:var(--hero-frame-border)] bg-[var(--hero-frame-bg)] shadow-[var(--hero-frame-shadow)] hover:border-[color-mix(in_oklab,var(--accent)_40%,var(--hero-frame-border))]"
            : "border-[var(--border-subtle)] bg-[var(--bg-elevated)] shadow-[0_18px_44px_var(--shadow)] hover:border-[color-mix(in_oklab,var(--accent)_30%,var(--border-subtle))]",
        )}
        onClick={() => setOpen(true)}
        aria-label={`${label} — ${t("enlargeImage")}`}
      >
        <span className="relative block w-full aspect-[16/9]">
          <span
            className={cn(
              "absolute inset-0",
              hero ? "p-1.5 sm:p-2" : "p-1.5 sm:p-2",
            )}
          >
            <span className="relative block h-full w-full overflow-hidden rounded-[calc(var(--radius-lg)-4px)] bg-[var(--bg-soft)]">
              <Image
                key={displaySrc}
                src={displaySrc}
                alt={label}
                fill
                sizes={
                  hero
                    ? "(max-width: 768px) 94vw, (max-width: 1200px) 58vw, 780px"
                    : "(max-width: 768px) 92vw, (max-width: 1200px) 48vw, 640px"
                }
                priority={priority}
                quality={95}
                onError={() => setFailed(true)}
                className="object-contain object-center"
                style={{ opacity: 1 }}
              />
            </span>
          </span>
        </span>

        <span
          className={cn(
            "pointer-events-none absolute z-[2] inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] border px-2.5 py-1 text-[length:var(--text-caption)] font-medium opacity-95 transition-opacity group-hover:opacity-100",
            hero
              ? "inset-inline-end-3 bottom-3 border-[color:var(--hero-pill-border)] bg-[color-mix(in_oklab,var(--hero-frame-bg)_92%,transparent)] text-[var(--hero-fg-secondary)]"
              : "inset-inline-end-3 bottom-3 border-[var(--border-subtle)] bg-[color-mix(in_oklab,var(--bg-elevated)_94%,transparent)] text-[var(--text-secondary)]",
          )}
        >
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M9 4H4v5M15 4h5v5M9 20H4v-5M15 20h5v-5"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          {t("enlargeImage")}
        </span>
      </button>

      <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-3">
        <StatusPill
          className={
            hero
              ? "border-[color:var(--hero-pill-border)] bg-[var(--hero-pill-bg)] text-[var(--hero-fg-secondary)]"
              : undefined
          }
        >
          {label}
        </StatusPill>
        <span
          className={cn(
            "text-[length:var(--text-caption)]",
            hero ? "text-[var(--hero-fg-muted)]" : "text-[var(--text-muted)]",
          )}
        >
          Nova AI OS
        </span>
      </figcaption>

      <ImageLightbox
        open={open}
        onClose={() => setOpen(false)}
        src={lightboxSrc}
        alt={label}
        width={1024}
        height={576}
      />
    </figure>
  );
}
