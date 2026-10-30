"use client";

import { useEffect, useSyncExternalStore } from "react";
import { HAS_CYRILLIC, dictionaryFile, translateTexts, type Lang } from "@/lib/translation";

// In-page translation of the Mongolian pages; the page never leaves this site.
// 1. Pre-built translations (public/i18n, from `npm run translations`) are applied straight away.
// 2. Anything not in them (new content) is machine-translated live, batch by batch, and cached in
//    localStorage. Switching back to MN restores the original text without a reload.

export type { Lang };

const STORAGE_KEY = "mipa-lang";
const CACHE_KEY = (lang: Lang) => `mipa-tr3-${lang}`;
// While a chosen language is being applied on load the page is hidden (see PENDING_TRANSLATION_SCRIPT);
// this is the longest we keep it hidden waiting for live translations.
const REVEAL_AFTER_MS = 1200;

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

// ---- translations: pre-built dictionaries + live cache ----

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

// Only live results are saved; dictionaries come back from the HTTP cache
const live: Partial<Record<Lang, Record<string, string>>> = {};
function saveLive(lang: Lang, results: Map<string, string>) {
  try {
    const saved = (live[lang] ??= JSON.parse(localStorage.getItem(CACHE_KEY(lang)) || "{}"));
    results.forEach((v, k) => (saved[k] = v));
    localStorage.setItem(CACHE_KEY(lang), JSON.stringify(saved));
  } catch {}
}

const loadedDictionaries = new Map<string, Promise<void>>();
function loadDictionary(lang: Lang, file: string) {
  const url = `/i18n/${lang}/${file}.json`;
  if (!loadedDictionaries.has(url)) {
    loadedDictionaries.set(
      url,
      fetch(url)
        .then((r) => (r.ok ? r.json() : {}))
        .then((dict: Record<string, string>) => {
          const cache = cacheFor(lang);
          // The site's dictionaries (partly hand-reviewed) win over anything translated live earlier
          for (const [k, v] of Object.entries(dict)) cache.set(k, v);
        })
        .catch(() => {})
    );
  }
  return loadedDictionaries.get(url)!;
}

// ---- DOM walking ----

const SKIP_TAGS = new Set(["SCRIPT", "STYLE", "NOSCRIPT", "TEXTAREA", "CODE", "IFRAME", "SVG"]);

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

function reveal() {
  document.documentElement.removeAttribute("data-translating");
}

let titleSource = "";

// Writes every known translation into the page as it is now; returns the texts still missing
function applyTranslations(lang: Lang) {
  const cache = cacheFor(lang);
  const missing = new Set<string>();
  for (const n of textNodes(document.body)) {
    const src = sourceOf(n);
    const key = src.trim();
    if (!key || !HAS_CYRILLIC.test(key)) continue;
    const tr = cache.get(key);
    if (tr) write(n, src.replace(key, tr));
    else missing.add(key);
  }
  if (HAS_CYRILLIC.test(document.title)) titleSource = document.title;
  const trTitle = titleSource && cache.get(titleSource);
  if (trTitle) {
    if (document.title !== trTitle) document.title = trTitle;
  } else if (titleSource) missing.add(titleSource);
  return missing;
}

function restoreMongolian() {
  for (const n of textNodes(document.body)) if (originals.has(n) && written.get(n) === n.nodeValue) write(n, originals.get(n)!);
  if (titleSource && document.title !== titleSource) document.title = titleSource;
}

// Texts already on their way to the translator, so overlapping passes don't ask twice
const inFlight = new Set<string>();

async function translatePage(lang: Lang) {
  if (lang === "mn") {
    restoreMongolian();
    return reveal();
  }

  await Promise.all([loadDictionary(lang, "common"), loadDictionary(lang, dictionaryFile(location.pathname))]);
  if (readLang() !== lang) return; // language changed while loading

  const missing = [...applyTranslations(lang)].filter((k) => !inFlight.has(k));
  if (!missing.length) return inFlight.size ? undefined : reveal();

  missing.forEach((k) => inFlight.add(k));
  const revealTimer = setTimeout(reveal, REVEAL_AFTER_MS);
  const cache = cacheFor(lang);
  const results = await translateTexts(lang, missing, {
    onBatch: (got) => {
      got.forEach((v, k) => cache.set(k, v));
      if (readLang() === lang) applyTranslations(lang);
    },
  });
  missing.forEach((k) => inFlight.delete(k));
  clearTimeout(revealTimer);
  saveLive(lang, results);
  reveal();
}

// Mounted once on the Mongolian pages; follows the chosen language and any re-rendered content.
export function PageTranslator() {
  const lang = useLang();

  useEffect(() => {
    document.documentElement.lang = lang === "mn" ? "mn" : lang;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const run = () => void translatePage(lang);
    run();
    if (lang === "mn") return;

    const observer = new MutationObserver(() => {
      clearTimeout(timer);
      timer = setTimeout(run, 30);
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
