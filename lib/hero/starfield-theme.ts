/**
 * Semantic palettes for interactive star / atmosphere canvases.
 * Rendered directly in canvas — never CSS-filter inverted dark modes.
 */

export type StarfieldPalette = {
  bg0: string;
  bg1: string;
  bg2: string;
  ambientGlow: string;
  ambientGlowMid: string;
  starRgb: [number, number, number];
  starActiveRgb: [number, number, number];
  /** Baseline star opacity multiplier before twinkle/prox */
  starBaseMul: number;
  starActiveBoost: number;
  lineRgb: [number, number, number];
  lineAlpha: number;
  lineActiveAlpha: number;
  haloRgb: [number, number, number];
  haloAlpha: number;
  hushRgb: [number, number, number];
  hushAlpha: number;
  lineComposite: GlobalCompositeOperation;
};

export const STARFIELD_PALETTES = {
  dark: {
    bg0: "#03060e",
    bg1: "#06101c",
    bg2: "#040912",
    ambientGlow: "rgba(120, 175, 240, 0.12)",
    ambientGlowMid: "rgba(70, 120, 190, 0.05)",
    starRgb: [236, 244, 255],
    starActiveRgb: [255, 255, 255],
    starBaseMul: 0.85,
    starActiveBoost: 0.5,
    lineRgb: [170, 205, 245],
    lineAlpha: 0.13,
    lineActiveAlpha: 0.3,
    haloRgb: [205, 228, 255],
    haloAlpha: 0.22,
    hushRgb: [2, 6, 14],
    hushAlpha: 0.58,
    lineComposite: "lighter",
  },
  light: {
    bg0: "#f5f7fb",
    bg1: "#eef2f8",
    bg2: "#e5ebf4",
    ambientGlow: "rgba(42, 120, 210, 0.08)",
    ambientGlowMid: "rgba(60, 120, 190, 0.03)",
    /* Stronger graphite — readable on platinum without looking dirty */
    starRgb: [18, 28, 44],
    starActiveRgb: [6, 12, 24],
    starBaseMul: 1.15,
    starActiveBoost: 0.62,
    lineRgb: [16, 28, 46],
    lineAlpha: 0.13,
    lineActiveAlpha: 0.3,
    haloRgb: [36, 112, 210],
    haloAlpha: 0.2,
    hushRgb: [245, 247, 251],
    hushAlpha: 0.32,
    lineComposite: "source-over",
  },
} as const satisfies Record<"dark" | "light", StarfieldPalette>;

export type AtmospherePalette = {
  bg0: string;
  bg1: string;
  bg2: string;
  plate0: string;
  plate1: string;
  edgeRgb: [number, number, number];
  edgeAlpha: number;
  speckRgb: [number, number, number];
  speckMul: number;
};

export const ATMOSPHERE_PALETTES = {
  dark: {
    bg0: "#040912",
    bg1: "#07111d",
    bg2: "#050a12",
    plate0: "rgba(140, 185, 235, 0.1)",
    plate1: "rgba(80, 130, 190, 0.04)",
    edgeRgb: [3, 7, 14],
    edgeAlpha: 0.72,
    speckRgb: [210, 225, 245],
    speckMul: 0.85,
  },
  light: {
    bg0: "#f6f8fb",
    bg1: "#eef2f8",
    bg2: "#e6ecf4",
    plate0: "rgba(42, 132, 245, 0.07)",
    plate1: "rgba(42, 132, 245, 0.025)",
    edgeRgb: [246, 248, 251],
    edgeAlpha: 0.68,
    speckRgb: [32, 44, 62],
    speckMul: 0.55,
  },
} as const satisfies Record<"dark" | "light", AtmospherePalette>;

export type ThemeMode = "dark" | "light";

export function resolveDocumentTheme(): ThemeMode {
  if (typeof document === "undefined") return "dark";
  return document.documentElement.classList.contains("dark") ? "dark" : "light";
}

export function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

