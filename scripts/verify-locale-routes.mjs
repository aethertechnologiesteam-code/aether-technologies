import http from "node:http";

function get(path) {
  return new Promise((resolve, reject) => {
    http
      .get(`http://localhost:3002${path}`, (res) => {
        let body = "";
        res.on("data", (c) => (body += c));
        res.on("end", () => resolve({ status: res.statusCode, body }));
      })
      .on("error", reject);
  });
}

const phrases = [
  "Flagship Platform",
  "Join updates",
  "Intelligence integrated across the system",
  "Explore the vision",
  "Join the preview list",
];

const routes = [
  "/",
  "/nova",
  "/products",
  "/ai",
  "/developers",
  "/research",
  "/about",
  "/careers",
  "/newsroom",
  "/support",
  "/contact",
  "/privacy",
  "/terms",
  "/cookie-policy",
  "/responsible-ai",
  "/accessibility",
  "/security",
  "/security-reporting",
];

let failed = false;

for (const loc of ["ar", "he", "fr", "en"]) {
  for (const route of routes) {
    const path = `/${loc}${route === "/" ? "" : route}`;
    const { status, body } = await get(path || `/${loc}`);
    if (status !== 200) {
      console.error("FAIL status", path, status);
      failed = true;
      continue;
    }
    if (loc !== "en" && route === "/nova") {
      const hits = phrases.filter((p) => body.includes(p));
      if (hits.length) {
        console.error("FAIL english phrases", path, hits);
        failed = true;
      }
    }
  }
  const home = await get(`/${loc}`);
  const dir = (home.body.match(/dir="(rtl|ltr)"/) || [])[1];
  const lang = (home.body.match(/lang="([^"]+)"/) || [])[1];
  const expectDir = loc === "ar" || loc === "he" ? "rtl" : "ltr";
  if (dir !== expectDir || lang !== loc) {
    console.error("FAIL dir/lang", loc, { dir, lang, expectDir });
    failed = true;
  } else {
    console.log("OK", loc, "dir/lang", dir, lang);
  }
}

const arNova = await get("/ar/nova");
console.log(
  "AR nova sample includes Arabic:",
  /[\u0600-\u06FF]/.test(arNova.body),
);
console.log(
  "AR nova forbidden hits:",
  phrases.filter((p) => arNova.body.includes(p)),
);

process.exit(failed ? 1 : 0);
