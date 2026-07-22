/**
 * Deep-merge flat or nested overlays into messages/{locale}.json
 *
 * Usage:
 *   node scripts/apply-locale-overlays.mjs ar scripts/overlays/ar.json
 *   node scripts/apply-locale-overlays.mjs fr scripts/overlays/fr-core.json scripts/overlays/fr-pages.json
 */
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const [locale, ...overlayPaths] = process.argv.slice(2);

if (!locale || overlayPaths.length === 0) {
  console.error(
    "Usage: node scripts/apply-locale-overlays.mjs <locale> <overlay.json> [...more]",
  );
  process.exit(1);
}

function setPath(obj, path, value) {
  const parts = path.split(".");
  let cur = obj;
  for (let i = 0; i < parts.length - 1; i++) {
    const p = parts[i];
    if (cur[p] == null || typeof cur[p] !== "object") cur[p] = {};
    cur = cur[p];
  }
  cur[parts[parts.length - 1]] = value;
}

function deepMerge(target, source) {
  for (const [k, v] of Object.entries(source)) {
    if (v && typeof v === "object" && !Array.isArray(v)) {
      if (!target[k] || typeof target[k] !== "object") target[k] = {};
      deepMerge(target[k], v);
    } else {
      target[k] = v;
    }
  }
}

function isFlatMap(obj) {
  return Object.keys(obj).every(
    (k) => k.includes(".") && typeof obj[k] !== "object",
  );
}

const targetPath = join(root, "messages", `${locale}.json`);
if (!existsSync(targetPath)) {
  console.error(`Missing ${targetPath}`);
  process.exit(1);
}

const target = JSON.parse(readFileSync(targetPath, "utf8"));
let applied = 0;

for (const rel of overlayPaths) {
  const full = join(root, rel);
  if (!existsSync(full)) {
    console.error(`Missing overlay ${full}`);
    process.exit(1);
  }
  const overlay = JSON.parse(readFileSync(full, "utf8"));
  if (isFlatMap(overlay) || Object.keys(overlay).some((k) => k.includes("."))) {
    for (const [path, value] of Object.entries(overlay)) {
      if (typeof value === "object") continue;
      setPath(target, path, value);
      applied++;
    }
  } else {
    const before = JSON.stringify(target);
    deepMerge(target, overlay);
    // approximate count
    applied += Object.keys(overlay).length;
    if (before === JSON.stringify(target)) {
      /* no-op */
    }
  }
  console.log(`Merged ${rel}`);
}

writeFileSync(targetPath, `${JSON.stringify(target, null, 2)}\n`, "utf8");
console.log(`Wrote ${targetPath} (applied ~${applied} paths)`);
