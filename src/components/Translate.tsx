"use client";

import { useEffect, useState } from "react";

// In-page translation: the page stays on this site and Google's widget translates the text in place.
// The chosen language is kept in Google's own "googtrans" cookie (e.g. "/mn/en").

export type Lang = "mn" | "en" | "zh-CN";

export function currentLang(): Lang {
  if (typeof document === "undefined") return "mn";
  const m = document.cookie.match(/(?:^|;\s*)googtrans=\/mn\/([^;]+)/);
  return m && (m[1] === "en" || m[1] === "zh-CN") ? m[1] : "mn";
}

export function setLang(lang: Lang) {
  const host = location.hostname;
  const expired = "expires=Thu, 01 Jan 1970 00:00:00 GMT";
  for (const domain of ["", `domain=${host};`, `domain=.${host};`]) document.cookie = `googtrans=; path=/; ${domain}${expired}`;
  if (lang !== "mn") document.cookie = `googtrans=/mn/${lang}; path=/`;
  location.reload();
}

export function useLang() {
  const [lang, setState] = useState<Lang>("mn");
  useEffect(() => {
    setState(currentLang());
  }, []);
  return lang;
}

declare global {
  interface Window {
    googleTranslateInit?: () => void;
    google?: { translate: { TranslateElement: new (opts: object, id: string) => unknown } };
  }
}

// Google's widget wraps text in <font> tags, which breaks React when it later removes or moves
// those text nodes. Let React's DOM calls tolerate nodes the translator has moved.
function patchDomForTranslation() {
  const proto = Node.prototype as Node & { __patched?: boolean };
  if (proto.__patched) return;
  proto.__patched = true;
  const removeChild = proto.removeChild;
  proto.removeChild = function <T extends Node>(this: Node, child: T): T {
    if (child.parentNode !== this) return child;
    return removeChild.call(this, child) as T;
  };
  const insertBefore = proto.insertBefore;
  proto.insertBefore = function <T extends Node>(this: Node, node: T, ref: Node | null): T {
    if (ref && ref.parentNode !== this) return insertBefore.call(this, node, null) as T;
    return insertBefore.call(this, node, ref) as T;
  };
}

export function GoogleTranslate() {
  useEffect(() => {
    if (currentLang() === "mn" || document.getElementById("google-translate-script")) return;
    patchDomForTranslation();
    window.googleTranslateInit = () => {
      new window.google!.translate.TranslateElement({ pageLanguage: "mn", includedLanguages: "en,zh-CN", autoDisplay: false }, "google-translate");
    };
    const s = document.createElement("script");
    s.id = "google-translate-script";
    s.src = "https://translate.google.com/translate_a/element.js?cb=googleTranslateInit";
    document.body.appendChild(s);

    // Google renders ҮТП as "UTP"; the association's English abbreviation is ITP (as on the original site)
    let timer: ReturnType<typeof setTimeout>;
    const fixTerms = () => {
      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      for (let n = walker.nextNode(); n; n = walker.nextNode()) {
        if (n.nodeValue && /\bUTP\b/.test(n.nodeValue)) n.nodeValue = n.nodeValue.replace(/\bUTP\b/g, "ITP");
      }
      if (/\bUTP\b/.test(document.title)) document.title = document.title.replace(/\bUTP\b/g, "ITP");
    };
    const observer = new MutationObserver(() => {
      clearTimeout(timer);
      timer = setTimeout(fixTerms, 150);
    });
    observer.observe(document.documentElement, { childList: true, subtree: true, characterData: true });
    return () => {
      observer.disconnect();
      clearTimeout(timer);
    };
  }, []);

  return <div id="google-translate" hidden />;
}