export function parseHex(hex: string): [number, number, number] {
  const h = hex.replace("#", "");
  const full =
    h.length === 3
      ? h
          .split("")
          .map((c) => c + c)
          .join("")
      : h;
  const n = Number.parseInt(full, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

export function mixHex(a: string, b: string, t: number): string {
  const [ar, ag, ab] = parseHex(a);
  const [br, bg, bb] = parseHex(b);
  const r = Math.round(lerp(ar, br, t));
  const g = Math.round(lerp(ag, bg, t));
  const bl = Math.round(lerp(ab, bb, t));
  return `#${((1 << 24) | (r << 16) | (g << 8) | bl).toString(16).slice(1)}`;
}

export function mixRgb(
  a: [number, number, number],
  b: [number, number, number],
  t: number,
): [number, number, number] {
  return [
    Math.round(lerp(a[0], b[0], t)),
    Math.round(lerp(a[1], b[1], t)),
    Math.round(lerp(a[2], b[2], t)),
  ];
}

export function rgba(rgb: [number, number, number], a: number) {
  return `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${a})`;
}

export function blendStarfieldPalette(t: number): StarfieldPalette {
  const d = STARFIELD_PALETTES.dark;
  const l = STARFIELD_PALETTES.light;
  const u = Math.min(1, Math.max(0, t));
  return {
    bg0: mixHex(d.bg0, l.bg0, u),
    bg1: mixHex(d.bg1, l.bg1, u),
    bg2: mixHex(d.bg2, l.bg2, u),
    ambientGlow:
      u < 0.5
        ? `rgba(120, 175, 240, ${lerp(0.12, 0.02, u * 2)})`
        : `rgba(42, 120, 210, ${lerp(0.02, 0.1, (u - 0.5) * 2)})`,
    ambientGlowMid:
      u < 0.5
        ? `rgba(70, 120, 190, ${lerp(0.05, 0.01, u * 2)})`
        : `rgba(60, 120, 190, ${lerp(0.01, 0.04, (u - 0.5) * 2)})`,
    starRgb: mixRgb(d.starRgb, l.starRgb, u),
    starActiveRgb: mixRgb(d.starActiveRgb, l.starActiveRgb, u),
    starBaseMul: lerp(d.starBaseMul, l.starBaseMul, u),
    starActiveBoost: lerp(d.starActiveBoost, l.starActiveBoost, u),
    lineRgb: mixRgb(d.lineRgb, l.lineRgb, u),
    lineAlpha: lerp(d.lineAlpha, l.lineAlpha, u),
    lineActiveAlpha: lerp(d.lineActiveAlpha, l.lineActiveAlpha, u),
    haloRgb: mixRgb(d.haloRgb, l.haloRgb, u),
    haloAlpha: lerp(d.haloAlpha, l.haloAlpha, u),
    hushRgb: mixRgb(d.hushRgb, l.hushRgb, u),
    hushAlpha: lerp(d.hushAlpha, l.hushAlpha, u),
    lineComposite: u < 0.45 ? "lighter" : "source-over",
  };
}

export function blendAtmospherePalette(t: number): AtmospherePalette {
  const d = ATMOSPHERE_PALETTES.dark;
  const l = ATMOSPHERE_PALETTES.light;
  const u = Math.min(1, Math.max(0, t));
  return {
    bg0: mixHex(d.bg0, l.bg0, u),
    bg1: mixHex(d.bg1, l.bg1, u),
    bg2: mixHex(d.bg2, l.bg2, u),
    plate0:
      u < 0.5
        ? `rgba(140, 185, 235, ${lerp(0.1, 0.02, u * 2)})`
        : `rgba(42, 132, 245, ${lerp(0.02, 0.07, (u - 0.5) * 2)})`,
    plate1:
      u < 0.5
        ? `rgba(80, 130, 190, ${lerp(0.04, 0.01, u * 2)})`
        : `rgba(42, 132, 245, ${lerp(0.01, 0.025, (u - 0.5) * 2)})`,
    edgeRgb: mixRgb(d.edgeRgb, l.edgeRgb, u),
    edgeAlpha: lerp(d.edgeAlpha, l.edgeAlpha, u),
    speckRgb: mixRgb(d.speckRgb, l.speckRgb, u),
    speckMul: lerp(d.speckMul, l.speckMul, u),
  };
}
