/**
 * Visual QA capture script for Aether Technologies corporate site.
 */
import { chromium } from "playwright";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(__dirname, "..", "qa-screenshots");
const BASE = process.env.AETHER_BASE_URL || "http://localhost:3000";

async function setTheme(page, theme) {
  await page.addInitScript((t) => {
    try {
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
    } catch {}
    document.documentElement.classList.toggle("dark", t === "dark");
    document.documentElement.style.colorScheme = t;
  }, theme);
}

async function goto(page, urlPath, theme) {
  await setTheme(page, theme);
  await page.goto(`${BASE}${urlPath}`, {
    waitUntil: "domcontentloaded",
    timeout: 90000,
  });
  await page.waitForTimeout(1200);
  // Force theme class after hydration
  await page.evaluate((t) => {
    localStorage.setItem("aether-theme", t);
    document.documentElement.classList.toggle("dark", t === "dark");
    document.documentElement.style.colorScheme = t;
  }, theme);
  await page.waitForTimeout(500);
}

async function fullPage(page, name) {
  await page.screenshot({
    path: path.join(OUT, `${name}.png`),
    fullPage: true,
  });
  console.log("saved", name);
}

async function main() {
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch({ headless: true });

  for (const theme of ["dark", "light"]) {
    const page = await browser.newPage({
      viewport: { width: 1440, height: 900 },
      deviceScaleFactor: 1,
    });
    await goto(page, "/en", theme);
    await fullPage(page, `01-home-desktop-${theme}-1440`);
    await page.close();
  }

  for (const theme of ["dark", "light"]) {
    const page = await browser.newPage({
      viewport: { width: 390, height: 844 },
      deviceScaleFactor: 2,
      isMobile: true,
      hasTouch: true,
    });
    await goto(page, "/en", theme);
    await fullPage(page, `02-home-mobile-${theme}-390`);
    await page.close();
  }

  {
    const page = await browser.newPage({
      viewport: { width: 1440, height: 900 },
    });
    await goto(page, "/ar", "dark");
    await fullPage(page, `03-home-arabic-rtl-desktop`);
    await page.close();
  }

  {
    const page = await browser.newPage({
      viewport: { width: 1440, height: 900 },
    });
    await goto(page, "/he", "dark");
    await fullPage(page, `04-home-hebrew-rtl-desktop`);
    await page.close();
  }

  {
    const page = await browser.newPage({
      viewport: { width: 1440, height: 900 },
    });
    await goto(page, "/en", "dark");
    const productsBtn = page
      .locator("header button")
      .filter({ hasText: /^Products$/i })
      .first();
    await productsBtn.click();
    await page.waitForTimeout(700);
    await page.screenshot({
      path: path.join(OUT, "05-products-mega-menu.png"),
      fullPage: false,
    });
    console.log("saved 05-products-mega-menu");
    await page.close();
  }

  {
    const page = await browser.newPage({
      viewport: { width: 390, height: 844 },
      deviceScaleFactor: 2,
      isMobile: true,
      hasTouch: true,
    });
    await goto(page, "/en", "dark");
    const menuBtn = page.locator("header button").filter({ hasText: /menu/i }).first();
    if (await menuBtn.count()) {
      await menuBtn.click();
    } else {
      // Fallback: last header button often the hamburger
      await page.locator("header button").last().click();
    }
    await page.waitForTimeout(700);
    await page.screenshot({
      path: path.join(OUT, "06-mobile-nav-open.png"),
      fullPage: false,
    });
    console.log("saved 06-mobile-nav-open");
    await page.close();
  }

  {
    const page = await browser.newPage({
      viewport: { width: 1440, height: 900 },
    });
    await goto(page, "/en", "dark");

    async function sectionShot(id, name) {
      const title = page.locator(`#${id}`).first();
      await title.waitFor({ state: "visible", timeout: 20000 });
      await title.scrollIntoViewIfNeeded();
      await page.waitForTimeout(500);
      const section = page.locator("section").filter({ has: title }).first();
      await section.screenshot({ path: path.join(OUT, `${name}.png`) });
      console.log("saved", name);
    }

    await sectionShot("nova-chapter-title", "07-nova-chapter");
    await sectionShot("ecosystem-title", "08-ecosystem-chapter");
    await sectionShot("developers-home-title", "09-developers-chapter");

    const final = page.locator("#final-cta-title").first();
    await final.scrollIntoViewIfNeeded();
    await page.waitForTimeout(400);
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.waitForTimeout(600);
    const cta = page.locator("section").filter({ has: page.locator("#final-cta-title") }).first();
    const footer = page.locator("footer").first();
    const ctaBox = await cta.boundingBox();
    const footBox = await footer.boundingBox();
    if (ctaBox && footBox) {
      const y = Math.max(0, Math.min(ctaBox.y, footBox.y) - 16);
      const bottom = footBox.y + footBox.height;
      await page.screenshot({
        path: path.join(OUT, "10-final-cta-footer.png"),
        clip: {
          x: 0,
          y,
          width: 1440,
          height: Math.min(bottom - y + 16, 2800),
        },
      });
      console.log("saved 10-final-cta-footer");
    }

    await page.close();
  }

  await browser.close();
  console.log("DONE", OUT);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
