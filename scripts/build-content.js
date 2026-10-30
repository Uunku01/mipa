// Rebuilds src/content/pages.json from saved mipa.mn pages:
// extract content -> download images into public/images -> drop the home pages (built by hand in src/content/home.ts).
// Usage: npm run content -- <rawDir>
const { execFileSync } = require("child_process");
const fs = require("fs");
const os = require("os");
const path = require("path");

const rawDir = process.argv[2];
if (!rawDir) {
  console.error("Usage: npm run content -- <rawDir>");
  process.exit(1);
}

const root = path.join(__dirname, "..");
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "mipa-content-"));
const extracted = path.join(tmp, "pages.json");
const localised = path.join(tmp, "pages.local.json");

execFileSync(process.execPath, [path.join(__dirname, "extract-pages.js"), rawDir, extracted], { stdio: "inherit" });
execFileSync(process.execPath, [path.join(__dirname, "download-images.js"), extracted, path.join(root, "public"), localised], { stdio: "inherit" });

const pages = JSON.parse(fs.readFileSync(localised, "utf8"));
delete pages["/"];
delete pages["/mn"];
// The old English pages are replaced by in-page translation; their URLs redirect to the
// Mongolian page they translated (src/content/redirects.json)
const redirects = { "/mn": "/" };
for (const [route, page] of Object.entries(pages)) {
  if (page.lang !== "en") continue;
  const mn = page.alternates.mn;
  redirects[route] = mn && mn !== "/mn" && pages[mn] ? mn : "/";
  delete pages[route];
}
for (const page of Object.values(pages)) {
  delete page.lang;
  delete page.alternates;
  for (const block of page.blocks) delete block.shared;
}
fs.writeFileSync(path.join(root, "src/content/redirects.json"), JSON.stringify(redirects, null, 1));

// Newly downloaded images are full-size originals; shrink them
execFileSync(process.execPath, [path.join(__dirname, "optimize-images.mjs")], { stdio: "inherit" });

fs.writeFileSync(path.join(root, "src/content/pages.json"), JSON.stringify(pages));
console.log("wrote src/content/pages.json with", Object.keys(pages).length, "pages");
