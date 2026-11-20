// Pre-translates every Mongolian page into public/i18n/<lang>/<page>.json so the site can switch
// language instantly, without waiting for a translation service.
// Run after a build:  npx next build && npm run translations
// (With NEXT_DIST_DIR set, it reads that build folder instead of .next.)
// Translations already in public/i18n are kept; only new texts are sent to the translator.
// To correct a translation, add or edit it in src/content/i18n-reviewed.json and run this again.
import fs from "node:fs";
import path from "node:path";
import { load } from "cheerio";
import { HAS_CYRILLIC, TARGET_LANGS, dictionaryFile, finish, translateTexts } from "../src/lib/translation.ts";
import { SECTIONS } from "../src/content/sections.ts";

const root = path.join(import.meta.dirname, "..");
const appDir = path.join(root, process.env.NEXT_DIST_DIR || ".next", "server", "app");
const outDir = path.join(root, "public", "i18n");
const pages = JSON.parse(fs.readFileSync(path.join(root, "src/content/pages.json"), "utf8"));
// Hand-reviewed translations: { "<Mongolian text>": { "en": "...", "zh-CN": "..." } }
const reviewed = JSON.parse(fs.readFileSync(path.join(root, "src/content/i18n-reviewed.json"), "utf8"));

// Same rules as the in-page translator: text nodes outside scripts and .notranslate, trimmed
const SKIP = "script,style,noscript,textarea,code,iframe,svg,.notranslate,[translate=no]";
function textsOf(html) {
  const $ = load(html);
  $(SKIP).remove();
  const out = new Set();
  const walk = (node) => {
    for (const child of node.children || []) {
      if (child.type === "text") {
        const t = child.data.trim();
        if (t && HAS_CYRILLIC.test(t)) out.add(t);
      } else walk(child);
    }
  };
  walk($("body").get(0) || $.root().get(0));
  const title = $("title").first().text().trim();
  if (HAS_CYRILLIC.test(title)) out.add(title);
  return out;
}

// Some texts appear only after a click (more news, video lists, …), so the home page and the
// news page also take every Mongolian text written in the components and content files.
function textsInSource() {
  const out = new Set();
  const files = [];
  const collect = (dir) => {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      const p = path.join(dir, e.name);
      if (e.isDirectory()) collect(p);
      else if (/\.(tsx?|ts)$/.test(e.name)) files.push(p);
    }
  };
  collect(path.join(root, "src/components"));
  collect(path.join(root, "src/content"));
  for (const file of files) {
    const src = fs.readFileSync(file, "utf8");
    const literals = [...src.matchAll(/"((?:[^"\\\n]|\\.)*)"|`([^`]*)`|>([^<>{}]+)</g)].map((m) => m[1] ?? m[2] ?? m[3]);
    for (const lit of literals) {
      if (!lit || !HAS_CYRILLIC.test(lit)) continue;
      const text = lit.replace(/\\"/g, '"');
      // Strings holding HTML (e.g. member benefits) become several text nodes
      for (const t of textsOf(`<body>${text}</body>`)) out.add(t);
    }
  }
  return out;
}

const routes = { "/": textsOf(fs.readFileSync(path.join(appDir, "index.html"), "utf8")) };
for (const t of textsInSource()) routes["/"].add(t);
for (const route of [...SECTIONS.map((s) => s.route), ...Object.keys(pages)]) {
  const file = path.join(appDir, route.slice(1) + ".html");
  if (fs.existsSync(file)) routes[route] = textsOf(fs.readFileSync(file, "utf8"));
  else console.warn("not built:", route);
}
if (routes["/news"]) for (const t of textsInSource()) routes["/news"].add(t);

// Text found on most pages (menu, footer) goes into common.json
const counts = new Map();
for (const set of Object.values(routes)) for (const t of set) counts.set(t, (counts.get(t) || 0) + 1);
const pageCount = Object.keys(routes).length;
const common = new Set([...counts].filter(([, n]) => n >= pageCount / 2).map(([t]) => t));

for (const lang of TARGET_LANGS) {
  const dir = path.join(outDir, lang);
  fs.mkdirSync(dir, { recursive: true });

  // Reuse what was translated before; hand-reviewed translations always win over machine ones
  const known = new Map();
  for (const f of fs.readdirSync(dir)) {
    for (const [k, v] of Object.entries(JSON.parse(fs.readFileSync(path.join(dir, f), "utf8")))) known.set(k, finish(lang, v));
  }
  for (const [k, v] of Object.entries(reviewed)) if (v[lang]) known.set(k, v[lang]);
  const all = new Set([...Object.values(routes)].flatMap((s) => [...s]));
  const missing = [...all].filter((t) => !known.has(t));
  console.log(`${lang}: ${all.size} texts, ${missing.length} to translate`);
  const fresh = await translateTexts(lang, missing, { batchChars: 3000, concurrency: 3 });
  fresh.forEach((v, k) => known.set(k, v));
  if (fresh.size < missing.length) console.warn(`${lang}: ${missing.length - fresh.size} texts failed; run again to retry`);

  const write = (file, texts) => {
    const dict = Object.fromEntries([...texts].filter((t) => known.has(t)).sort().map((t) => [t, known.get(t)]));
    fs.writeFileSync(path.join(dir, file + ".json"), JSON.stringify(dict));
  };
  for (const f of fs.readdirSync(dir)) fs.unlinkSync(path.join(dir, f));
  write("common", common);
  for (const [route, texts] of Object.entries(routes)) write(dictionaryFile(route), [...texts].filter((t) => !common.has(t)));
}
console.log("wrote", path.relative(root, outDir));
