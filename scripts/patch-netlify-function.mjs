import { existsSync, readFileSync, writeFileSync } from "fs";

// Nitro's netlify preset writes the server bundle to dist/server/server.mjs
// with some caches, but .netlify/functions-internal/server/server.mjs
// with a clean build — check both.
const candidates = [
  "dist/server/server.mjs",
  ".netlify/functions-internal/server/server.mjs",
];

const file = candidates.find((p) => existsSync(p));

if (!file) {
  console.error("patch-netlify-function: could not locate the Nitro server bundle to patch");
  process.exit(1);
}

const content = readFileSync(file, "utf8");

// Exclude /netlify-forms.html from the Nitro catch-all function so
// POST submissions to that path reach Netlify's form handler instead.
const patched = content.replace(
  /excludedPath:\s*\[([^\]]*)\]/,
  (match, inner) => {
    if (inner.includes("netlify-forms.html")) return match;
    const entries = inner.trim();
    return `excludedPath: [${entries}, "/netlify-forms.html"]`;
  }
);

if (patched === content) {
  console.error("patch-netlify-function: could not find excludedPath in", file);
  process.exit(1);
}

writeFileSync(file, patched);
console.log("patch-netlify-function: patched", file);
