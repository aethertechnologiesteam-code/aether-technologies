import { chromium } from "playwright";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(__dirname, "..", "qa-screenshots");
const BASE = process.env.AETHER_BASE_URL || "http://localhost:3010";

fs.mkdirSync(OUT, { recursive: true });

async function prep(page, theme) {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.addInitScript((t) => {
    localStorage.setItem("aether-theme", t);
    localStorage.setItem(
      "aether-cookie-consent-v1",
      JSON.stringify({
        necessary: true,
        analytics: false,
        marketing: false,
        decidedAt: new Date().toISOString(),
      }),
    );
    document.documentElement.classList.toggle("dark", t === "dark");
  }, theme);
}

async function forceTheme(page, theme) {
  await page.evaluate((t) => {
    localStorage.setItem("aether-theme", t);
    document.documentElement.classList.toggle("dark", t === "dark");
    document.documentElement.style.colorScheme = t;
  }, theme);
  await page.waitForTimeout(600);
}

const browser = await chromium.launch({ headless: true });

async function open(locale, theme, width = 1440, height = 900) {
  const page = await browser.newPage({
    viewport: { width, height },
    deviceScaleFactor: width <= 430 ? 2 : 1,
    isMobile: width <= 430,
    hasTouch: width <= 430,
    colorScheme: theme,
  });
  await prep(page, theme);
  await page.goto(`${BASE}/${locale}`, { waitUntil: "networkidle" });
  await forceTheme(page, theme);
  await page.waitForSelector(".hero-environment", { timeout: 15000 });
  await page.waitForTimeout(800);
  return page;
}

{
  const page = await open("en", "light");
  await page.screenshot({ path: path.join(OUT, "01-desktop-light-home.png") });
  await page.screenshot({
    path: path.join(OUT, "03-hero-closeup-light.png"),
    clip: { x: 0, y: 0, width: 1440, height: 820 },
  });
  console.log("saved light home + hero");
  await page.close();
}

{
  const page = await open("en", "dark");
  await page.screenshot({ path: path.join(OUT, "02-desktop-dark-home.png") });
  await page.screenshot({
    path: path.join(OUT, "04-hero-closeup-dark.png"),
    clip: { x: 0, y: 0, width: 1440, height: 820 },
  });
  await page.screenshot({
    path: path.join(OUT, "07-wave-environment-composition.png"),
    clip: { x: 380, y: 60, width: 1020, height: 760 },
  });
  console.log("saved dark home + hero + wave");
  await page.close();
}

{
  const page = await open("en", "dark");
  await page.locator("footer.site-footer").scrollIntoViewIfNeeded();
  await page.waitForTimeout(500);
  await page.screenshot({ path: path.join(OUT, "05-footer-lower-page.png") });
  console.log("saved footer");
  await page.close();
}

{
  const page = await open("en", "light", 390, 844);
  await page.screenshot({ path: path.join(OUT, "06-mobile-home.png") });
  console.log("saved mobile");
  await page.close();
}

await browser.close();
console.log("final visual captures done");
