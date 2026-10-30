// Downloads every Tilda CDN image referenced in pages.json (plus extra URLs) into public/images
// and rewrites the JSON to point at the local copies.
// Usage: node scripts/download-images.js <pages.json> <publicDir> <out.json> [extraUrlsFile]
const fs = require("fs");
const path = require("path");

const [pagesFile, publicDir, outFile, extraFile] = process.argv.slice(2);
let json = fs.readFileSync(pagesFile, "utf8");
const extra = extraFile ? fs.readFileSync(extraFile, "utf8").split(/\s+/).filter(Boolean) : [];

const re = /https?:\/\/(?:static|optim|thb)\.tildacdn\.(?:net|one|com)\/[^"'\s)\\]+/g;
const urls = new Set([...json.matchAll(re)].map((m) => m[0]).concat(extra));

function localName(u) {
  const url = new URL(u);
  const parts = url.pathname.split("/").filter(Boolean);
  const id = parts.find((p) => /^tild[0-9a-f-]+$/.test(p)) || "img";
  let file = decodeURIComponent(parts[parts.length - 1]).replace(/[^a-zA-Z0-9._-]/g, "_");
  return `/images/${id.replace("tild", "")}-${file}`;
}

(async () => {
  const map = {};
  let n = 0;
  for (const u of urls) {
    const name = localName(u);
    const dest = path.join(publicDir, name);
    map[u] = name;
    if (fs.existsSync(dest)) continue;
    // Prefer the original file over resized/optimised variants
    const original = u.replace(/^https?:\/\/optim\.tildacdn\.(net|one)\/(tild[^/]+)\/.*\/([^/]+?)(\.webp)?$/, "https://static.tildacdn.net/$2/$3");
    for (const src of [original, u]) {
      try {
        const r = await fetch(src);
        if (!r.ok) continue;
        fs.mkdirSync(path.dirname(dest), { recursive: true });
        fs.writeFileSync(dest, Buffer.from(await r.arrayBuffer()));
        n++;
        break;
      } catch {}
    }
    if (!fs.existsSync(dest)) console.log("FAILED", u);
  }
  for (const [u, name] of Object.entries(map)) json = json.split(u).join(name);
  fs.writeFileSync(outFile, json);
  fs.writeFileSync(path.join(path.dirname(outFile), "image-map.json"), JSON.stringify(map, null, 1));
  console.log("urls", urls.size, "downloaded", n);
})();
