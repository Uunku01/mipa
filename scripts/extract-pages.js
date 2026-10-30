// Converts saved mipa.mn (Tilda) pages into clean structured content for Next.js.
// <rawDir> holds one HTML file per page as served by mipa.mn: "index.html" for "/",
// "mnhuinpark.html" for "/mnhuinpark", "mn__uildervtechnologypark.html" for "/mn/uildervtechnologypark".
// Usage: node scripts/extract-pages.js <rawDir> <outFile>  (or `npm run content -- <rawDir>`)
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const cheerio = require("cheerio");

const [rawDir, outFile] = process.argv.slice(2);
const files = fs.readdirSync(rawDir).filter((f) => f.endsWith(".html") && !f.startsWith("__"));

const NAV_TYPES = new Set(["794"]);
const ACCORDION_TYPES = new Set(["849", "1152", "668", "585", "1032"]);
const FORM_TYPES = new Set(["678", "720"]);
const ITEM_CLASS = /(__item|__card|__col|__post|__slide|__wrapper-item|t-col)(\s|$)/;
const PLACEHOLDER = /\/-\/empty\/|resizeb\/20x|\/-\/resize\/20x/;

const blockKey = ($, el) => {
  const $c = $(el).clone();
  $c.find("script,style").remove();
  return crypto.createHash("md5").update($(el).attr("data-record-type") + "|" + $c.text().replace(/\s+/g, " ").trim()).digest("hex");
};

// Count how often each block appears so site chrome (menu, footer) can be dropped
const freq = {};
const docs = {};
for (const f of files) {
  const $ = cheerio.load(fs.readFileSync(path.join(rawDir, f), "utf8"));
  docs[f] = $;
  $("#allrecords > .t-rec").each((_, el) => {
    const k = blockKey($, el);
    freq[k] = (freq[k] || 0) + 1;
  });
}

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const cleanUrl = (u) => (u || "").trim().replace(/^https?:\/\/(www\.)?mipa\.mn(?=\/|$)/, "") || "/";

