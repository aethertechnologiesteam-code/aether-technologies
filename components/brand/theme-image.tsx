import Image from "next/image";
import { cn } from "@/lib/utilities/cn";

type ThemeImageProps = {
  lightSrc: string;
  darkSrc: string;
  alt: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
  fill?: boolean;
  width?: number;
  height?: number;
  quality?: number;
};

/**
 * Theme-aware image without filters, recoloring, or hydration-dependent swaps.
 */
export function ThemeImage({
  lightSrc,
  darkSrc,
  alt,
  className,
  priority = false,
  sizes,
  fill = false,
  width,
  height,
  quality = 95,
}: ThemeImageProps) {
  if (fill) {
    return (
      <span className={cn("relative block h-full w-full", className)}>
        <Image
          src={lightSrc}
          alt={alt}
          fill
          sizes={sizes ?? "100vw"}
          priority={priority}
          quality={quality}
          className={cn(
            "theme-image-light object-contain object-center",
          )}
        />
        <Image
          src={darkSrc}
          alt=""
          fill
          sizes={sizes ?? "100vw"}
          priority={priority}
          quality={quality}
          className={cn(
            "theme-image-dark object-contain object-center",
          )}
          aria-hidden="true"
        />
      </span>
    );
  }

  return (
    <span className={cn("relative inline-grid", className)}>
      <Image
        src={lightSrc}
        alt={alt}
        width={width ?? 1200}
        height={height ?? 800}
        sizes={sizes}
        priority={priority}
        quality={quality}
        className={cn(
          "theme-image-light col-start-1 row-start-1 h-auto w-full",
        )}
      />
      <Image
        src={darkSrc}
        alt=""
        width={width ?? 1200}
        height={height ?? 800}
        sizes={sizes}
        priority={priority}
        quality={quality}
        className={cn(
          "theme-image-dark col-start-1 row-start-1 h-auto w-full",
        )}
        aria-hidden="true"
      />
    </span>
  );
}
