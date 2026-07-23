import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";

const base = process.env.AETHER_BASE_URL || "http://localhost:3000";
const out = path.resolve("qa-screenshots");
fs.mkdirSync(out, { recursive: true });

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({
  viewport: { width: 1440, height: 1100 },
  deviceScaleFactor: 2,
});

await page.goto(`${base}/en`, { waitUntil: "networkidle", timeout: 90000 });
const img = page.locator(".hero-composition__media img").first();
await img.waitFor({ state: "visible", timeout: 20000 });
await page.waitForTimeout(400);

const metrics = await img.evaluate(async (el) => {
  const image = /** @type {HTMLImageElement} */ (el);
  const rect = image.getBoundingClientRect();
  const currentSrc = image.currentSrc || image.src;
  const wMatch = currentSrc.match(/[?&]w=(\d+)/);
  const res = await fetch(currentSrc);
  const buf = await res.arrayBuffer();
  const bmp = await createImageBitmap(
    new Blob([buf], { type: res.headers.get("content-type") || "image/jpeg" }),
  );
  return {
    previousAspectRatio: "10 / 11",
    correctedAspectRatio: getComputedStyle(image.parentElement).aspectRatio,
    renderedCssWidth: Math.round(rect.width),
    renderedCssHeight: Math.round(rect.height),
    currentSrc,
    selectedSrcWidthParam: wMatch ? Number(wMatch[1]) : null,
    decodedBitmapWidth: bmp.width,
    decodedBitmapHeight: bmp.height,
    elementNaturalWidth: image.naturalWidth,
    objectFit: getComputedStyle(image).objectFit,
    objectPosition: getComputedStyle(image).objectPosition,
    transform: getComputedStyle(image).transform,
    filter: getComputedStyle(image).filter,
    opacity: getComputedStyle(image).opacity,
    sizes: image.getAttribute("sizes"),
    contentType: res.headers.get("content-type"),
  };
});

await page.locator(".hero-composition__visual").screenshot({
  path: path.join(out, "homepage-hero-corrected.png"),
});
await page.locator(".hero-composition").screenshot({
  path: path.join(out, "homepage-hero-composition.png"),
});

fs.writeFileSync(
  path.join(out, "homepage-hero-metrics.json"),
  JSON.stringify(metrics, null, 2),
);

console.log(JSON.stringify(metrics, null, 2));

const failures = [];
if (metrics.correctedAspectRatio !== "4 / 3") {
  failures.push(`aspect ${metrics.correctedAspectRatio}`);
}
if (
  metrics.selectedSrcWidthParam &&
  metrics.selectedSrcWidthParam < 1080
) {
  failures.push(`w param ${metrics.selectedSrcWidthParam}`);
}
if (metrics.decodedBitmapWidth < 1200) {
  failures.push(`decoded width ${metrics.decodedBitmapWidth}`);
}
if (metrics.decodedBitmapWidth < metrics.renderedCssWidth * 1.8) {
  failures.push(
    `decoded ${metrics.decodedBitmapWidth} vs css ${metrics.renderedCssWidth}`,
  );
}
if (metrics.transform !== "none") failures.push(`transform ${metrics.transform}`);

if (failures.length) {
  console.error("FAILURES:\n" + failures.join("\n"));
  process.exit(1);
}
console.log("Hero sharpness checks passed.");
await browser.close();
