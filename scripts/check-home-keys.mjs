import fs from "node:fs";
import path from "node:path";

const en = JSON.parse(
  fs.readFileSync(path.join("messages", "en.json"), "utf8"),
);

const sectionFiles = fs
  .readdirSync("components/sections")
  .filter((f) => f.endsWith(".tsx"))
  .map((f) => path.join("components", "sections", f));

const files = ["components/hero/aether-hero.tsx", ...sectionFiles];
const missing = [];

function get(obj, dotted) {
  return dotted.split(".").reduce((a, k) => (a == null ? a : a[k]), obj);
}

for (const file of files) {
  const src = fs.readFileSync(file, "utf8");
  const nsMatch =
    src.match(/getTranslations\(["'](home\.[^"']+)["']\)/) ||
    src.match(/useTranslations\(["'](home\.[^"']+)["']\)/);
  if (!nsMatch) continue;
  const ns = nsMatch[1];
  const obj = get(en, ns);
  const keys = [...src.matchAll(/\bt\([`'"]([^`'"]+)[`'"]/g)].map((m) => m[1]);
  for (const k of keys) {
    if (k.includes("${")) continue;
    if (get(obj, k) == null) missing.push(`${ns}.${k} @ ${file}`);
  }
}

if (missing.length) {
  console.error("Missing keys:\n" + missing.join("\n"));
  process.exit(1);
}
console.log("All scanned home keys present");
