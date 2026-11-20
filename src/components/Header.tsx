"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { parkDirectoryOf } from "@/content/parks";
import { LANGS, LOGO, NAV } from "@/content/site";
import { PageTranslator, setLang, useLang } from "./Translate";

const PARK_PAGES = new Set(["/mnhuinpark", "/mnlightindustrialpark", "/mnamatautp", "/mnuih64togtool"]);

// Which menu item a page belongs to
function sectionOf(pathname: string) {
  if (PARK_PAGES.has(pathname) || parkDirectoryOf(pathname)) return "/parks";
  return NAV.find((n) => pathname === n.href || pathname.startsWith(n.href + "/"))?.href;
}

export function Header() {
  const pathname = usePathname();
  const shownLang = useLang();
  const [open, setOpen] = useState(false);
  const active = sectionOf(pathname);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header className="site-header" data-nosnippet>
      <div className="site-header-inner">
        <Link href="/" className="site-logo">
          <img src={LOGO} alt="" />
          <span className="site-name">
            Монголын үйлдвэрлэл технологийн
            <br />
            паркуудын нэгдсэн холбоо
          </span>
        </Link>
        <button type="button" className="burger" aria-label="Цэс" aria-expanded={open} onClick={() => setOpen(!open)}>
          <span />
          <span />
          <span />
        </button>
        <nav className={`site-nav${open ? " open" : ""}`} onClick={(e) => (e.target as HTMLElement).closest("a") && setOpen(false)}>
          {NAV.map((item) => (
            <Link key={item.href} href={item.href} aria-current={active === item.href ? "page" : undefined}>
              {item.label}
            </Link>
          ))}
          <a href="#contact" className="nav-contact">
            Холбоо барих
          </a>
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
