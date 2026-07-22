"use client";

import Image from "next/image";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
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
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const src = mounted && resolvedTheme === "dark" ? darkSrc : lightSrc;

  if (fill) {
    return (
      <Image
        key={src}
        src={src}
        alt={alt}
        fill
        sizes={sizes ?? "100vw"}
        priority={priority}
        quality={quality}
        className={cn(className)}
      />
    );
  }

  return (
    <Image
      key={src}
      src={src}
      alt={alt}
      width={width ?? 1200}
      height={height ?? 800}
      sizes={sizes}
      priority={priority}
      quality={quality}
      className={cn("h-auto w-full", className)}
    />
  );
}
