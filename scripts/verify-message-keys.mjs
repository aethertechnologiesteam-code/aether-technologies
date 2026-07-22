import { readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
// Active (selectable) locales must have complete key parity with en.
const locales = ["ar", "he", "fr"];

function deepKeys(obj, prefix = "") {
  return Object.keys(obj)
    .sort()
    .flatMap((k) => {
      const path = prefix ? `${prefix}.${k}` : k;
      const v = obj[k];
      if (v !== null && typeof v === "object" && !Array.isArray(v)) {
        return deepKeys(v, path);
      }
      return [path];
    });
}

function load(name) {
  const raw = readFileSync(join(root, "messages", `${name}.json`), "utf8");
  return JSON.parse(raw);
}

const en = load("en");
const enKeys = deepKeys(en);
let failed = false;

console.log(`en.json leaf keys: ${enKeys.length}`);
console.log(`en.json top-level: ${Object.keys(en).sort().join(", ")}`);

for (const loc of locales) {
  let data;
  try {
    data = load(loc);
  } catch (e) {
    console.error(`FAIL ${loc}: ${e.message}`);
    failed = true;
    continue;
  }

  const keys = deepKeys(data);
  const enSet = new Set(enKeys);
  const locSet = new Set(keys);
  const missing = enKeys.filter((k) => !locSet.has(k));
  const extra = keys.filter((k) => !enSet.has(k));

  const requiredSections = ["nav", "home", "common", "meta", "status", "cookies"];
  const missingTop = requiredSections.filter((s) => !(s in data));

  if (missing.length || extra.length || missingTop.length) {
    failed = true;
    console.error(
      `FAIL ${loc}: keys=${keys.length} missing=${missing.length} extra=${extra.length} missingTop=${missingTop.join(",") || "none"}`,
    );
    if (missing.length)
      console.error(`  missing sample: ${missing.slice(0, 10).join(", ")}`);
    if (extra.length)
      console.error(`  extra sample: ${extra.slice(0, 10).join(", ")}`);
  } else {
    console.log(`OK ${loc}: ${keys.length} leaf keys match en.json`);
  }
}

process.exit(failed ? 1 : 0);
