import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

/** Pure RN styles — not warehouse calculation logic. */
const UTILS_EXCLUSIONS = new Set(["utils/theme-styles.ts"]);

const EXTRA_REQUIRED = [
  "modules/asks/utils/format-date.ts",
  "modules/auth/utils/token.ts",
  "modules/asks/components/forms/create-ask-form/schema.ts",
  "modules/poses/components/forms/create-pos-form/schema.ts",
];

/**
 * @param {string} dir
 * @param {(relativePath: string) => boolean} predicate
 * @returns {string[]}
 */
function walkFiles(dir, predicate) {
  /** @type {string[]} */
  const results = [];
  if (!fs.existsSync(dir)) {
    return results;
  }

  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const absolute = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkFiles(absolute, predicate));
      continue;
    }
    const relative = path.relative(root, absolute).split(path.sep).join("/");
    if (predicate(relative)) {
      results.push(relative);
    }
  }
  return results;
}

function collectRequiredSources() {
  const utilsSources = walkFiles(path.join(root, "utils"), (relativePath) => {
    if (!relativePath.endsWith(".ts") || relativePath.endsWith(".test.ts")) {
      return false;
    }
    return !UTILS_EXCLUSIONS.has(relativePath);
  });

  const logicSources = walkFiles(
    path.join(root, "modules"),
    (relativePath) =>
      relativePath.includes("/logic/") &&
      relativePath.endsWith(".ts") &&
      !relativePath.endsWith(".test.ts"),
  );

  return [...new Set([...utilsSources, ...logicSources, ...EXTRA_REQUIRED])];
}

function neighborTestPath(sourcePath) {
  return sourcePath.replace(/\.ts$/, ".test.ts");
}

const missing = collectRequiredSources().filter((sourcePath) => {
  const testPath = neighborTestPath(sourcePath);
  return !fs.existsSync(path.join(root, testPath));
});

if (missing.length > 0) {
  console.error("Missing neighboring *.test.ts for:");
  for (const sourcePath of missing) {
    console.error(`  - ${sourcePath} -> ${neighborTestPath(sourcePath)}`);
  }
  process.exit(1);
}

console.log("All required logic files have neighboring *.test.ts");
