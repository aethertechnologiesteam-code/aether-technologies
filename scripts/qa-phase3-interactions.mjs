import { chromium } from "playwright";

const base = process.env.AETHER_BASE_URL || "http://localhost:3000";
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
const errors = [];

page.on("console", (message) => {
  if (
    message.type() === "error" &&
    !message.text().includes("503 (Service Unavailable)")
  ) {
    errors.push(message.text());
  }
});
page.on("pageerror", (error) => errors.push(error.message));

async function open(path) {
  await page.goto(`${base}${path}`, { waitUntil: "networkidle", timeout: 90000 });
}

await open("/en/academy/find-your-path");
const pathForm = page.locator("form");
await pathForm
  .locator('input[name="educationalStage"][value="highSchoolGraduate"]')
  .check();
await pathForm.locator('input[name="experienceLevel"][value="beginner"]').check();
await pathForm.locator('input[name="primaryGoal"][value="buildSkills"]').check();
await pathForm.locator('button[type="submit"]').click();
await pathForm
  .locator('input[name="weeklyAvailability"][value="tenToTwenty"]')
  .check();
await pathForm.locator('input[name="learningMode"][value="hybrid"]').check();
await pathForm
  .locator('input[name="fieldsOfInterest"][value="softwareEngineering"]')
  .check();
await pathForm.locator('button[type="submit"]').click();
await pathForm.locator('input[name="desiredDuration"][value="medium"]').check();
await pathForm.locator('input[name="internshipInterest"][value="maybe"]').check();
await pathForm
  .locator('input[name="technicalEnglishConfidence"][value="working"]')
  .check();
await pathForm.locator('button[type="submit"]').click();
await page.locator("#path-result-title").waitFor();
if ((await page.locator('article button[type="button"]').count()) < 2) {
  throw new Error("Find Your Path restart and print controls were not rendered.");
}
if ((await page.locator('article aside').count()) === 0) {
  throw new Error("Find Your Path informational disclaimer was not rendered.");
}

await open("/en/academy/apply");
const application = page.locator("form");
if ((await application.locator('input[type="file"]').count()) !== 0) {
  throw new Error("Academy application unexpectedly exposes a file input.");
}

await application.locator('button[type="button"].btn-primary').click();
await page.locator('[role="alert"]').first().waitFor();
if (
  !(await page.locator('[role="alert"]').first().evaluate(
    (element) => element === document.activeElement,
  ))
) {
  throw new Error("Application validation summary did not receive focus.");
}

await application.locator('input[name="fullName"]').fill("Academy Test");
await application.locator('input[name="email"]').fill("academy@example.com");
await application.locator('input[name="phone"]').fill("+1 555 010 0200");
await application.locator('input[name="countryRegion"]').fill("Test Region");
await application.locator('input[name="city"]').fill("Test City");
await application.locator('input[name="ageEligible"]').check();
await application.locator('button[type="button"].btn-primary').click();

await application.locator('select[name="educationalStage"]').selectOption("universityGraduate");
await application.locator('select[name="graduationStatus"]').selectOption("graduated");
await application.locator('select[name="experienceLevel"]').selectOption("intermediate");
await application.locator('button[type="button"].btn-primary').click();

await application.locator('select[name="preferredProgram"]').selectOption("universityBridge");
await application
  .locator('input[name="areasOfInterest"][value="softwareEngineering"]')
  .check();
await application.locator('select[name="weeklyAvailability"]').selectOption("tenToTwenty");
await application.locator('select[name="learningMode"]').selectOption("hybrid");
await application.locator('select[name="englishConfidence"]').selectOption("working");
await application.locator('button[type="button"].btn-primary').click();

await application
  .locator('textarea[name="motivation"]')
  .fill(
    "I want to strengthen practical engineering capability through structured learning, applied work, and professional review.",
  );
await application.locator('input[name="privacyConsent"]').check();
await application.locator('input[name="processingConsent"]').check();
await application.locator('button[type="button"].btn-primary').click();
await application.locator('button[type="submit"]').click();
await page.locator('[role="alert"]').last().waitFor();

await page.setViewportSize({ width: 390, height: 844 });
await open("/ar/academy");
const academyMenu = page.locator('main button[aria-expanded]').first();
await academyMenu.click();
await page.keyboard.press("Escape");
if (!(await academyMenu.evaluate((element) => element === document.activeElement))) {
  throw new Error("Academy mobile menu did not restore focus after Escape.");
}
const overflow = await page.evaluate(
  () => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
);
if (overflow) throw new Error("Academy Arabic mobile page has horizontal overflow.");

await browser.close();

if (errors.length) {
  throw new Error(`Phase 3 browser errors:\n${errors.join("\n")}`);
}

console.log(
  "Academy recommendation, application validation, honest backend state, mobile focus, RTL, and overflow checks passed.",
);
