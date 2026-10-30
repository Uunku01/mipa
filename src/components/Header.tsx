"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { LANG_MN, LOGO, NAV_EN, NAV_MN, VIEW_MENU, type NavItem } from "@/content/site";
import { useHash } from "@/lib/useHash";
import { GoogleTranslate, setLang, useLang } from "./Translate";

export function Header({ lang = "mn", alternates }: { lang?: "mn" | "en"; alternates?: Record<string, string> }) {
  const pathname = usePathname();
  const hash = useHash();
  const isEn = lang === "en";
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Home page views (#mipa-…) live on "/", so other pages link back there.
  // Other hashes, like #contact, point at the current page.
  const href = (h: string) => (h.startsWith("#mipa-") && pathname !== "/" ? `/${h}` : h);
  const active = pathname === "/" ? VIEW_MENU[hash] : undefined;
  const nav: NavItem[] = isEn ? NAV_EN : NAV_MN;
  const shownLang = useLang();

  return (
    <header className="site-header">
      <div className="site-header-inner">
        <Link href={isEn ? "/en" : "/"} className="site-logo" aria-label="МҮТП">
          <img src={LOGO} alt="МҮТП" />
        </Link>
        <button type="button" className="burger" aria-label="Цэс" aria-expanded={open} onClick={() => setOpen(!open)}>
          <span />
          <span />
          <span />
        </button>
        <nav className={`site-nav${open ? " open" : ""}`} onClick={(e) => (e.target as HTMLElement).closest("a") && setOpen(false)}>
          {nav.map((item) =>
            item.children ? (
              <div key={item.label} className="dropdown">
                <Link href={item.href} aria-current={pathname === item.href ? "page" : undefined}>
                  {item.label}
                </Link>
                <div className="dropdown-menu">
                  {item.children.map((c) => (
                    <Link key={c.label} href={c.href}>
                      {c.label}
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <a key={item.label} href={href(item.href)} aria-current={active === item.href || pathname === item.href ? "page" : undefined}>
                {item.label}
              </a>
            )
          )}
          <span className="langs notranslate" translate="no">
            {isEn ? (
              <>
                <a href={alternates?.en || "/en"} className="lang-active">
                  EN
                </a>
                <a href={alternates?.mn || "/"}>MN</a>
              </>
            ) : (
              LANG_MN.map((l) => (
                <button
                  key={l.lang}
                  type="button"
                  className={l.lang === shownLang ? "lang-active" : undefined}
                  aria-pressed={l.lang === shownLang}
                  onClick={() => l.lang !== shownLang && setLang(l.lang)}
                >
                  {l.label}
                </button>
              ))
            )}
          </span>
          {!isEn && <GoogleTranslate />}
        </nav>
      </div>
    </header>
  );
}
