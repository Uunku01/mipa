"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

// Site motion, in the spirit of and.global:
// - smooth, slightly gliding mouse-wheel scrolling (desktop only)
// - blocks below the fold rise and fade in as they scroll into view, photos settle from a zoom
// - the home hero drifts slower than the page (parallax) and the header is see-through over it
// - key paragraphs fill in from grey to dark, word by word, as they are scrolled past
// Nothing above the fold is hidden, nothing is hidden without JavaScript, and visitors who ask for
// reduced motion get none of it.
const TARGETS = [
  ".hs-head",
  ".hs-split > div",
  ".hs-steps li",
  ".hs-card",
  ".hs-services article",
  ".hs-news-card",
  ".hs-cta .mp-wrap > *",
  ".marquee",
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

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Wheel scrolling that eases towards its target instead of jumping. Keyboard, scrollbar, touch and
// in-page links keep the browser's own scrolling; scrollable boxes inside the page scroll natively.
function smoothWheel() {
  if (reducedMotion() || !window.matchMedia("(pointer: fine)").matches) return () => {};
  let target = window.scrollY;
  let current = target;
  let frame = 0;
  const max = () => document.documentElement.scrollHeight - window.innerHeight;
  const scrollsItself = (el: Element | null) => {
    for (; el && el !== document.body; el = el.parentElement) {
      const { overflowY } = getComputedStyle(el);
      if ((overflowY === "auto" || overflowY === "scroll") && el.scrollHeight > el.clientHeight) return true;
    }
    return false;
  };
  const tick = () => {
    current += (target - current) * 0.12;
    if (Math.abs(target - current) < 0.5) current = target;
    window.scrollTo({ top: current, behavior: "instant" });
    frame = current === target ? 0 : requestAnimationFrame(tick);
  };
  const onWheel = (e: WheelEvent) => {
    if (e.ctrlKey || e.defaultPrevented || Math.abs(e.deltaX) > Math.abs(e.deltaY) || scrollsItself(e.target as Element)) return;
    e.preventDefault();
    if (!frame) current = target = window.scrollY;
    const step = e.deltaMode === 1 ? e.deltaY * 40 : e.deltaMode === 2 ? e.deltaY * window.innerHeight : e.deltaY;
    target = Math.max(0, Math.min(max(), target + step));
    if (!frame) frame = requestAnimationFrame(tick);
  };
  // Anything else that scrolls the page (keys, links, scrollbar) takes over from the wheel
  const onOtherScroll = () => {
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
  };
  window.addEventListener("wheel", onWheel, { passive: false });
  window.addEventListener("keydown", onOtherScroll);
  window.addEventListener("mousedown", onOtherScroll);
  return () => {
    onOtherScroll();
    window.removeEventListener("wheel", onWheel);
    window.removeEventListener("keydown", onOtherScroll);
    window.removeEventListener("mousedown", onOtherScroll);
  };
}

// Scroll-driven effects, updated once per frame while scrolling
function scrollEffects() {
  const hero = document.querySelector<HTMLElement>(".home-hero");
  const scrubs = [...document.querySelectorAll<HTMLElement>(".scrub")];
  let frame = 0;
  const update = () => {
    frame = 0;
    const vh = window.innerHeight;
    if (hero) {
      const y = Math.min(window.scrollY, hero.offsetHeight);
      hero.style.setProperty("--hero-shift", `${y * 0.35}px`);
      hero.style.setProperty("--hero-fade", String(1 - (y / hero.offsetHeight) * 0.9));
    }
    for (const el of scrubs) {
      const r = el.getBoundingClientRect();
      // Starts filling when the paragraph's top reaches 85% of the screen, done at 35%
      const p = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (vh * 0.5 + r.height * 0.5)));
      el.style.setProperty("--scrub", `${(p * 100).toFixed(1)}%`);
    }
  };
  const onScroll = () => {
    if (!frame) frame = requestAnimationFrame(update);
  };
  scrubs.forEach((el) => el.classList.add("is-scrubbing"));
  update();
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  return () => {
    cancelAnimationFrame(frame);
    window.removeEventListener("scroll", onScroll);
    window.removeEventListener("resize", onScroll);
  };
}

export function Motion() {
  const pathname = usePathname();

  useEffect(() => smoothWheel(), []);

  useEffect(() => {
    const header = document.querySelector(".site-header");
    const overHero = () => !!document.querySelector(".home-hero");
    const onScroll = () => {
      header?.classList.toggle("is-scrolled", window.scrollY > 8);
      header?.classList.toggle("is-over-hero", overHero() && window.scrollY < 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  useEffect(() => {
    if (reducedMotion()) return;
    const stopScroll = scrollEffects();
    if (!("IntersectionObserver" in window)) return stopScroll;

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
            (ev) => {
              if (ev.target !== el) return;
              el.classList.remove("reveal", "is-in");
              el.style.removeProperty("--reveal-delay");
            },
            { once: false }
          );
        }
      },
      { rootMargin: "0px 0px -10% 0px" }
    );
    const fold = window.innerHeight;
    // Siblings in a grid come in one after another
    const order = new Map<Element, number>();
    for (const el of document.querySelectorAll(TARGETS)) {
      if (el.classList.contains("reveal") || el.getBoundingClientRect().top < fold) continue;
      const parent = el.parentElement;
      const i = parent ? (order.get(parent) ?? 0) : 0;
      if (parent) order.set(parent, i + 1);
      (el as HTMLElement).style.setProperty("--reveal-delay", `${Math.min(i, 5) * 90}ms`);
      el.classList.add("reveal");
      observer.observe(el);
    }
    return () => {
      observer.disconnect();
      stopScroll();
    };
  }, [pathname]);

  return null;
}
