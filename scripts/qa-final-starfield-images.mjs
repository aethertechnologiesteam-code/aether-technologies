import { chromium } from "playwright";
import fs from "fs";
import path from "path";

const BASE = process.env.QA_BASE || "http://localhost:3002";
const out = path.join(process.cwd(), ".qa-shots");
fs.mkdirSync(out, { recursive: true });

const locales = ["en", "ar", "he", "fr"];
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });

const results = { home: {}, nova: {}, lightbox: {}, starfield: null };

for (const locale of locales) {
  // Homepage
  await page.goto(`${BASE}/${locale}`, { waitUntil: "networkidle", timeout: 60000 });
  await page.waitForTimeout(800);
  await page.screenshot({
    path: path.join(out, `home-${locale}.png`),
    fullPage: false,
  });

  const homeMeta = await page.evaluate(() => {
    const canvas = document.querySelector("canvas");
    const h1 = document.querySelector("h1");
    return {
      hasCanvas: !!canvas,
      canvasSize: canvas
        ? { w: canvas.width, h: canvas.height, cw: canvas.clientWidth, ch: canvas.clientHeight }
        : null,
      h1Text: h1?.textContent?.trim()?.slice(0, 80) || null,
      h1Opacity: h1 ? getComputedStyle(h1).opacity : null,
    };
  });
  results.home[locale] = homeMeta;

  // Nova page images
  await page.goto(`${BASE}/${locale}/nova`, {
    waitUntil: "networkidle",
    timeout: 60000,
  });
  await page.waitForTimeout(1200);
  await page.screenshot({
    path: path.join(out, `nova-${locale}-hero.png`),
    fullPage: false,
  });

  const novaMeta = await page.evaluate(() => {
    const imgs = [...document.querySelectorAll("img")].filter((i) =>
      (i.getAttribute("src") || i.currentSrc || "").includes("nova-desktop"),
    );
    return imgs.map((img) => {
      const cs = getComputedStyle(img);
      return {
        src: (img.currentSrc || img.src).split("?")[0].slice(-60),
        natural: { w: img.naturalWidth, h: img.naturalHeight },
        client: { w: img.clientWidth, h: img.clientHeight },
        opacity: cs.opacity,
        visibility: cs.visibility,
        complete: img.complete,
        blank: img.naturalWidth === 0 || img.clientWidth < 40,
      };
    });
  });
  results.nova[locale] = novaMeta;

  if (locale === "en") {
    // Open lightbox on first enlarge button
    const opened = await page.evaluate(() => {
      const btn = document.querySelector("button.device-frame");
      if (!btn) return false;
      btn.click();
      return true;
    });
    await page.waitForTimeout(600);
    const lightbox = await page.evaluate(() => {
      const dialog = document.querySelector('[role="dialog"]');
      const img = dialog?.querySelector("img");
      if (!img) return { open: !!dialog, img: null };
      return {
        open: true,
        src: img.getAttribute("src"),
        natural: { w: img.naturalWidth, h: img.naturalHeight },
        usesNextImage: (img.src || "").includes("/_next/image"),
        filter: getComputedStyle(img).filter,
        blur: getComputedStyle(img).filter.includes("blur"),
      };
    });
    results.lightbox = { opened, ...lightbox };
    await page.keyboard.press("Escape");
    await page.waitForTimeout(300);

    // Starfield presence + animation tick (homepage)
    await page.goto(`${BASE}/en`, { waitUntil: "networkidle", timeout: 60000 });
    await page.waitForTimeout(400);
    const before = await page.evaluate(() => {
      const c = document.querySelector("canvas");
      if (!c) return null;
      const ctx = c.getContext("2d");
      if (!ctx) return null;
      const data = ctx.getImageData(Math.floor(c.width * 0.4), Math.floor(c.height * 0.3), 40, 40);
      let sum = 0;
      for (let i = 0; i < data.data.length; i += 4) sum += data.data[i] + data.data[i + 1] + data.data[i + 2];
      return sum;
    });
    await page.mouse.move(900, 350);
    await page.waitForTimeout(500);
    const after = await page.evaluate(() => {
      const c = document.querySelector("canvas");
      if (!c) return null;
      const ctx = c.getContext("2d");
      if (!ctx) return null;
      const data = ctx.getImageData(Math.floor(c.width * 0.4), Math.floor(c.height * 0.3), 40, 40);
      let sum = 0;
      for (let i = 0; i < data.data.length; i += 4) sum += data.data[i] + data.data[i + 1] + data.data[i + 2];
      return sum;
    });
    results.starfield = {
      canvasPresent: before !== null,
      pixelsChanged: before !== after,
      before,
      after,
    };
  }
}

await browser.close();

const blankLocales = locales.filter((l) =>
  (results.nova[l] || []).some((img) => img.blank || img.natural.w === 0),
);
const emptyLocales = locales.filter((l) => !(results.nova[l] || []).length);

console.log(JSON.stringify(results, null, 2));
console.log("\n--- SUMMARY ---");
console.log("blank image locales:", blankLocales.length ? blankLocales : "none");
console.log("no image locales:", emptyLocales.length ? emptyLocales : "none");
console.log("lightbox hi-res:", results.lightbox);
console.log("starfield:", results.starfield);

if (blankLocales.length || emptyLocales.length) process.exit(1);
if (!results.lightbox?.open || results.lightbox.usesNextImage || results.lightbox.natural?.w < 500) {
  console.error("Lightbox validation failed");
  process.exit(1);
}
if (!results.starfield?.canvasPresent) {
  console.error("Starfield canvas missing");
  process.exit(1);
}
console.log("QA PASS");
