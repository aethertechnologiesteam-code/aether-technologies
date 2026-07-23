import Image from "next/image";
import type { ReactNode } from "react";
import { cn } from "@/lib/utilities/cn";

type EditorialMediaSlotProps = {
  label?: ReactNode;
  description?: ReactNode;
  className?: string;
  /** CSS aspect-ratio value — must match the assigned card asset ratio. */
  aspectRatio?: string;
  tone?: "corporate" | "academy" | "research";
  /** Meaningful alt text once photography is supplied. */
  alt?: string;
  src?: string;
  priority?: boolean;
  quality?: number;
  sizes?: string;
  /** CSS object-position for small crop adjustments only. */
  objectPosition?: string;
  /**
   * Caption presentation.
   * - auto: quiet below-image credit when photo is present; overlay on placeholder
   * - none: no visible caption (alt still used)
   * - below: quiet credit under the media
   * - overlay: legacy overlay (placeholder only recommended)
   */
  caption?: "auto" | "none" | "below" | "overlay";
};

/**
 * Production-ready editorial media region.
 * Card photography must use matching aspect-ratio containers — never force tall crops of wide cards.
 */
export function EditorialMediaSlot({
  label,
  description,
  className,
  aspectRatio = "8 / 5",
  tone = "corporate",
  alt,
  src,
  priority = false,
  quality = 90,
  sizes = "(min-width: 1024px) 40vw, 100vw",
  objectPosition = "center center",
  caption = "auto",
}: EditorialMediaSlotProps) {
  const accessibleName =
    alt ??
    (typeof label === "string" ? label : "Reserved editorial photography");

  const captionMode =
    caption === "auto" ? (src ? "below" : "overlay") : caption;

  const captionNode =
    captionMode !== "none" && (label || description) ? (
      <figcaption
        className={cn(
          captionMode === "overlay"
            ? "editorial-media__caption"
            : "editorial-media__credit",
        )}
      >
        {label ? (
          <span className="editorial-media__caption-label">{label}</span>
        ) : null}
        {description ? (
          <span className="editorial-media__caption-desc">{description}</span>
        ) : null}
      </figcaption>
    ) : null;

  return (
    <figure
      className={cn(
        "editorial-media group relative m-0",
        tone === "academy" && "editorial-media--academy",
        tone === "research" && "editorial-media--research",
        src && "editorial-media--photo",
        className,
      )}
    >
      <div
        className="editorial-media__frame relative overflow-hidden"
        style={{ aspectRatio }}
      >
        {src ? (
          <Image
            src={src}
            alt={accessibleName}
            fill
            priority={priority}
            quality={quality}
            sizes={sizes}
            className="editorial-media__image object-cover"
            style={{ objectPosition }}
          />
        ) : (
          <div className="editorial-media__placeholder" aria-hidden="true" />
        )}
        {captionMode === "overlay" ? captionNode : null}
      </div>
      {captionMode === "below" ? captionNode : null}
      {!src ? <span className="sr-only">{accessibleName}</span> : null}
    </figure>
  );
}
