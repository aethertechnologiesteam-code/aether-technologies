import { chromium } from "playwright";

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
const errors = [];
page.on("pageerror", (e) => errors.push(String(e)));
page.on("console", (m) => {
  if (m.type() === "error") errors.push(m.text());
});

await page.goto("http://localhost:3002/en", {
  waitUntil: "networkidle",
  timeout: 60000,
});
await page.evaluate(() => {
  localStorage.setItem("aether-theme", "light");
  document.documentElement.classList.remove("dark");
});
await page.reload({ waitUntil: "networkidle" });
await page.waitForTimeout(1200);

await page.goto("http://localhost:3002/en/nova", {
  waitUntil: "networkidle",
  timeout: 60000,
});
await page.waitForTimeout(800);
await page.evaluate(async () => {
  for (let y = 0; y < document.body.scrollHeight; y += 700) {
    window.scrollTo(0, y);
    await new Promise((r) => setTimeout(r, 60));
  }
});

const srcs = await page.evaluate(() =>
  [
    ...new Set(
      [...document.querySelectorAll("img")]
        .map((i) => i.currentSrc || i.src)
        .filter((s) => s.includes("nova-desktop"))
        .map((s) => {
          const m = s.match(/nova-desktop[^&?"']+/);
          return m ? m[0] : s;
        }),
    ),
  ],
);

console.log(JSON.stringify({ errors, srcs }, null, 2));
await browser.close();
if (errors.length) process.exit(1);
