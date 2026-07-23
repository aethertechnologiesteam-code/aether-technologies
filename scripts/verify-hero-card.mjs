import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const base = process.env.AETHER_BASE_URL || "http://localhost:3000";
const out = path.resolve("qa-screenshots");
fs.mkdirSync(out, { recursive: true });

const cardPath = "public/media/final/01-corporate-hero-card.jpg";
const cardMeta = await sharp(cardPath).metadata();
const cardRatio = cardMeta.width / cardMeta.height;
const targetRatio = 10 / 11;

console.log("card file", {
  width: cardMeta.width,
  height: cardMeta.height,
  ratio: cardRatio,
  matches10_11: Math.abs(cardRatio - targetRatio) < 0.002,
});

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({
  viewport: { width: 1920, height: 1080 },
  deviceScaleFactor: 2,
});

await page.goto(`${base}/en`, { waitUntil: "networkidle", timeout: 90000 });
const frame = page.locator(".hero-composition__visual .editorial-media__frame").first();
const img = frame.locator("img").first();
await img.waitFor({ state: "visible", timeout: 20000 });
await page.waitForTimeout(400);

const metrics = await page.evaluate(async () => {
  const frameEl = document.querySelector(
    ".hero-composition__visual .editorial-media__frame",
  );
  const image = document.querySelector(
    ".hero-composition__visual img",
  );
  const grid = document.querySelector(".hero-composition");
  if (!(frameEl instanceof HTMLElement) || !(image instanceof HTMLImageElement)) {
    throw new Error("hero media missing");
  }
  const frameRect = frameEl.getBoundingClientRect();
  const imgRect = image.getBoundingClientRect();
  const currentSrc = image.currentSrc || image.src;
  const wMatch = currentSrc.match(/[?&]w=(\d+)/);
  const res = await fetch(currentSrc);
  const buf = await res.arrayBuffer();
  const bmp = await createImageBitmap(
    new Blob([buf], { type: res.headers.get("content-type") || "image/jpeg" }),
  );
  const gridStyle = grid ? getComputedStyle(grid) : null;
  return {
    frameCssWidth: Math.round(frameRect.width),
    frameCssHeight: Math.round(frameRect.height),
    frameAspect: frameRect.width / frameRect.height,
    renderedCssWidth: Math.round(imgRect.width),
    renderedCssHeight: Math.round(imgRect.height),
    aspectRatioCss: getComputedStyle(frameEl).aspectRatio,
    currentSrc,
    selectedSrcWidthParam: wMatch ? Number(wMatch[1]) : null,
    decodedBitmapWidth: bmp.width,
    decodedBitmapHeight: bmp.height,
    objectFit: getComputedStyle(image).objectFit,
    objectPosition: getComputedStyle(image).objectPosition,
    transform: getComputedStyle(image).transform,
    filter: getComputedStyle(image).filter,
    opacity: getComputedStyle(image).opacity,
    gridTemplateColumns: gridStyle?.gridTemplateColumns || null,
    srcAttr: image.getAttribute("src"),
  };
});

await page.locator(".hero-composition__visual").screenshot({
  path: path.join(out, "homepage-hero-card-restored.png"),
});
await page.locator(".hero-composition").screenshot({
  path: path.join(out, "homepage-hero-card-composition.png"),
});

const report = {
  originalCardAspectRatio: "10 / 11",
  derivedImagePath: "/media/final/01-corporate-hero-card.jpg",
  derivedImagePixels: { width: cardMeta.width, height: cardMeta.height },
  ...metrics,
};

fs.writeFileSync(
  path.join(out, "homepage-hero-card-metrics.json"),
  JSON.stringify(report, null, 2),
);
console.log(JSON.stringify(report, null, 2));

const failures = [];
if (Math.abs(cardRatio - targetRatio) >= 0.002) {
  failures.push(`file ratio ${cardRatio}`);
}
if (metrics.aspectRatioCss !== "10 / 11") {
  failures.push(`css aspect ${metrics.aspectRatioCss}`);
}
if (Math.abs(metrics.frameAspect - targetRatio) > 0.02) {
  failures.push(`frame aspect ${metrics.frameAspect}`);
}
if (!metrics.currentSrc.includes("01-corporate-hero-card.jpg")) {
  failures.push(`wrong src ${metrics.currentSrc}`);
}
if (metrics.decodedBitmapWidth < metrics.renderedCssWidth * 1.8) {
  failures.push(
    `upscale risk decoded ${metrics.decodedBitmapWidth} vs css ${metrics.renderedCssWidth}`,
  );
}
if (metrics.transform !== "none") failures.push(`transform ${metrics.transform}`);

if (failures.length) {
  console.error("FAILURES:\n" + failures.join("\n"));
  process.exit(1);
}
console.log("Hero card restore checks passed.");
await browser.close();
