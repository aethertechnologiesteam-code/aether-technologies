import type { ReactNode } from "react";

/**
 * Isolates Latin brand names inside RTL (and mixed) text so punctuation
 * and bidirectional ordering stay correct.
 */
export function BrandIsolate({ children }: { children: ReactNode }) {
  return <bdi dir="ltr">{children}</bdi>;
}

export function AetherBrand({
  full = true,
}: {
  full?: boolean;
}) {
  return (
    <BrandIsolate>{full ? "Aether Technologies" : "Aether"}</BrandIsolate>
  );
}
