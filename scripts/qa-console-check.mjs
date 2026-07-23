import { chromium } from "playwright";

const base = process.env.AETHER_BASE_URL || "http://localhost:3000";
const browser = await chromium.launch({ headless: true });
const errors = [];
const viewports = [
  { name: "desktop", width: 1440, height: 1000 },
  { name: "mobile", width: 390, height: 844, isMobile: true },
];

for (const locale of ["en", "ar", "he"]) {
  for (const theme of ["light", "dark"]) {
    for (const viewport of viewports) {
      const label = `${locale}/${theme}/${viewport.name}`;
      const page = await browser.newPage({
        viewport: { width: viewport.width, height: viewport.height },
        isMobile: Boolean(viewport.isMobile),
        hasTouch: Boolean(viewport.isMobile),
      });
      page.on("pageerror", (error) => errors.push(`${label}: ${String(error)}`));
      page.on("console", (message) => {
        if (message.type() === "error") errors.push(`${label}: ${message.text()}`);
      });
      page.on("response", (response) => {
        if (response.status() >= 400) {
          errors.push(`${label}: HTTP ${response.status()} ${response.url()}`);
        }
      });

      await page.addInitScript((selectedTheme) => {
        localStorage.setItem("aether-theme", selectedTheme);
      }, theme);
      await page.goto(`${base}/${locale}`, {
        waitUntil: "networkidle",
        timeout: 60000,
      });
      await page.evaluate(() => document.fonts.ready);

      const documentState = await page.evaluate(() => {
        const root = document.documentElement;
        const overflowingElements = [...document.querySelectorAll("body *")]
          .filter((element) => {
            const rect = element.getBoundingClientRect();
            return rect.width > 0 && (rect.left < -1 || rect.right > root.clientWidth + 1);
          })
          .slice(0, 5)
          .map((element) => ({
            tag: element.tagName.toLowerCase(),
            className: String(element.className).slice(0, 100),
          }));
        const brokenImages = [...document.images]
          .filter((image) => image.complete && image.naturalWidth === 0)
          .map((image) => image.currentSrc || image.src);
        const logoLight = document.querySelector("header .theme-image-light");
        const logoDark = document.querySelector("header .theme-image-dark");
        const bodyStyle = getComputedStyle(document.body);
        const heading = document.querySelector("h1");
        const headingStyle = heading ? getComputedStyle(heading) : null;

        return {
          lang: root.lang,
          dir: root.dir,
          darkClass: root.classList.contains("dark"),
          overflow: root.scrollWidth > root.clientWidth,
          overflowingElements,
          brokenImages,
          logoLightOpacity: logoLight ? getComputedStyle(logoLight).opacity : null,
          logoDarkOpacity: logoDark ? getComputedStyle(logoDark).opacity : null,
          bodyFont: bodyStyle.fontFamily,
          bodyFontSize: Number.parseFloat(bodyStyle.fontSize),
          headingFontSize: headingStyle ? Number.parseFloat(headingStyle.fontSize) : 0,
          obsoleteCopy: /\b(?:Nova|NOVA)\b|AI OS|operating system/.test(document.body.innerText),
        };
      });
      const expectedDirection = locale === "en" ? "ltr" : "rtl";
      const logoCorrect =
        theme === "dark"
          ? documentState.logoLightOpacity === "0" && documentState.logoDarkOpacity === "1"
          : documentState.logoLightOpacity === "1" && documentState.logoDarkOpacity === "0";
      if (
        documentState.lang !== locale ||
        documentState.dir !== expectedDirection ||
        documentState.darkClass !== (theme === "dark") ||
        documentState.overflow ||
        documentState.overflowingElements.length ||
        documentState.brokenImages.length ||
        !logoCorrect ||
        !documentState.bodyFont ||
        documentState.bodyFontSize < 14 ||
        documentState.headingFontSize < 30 ||
        documentState.obsoleteCopy
      ) {
        errors.push(`${label}: invalid page state ${JSON.stringify(documentState)}`);
      }

      const expandedButtons = await page.locator("header button[aria-expanded]").all();
      const visibleExpandedButtons = [];
      for (const button of expandedButtons) {
        if (await button.isVisible()) visibleExpandedButtons.push(button);
      }
      if (!visibleExpandedButtons.length) {
        errors.push(`${label}: no visible navigation menu control`);
      } else {
        const menuButton = visibleExpandedButtons[0];
        await menuButton.click();
        if ((await menuButton.getAttribute("aria-expanded")) !== "true") {
          errors.push(`${label}: navigation menu did not open`);
        }
        if (viewport.isMobile && !(await page.getByRole("dialog").isVisible())) {
          errors.push(`${label}: mobile navigation dialog is not visible`);
        }
        await page.keyboard.press("Escape");
        if ((await menuButton.getAttribute("aria-expanded")) !== "false") {
          errors.push(`${label}: navigation menu did not close with Escape`);
        }
      }

      await page.close();
    }
  }
}

