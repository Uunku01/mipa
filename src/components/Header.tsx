"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { LANG_MN, LOGO, NAV_EN, NAV_MN, VIEW_MENU, type NavItem } from "@/content/site";
import { useHash } from "@/lib/useHash";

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
  const langs = isEn
    ? [
        { label: "EN", href: alternates?.en || "/en" },
        { label: "MN", href: alternates?.mn || "/" },
      ]
    : LANG_MN;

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
          <span className="langs">
            {langs.map((l) => (
              <a key={l.label} href={l.href} className={l.label === (isEn ? "EN" : "MN") ? "lang-active" : undefined}>
                {l.label}
              </a>
            ))}
          </span>
        </nav>
      </div>
    </header>
  );
}
