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
    document.documentElement.classList.toggle("dark", t === "dark");
    document.documentElement.style.colorScheme = t;
  }, theme);
  await page.reload({ waitUntil: "networkidle", timeout: 60000 });
  await page.waitForTimeout(1000);
}

const failures = [];
const report = [];

for (const locale of ["en", "ar", "he", "fr"]) {
  for (const theme of ["light", "dark"]) {
    await page.goto(`${BASE}/${locale}`, {
      waitUntil: "networkidle",
      timeout: 60000,
    });
    await forceTheme(theme);
    await page.screenshot({
      path: path.join(out, `refine-home-${locale}-${theme}.png`),
      fullPage: false,
    });

    const home = await page.evaluate(() => {
      const canvas = document.querySelector("canvas");
      let luma = 0;
      let sampleBright = 0;
      if (canvas) {
        const ctx = canvas.getContext("2d");
        if (ctx && canvas.width) {
          const d = ctx.getImageData(
            Math.floor(canvas.width * 0.65),
            Math.floor(canvas.height * 0.35),
            64,
            64,
          ).data;
          let sum = 0;
          let darkPx = 0;
          let brightPx = 0;
          for (let i = 0; i < d.length; i += 4) {
            const L =
              0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2];
            sum += L;
            if (L < 100) darkPx++;
            if (L > 180) brightPx++;
          }
          luma = sum / (d.length / 4);
          sampleBright = brightPx;
          return {
            isDark: document.documentElement.classList.contains("dark"),
            luma,
            darkPx,
            brightPx: sampleBright,
            h1: getComputedStyle(document.querySelector("h1")).color,
          };
        }
      }
      return { missingCanvas: true };
    });
    report.push({ locale, theme, route: "/", ...home });

    if (theme === "light") {
      if (home.isDark) failures.push(`${locale} light still dark`);
      if (home.luma < 160)
        failures.push(`${locale} light canvas dark luma=${home.luma}`);
      // Variance / dark-ish pixels across several samples (stars are sparse)
      const variance = await page.evaluate(() => {
        const canvas = document.querySelector("canvas");
        if (!canvas) return { ok: false };
        const ctx = canvas.getContext("2d");
        if (!ctx || !canvas.width) return { ok: false };
        const points = [
          [0.72, 0.28],
          [0.82, 0.45],
          [0.55, 0.55],
          [0.9, 0.2],
        ];
        let minL = 255;
        let maxL = 0;
        let darkish = 0;
        for (const [fx, fy] of points) {
          const d = ctx.getImageData(
            Math.floor(canvas.width * fx),
            Math.floor(canvas.height * fy),
            32,
            32,
          ).data;
          for (let i = 0; i < d.length; i += 4) {
            const L =
              0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2];
            minL = Math.min(minL, L);
            maxL = Math.max(maxL, L);
            if (L < 140) darkish++;
          }
        }
        return { ok: darkish > 4 || maxL - minL > 25, darkish, minL, maxL };
      });
      report[report.length - 1].starSignal = variance;
      if (!variance.ok)
        failures.push(
          `${locale} light stars weak darkish=${variance.darkish} range=${((variance.maxL || 0) - (variance.minL || 0)).toFixed(1)}`,
        );
    }

    await page.goto(`${BASE}/${locale}/nova`, {
      waitUntil: "networkidle",
      timeout: 60000,
    });
    await forceTheme(theme);
    await page.screenshot({
      path: path.join(out, `refine-nova-${locale}-${theme}.png`),
      fullPage: false,
    });

    const nova = await page.evaluate(() => {
      const imgs = [...document.querySelectorAll("img")].filter((i) =>
        (i.currentSrc || i.src || "").includes("nova-desktop"),
      );
      const srcs = [
        ...new Set(
          imgs.map((i) => {
            const u = i.currentSrc || i.src;
            const m = u.match(/nova-desktop[^&?"']+/);
            return m ? m[0] : u.slice(-40);
          }),
        ),
      ];
      const blank = imgs.filter(
        (i) => i.naturalWidth === 0 || i.clientWidth < 40,
      ).length;
      return {
        count: imgs.length,
        unique: srcs.length,
        srcs,
        blank,
      };
    });
    report.push({ locale, theme, route: "/nova", ...nova });

    if (nova.blank > 0) failures.push(`${locale} ${theme} blank imgs`);
    if (nova.unique < 5)
      failures.push(
        `${locale} ${theme} too few unique stills (${nova.unique}): ${nova.srcs}`,
      );
  }
}

// Responsive spot checks
for (const width of [360, 768, 1440, 1920]) {
  await page.setViewportSize({ width, height: 800 });
  await page.goto(`${BASE}/en`, { waitUntil: "networkidle", timeout: 60000 });
  await forceTheme("light");
  await page.screenshot({
    path: path.join(out, `refine-home-en-light-${width}.png`),
    fullPage: false,
  });
}

await browser.close();
console.log(JSON.stringify(report, null, 2));
console.log("FAILURES:", failures.length ? failures : "none");
if (failures.length) process.exit(1);
console.log("REFINE QA PASS");
