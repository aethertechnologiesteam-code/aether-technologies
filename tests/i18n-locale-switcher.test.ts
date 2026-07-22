import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { locales } from "@/lib/i18n/config";

describe("locale switcher", () => {
  it("exposes active locales from i18n config", () => {
    expect([...locales]).toEqual(["en", "ar", "he", "fr"]);
  });

  it("uses pathname-preserving router.replace with locale option", () => {
    const source = readFileSync(
      join(process.cwd(), "components/locale/locale-switcher.tsx"),
      "utf8",
    );

    expect(source).toContain("usePathname");
    expect(source).toContain("useRouter");
    expect(source).toMatch(/router\.replace\s*\(/);
    expect(source).toMatch(/\{\s*locale:\s*(next|"en")\s*\}/);
    // Pathname (plus optional query) is passed through so the current route is preserved.
    expect(source).toMatch(/pathname/);
    expect(source).toMatch(/\$\{pathname\}/);
  });
});
