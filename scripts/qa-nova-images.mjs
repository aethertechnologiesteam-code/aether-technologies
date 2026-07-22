import { chromium } from "playwright";
import fs from "fs";
import path from "path";

const out = path.join(process.cwd(), ".qa-shots");
fs.mkdirSync(out, { recursive: true });
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });

await page.goto("http://localhost:3002/en/nova", {
  waitUntil: "networkidle",
  timeout: 60000,
});
await page.waitForTimeout(1500);
await page.screenshot({ path: path.join(out, "nova-en-hero.png"), fullPage: false });

const info = await page.evaluate(() => {
  const imgs = [...document.querySelectorAll("img")].filter((i) =>
    (i.getAttribute("src") || "").includes("nova-desktop"),
  );
  return imgs.map((img) => {
    const cs = getComputedStyle(img);
    const parent = img.parentElement;
    const pcs = parent ? getComputedStyle(parent) : null;
    return {
      src: img.currentSrc || img.src,
      natural: { w: img.naturalWidth, h: img.naturalHeight },
      client: { w: img.clientWidth, h: img.clientHeight },
      opacity: cs.opacity,
      visibility: cs.visibility,
      display: cs.display,
      zIndex: cs.zIndex,
      position: cs.position,
      parentOpacity: pcs?.opacity,
      parentOverflow: pcs?.overflow,
      parentSize: parent
        ? { w: parent.clientWidth, h: parent.clientHeight }
        : null,
      complete: img.complete,
    };
  });
});
console.log(JSON.stringify(info, null, 2));

await page.goto("http://localhost:3002/ar/nova", {
  waitUntil: "networkidle",
  timeout: 60000,
});
await page.waitForTimeout(1200);
await page.screenshot({ path: path.join(out, "nova-ar-hero.png"), fullPage: false });

await browser.close();
