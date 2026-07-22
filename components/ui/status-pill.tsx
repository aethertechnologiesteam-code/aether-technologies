import type { ReactNode } from "react";
import { cn } from "@/lib/utilities/cn";

type StatusPillProps = {
  children: ReactNode;
  className?: string;
};

export function StatusPill({ children, className }: StatusPillProps) {
  return <span className={cn("status-pill", className)}>{children}</span>;
}
