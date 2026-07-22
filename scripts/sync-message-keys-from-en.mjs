import { readFileSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const locales = [
  "ar",
  "he",
  "fr",
  "es",
  "de",
  "it",
  "pt-BR",
  "tr",
  "ja",
  "ko",
  "zh-CN",
];

function syncLocaleStructure(base, overlay) {
  const out = {};
  for (const key of Object.keys(base)) {
    const baseVal = base[key];
    const overlayVal = overlay?.[key];
    if (
      baseVal !== null &&
      typeof baseVal === "object" &&
      !Array.isArray(baseVal)
    ) {
      out[key] = syncLocaleStructure(
        baseVal,
        typeof overlayVal === "object" && overlayVal !== null ? overlayVal : {},
      );
    } else {
      out[key] = overlayVal !== undefined ? overlayVal : baseVal;
    }
  }
  return out;
}

function load(name) {
  return JSON.parse(readFileSync(join(root, "messages", `${name}.json`), "utf8"));
}

function save(name, data) {
  writeFileSync(
    join(root, "messages", `${name}.json`),
    `${JSON.stringify(data, null, 4)}\n`,
    "utf8",
  );
}

const en = load("en");

for (const loc of locales) {
  const current = load(loc);
  const merged = syncLocaleStructure(en, current);
  save(loc, merged);
}

console.log(
  `Synced ${locales.length} locale files to en.json structure (translations preserved, extras pruned).`,
);
