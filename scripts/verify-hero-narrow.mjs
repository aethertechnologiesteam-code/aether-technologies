import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";

const base = process.env.AETHER_BASE_URL || "http://localhost:3000";
const out = path.resolve("qa-screenshots");
fs.mkdirSync(out, { recursive: true });

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({
  viewport: { width: 1920, height: 1080 },
  deviceScaleFactor: 2,
});

await page.goto(`${base}/en`, { waitUntil: "networkidle", timeout: 90000 });
const frame = page.locator(".hero-composition__visual .editorial-media__frame").first();
const img = frame.locator("img").first();
await img.waitFor({ state: "visible", timeout: 20000 });
await page.waitForTimeout(300);

const metrics = await page.evaluate(() => {
  const frameEl = document.querySelector(
    ".hero-composition__visual .editorial-media__frame",
  );
  const image = document.querySelector(".hero-composition__visual img");
  const visual = document.querySelector(".hero-composition__visual");
  if (!(frameEl instanceof HTMLElement) || !(image instanceof HTMLImageElement)) {
    throw new Error("missing hero media");
  }
  const frameRect = frameEl.getBoundingClientRect();
  const visualRect = visual.getBoundingClientRect();
  return {
    previousCardWidth: 677,
    previousCardHeight: 745,
    newCardWidth: Math.round(frameRect.width),
    newCardHeight: Math.round(frameRect.height),
    widthReductionPct: Number((((677 - frameRect.width) / 677) * 100).toFixed(1)),
    objectPosition: getComputedStyle(image).objectPosition,
    transform: getComputedStyle(image).transform,
    objectFit: getComputedStyle(image).objectFit,
    visualColumnWidth: Math.round(visualRect.width),
    src: image.currentSrc || image.src,
  };
});

await page.locator(".hero-composition__visual").screenshot({
  path: path.join(out, "homepage-hero-card-narrowed.png"),
});
await page.locator(".hero-composition").screenshot({
  path: path.join(out, "homepage-hero-card-narrowed-composition.png"),
});

fs.writeFileSync(
  path.join(out, "homepage-hero-card-narrowed-metrics.json"),
  JSON.stringify(metrics, null, 2),
);
console.log(JSON.stringify(metrics, null, 2));

const failures = [];
if (metrics.widthReductionPct < 8 || metrics.widthReductionPct > 12) {
  failures.push(`width reduction ${metrics.widthReductionPct}% not in 8–12%`);
}
if (Math.abs(metrics.newCardHeight - metrics.previousCardHeight) > 8) {
  failures.push(
    `height changed ${metrics.previousCardHeight} → ${metrics.newCardHeight}`,
  );
}
if (metrics.objectPosition !== "70% 50%") {
  failures.push(`object-position ${metrics.objectPosition}`);
}
if (metrics.transform !== "none") failures.push(`transform ${metrics.transform}`);

if (failures.length) {
  console.error("FAILURES:\n" + failures.join("\n"));
  process.exit(1);
}
console.log("Hero card width/crop checks passed.");
await browser.close();
