import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/utilities/cn";

type ContainerVariant = "wide" | "editorial" | "tech";

type ContainerProps = {
  children: ReactNode;
  variant?: ContainerVariant;
  className?: string;
  as?: ElementType;
};

const variantClass: Record<ContainerVariant, string> = {
  wide: "container-wide",
  editorial: "container-editorial",
  tech: "container-tech",
};

export function Container({
  children,
  variant = "wide",
  className,
  as: Component = "div",
}: ContainerProps) {
  return (
    <Component className={cn(variantClass[variant], className)}>
      {children}
    </Component>
  );
}
