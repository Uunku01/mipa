"use client";

import { useEffect, useSyncExternalStore } from "react";

// In-page machine translation of the Mongolian pages. Text nodes are sent in batches to Google's
// translation endpoint and swapped in place; the page never leaves this site. Results are cached in
// localStorage, and switching back to MN restores the original text without a reload.

export type Lang = "mn" | "en" | "zh-CN";

const STORAGE_KEY = "mipa-lang";
const CACHE_KEY = (lang: Lang) => `mipa-tr2-${lang}`;
const ENDPOINT = "https://translate.googleapis.com/translate_a/t?client=gtx&sl=mn&format=text&tl=";
const BATCH_CHARS = 3000;

// ---- chosen language (shared by the header buttons and the translator) ----

const listeners = new Set<() => void>();

function readLang(): Lang {
  try {
    const v = localStorage.getItem(STORAGE_KEY);
    return v === "en" || v === "zh-CN" ? v : "mn";
  } catch {
    return "mn";
  }
}

export function setLang(lang: Lang) {
  try {
    if (lang === "mn") localStorage.removeItem(STORAGE_KEY);
    else localStorage.setItem(STORAGE_KEY, lang);
  } catch {}
  listeners.forEach((l) => l());
}

export function useLang(): Lang {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    readLang,
    () => "mn"
  );
}

// ---- proper names are transliterated, not translated ----
// Machine translation turns names into words ("Дархан" -> "Blacksmith"), so before a text is sent,
// its proper names are written in Latin letters, which the translator leaves alone.

const LATIN: Record<string, string> = {
  а: "a", б: "b", в: "v", г: "g", д: "d", е: "ye", ё: "yo", ж: "j", з: "z", и: "i", й: "i", к: "k", л: "l",
  м: "m", н: "n", о: "o", ө: "u", п: "p", р: "r", с: "s", т: "t", у: "u", ү: "u", ф: "f", х: "kh", ц: "ts",
  ч: "ch", ш: "sh", щ: "sh", ъ: "", ы: "y", ь: "i", э: "e", ю: "yu", я: "ya",
};

export function transliterate(text: string) {
  return text.replace(/[А-ЯЁӨҮа-яёөү]/g, (ch) => {
    const lower = ch.toLowerCase();
    const latin = LATIN[lower] ?? ch;
    return ch === lower ? latin : latin.charAt(0).toUpperCase() + latin.slice(1);
  });
}

// Names that are transliterated wherever they appear, even at the start of a sentence
const PLACE_NAMES = [
  "Бор-Өндөр", "Багануур", "Хөтөл", "Дархан", "Тавантолгой", "Эрдэнэт", "Эмээлт", "Багахангай", "Налайх",
  "Улаанбаатар", "Хэнтий", "Завхан", "Дорноговь", "Өмнөговь", "Дундговь", "Говьсүмбэр", "Говь-Алтай", "Төв",
  "Булган", "Сэлэнгэ", "Дорнод", "Сүхбаатар", "Баян-Өлгий", "Ховд", "Увс", "Хөвсгөл", "Архангай", "Өвөрхангай",
  "Баянхонгор", "Орхон", "Дархан-Уул", "Сайншанд", "Замын-Үүд", "Чойр", "Юнион",
];
// Capitalised words that are not names: state names with an established translation (Mongolia, the
// State Great Khural…) and job titles, which Mongolian also capitalises ("Гүйцэтгэх захирал")
const TRANSLATE_ANYWAY = new Set([
  "Монгол", "Монголын", "Монголд", "Улс", "Улсын", "Улсад", "Их", "Хурал", "Хурлын", "Засгийн", "Ерөнхий",
  "Үндэсний", "Хятад", "Хятадын", "Солонгос",
  "Гүйцэтгэх", "Захирал", "Ерөнхийлөгч", "Ерөнхийлөгчийн", "Сайд", "Дарга", "Орлогч", "Гишүүн", "Зөвлөх",
  "Тэргүүн", "Профессор", "Доктор", "Менежер", "Нарийн", "Зохицуулагч",
]);