function imgOf($el) {
  const src = $el.attr("data-original") || $el.attr("data-lazy-src") || $el.attr("src") || "";
  return src && !PLACEHOLDER.test(src) && !src.startsWith("data:") ? src : "";
}
function bgOf($el) {
  const orig = $el.attr("data-original") || $el.attr("data-content-cover-bg") || $el.attr("data-bgimgfield") && "";
  if (orig && !PLACEHOLDER.test(orig)) return orig;
  const m = ($el.attr("style") || "").match(/background-image:\s*url\(['"]?([^'")]+)/);
  return m && !PLACEHOLDER.test(m[1]) ? m[1] : "";
}

// Typography the editor set on a text element (Tilda stores it inline)
const STYLE_KEEP = /^(font-size|font-weight|color|text-align|line-height|text-transform|letter-spacing|font-style)$/;

// Large fixed sizes shrink on narrow screens; small text keeps its size.
function fluid(decl) {
  return decl.replace(/font-size:\s*(\d+(?:\.\d+)?)px/i, (m, n) => {
    const px = parseFloat(n);
    if (px < 28) return `font-size:${px}px`;
    return `font-size:clamp(${Math.max(22, Math.round(px * 0.55))}px,${(px / 12).toFixed(2)}vw,${px}px)`;
  });
}
function keptStyle($el) {
  const kept = ($el.attr("style") || "")
    .split(";")
    .map((d) => d.split(":"))
    .filter(([k, v]) => k && v && STYLE_KEEP.test(k.trim().toLowerCase()) && !/var\(/.test(v))
    .map(([k, ...v]) => fluid(`${k.trim().toLowerCase()}:${v.join(":").trim()}`));
  return kept.length ? ` style="${esc(kept.join(";"))}"` : "";
}
const img = (src, alt = "") => `<img src="${esc(src)}" alt="${esc(alt)}" loading="lazy">`;

// Pull the typography rules Tilda scoped to one record ("#rec123 .t-text{...}"),
// keeping @media wrappers, and rescope them to [data-rec="rec123"].
function recordCss(css, recId) {
  const out = [];
  const keepDecls = (body) =>
    body
      .split(";")
      .map((d) => d.trim())
      .filter((d) => {
        const k = d.split(":")[0].trim().toLowerCase();
        return d.includes(":") && (STYLE_KEEP.test(k) || k === "font-family") && !/var\(/.test(d);
      })
      .map(fluid)
      .join(";");
  const walk = (text, media) => {
    let i = 0;
    while (i < text.length) {
      const open = text.indexOf("{", i);
      if (open < 0) break;
      const head = text.slice(i, open).trim();
      let depth = 1, j = open + 1;
      while (j < text.length && depth) { if (text[j] === "{") depth++; else if (text[j] === "}") depth--; j++; }
      const body = text.slice(open + 1, j - 1);
      if (head.startsWith("@media")) walk(body, head);
      else if (!head.startsWith("@")) {
        const sels = head.split(",").map((s) => s.trim()).filter((s) => s.startsWith("#" + recId + " ") && !/:hover|::/.test(s));
        const decls = keepDecls(body);
        if (sels.length && decls) {
          const rule = `${sels.map((s) => s.replace("#" + recId, `[data-rec="${recId}"]`)).join(",")}{${decls}}`;
          out.push(media ? `${media}{${rule}}` : rule);
        }
      }
      i = j;
    }
  };
  walk(css, null);
  return out.join("\n");
}
const TYPO_CLASS = /^(t-(title|text|descr|name|uptitle|heading|subtitle|card__title|card__descr)(_\w+)?|t\d+__[a-z0-9_-]+)$/;
const typoClass = ($el) => {
  const c = ($el.attr("class") || "").split(/\s+/).filter((x) => TYPO_CLASS.test(x));
  return c.length ? ` class="${c.join(" ")}"` : "";
};

const INLINE = new Set(["a", "br", "strong", "b", "em", "i", "u", "ul", "ol", "li", "p", "table", "thead", "tbody", "tr", "td", "th", "sup", "sub", "h1", "h2", "h3", "h4", "h5", "h6", "blockquote"]);
const SKIP = new Set(["script", "style", "noscript", "svg", "meta", "link", "template", "path", "g"]);

function headingFor(field, ctx) {
  if (/^(btitle)$/.test(field)) return "h2";
  if (/^li_title|^title2|^li_name/.test(field)) return "h3";
  if (/title/.test(field)) {
    if (!ctx.h1 && ctx.top) { ctx.h1 = true; return ctx.pageTitleTag; }
    return "h3";
  }
  return null;
}

function conv($, node, ctx) {
  if (node.type === "text") return esc(node.data.replace(/\s+/g, " "));
  if (node.type !== "tag") return "";
  const tag = node.name.toLowerCase();
  if (SKIP.has(tag)) return "";
  const $n = $(node);
  if ($n.attr("aria-hidden") === "true" && !$n.find("img,[data-original]").length) return "";
  const cls = $n.attr("class") || "";
  if (/t-popup|t-slds__arrow|t-slds__bullet|t-sociallinks|t-form__errorbox|js-errorbox|t-input-error|t-form__successbox|t-slds__item_dummy|timer|countdown/.test(cls)) return "";

  if (tag === "img") {
    const src = imgOf($n);
    return src ? img(src, $n.attr("alt") || "") : "";
  }
  if (tag === "iframe") {
    const src = $n.attr("src") || $n.attr("data-original") || "";
    return src && !src.startsWith("about:") ? `<iframe src="${esc(src)}" allowfullscreen></iframe>` : "";
  }
  if (tag === "input" || tag === "textarea" || tag === "select" || tag === "button") return "";

  const bg = tag !== "img" ? bgOf($n) : "";
  const bgHtml = bg ? img(bg) : "";
  const inner = () => $n.contents().toArray().map((c) => conv($, c, ctx)).join("");

  const field = $n.attr("field") || "";
  if (field) {
    const h = headingFor(field, ctx);
    const body = inner().trim();
    if (!body && !bgHtml) return "";
    const st = keptStyle($n);
    const tc = typoClass($n).replace(/^ class="|"$/g, "");
    const cls = (base) => ` class="${[base, tc].filter(Boolean).join(" ")}"`;
    if (h) return `${bgHtml}<${h}${tc ? cls("") : ""}${st}>${body}</${h}>`;
    if (/subtitle|uptitle|li_subtitle/.test(field)) return `${bgHtml}<p${cls("kicker")}${st}>${body}</p>`;
    if (/descr|text|li_descr|li_text/.test(field)) return `${bgHtml}<div${cls("text")}${st}>${body}</div>`;
    if (/buttontitle|btn/.test(field)) return body ? `<span class="btn">${body}</span>` : "";
    return bgHtml + body;
  }

  if (tag === "a") {
    const href = cleanUrl($n.attr("href"));
    const body = inner().trim();
    if (!body && !bgHtml) return "";
    if (/^#popup|^#submenu|^#chlang|^#order/.test(href)) return `<span class="btn">${body}</span>`;
    const ext = /^https?:\/\//.test(href) ? ' target="_blank" rel="noopener"' : "";
    return `<a href="${esc(href)}"${ext}>${bgHtml}${body}</a>`;
  }

  if (INLINE.has(tag)) {
    const body = inner();
    if (tag === "br") return "<br>";
    if (!body.trim() && !bgHtml) return "";
    return `${bgHtml}<${tag}>${body}</${tag}>`;
  }
  if (tag === "span" || tag === "font") {
    const st = keptStyle($n) || ($n.attr("color") ? ` style="color:${esc($n.attr("color"))}"` : "");
    const body = inner();
    return st && body.trim() ? `<span${st}>${body}</span>` : body;
  }

  const body = inner().trim();
  if (!body && !bgHtml) return "";
  if (ITEM_CLASS.test(cls)) return `<div class="item">${bgHtml}${body}</div>`;
  // Text styled directly in the editor (e.g. <div style="font-size:30px" data-customstyle="yes">)
  const st = keptStyle($n);
  if (st && /font-size|color|font-weight/.test(st)) return `${bgHtml}<div${st}>${body}</div>`;
  return bgHtml + body;
}

function accordion($, $rec, ctx) {
  const out = [];
  const head = $rec.find('[field="btitle"],[field="bdescr"]').toArray().map((e) => conv($, e, ctx)).join("");
  const titles = $rec.find('[field^="li_title"]').toArray();
  for (const t of titles) {
    let $item = $(t).parent();
    while ($item.length && !$item.find('[field^="li_descr"],[field^="li_text"]').length && !$item.is($rec)) $item = $item.parent();
    const content = $item.find('[field^="li_descr"],[field^="li_text"]').first();
    const titleHtml = $(t).contents().toArray().map((c) => conv($, c, ctx)).join("").trim();
    const bodyHtml = content.length ? content.contents().toArray().map((c) => conv($, c, ctx)).join("").trim() : "";
    out.push(`<details><summary>${titleHtml}</summary><div class="text">${bodyHtml}</div></details>`);
  }
  if (!titles.length) return null;
  return head + `<div class="accordion">${out.join("")}</div>`;
}

function form($, $rec) {
  const title = $rec.find('[field="title"],[field="btitle"]').first().text().trim();
  const descr = $rec.find('[field="descr"],[field="bdescr"]').first().text().trim();
  const fields = $rec.find(".t-input-group").toArray().map((g) => {
    const $g = $(g);
    const label = $g.find(".t-input-title").text().trim() || $g.find("input,textarea").attr("placeholder") || "";
    const $i = $g.find("input,textarea").first();
    const type = $i.is("textarea") ? "textarea" : $i.attr("type") || "text";
    return { label, name: $i.attr("name") || label, type, placeholder: $i.attr("placeholder") || "", required: $i.attr("data-tilda-req") === "1" };
  }).filter((f) => f.label || f.placeholder);
  const $btn = $rec.find(".t-submit, [type=submit]").first().clone();
  $btn.find("style,script").remove();
  const button = $btn.text().replace(/\s+/g, " ").trim() || "Илгээх";
  return { title, descr, fields, button };
}

function zero($, $rec, ctx) {
  // Desktop text styles per element: #rec .tn-elem[data-elem-id="123"] .tn-atom{...}
  const css = $rec.find("style").toArray().map((s) => $(s).html()).join("\n").replace(/@media[^{]*\{(?:[^{}]*\{[^}]*\})*[^{}]*\}/g, "");
  const atomStyle = {};
  for (const m of css.matchAll(/\[data-elem-id="(\d+)"\]\s+\.tn-atom\s*\{([^}]*)\}/g)) {
    const decls = m[2].split(";").map((d) => d.trim()).filter((d) => STYLE_KEEP.test(d.split(":")[0].trim()) && !/var\(/.test(d));
    if (decls.length) atomStyle[m[1]] = (atomStyle[m[1]] ? atomStyle[m[1]] + ";" : "") + decls.map(fluid).join(";");
  }
  const els = $rec.find(".tn-elem").toArray().map((e) => {
    const $e = $(e);
    return { $e, top: parseFloat($e.attr("data-field-top-value") || "0"), left: parseFloat($e.attr("data-field-left-value") || "0"), type: $e.attr("data-elem-type") };
  }).sort((a, b) => a.top - b.top || a.left - b.left);
  const parts = [];
  for (const { $e, type } of els) {
    if (type === "text") {
      const html = $e.find(".tn-atom").contents().toArray().map((c) => conv($, c, ctx)).join("").trim();
      const st = atomStyle[$e.attr("data-elem-id")];
      if (html) parts.push(`<div class="text"${st ? ` style="${esc(st)}"` : ""}>${html}</div>`);
    } else if (type === "image") {
      const src = imgOf($e.find("img").first()) || bgOf($e.find(".tn-atom").first());
      if (src) parts.push(img(src));
    } else if (type === "button") {
      const href = cleanUrl($e.find("a").attr("href"));
      const txt = $e.text().replace(/\s+/g, " ").trim();
      if (txt) parts.push(href && href !== "/" ? `<a class="btn" href="${esc(href)}">${esc(txt)}</a>` : `<span class="btn">${esc(txt)}</span>`);
    } else if (type === "shape") {
      const src = bgOf($e.find(".tn-atom").first());
      if (src) parts.push(img(src));
    } else if (type === "html") {
      const html = conv($, $e.get(0), ctx).trim();
      if (html) parts.push(html);
    }
  }
  return parts.join("");
}

function tidy(html) {
  let prev;
  do {
    prev = html;
    html = html
      .replace(/\s{2,}/g, " ")
      .replace(/<(p|div class="text"|strong|em|b|i|li|h\d)>\s*<\/(p|div|strong|em|b|i|li|h\d)>/g, "")
      .replace(/(<img src="([^"]+)"[^>]*>)(\s*<img src="\2"[^>]*>)+/g, "$1")
      .replace(/(<br>\s*){3,}/g, "<br><br>")
      .replace(/<(h\d)>\s*<p>([\s\S]*?)<\/p>\s*<\/\1>/g, "<$1>$2</$1>")
      .replace(/<(h\d)>\s*<strong>([\s\S]*?)<\/strong>\s*<\/\1>/g, "<$1>$2</$1>");
  } while (html !== prev);
  return html.trim();
}

const pages = {};
for (const f of files) {
  const $ = docs[f];
  const slug = "/" + f.replace(/\.html$/, "").replace(/__/g, "/");
  const route = slug === "/index" ? "/" : slug;
  // Blocks the page hides with its own custom CSS (e.g. "#rec123{display:none!important}")
  const hidden = new Set();
  const css = $("style").toArray().map((s) => $(s).html()).join("\n");
  for (const m of css.matchAll(/([^{}]+)\{display:\s*none\s*!important\}/g)) {
    for (const sel of m[1].split(",")) {
      const id = sel.trim().match(/^#(rec\d+)(\+div\.t-rec)?$/);
      if (!id) continue;
      if (id[2]) hidden.add("next:" + id[1]);
      else hidden.add(id[1]);
    }
  }
  let hideNext = false;
  const blocks = [];
  let hideFooter = hidden.has("rec862512481");
  $("#allrecords > .t-rec").each((_, el) => {
    const $rec = $(el);
    const type = $rec.attr("data-record-type");
    const recId = $rec.attr("id");
    if (hideNext) { hideNext = false; return; }
    if (hidden.has("next:" + recId)) hideNext = true;
    if (hidden.has(recId)) return;
    const k = blockKey($, el);
    if (NAV_TYPES.has(type)) return;
    if (type === "121" && freq[k] >= 5) return; // menu, submenus, popup, footer
    if ($rec.find(".t-popup").length && type !== "131") return;
    const ctx = { h1: false, top: true, pageTitleTag: ["18", "127", "492", "4", "3", "22", "415", "223"].includes(type) ? "h1" : "h2" };
    if (type === "131" || type === "123") {
      // Hand-written HTML block: keep its markup and CSS, drop scripts
      const $c = $rec.clone();
      $c.find("script,noscript").remove();
      const css = $c.find("style").toArray().map((s) => $(s).html()).join("\n").trim();
      $c.find("style").remove();
      const html = ($c.html() || "").replace(/<!--[\s\S]*?-->/g, "").replace(/\s{2,}/g, " ").trim();
      const text = html.replace(/<[^>]+>/g, "").trim();
      if (text && text !== "Html code will be here") blocks.push({ id: recId, type, kind: "custom", html, css });
      return;
    }
    if (FORM_TYPES.has(type)) {
      blocks.push({ id: $rec.attr("id"), type, kind: "form", form: form($, $rec) });
      return;
    }
    let html = null;
    if (ACCORDION_TYPES.has(type)) html = accordion($, $rec, ctx);
    if (html == null && type === "396") html = zero($, $rec, ctx);
    if (html == null) html = $rec.contents().toArray().map((c) => conv($, c, ctx)).join("");
    html = tidy(html);
    if (type === "127") html = html.replace(/<div class="text[^"]*"[^>]*>(?:<p>)?([\s\S]*?)(?:<\/p>)?<\/div>/, "<h1>$1</h1>");
    if (!html.replace(/<[^>]+>/g, "").trim() && !/<img|<iframe/.test(html)) return;
    let bgColor = (($rec.attr("style") || "").match(/background-color:\s*(#[0-9a-fA-F]{3,8}|rgba?\([^)]+\))/) || [])[1];
    let bgImage;
    if (type === "396") {
      // The artboard background lives either in data attributes or in the block's CSS
      const recCss = $rec.find("style").toArray().map((s) => $(s).html()).join("\n").replace(/@media[^{]*\{(?:[^{}]*\{[^}]*\})*[^{}]*\}/g, "");
      const cssBg = (recCss.match(/\.t396__artboard\s*\{[^}]*background-color:\s*([^;}]+)/) || [])[1];
      const cssImg = (recCss.match(/\.t396__carrier\s*\{[^}]*background-image:\s*url\(['"]?([^'")]+)/) || [])[1];
      bgColor = $rec.find(".t396__artboard").first().attr("data-artboard-bgcolor") || cssBg || bgColor;
      const src = $rec.find(".t396__carrier").first().attr("data-original") || cssImg;
      if (src && !PLACEHOLDER.test(src)) bgImage = src;
    }
    const blockCss = recordCss($rec.find("style").toArray().map((s) => $(s).html()).join("\n"), recId);
    blocks.push({
      id: recId,
      type,
      kind: "html",
      html,
      bg: bgColor && !/^#f{3,6}$/i.test(bgColor) ? bgColor : undefined,
      bgImage,
      css: blockCss || undefined,
      shared: freq[k] >= 5,
    });
  });
  const alternates = Object.fromEntries(
    $('[data-tooltip-hook="#chlang"] a').toArray().map((a) => [$(a).text().trim().toLowerCase(), cleanUrl($(a).attr("href"))])
  );
  // English pages carry the English menu ("About us", "Forum"...), whatever their URL
  const firstMenu = $("#allrecords > .t-rec").first().text().replace(/\s+/g, " ").trim();
  const lang = alternates.en === route || /^About us\b/.test(firstMenu) ? "en" : alternates.mn === route ? "mn" : /^\/(en|eng)/.test(route) ? "en" : "mn";
  // The first image on a page is visible straight away, so it should not wait for lazy loading
  const firstImg = blocks.find((b) => b.html && b.html.includes('loading="lazy"'));
  if (firstImg) firstImg.html = firstImg.html.replace(' loading="lazy"', "");
  pages[route] = {
    route,
    lang,
    title: $("title").first().text().trim(),
    description: $('meta[name="description"]').attr("content") || "",
    ogImage: $('meta[property="og:image"]').attr("content") || "",
    hideFooter,
    alternates,
    blocks,
  };
}

fs.writeFileSync(outFile, JSON.stringify(pages, null, 1));
console.log("pages:", Object.keys(pages).length, "bytes:", fs.statSync(outFile).size);
