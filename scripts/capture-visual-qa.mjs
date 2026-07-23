import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";

const out = path.resolve("qa-screenshots");
const base = process.env.AETHER_BASE_URL || "http://localhost:3000";

const captures = [
  { name: "research-page-desktop", route: "/research", locale: "en", theme: "light", width: 1440, height: 1000 },
  { name: "academy-readiness-desktop", route: "/academy", locale: "en", theme: "light", width: 1440, height: 1000 },
  { name: "research-page-mobile", route: "/research", locale: "en", theme: "light", width: 390, height: 844, mobile: true },
  { name: "academy-readiness-mobile", route: "/academy", locale: "en", theme: "light", width: 390, height: 844, mobile: true },
];

fs.mkdirSync(out, { recursive: true });
const browser = await chromium.launch({ headless: true });

for (const capture of captures) {
  const page = await browser.newPage({
    viewport: { width: capture.width, height: capture.height },
    deviceScaleFactor: capture.mobile ? 2 : 1,
    isMobile: Boolean(capture.mobile),
    hasTouch: Boolean(capture.mobile),
  });

  await page.addInitScript((theme) => {
    localStorage.setItem("aether-theme", theme);
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, capture.theme);

  await page.goto(`${base}/${capture.locale}${capture.route}`, {
    waitUntil: "networkidle",
    timeout: 90000,
  });
  await page.screenshot({
    path: path.join(out, `${capture.name}.png`),
    fullPage: true,
  });
  await page.close();
}

await browser.close();
console.log(`Saved corporate and Academy screenshots to ${out}`);
