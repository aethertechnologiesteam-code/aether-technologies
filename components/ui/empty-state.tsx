import type { ReactNode } from "react";
import { cn } from "@/lib/utilities/cn";

type EmptyStateProps = {
  title: ReactNode;
  description: ReactNode;
  action?: ReactNode;
  className?: string;
};

export function EmptyState({
  title,
  description,
  action,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "border-s-2 border-[var(--border-strong)] py-2 ps-5 sm:ps-7",
        className,
      )}
    >
      <h3 className="font-[family-name:var(--font-display)] text-[length:var(--text-h4)] font-semibold">
        {title}
      </h3>
      <p className="mt-2 max-w-[42rem] text-[var(--text-secondary)]">{description}</p>
      {action ? <div className="mt-5">{action}</div> : null}
    </div>
  );
}