const publicRoutes = [
  "/what-we-do",
  "/artificial-intelligence",
  "/software-engineering",
  "/cloud-infrastructure",
  "/cybersecurity",
  "/data-analytics",
  "/enterprise-technology",
  "/developer-platforms",
  "/industries",
  "/research",
  "/company",
  "/careers",
  "/insights",
  "/contact",
  "/privacy",
  "/terms",
  "/cookies",
  "/accessibility",
  "/candidate-privacy",
  "/academy/applicant-privacy",
  "/academy",
  "/academy/find-your-path",
  "/academy/programs",
  "/academy/programs/school-pathways",
  "/academy/programs/graduate-launch",
  "/academy/programs/university-bridge",
  "/academy/programs/internship-program",
  "/academy/programs/employee-development",
  "/academy/programs/professional-enterprise-training",
  "/academy/learning-paths",
  "/academy/schools",
  "/academy/schools/software-engineering",
  "/academy/schools/artificial-intelligence",
  "/academy/schools/cybersecurity",
  "/academy/schools/cloud-infrastructure",
  "/academy/schools/data",
  "/academy/schools/product-design",
  "/academy/schools/business-technology",
  "/academy/schools/research-advanced-technology",
  "/academy/high-school-students",
  "/academy/high-school-graduates",
  "/academy/university-students",
  "/academy/university-graduates",
  "/academy/professionals",
  "/academy/career-changers",
  "/academy/aether-employees",
  "/academy/organizations",
  "/academy/internships",
  "/academy/employee-development",
  "/academy/professional-training",
  "/academy/enterprise-training",
  "/academy/career-services",
  "/academy/admissions",
  "/academy/scholarships",
  "/academy/student-projects",
  "/academy/faq",
  "/academy/apply",
];

for (const locale of ["en", "ar", "he"]) {
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  const internalLinks = new Set();
  page.on("pageerror", (error) =>
    errors.push(`${locale}/route-smoke: ${String(error)}`),
  );
  page.on("console", (message) => {
    if (message.type() === "error") {
      errors.push(`${locale}/route-smoke: ${message.text()}`);
    }
  });

  for (const route of publicRoutes) {
    const response = await page.goto(`${base}/${locale}${route}`, {
      waitUntil: "networkidle",
      timeout: 60000,
    });
    if (!response?.ok()) {
      errors.push(`${locale}${route}: HTTP ${response?.status() ?? "unknown"}`);
      continue;
    }

    const state = await page.evaluate(() => {
      const root = document.documentElement;
      return {
        lang: root.lang,
        dir: root.dir,
        overflow: root.scrollWidth > root.clientWidth,
        h1: document.querySelectorAll("h1").length,
        canonical: document.querySelectorAll('link[rel="canonical"]').length,
        hreflang: document.querySelectorAll('link[rel="alternate"][hreflang]').length,
        brokenImages: [...document.images].filter(
          (image) => image.complete && image.naturalWidth === 0,
        ).length,
        duplicateIds: [...document.querySelectorAll("[id]")]
          .map((element) => element.id)
          .filter((id, index, ids) => ids.indexOf(id) !== index),
        unnamedControls: [
          ...document.querySelectorAll("button,input,select,textarea"),
        ]
          .filter(
            (element) =>
              !(element instanceof HTMLInputElement && element.type === "hidden"),
          )
          .filter((element) => {
            const labelledBy = element.getAttribute("aria-labelledby");
            const hasLabelledBy =
              labelledBy &&
              labelledBy
                .split(/\s+/)
                .every((id) => document.getElementById(id));
            const hasLabel =
              element.closest("label") ||
              (element.id &&
                document.querySelector(`label[for="${CSS.escape(element.id)}"]`));
            return !(
              hasLabelledBy ||
              hasLabel ||
              element.getAttribute("aria-label") ||
              element.textContent?.trim() ||
              element.getAttribute("title")
            );
          }).length,
        internalLinks: [...document.querySelectorAll("a[href]")]
          .map((anchor) => anchor.href)
          .filter(
            (href) =>
              href.startsWith(location.origin) &&
              !href.includes("/_next/"),
          ),
      };
    });
    state.internalLinks.forEach((href) => internalLinks.add(href));
    const expectedDirection = locale === "en" ? "ltr" : "rtl";
    if (
      state.lang !== locale ||
      state.dir !== expectedDirection ||
      state.overflow ||
      state.h1 !== 1 ||
      state.canonical !== 1 ||
      state.hreflang < 4 ||
      state.brokenImages > 0 ||
      state.duplicateIds.length > 0 ||
      state.unnamedControls > 0
    ) {
      errors.push(`${locale}${route}: invalid route state ${JSON.stringify(state)}`);
    }
  }

  for (const href of internalLinks) {
    const response = await page.request.get(href, { failOnStatusCode: false });
    if (response.status() >= 400) {
      errors.push(`${locale}/broken-link: HTTP ${response.status()} ${href}`);
    }
  }

  const notFoundPage = await browser.newPage({
    viewport: { width: 1280, height: 900 },
  });
  const notFoundResponse = await notFoundPage.goto(
    `${base}/${locale}/phase-2-missing-route-check`,
    { waitUntil: "networkidle", timeout: 60000 },
  );
  const notFoundState = await notFoundPage.evaluate(() => ({
    h1: document.querySelectorAll("h1").length,
    lang: document.documentElement.lang,
    dir: document.documentElement.dir,
  }));
  const expectedNotFoundDirection = locale === "en" ? "ltr" : "rtl";
  if (
    notFoundResponse?.status() !== 404 ||
    notFoundState.h1 !== 1 ||
    notFoundState.lang !== locale ||
    notFoundState.dir !== expectedNotFoundDirection
  ) {
    errors.push(
      `${locale}/404: invalid state ${JSON.stringify({
        status: notFoundResponse?.status(),
        ...notFoundState,
      })}`,
    );
  }
  await notFoundPage.close();
  await page.close();
}

await browser.close();
if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log(
  "Console, hydration, locale direction, responsive overflow, images, typography, theme logos, navigation, and all public routes passed.",
);
