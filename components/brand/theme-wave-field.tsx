"use client";

import type { CSSProperties } from "react";
import { brandAssets } from "@/lib/assets/registry";
import { cn } from "@/lib/utilities/cn";

type ThemeWaveFieldProps = {
  className?: string;
  position?: string;
  size?: string;
};

/**
 * Full-resolution wave field via CSS background-image.
 * Avoids Next/Image compression that softens the Aether wave environment.
 */
export function ThemeWaveField({
  className,
  position = "58% 42%",
  size = "cover",
}: ThemeWaveFieldProps) {
  return (
    <div
      aria-hidden="true"
      className={cn("theme-wave-field absolute inset-0", className)}
      style={
        {
          "--wave-light": `url(${brandAssets.aether.wave.light})`,
          "--wave-dark": `url(${brandAssets.aether.wave.dark})`,
          "--wave-position": position,
          "--wave-size": size,
        } as CSSProperties
      }
    />
  );
}
