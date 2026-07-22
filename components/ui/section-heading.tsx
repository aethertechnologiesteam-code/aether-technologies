import type { ReactNode } from "react";
import { cn } from "@/lib/utilities/cn";

type SectionHeadingProps = {
  eyebrow?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  className?: string;
  align?: "start" | "center";
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  className,
  align = "start",
}: SectionHeadingProps) {
  return (
    <header
      className={cn(
        "max-w-[42rem]",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow ? <p className="eyebrow mb-3">{eyebrow}</p> : null}
      <h2 className="font-[family-name:var(--font-display)] text-[length:var(--text-h1)] font-semibold tracking-[-0.025em] text-[var(--text)]">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-[length:var(--text-body-lg)] text-[var(--text-secondary)]">
          {description}
        </p>
      ) : null}
    </header>
  );
}
