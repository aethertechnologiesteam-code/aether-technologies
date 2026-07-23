"use client";

import { useLocale, useTranslations } from "next-intl";
import { brandAssets } from "@/lib/assets/registry";
import { Link } from "@/lib/i18n/navigation";
import { cn } from "@/lib/utilities/cn";
import { ThemeImage } from "./theme-image";

type AetherLogoProps = {
  className?: string;
  showWordmark?: boolean;
  compact?: boolean;
  priority?: boolean;
};

/**
 * Theme-aware Aether logo.
 * Uses official on-light / on-dark assets — never CSS filters or recoloring.
 */
export function AetherLogo({
  className,
  showWordmark = true,
  compact = false,
  priority = false,
}: AetherLogoProps) {
  const locale = useLocale();
  const t = useTranslations("brand");
  const alt = t("logoAlt");

  return (
    <Link
      href="/"
      locale={locale}
      className={cn(
        "group inline-flex items-center gap-3 text-[var(--text)] no-underline sm:gap-3.5",
        className,
      )}
      aria-label={alt}
    >
      <span
        className={cn(
          "relative block shrink-0",
          compact ? "h-8 w-8" : "h-9 w-9 sm:h-10 sm:w-10",
        )}
      >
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
        <span className="font-[family-name:var(--font-display)] text-[0.68rem] font-bold leading-[1.12] tracking-[0.14em] text-[var(--text)] sm:text-[0.72rem]">
          <bdi dir="ltr" className="grid gap-px">
            <span>AETHER</span>
            {!compact ? <span>TECHNOLOGIES</span> : null}
          </bdi>
        </span>
      ) : (
        <span className="sr-only">{alt}</span>
      )}
    </Link>
  );
}
