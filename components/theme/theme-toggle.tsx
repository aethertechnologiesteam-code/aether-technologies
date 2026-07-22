"use client";

import { useTranslations } from "next-intl";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utilities/cn";

const THEME_CYCLE = ["light", "dark", "system"] as const;
type ThemeValue = (typeof THEME_CYCLE)[number];

function cycleTheme(current: string | undefined): ThemeValue {
  const index = THEME_CYCLE.indexOf((current as ThemeValue) ?? "system");
  return THEME_CYCLE[(index + 1) % THEME_CYCLE.length];
}

type ThemeToggleProps = {
  className?: string;
};

export function ThemeToggle({ className }: ThemeToggleProps) {
  const t = useTranslations("common");
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Keep SSR + first client paint identical. next-themes can already know
  // the stored theme on the client before mount flips true.
  const active: ThemeValue = mounted
    ? ((theme as ThemeValue | undefined) ?? "system")
    : "system";

  const label =
    active === "light"
      ? t("light")
      : active === "dark"
        ? t("dark")
        : t("system");

  const ariaLabel = `${t("theme")}: ${label}`;

  return (
    <button
      type="button"
      className={cn("btn-icon", className)}
      aria-label={ariaLabel}
      title={ariaLabel}
      onClick={() => setTheme(cycleTheme(theme))}
      disabled={!mounted}
      suppressHydrationWarning
    >
      <span className="sr-only">{ariaLabel}</span>
      <ThemeIcon
        mode={active}
        resolved={mounted ? resolvedTheme : undefined}
      />
    </button>
  );
}

function ThemeIcon({
  mode,
  resolved,
}: {
  mode: ThemeValue;
  resolved: string | undefined;
}) {
  if (mode === "system") {
    return (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
      >
        <rect
          x="3"
          y="4"
          width="18"
          height="12"
          rx="2"
          stroke="currentColor"
          strokeWidth="1.75"
        />
        <path
          d="M8 20h8"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
        <path
          d={resolved === "dark" ? "M14 8.5h3.5v3.5" : "M9 8.5H7v3.5"}
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (mode === "dark") {
    return (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M21 14.5A8.5 8.5 0 1 1 9.5 3 7 7 0 0 0 21 14.5Z"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.75" />
      <path
        d="M12 2.5v2.25M12 19.25V21.5M4.93 4.93l1.6 1.6M17.47 17.47l1.6 1.6M2.5 12h2.25M19.25 12H21.5M4.93 19.07l1.6-1.6M17.47 6.53l1.6-1.6"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  );
}
