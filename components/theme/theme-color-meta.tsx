"use client";

import { useTheme } from "next-themes";
import { useEffect } from "react";

const LIGHT = "#fafaf8";
const DARK = "#14171b";

export function ThemeColorMeta() {
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    let meta = document.querySelector('meta[name="theme-color"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.setAttribute("name", "theme-color");
      document.head.appendChild(meta);
    }
    meta.setAttribute(
      "content",
      resolvedTheme === "dark" ? DARK : LIGHT,
    );
  }, [resolvedTheme]);

  return null;
}
