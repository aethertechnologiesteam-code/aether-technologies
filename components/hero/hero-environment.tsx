"use client";

import { StarField } from "@/components/hero/star-field";
import { cn } from "@/lib/utilities/cn";

type HeroEnvironmentProps = {
  className?: string;
  intensity?: "hero" | "soft";
};

/**
 * Homepage / soft CTA environment — interactive starfield (not Nova product atmosphere).
 */
export function HeroEnvironment({
  className,
  intensity = "hero",
}: HeroEnvironmentProps) {
  const soft = intensity === "soft";

  return (
    <div
      aria-hidden="true"
      className={cn(
        "hero-environment pointer-events-none absolute inset-0 z-0 overflow-hidden",
        soft && "hero-environment--soft",
        className,
      )}
    >
      <div className="hero-atmosphere absolute inset-0" />
      {!soft ? <div className="hero-cosmic-depth absolute inset-0" /> : null}

      {!soft ? <StarField /> : null}

      <div className={cn("absolute inset-0", soft ? "hero-veil-soft" : "hero-veil")} />
      <div className="hero-floor-fade absolute inset-x-0 bottom-0 h-[30%]" />
    </div>
  );
}
