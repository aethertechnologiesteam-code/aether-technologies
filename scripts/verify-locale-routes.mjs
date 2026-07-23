import http from "node:http";

const base = process.env.AETHER_BASE_URL || "http://localhost:3000";
const routes = [
  "",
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

function get(path) {
  return new Promise((resolve, reject) => {
    http
      .get(`${base}${path}`, (response) => {
        let body = "";
        response.on("data", (chunk) => (body += chunk));
        response.on("end", () => resolve({ status: response.statusCode, body }));
      })
      .on("error", reject);
  });
}

let failed = false;
for (const locale of ["en", "ar", "he"]) {
  for (const route of routes) {
    const path = `/${locale}${route}`;
    const { status, body } = await get(path);
    if (status !== 200) {
      console.error("FAIL status", path, status);
      failed = true;
    }
    if (/\b(?:Nova|NOVA)\b|AI OS|operating system/.test(body)) {
      console.error("FAIL obsolete public copy", path);
      failed = true;
    }
  }

  const { body } = await get(`/${locale}`);
  const direction = (body.match(/dir="(rtl|ltr)"/) || [])[1];
  const language = (body.match(/lang="([^"]+)"/) || [])[1];
  const expectedDirection = locale === "en" ? "ltr" : "rtl";
  if (direction !== expectedDirection || language !== locale) {
    console.error("FAIL locale document attributes", locale, { direction, language });
    failed = true;
  }
}

process.exit(failed ? 1 : 0);
