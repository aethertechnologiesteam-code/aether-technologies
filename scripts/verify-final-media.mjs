import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";

const base = process.env.AETHER_BASE_URL || "http://localhost:3000";
const out = path.resolve("qa-screenshots");
fs.mkdirSync(out, { recursive: true });

const mediaFinal = {
  corporateHero: "/media/final/01-corporate-hero.jpg",
  companyAbout: "/media/final/02-company-about.jpg",
  softwareEngineering: "/media/final/03-software-engineering.jpg",
  artificialIntelligence: "/media/final/04-artificial-intelligence.jpg",
  cloudInfrastructure: "/media/final/05-cloud-infrastructure.jpg",
  cybersecurity: "/media/final/06-cybersecurity.jpg",
  dataAnalytics: "/media/final/07-data-analytics.jpg",
  researchEnvironment: "/media/final/08-research-environment.jpg",
  academyHero: "/media/final/09-academy-hero.jpg",
  academyAppliedProjects: "/media/final/10-academy-applied-projects.jpg",
  workplaceReadiness: "/media/final/11-workplace-readiness.jpg",
  careerMentorship: "/media/final/12-career-mentorship.jpg",
};

console.log("=== Disk: public/media/final ===");
for (const src of Object.values(mediaFinal)) {
  const file = path.join("public", src.replace(/^\//, "").replaceAll("/", path.sep));
  console.log(fs.existsSync(file) ? "OK" : "MISSING", src);
}

console.log("\n=== Forbidden old folders ===");
for (const d of ["corporate", "academy", "research", "optimized"]) {
  const p = path.join("public/media", d);
  console.log(fs.existsSync(p) ? "STILL EXISTS (bad)" : "gone", d);
}

function decodeNextImageSrc(src) {
  if (!src) return null;
  try {
    const u = new URL(src, "http://localhost");
    const raw = u.searchParams.get("url");
    return raw ? decodeURIComponent(raw) : src;
  } catch {
    return src;
  }
}

const checks = [
  { route: "/en", label: "homepageHero", src: mediaFinal.corporateHero },
  { route: "/en", label: "researchHome", src: mediaFinal.researchEnvironment },
  { route: "/en/company", label: "companyAbout", src: mediaFinal.companyAbout },
  { route: "/en/research", label: "research", src: mediaFinal.researchEnvironment },
  { route: "/en/software-engineering", label: "softwareEngineering", src: mediaFinal.softwareEngineering },
  { route: "/en/artificial-intelligence", label: "artificialIntelligence", src: mediaFinal.artificialIntelligence },
  { route: "/en/cloud-infrastructure", label: "cloudInfrastructure", src: mediaFinal.cloudInfrastructure },
  { route: "/en/cybersecurity", label: "cybersecurity", src: mediaFinal.cybersecurity },
  { route: "/en/data-analytics", label: "dataAnalytics", src: mediaFinal.dataAnalytics },
  { route: "/en/academy", label: "academyHero", src: mediaFinal.academyHero },
  { route: "/en/academy", label: "appliedLearning", src: mediaFinal.academyAppliedProjects },
  { route: "/en/academy", label: "mentorship", src: mediaFinal.careerMentorship },
  { route: "/en/academy", label: "workplaceReadiness", src: mediaFinal.workplaceReadiness },
  { route: "/en/academy/career-services", label: "careerServices", src: mediaFinal.careerMentorship },
];

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 1100 } });
const results = [];
const failures = [];

