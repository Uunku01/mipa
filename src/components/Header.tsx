"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { LANGS, LOGO, NAV, VIEW_MENU } from "@/content/site";
import { useHash } from "@/lib/useHash";
import { PageTranslator, setLang, useLang } from "./Translate";

export function Header() {
  const pathname = usePathname();
  const hash = useHash();
  const shownLang = useLang();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Home page views (#mipa-…) live on "/", so other pages link back there.
  // Other hashes, like #contact, point at the current page.
  const href = (h: string) => (h.startsWith("#mipa-") && pathname !== "/" ? `/${h}` : h);
  const active = pathname === "/" ? VIEW_MENU[hash] : undefined;

  return (
    <header className="site-header" data-nosnippet>
      <div className="site-header-inner">
        <Link href="/" className="site-logo" aria-label="МҮТП">
          <img src={LOGO} alt="МҮТП" />
        </Link>
        <button type="button" className="burger" aria-label="Цэс" aria-expanded={open} onClick={() => setOpen(!open)}>
          <span />
          <span />
          <span />
        </button>
        <nav className={`site-nav${open ? " open" : ""}`} onClick={(e) => (e.target as HTMLElement).closest("a") && setOpen(false)}>
          {NAV.map((item) => (
            <a key={item.label} href={href(item.href)} aria-current={active === item.href ? "page" : undefined}>
              {item.label}
            </a>
          ))}
          <span className="langs notranslate" translate="no">
            {LANGS.map((l) => (
              <button
                key={l.lang}
                type="button"
                className={l.lang === shownLang ? "lang-active" : undefined}
                aria-pressed={l.lang === shownLang}
                onClick={() => setLang(l.lang)}
              >
                {l.label}
              </button>
            ))}
          </span>
          <PageTranslator />
        </nav>
      </div>
    </header>
  );
}
