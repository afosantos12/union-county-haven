import { readFileSync, writeFileSync } from "fs";

const file = "dist/server/server.mjs";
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
