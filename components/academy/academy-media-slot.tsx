import type { ComponentProps } from "react";
import { EditorialMediaSlot } from "@/components/ui/editorial-media-slot";
import { cn } from "@/lib/utilities/cn";

type AcademyMediaSlotProps = ComponentProps<typeof EditorialMediaSlot>;

export function AcademyMediaSlot({
  className,
  tone = "academy",
  aspectRatio = "8 / 5",
  quality = 90,
  ...props
}: AcademyMediaSlotProps) {
  return (
    <EditorialMediaSlot
      tone={tone}
      aspectRatio={aspectRatio}
      quality={quality}
      className={cn(className)}
      {...props}
    />
  );
}