const WORD = "[А-ЯЁӨҮ][а-яёөү]+(?:-[А-ЯЁӨҮа-яёөү][а-яёөү]*)?";
const PLACE_RE = new RegExp(`(^|[^А-ЯЁӨҮа-яёөү-])((?:${PLACE_NAMES.join("|")})[а-яёөү]*)`, "g");
const INITIAL_NAME_RE = /\b([А-ЯЁӨҮ]\.\s?[А-ЯЁӨҮ][а-яёөү]+)/g; // С.Ганбаатар
const QUOTED_RE = /([“"«])([А-ЯЁӨҮ][^“”"«»]{1,40}?)([”"»])/g; // “Эрдэнэс Монгол”
const MID_SENTENCE_RE = new RegExp(`([^.!?:;\\n(\\s]\\s+)((?:${WORD})(?:\\s+${WORD})*)`, "g");

function protectNames(text: string) {
  return text
    .replace(INITIAL_NAME_RE, (m) => transliterate(m))
    .replace(QUOTED_RE, (m, open, inner, close) => open + transliterate(inner) + close)
    .replace(PLACE_RE, (m, before, name) => before + transliterate(name))
    .replace(MID_SENTENCE_RE, (m, before, names: string) => {
      const words = names.split(/\s+/);
      if (words.every((w) => TRANSLATE_ANYWAY.has(w))) return m;
      return before + words.map((w) => (TRANSLATE_ANYWAY.has(w) ? w : transliterate(w))).join(" ");
    });
}

// ---- translation cache ----

const caches: Partial<Record<Lang, Map<string, string>>> = {};

function cacheFor(lang: Lang) {
  if (!caches[lang]) {
    let entries: [string, string][] = [];
    try {
      entries = Object.entries(JSON.parse(localStorage.getItem(CACHE_KEY(lang)) || "{}"));
    } catch {}
    caches[lang] = new Map(entries);
  }
  return caches[lang]!;
}

function saveCache(lang: Lang) {
  try {
    localStorage.setItem(CACHE_KEY(lang), JSON.stringify(Object.fromEntries(cacheFor(lang))));
  } catch {}
}

async function fetchTranslations(lang: Lang, texts: string[]) {
  const cache = cacheFor(lang);
  // What actually goes to the translator: names in Latin letters, ҮТП as its English abbreviation
  const prepared = new Map(texts.map((t) => [t, protectNames(t).replace(/ҮТП/g, "ITP")]));
  for (const [src, text] of prepared) if (!HAS_CYRILLIC.test(text)) cache.set(src, text); // nothing left to translate
  const batches: string[][] = [[]];
  let size = 0;
  for (const t of texts.filter((t) => !cache.has(t))) {
    if (size + t.length > BATCH_CHARS && batches[batches.length - 1].length) {
      batches.push([]);
      size = 0;
    }
    batches[batches.length - 1].push(t);
    size += t.length;
  }
  await Promise.all(
    batches.map(async (batch) => {
      if (!batch.length) return;
      const body = new URLSearchParams();
      batch.forEach((src) => body.append("q", prepared.get(src)!));
      try {
        const res = await fetch(ENDPOINT + lang, { method: "POST", body });
        const out: unknown = await res.json();
        if (!Array.isArray(out)) return;
        batch.forEach((src, i) => {
          const tr = out[i];
          const text = Array.isArray(tr) ? tr[0] : tr;
          if (typeof text === "string") cache.set(src, lang === "en" ? text.replace(/\bUTP\b/g, "ITP") : text);
        });
      } catch {
        // Network trouble: leave this batch in Mongolian and try again on the next change
      }
    })
  );
  saveCache(lang);
}

// ---- DOM walking ----

const SKIP_TAGS = new Set(["SCRIPT", "STYLE", "NOSCRIPT", "TEXTAREA", "CODE", "IFRAME", "SVG"]);
const HAS_CYRILLIC = /[Ѐ-ӿ]/;

// What each text node said in Mongolian, and what we last wrote into it
const originals = new WeakMap<Text, string>();
const written = new WeakMap<Text, string>();

function textNodes(root: Node): Text[] {
  const out: Text[] = [];
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      const el = node.parentElement;
      if (!el || SKIP_TAGS.has(el.tagName) || el.closest(".notranslate,[translate=no]")) return NodeFilter.FILTER_REJECT;
      return NodeFilter.FILTER_ACCEPT;
    },
  });
  for (let n = walker.nextNode(); n; n = walker.nextNode()) out.push(n as Text);
  return out;
}

// The Mongolian source of a node: its text, unless that text is our own translation
function sourceOf(node: Text) {
  const value = node.nodeValue ?? "";
  if (written.get(node) === value) return originals.get(node) ?? value;
  originals.set(node, value);
  return value;
}

function write(node: Text, value: string) {
  if (node.nodeValue !== value) node.nodeValue = value;
  written.set(node, value);
}

let titleSource = "";

async function translatePage(lang: Lang) {
  const nodes = textNodes(document.body);
  const cache = cacheFor(lang);

  if (lang === "mn") {
    for (const n of nodes) if (originals.has(n) && written.get(n) === n.nodeValue) write(n, originals.get(n)!);
    if (titleSource && document.title !== titleSource) document.title = titleSource;
    return;
  }

  const items = nodes
    .map((n) => {
      const src = sourceOf(n);
      return { n, src, key: src.trim() };
    })
    .filter((i) => i.key && HAS_CYRILLIC.test(i.key));

  const title = document.title;
  if (HAS_CYRILLIC.test(title)) titleSource = title;

  const missing = [...new Set([...items.map((i) => i.key), titleSource].filter((k) => k && !cache.has(k)))];
  if (missing.length) await fetchTranslations(lang, missing);
  if (readLang() !== lang) return; // language changed while waiting

  for (const { n, src, key } of items) {
    const tr = cache.get(key);
    if (tr) write(n, src.replace(key, tr));
  }
  const trTitle = titleSource && cache.get(titleSource);
  if (trTitle && document.title !== trTitle) document.title = trTitle;
}

// Mounted once on the Mongolian pages; follows the chosen language and any re-rendered content.
export function PageTranslator() {
  const lang = useLang();

  useEffect(() => {
    document.documentElement.lang = lang === "mn" ? "mn" : lang;
    let timer: ReturnType<typeof setTimeout> | undefined;
    let running = false;
    const run = async () => {
      if (running) return void (timer = setTimeout(run, 150));
      running = true;
      await translatePage(lang);
      running = false;
    };
    run();
    if (lang === "mn") return;

    const observer = new MutationObserver(() => {
      clearTimeout(timer);
      timer = setTimeout(run, 120);
    });
    observer.observe(document.body, { childList: true, subtree: true, characterData: true });
    const titleEl = document.querySelector("title");
    if (titleEl) observer.observe(titleEl, { childList: true, characterData: true, subtree: true });
    return () => {
      observer.disconnect();
      clearTimeout(timer);
    };
  }, [lang]);

  return null;
}
