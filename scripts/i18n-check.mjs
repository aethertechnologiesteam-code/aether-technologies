/**
 * Translation completeness check for active locales.
 * - Key parity vs English
 * - Empty values
 * - Extra/orphan keys
 * - Suspicious values still identical to English (marketing copy)
 *
 * Exit 1 when required issues are found.
 *
 * Usage: node scripts/i18n-check.mjs
 *        node scripts/i18n-check.mjs --strict-identical
 */
import { readFileSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const locales = ["ar", "he"];
const strictIdentical = process.argv.includes("--strict-identical");

/** Values allowed to remain identical to English (brand and technical names). */
const brandExact = new Set([
  "Aether",
  "Aether Technologies",
  "Aether Academy",
  "Aether Intelligence",
  "Aether Work",
  "Aether Cloud",
  "Aether Security",
  "Aether Write",
  "Aether Sheets",
  "Aether Present",
  "Aether Mail",
  "Aether Teams",
  "Aether Projects",
  "Aether Labs",
  "Aether Code",
  "Aether AI Studio",
  "Intelligence Fabric",
  "Action Broker",
  "Intent Engine",
  "Model Router",
  "Provenance Ledger",
  "Connector SDK",
  "SDK",
  "API",
  "APIs",
  "OS",
  "AI",
  "FAQ",
  "Documentation",
  "Community",
  "Marketplace",
  "Publications",
  "Culture",
  "Brand",
  "Responsible AI",
  "Workspace Hub",
  "Create",
  "Slides",
  "Notes",
  "Data",
  "Research",
  "Knowledge",
  "Design",
  "Video",
  "Audio",
  "Media",
  "Code",
  "Assistant",
  "Automation",
  "Model & Template Catalog",
  "Meetings",
  "Mail",
  "Calendar",
  "Browser",
  "Files",
  "Store",
  "Security",
  "Settings",
  "Devices",
  "Backup",
  "Performance",
  "Capture",
  "Continuum",
  "Space",
  ".",
  " · ",
  "·",
  "https://",
  "500",
  "name@company.com",
]);

function isBrandOnly(value) {
  const v = String(value).trim();
  if (!v) return true;
  if (brandExact.has(v)) return true;
  // Numeric codes / punctuation-only
  if (/^[\d.\-–—]+$/.test(v)) return true;
  // Short brand / technical labels (≤ 4 tokens).
  if (
    /^(Aether|Intelligence|Action|Intent|Model|Provenance|Connector)/.test(
      v,
    ) &&
    v.split(/\s+/).length <= 4
  ) {
    return true;
  }
  // Academy product names and learning-level labels intentionally retained in Latin.
  if (/^School of /.test(v)) return true;
  if (/Program$/.test(v) || /Training$/.test(v) || /Pathways$/.test(v)) {
    return true;
  }
  if (/^Level \d+ — /.test(v)) return true;
  // Short technical/UI labels without sentence punctuation (≤ 5 tokens).
  if (
    v.split(/\s+/).length <= 5 &&
    !/[.!?…]/.test(v) &&
    /^[\w /,&+–—\-()'’]+$/i.test(v)
  ) {
    return true;
  }
  return false;
}

function deepEntries(obj, prefix = "", out = []) {
  for (const [k, v] of Object.entries(obj)) {
    const path = prefix ? `${prefix}.${k}` : k;
    if (v !== null && typeof v === "object" && !Array.isArray(v)) {
      deepEntries(v, path, out);
    } else {
      out.push([path, v == null ? "" : String(v)]);
    }
  }
  return out;
}

function load(name) {
  const path = join(root, "messages", `${name}.json`);
  if (!existsSync(path)) throw new Error(`Missing ${path}`);
  return JSON.parse(readFileSync(path, "utf8"));
}

const en = load("en");
const enEntries = deepEntries(en);
const enMap = Object.fromEntries(enEntries);
const enKeys = enEntries.map(([k]) => k);

let failed = false;
const report = [];

console.log(`i18n:check — en leaf keys: ${enKeys.length}`);
console.log(`active locales: ${locales.join(", ")}`);
console.log(`strict identical: ${strictIdentical}`);

for (const loc of locales) {
  let data;
  try {
    data = load(loc);
  } catch (e) {
    console.error(`FAIL ${loc}: ${e.message}`);
    failed = true;
    continue;
  }

  const entries = deepEntries(data);
  const locMap = Object.fromEntries(entries);
  const locKeys = entries.map(([k]) => k);
  const enSet = new Set(enKeys);
  const locSet = new Set(locKeys);

  const missing = enKeys.filter((k) => !locSet.has(k));
  const extra = locKeys.filter((k) => !enSet.has(k));
  const empty = entries
    .filter(([, v]) => !String(v).trim())
    .map(([k]) => k);

  const identical = enKeys.filter((k) => {
    if (!locSet.has(k)) return false;
    const ev = enMap[k];
    const lv = locMap[k];
    if (lv !== ev) return false;
    if (isBrandOnly(ev)) return false;
    return true;
  });

  const issues = [];
  if (missing.length) {
    failed = true;
    issues.push(`missing=${missing.length}`);
  }
  if (extra.length) {
    failed = true;
    issues.push(`extra=${extra.length}`);
  }
  if (empty.length) {
    failed = true;
    issues.push(`empty=${empty.length}`);
  }
  if (identical.length) {
    if (strictIdentical) {
      failed = true;
      issues.push(`identical-to-en=${identical.length}`);
    } else {
      issues.push(`warn-identical-to-en=${identical.length}`);
    }
  }

  const line = issues.length
    ? `${strictIdentical && identical.length ? "FAIL" : missing.length || extra.length || empty.length ? "FAIL" : "WARN"} ${loc}: keys=${locKeys.length} ${issues.join(" ")}`
    : `OK ${loc}: ${locKeys.length} keys, no structural issues`;
  console.log(line);

  if (missing.length)
    console.log(`  missing sample: ${missing.slice(0, 8).join(", ")}`);
  if (extra.length)
    console.log(`  extra sample: ${extra.slice(0, 8).join(", ")}`);
  if (empty.length)
    console.log(`  empty sample: ${empty.slice(0, 8).join(", ")}`);
  if (identical.length) {
    console.log(`  identical-to-en sample: ${identical.slice(0, 12).join(", ")}`);
    report.push({ locale: loc, identical });
  }
}

if (report.length) {
  const out = join(root, "scripts", ".i18n-identical-report.json");
  const { writeFileSync } = await import("node:fs");
  writeFileSync(
    out,
    JSON.stringify(
      Object.fromEntries(report.map((r) => [r.locale, r.identical])),
      null,
      2,
    ),
  );
  console.log(`Wrote identical-key report: ${out}`);
}

if (failed) {
  console.error("\ni18n:check FAILED");
  process.exit(1);
}

console.log("\ni18n:check PASSED");
process.exit(0);
