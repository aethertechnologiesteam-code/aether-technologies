import http from "node:http";

function get(path) {
  return new Promise((resolve, reject) => {
    http
      .get(`http://localhost:3002${path}`, (res) => {
        let body = "";
        res.on("data", (c) => (body += c));
        res.on("end", () =>
          resolve({ status: res.statusCode, body, path }),
        );
      })
      .on("error", reject);
  });
}

const paths = [
  "/ar/nova",
  "/he/nova",
  "/fr/nova",
  "/fr/terms",
  "/ar/applications",
  "/ar/workflows",
  "/ar/products",
];

const phrases = [
  "Flagship Platform",
  "Join updates",
  "Intelligence integrated across the system",
  "Explore the vision",
  "Join the preview list",
];

for (const path of paths) {
  const { status, body } = await get(path);
  const hits = phrases.filter((p) => body.includes(p));
  const dir = (body.match(/dir="(rtl|ltr)"/) || [])[1] || "";
  const lang = (body.match(/lang="([^"]+)"/) || [])[1] || "";
  const arabic = /[\u0600-\u06FF]/.test(body);
  const hebrew = /[\u0590-\u05FF]/.test(body);
  console.log(
    JSON.stringify({
      path,
      status,
      dir,
      lang,
      hits,
      arabic,
      hebrew,
      hasWorkspaceHub: body.includes("Workspace Hub"),
    }),
  );
}
