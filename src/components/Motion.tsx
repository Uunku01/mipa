"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

// Light motion: cards and section blocks below the fold fade up as they scroll into view, and the
// header gets a shadow once the page is scrolled. Content above the fold is never hidden (no
// flicker), nothing is hidden without JavaScript, and visitors who ask for reduced motion get none.
const TARGETS = [
  ".hs-head",
  ".hs-split > div",
  ".hs-steps li",
  ".hs-card",
  ".hs-services article",
  ".hs-news-card",
  ".hs-cta .mp-wrap > *",
  ".mp-section h2",
  ".mp-definition",
  ".mp-statement",
  ".mp-values article",
  ".mp-strategy article",
  ".pk-card",
  ".am-card",
  ".am-idea",
  ".parks-head",
  ".service-list li",
  ".fb-card",
  ".news-card",
  ".dp-card",
  ".tb-wrap",
  ".footer-grid > *",
].join(",");

export function Motion() {
  const pathname = usePathname();

  useEffect(() => {
    const header = document.querySelector(".site-header");
    const onScroll = () => header?.classList.toggle("is-scrolled", window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const el = e.target as HTMLElement;
          el.classList.add("is-in");
          observer.unobserve(el);
          // Once in place, hand the element back to its own hover transitions
          el.addEventListener(
            "transitionend",
            () => {
              el.classList.remove("reveal", "is-in");
              el.style.removeProperty("--reveal-delay");
            },
            { once: true }
          );
        }
      },
      { rootMargin: "0px 0px -8% 0px" }
    );
    const fold = window.innerHeight;
    // Siblings in a grid come in one after another
    const order = new Map<Element, number>();
    for (const el of document.querySelectorAll(TARGETS)) {
      if (el.classList.contains("reveal") || el.getBoundingClientRect().top < fold) continue;
      const parent = el.parentElement;
      const i = parent ? (order.get(parent) ?? 0) : 0;
      if (parent) order.set(parent, i + 1);
      (el as HTMLElement).style.setProperty("--reveal-delay", `${Math.min(i, 5) * 70}ms`);
      el.classList.add("reveal");
      observer.observe(el);
    }
    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
