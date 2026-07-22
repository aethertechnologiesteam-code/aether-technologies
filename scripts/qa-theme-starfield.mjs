import { chromium } from "playwright";
import fs from "fs";
import path from "path";

const BASE = process.env.QA_BASE || "http://localhost:3002";
const out = path.join(process.cwd(), ".qa-shots");
fs.mkdirSync(out, { recursive: true });

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });

async function forceTheme(theme) {
  await page.evaluate((t) => {
    localStorage.setItem("aether-theme", t);
    const root = document.documentElement;
    root.classList.toggle("dark", t === "dark");
    root.style.colorScheme = t;
  }, theme);
  await page.reload({ waitUntil: "networkidle", timeout: 60000 });
  await page.waitForTimeout(900);
}

async function sampleHero(locale, theme, route = "") {
  await page.goto(`${BASE}/${locale}${route}`, {
    waitUntil: "networkidle",
    timeout: 60000,
  });
  await forceTheme(theme);

  const shot = path.join(out, `${route ? "nova" : "home"}-${locale}-${theme}.png`);
  await page.screenshot({ path: shot, fullPage: false });

  const meta = await page.evaluate(() => {
    const root = document.documentElement;
    const isDark = root.classList.contains("dark");
    const hero =
      document.querySelector(".hero-stage--cosmic") ||
      document.querySelector(".nova-hero");
    const h1 = document.querySelector("h1");
    const canvas = document.querySelector("canvas");
    const floor = document.querySelector(".hero-floor-fade");
    const hs = hero ? getComputedStyle(hero) : null;
    const h1s = h1 ? getComputedStyle(h1) : null;

    let canvasLuma = null;
    if (canvas) {
      const ctx = canvas.getContext("2d");
      if (ctx && canvas.width > 0) {
        const sample = ctx.getImageData(
          Math.floor(canvas.width * 0.55),
          Math.floor(canvas.height * 0.4),
          48,
          48,
        );
        let sum = 0;
        let n = 0;
        for (let i = 0; i < sample.data.length; i += 4) {
          sum +=
            0.2126 * sample.data[i] +
            0.7152 * sample.data[i + 1] +
            0.0722 * sample.data[i + 2];
          n++;
        }
        canvasLuma = n ? sum / n : 0;
      }
    }

    const parseRgb = (c) => {
      const m = c?.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
      if (!m) return null;
      return [Number(m[1]), Number(m[2]), Number(m[3])];
    };
    const h1Rgb = parseRgb(h1s?.color);
    const h1Luma = h1Rgb
      ? 0.2126 * h1Rgb[0] + 0.7152 * h1Rgb[1] + 0.0722 * h1Rgb[2]
      : null;

    return {
      isDark,
      heroBg: hs?.backgroundColor,
      heroColor: hs?.color,
      h1Color: h1s?.color,
      h1Luma,
      canvasLuma,
      floorOpacity: floor ? getComputedStyle(floor).opacity : null,
      canvasSize: canvas
        ? { w: canvas.width, h: canvas.height }
        : null,
    };
  });

  return { theme, locale, route: route || "/", ...meta, shot };
}

const results = [];
const locales = ["en", "ar", "he", "fr"];
for (const locale of locales) {
  for (const theme of ["light", "dark"]) {
    results.push(await sampleHero(locale, theme, ""));
    results.push(await sampleHero(locale, theme, "/nova"));
  }
}

// Responsive light homepage
for (const width of [360, 390, 768, 1024, 1440, 1920]) {
  await page.setViewportSize({ width, height: Math.round(width * 0.7) });
  await page.goto(`${BASE}/en`, { waitUntil: "networkidle", timeout: 60000 });
  await forceTheme("light");
  await page.screenshot({
    path: path.join(out, `home-en-light-${width}.png`),
    fullPage: false,
  });
  const ok = await page.evaluate(() => {
    const c = document.querySelector("canvas");
    const h1 = document.querySelector("h1");
    const isDark = document.documentElement.classList.contains("dark");
    let luma = 0;
    if (c) {
      const ctx = c.getContext("2d");
      if (ctx && c.width) {
        const d = ctx.getImageData(10, 10, 20, 20).data;
        for (let i = 0; i < d.length; i += 4) {
          luma += 0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2];
        }
        luma /= d.length / 4;
      }
    }
    const h1c = getComputedStyle(h1).color;
    return { isDark, luma, h1c, hasCanvas: !!c };
  });
  results.push({ check: `responsive-${width}`, ...ok });
}

await browser.close();

const failures = [];
for (const r of results) {
  if (r.theme === "light") {
    if (r.isDark) failures.push(`${r.locale}${r.route} light still has .dark`);
    if (typeof r.canvasLuma === "number" && r.canvasLuma < 140) {
      failures.push(
        `${r.locale}${r.route} light canvas too dark (luma=${r.canvasLuma.toFixed(1)})`,
      );
    }
    if (typeof r.h1Luma === "number" && r.h1Luma > 160) {
      failures.push(
        `${r.locale}${r.route} light h1 too bright (luma=${r.h1Luma.toFixed(1)})`,
      );
    }
  }
  if (r.theme === "dark") {
    if (!r.isDark) failures.push(`${r.locale}${r.route} dark missing .dark`);
    if (typeof r.canvasLuma === "number" && r.canvasLuma > 80) {
      failures.push(
        `${r.locale}${r.route} dark canvas too light (luma=${r.canvasLuma.toFixed(1)})`,
      );
    }
    if (typeof r.h1Luma === "number" && r.h1Luma < 160) {
      failures.push(
        `${r.locale}${r.route} dark h1 too dark (luma=${r.h1Luma.toFixed(1)})`,
      );
    }
  }
  if (r.check?.startsWith("responsive") && (r.isDark || r.luma < 140)) {
    failures.push(`${r.check} light mode failed`);
  }
}

console.log(JSON.stringify(results, null, 2));
console.log("\n--- FAILURES ---");
console.log(failures.length ? failures : "none");
if (failures.length) process.exit(1);
console.log("THEME QA PASS");
