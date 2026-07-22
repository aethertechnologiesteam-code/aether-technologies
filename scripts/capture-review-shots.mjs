import { chromium } from "playwright";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(__dirname, "..", "qa-screenshots");
const BASE = process.env.AETHER_BASE_URL || "http://localhost:3010";

fs.mkdirSync(OUT, { recursive: true });

async function prep(page, theme) {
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
  await page.waitForTimeout(400);
}

const browser = await chromium.launch({ headless: true });

async function shotViewport(locale, theme, name, width = 1440, height = 900) {
  const page = await browser.newPage({
    viewport: { width, height },
    deviceScaleFactor: width <= 430 ? 2 : 1,
    isMobile: width <= 430,
    hasTouch: width <= 430,
  });
  await prep(page, theme);
  await page.goto(`${BASE}/${locale}`, { waitUntil: "networkidle" });
  await forceTheme(page, theme);
  await page.screenshot({ path: path.join(OUT, `${name}.png`) });
  console.log("saved", name);
  await page.close();
}

await shotViewport("en", "light", "review-desktop-light-hero");
await shotViewport("en", "dark", "review-desktop-dark-hero");
await shotViewport("ar", "dark", "review-arabic-rtl-hero");
await shotViewport("he", "dark", "review-hebrew-rtl-hero");
await shotViewport("en", "dark", "review-mobile-home", 390, 844);

// Products mega menu
{
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await prep(page, "dark");
  await page.goto(`${BASE}/en`, { waitUntil: "networkidle" });
  await forceTheme(page, "dark");
  await page.locator("header button").filter({ hasText: /^Products$/i }).click();
  await page.waitForTimeout(600);
  await page.screenshot({ path: path.join(OUT, "review-products-mega-menu.png") });
  console.log("saved review-products-mega-menu");
  await page.close();
}

// Mobile menu
{
  const page = await browser.newPage({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
    isMobile: true,
    hasTouch: true,
  });
  await prep(page, "dark");
  await page.goto(`${BASE}/en`, { waitUntil: "networkidle" });
  await forceTheme(page, "dark");
  await page.locator('header button[aria-controls]').click();
  await page.waitForSelector('[role="dialog"]', { timeout: 5000 });
  await page.waitForTimeout(500);
  const text = await page.locator('[role="dialog"]').innerText();
  console.log("mobile menu labels:", text.split("\n").slice(0, 12).join(" | "));
  await page.screenshot({ path: path.join(OUT, "review-mobile-nav-open.png") });
  console.log("saved review-mobile-nav-open");
  await page.close();
}

await browser.close();
console.log("review captures done");
