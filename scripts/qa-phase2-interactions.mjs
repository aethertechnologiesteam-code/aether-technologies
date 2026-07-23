import { chromium } from "playwright";

const base = process.env.AETHER_BASE_URL || "http://localhost:3000";
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
const errors = [];

page.on("pageerror", (error) => errors.push(String(error)));
page.on("console", (message) => {
  if (
    message.type() === "error" &&
    !message.text().includes("503 (Service Unavailable)")
  ) {
    errors.push(message.text());
  }
});

await page.goto(`${base}/en/contact`, {
  waitUntil: "networkidle",
  timeout: 60000,
});

await page.locator("form button[type=submit]").click();
const summary = page.locator("form [role=alert]").first();
await summary.waitFor({ state: "visible", timeout: 5000 }).catch(() => {});
if (!(await summary.isVisible())) {
  errors.push("Contact validation summary did not appear.");
}
if (!(await summary.evaluate((element) => element === document.activeElement))) {
  errors.push("Contact validation summary did not receive focus.");
}

await page.locator("#contact-name").fill("Validation Test");
await page.locator("#contact-email").fill("test@example.com");
await page.locator("#contact-organization").fill("Example Organization");
await page.locator("#contact-role").fill("Technology lead");
await page.locator("#contact-region").fill("Example region");
await page.locator("#contact-message").fill(
  "This is a validation-only browser test message with sufficient detail.",
);
await page.locator("#contact-consent").check();
await page.locator("form button[type=submit]").click();
const serviceAlert = page.locator("form > [role=alert]").last();
await serviceAlert.waitFor({ state: "visible", timeout: 10000 }).catch(() => {});
if (!(await serviceAlert.isVisible())) {
  errors.push("The honest unconfigured contact state did not appear.");
}

await page.goto(`${base}/en/insights`, {
  waitUntil: "networkidle",
  timeout: 60000,
});
const search = page.locator("#insights-search");
await search.fill("engineering");
const selectedFilters = await page.locator('button[aria-pressed="true"]').count();
if (selectedFilters !== 1 || !(await search.isVisible())) {
  errors.push("Insights search or category filter state is invalid.");
}
await page.locator('button[aria-pressed="false"]').first().click();
if ((await page.locator('button[aria-pressed="true"]').count()) !== 1) {
  errors.push("Insights category selection is not exclusive.");
}

await page.keyboard.press("Tab");
const hasKeyboardFocus = await page.evaluate(
  () => document.activeElement !== document.body,
);
if (!hasKeyboardFocus) {
  errors.push("Keyboard navigation did not establish visible document focus.");
}

await browser.close();
if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log(
  "Contact validation, honest backend state, insights filtering, and keyboard interaction checks passed.",
);
