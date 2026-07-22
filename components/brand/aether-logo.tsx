"use client";

import { useLocale, useTranslations } from "next-intl";
import { brandAssets } from "@/lib/assets/registry";
import { Link } from "@/lib/i18n/navigation";
import { cn } from "@/lib/utilities/cn";
import { ThemeImage } from "./theme-image";

type AetherLogoProps = {
  className?: string;
  /** HTML wordmark beside the symbol (default). Ignored when variant is lockup. */
  showWordmark?: boolean;
  compact?: boolean;
  priority?: boolean;
  /** mark = symbol (+ optional live wordmark). lockup = official stacked lockup art. */
  variant?: "mark" | "lockup";
};

export function AetherLogo({
  className,
  showWordmark = true,
  compact = false,
  priority = false,
  variant = "mark",
}: AetherLogoProps) {
  const locale = useLocale();
  const t = useTranslations("brand");
  const alt = t("logoAlt");

  if (variant === "lockup") {
    return (
      <Link
        href="/"
        locale={locale}
        className={cn("group inline-flex items-center no-underline", className)}
        aria-label={alt}
      >
        <span className="relative block h-[4.5rem] w-[7.5rem] sm:h-[5.25rem] sm:w-[8.75rem]">
          <ThemeImage
            lightSrc={brandAssets.aether.lockup.light}
            darkSrc={brandAssets.aether.lockup.dark}
            alt=""
            fill
            sizes="(max-width: 640px) 120px, 140px"
            priority={priority}
            className="object-contain object-center"
          />
        </span>
        <span className="sr-only">{alt}</span>
      </Link>
    );
  }

  return (
    <Link
      href="/"
      locale={locale}
      className={cn(
        "group inline-flex items-center gap-2.5 text-[var(--text)] no-underline sm:gap-3",
        className,
      )}
      aria-label={alt}
    >
      <span className="relative block h-9 w-9 shrink-0 sm:h-10 sm:w-10">
        <ThemeImage
          lightSrc={brandAssets.aether.symbol.light}
          darkSrc={brandAssets.aether.symbol.dark}
          alt=""
          fill
          sizes="40px"
          priority={priority}
          className="object-contain object-center"
        />
      </span>
      {showWordmark ? (
        <span
          className={cn(
            "font-[family-name:var(--font-display)] font-semibold tracking-[0.03em] text-[var(--text)]",
            compact
              ? "text-[0.88rem] sm:text-[0.95rem]"
              : "max-w-[11rem] text-[0.88rem] leading-tight sm:max-w-none sm:text-[1.02rem] sm:tracking-[0.04em]",
          )}
        >
          {compact ? "AETHER" : "Aether Technologies"}
        </span>
      ) : (
        <span className="sr-only">{alt}</span>
      )}
    </Link>
  );
}