for (const check of checks) {
  await page.goto(`${base}${check.route}`, { waitUntil: "networkidle", timeout: 90000 });
  const encoded = encodeURIComponent(check.src);
  const locator = page.locator(`img[src*="${encoded}"]`).first();
  const count = await page.locator(`img[src*="${encoded}"]`).count();
  if (count < 1) {
    failures.push(`${check.label}: no img for ${check.src} on ${check.route}`);
    results.push({ ...check, ok: false, count: 0 });
    continue;
  }
  await locator.scrollIntoViewIfNeeded();
  await locator.waitFor({ state: "visible", timeout: 15000 });
  await locator.evaluate(async (el) => {
    if (el instanceof HTMLImageElement) {
      if (!el.complete) {
        await new Promise((resolve, reject) => {
          el.addEventListener("load", resolve, { once: true });
          el.addEventListener("error", reject, { once: true });
        });
      }
      await el.decode().catch(() => undefined);
    }
  });
  await page.waitForTimeout(100);
  const meta = await locator.evaluate((el) => ({
    src: el.getAttribute("src"),
    naturalWidth: el.naturalWidth,
    complete: el.complete,
    placeholderNearby: Boolean(
      el.closest("figure")?.querySelector(".editorial-media__placeholder"),
    ),
    caption: Boolean(el.closest("figure")?.querySelector("figcaption")),
  }));
  meta.finalSrc = decodeNextImageSrc(meta.src);
  const ok =
    meta.finalSrc === check.src &&
    meta.naturalWidth > 0 &&
    !meta.placeholderNearby &&
    !meta.caption;
  if (!ok) failures.push(`${check.label}: ${JSON.stringify(meta)}`);
  results.push({ ...check, ok, ...meta, count });
  const figure = locator.locator("xpath=ancestor::figure[1]");
  if (await figure.count()) {
    await figure.screenshot({
      path: path.join(out, `final-media-${check.label}.png`),
    });
  } else {
    await locator.screenshot({
      path: path.join(out, `final-media-${check.label}.png`),
    });
  }
}

await page.goto(`${base}/en/academy`, { waitUntil: "networkidle", timeout: 90000 });
const appliedEncoded = encodeURIComponent(mediaFinal.academyAppliedProjects);
const appliedCount = await page.locator(`img[src*="${appliedEncoded}"]`).count();
if (appliedCount !== 1) {
  failures.push(
    `adjacent rule: expected exactly 1 render of asset 10 on /academy, got ${appliedCount}`,
  );
}

// No stale path references in HTML of key pages
for (const route of ["/en", "/en/academy", "/en/research", "/en/company"]) {
  await page.goto(`${base}${route}`, { waitUntil: "domcontentloaded", timeout: 60000 });
  const html = await page.content();
  for (const bad of ["/media/corporate/", "/media/academy/", "/media/research/", "/media/optimized/"]) {
    if (html.includes(bad)) failures.push(`${route} still references ${bad}`);
  }
}

await browser.close();

const map = {
  "01-corporate-hero.jpg": ["Homepage Hero"],
  "02-company-about.jpg": ["Company / About"],
  "03-software-engineering.jpg": ["Software Engineering"],
  "04-artificial-intelligence.jpg": ["Artificial Intelligence"],
  "05-cloud-infrastructure.jpg": ["Cloud & Infrastructure"],
  "06-cybersecurity.jpg": ["Cybersecurity"],
  "07-data-analytics.jpg": ["Data & Analytics"],
  "08-research-environment.jpg": ["Research", "Homepage Research preview"],
  "09-academy-hero.jpg": ["Academy Hero"],
  "10-academy-applied-projects.jpg": [
    "Applied Learning",
    "Project Types (registry only — not rendered adjacent to Applied Learning)",
  ],
  "11-workplace-readiness.jpg": ["Workplace Readiness"],
  "12-career-mentorship.jpg": ["Mentorship", "Career Services"],
};

fs.writeFileSync(
  path.join(out, "final-media-verify.json"),
  JSON.stringify({ results, failures, map, mediaFinal }, null, 2),
);

console.log(JSON.stringify({ results, failures }, null, 2));
console.log("\n=== FINAL MEDIA MAP ===");
for (const [file, uses] of Object.entries(map)) {
  console.log(`/media/final/${file}`);
  for (const use of uses) console.log(`  → ${use}`);
}

if (failures.length) {
  console.error("FAILURES:\n" + failures.join("\n"));
  process.exit(1);
}
console.log("\nAll final media checks passed.");
