import type { ReactNode } from "react";
import { cn } from "@/lib/utilities/cn";

type SectionHeadingProps = {
  eyebrow?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  className?: string;
  align?: "start" | "center";
  tone?: "default" | "inverse";
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  className,
  align = "start",
  tone = "default",
}: SectionHeadingProps) {
  const inverse = tone === "inverse";

  return (
    <header
      className={cn(
        "max-w-[42rem]",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow ? (
        <p className={cn("eyebrow mb-3", inverse && "text-[color-mix(in_srgb,var(--accent-primary)_72%,var(--inverse-text))]")}>
          {eyebrow}
        </p>
      ) : null}
      <h2
        className={cn(
          "font-[family-name:var(--font-display)] text-[length:var(--text-h1)] font-semibold tracking-[-0.025em]",
          inverse ? "text-[var(--inverse-text)]" : "text-[var(--text)]",
        )}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            "mt-4 max-w-[40rem] text-[length:var(--text-body-lg)]",
            inverse
              ? "text-[color-mix(in_srgb,var(--inverse-text)_78%,transparent)]"
              : "text-[var(--text-secondary)]",
          )}
        >
          {description}
        </p>
      ) : null}
    </header>
  );
}
