"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { LANG_MN, LOGO, NAV_EN, NAV_MN, type NavItem } from "@/content/site";

export function Header({ alternates }: { alternates?: Record<string, string> }) {
  const pathname = usePathname();
  const isEn = /^\/(en|eng)/.test(pathname) || pathname === "/onapprovalofproceduresextensionoftaxpaymentperiod";
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // On the home page the menu switches views by hash; elsewhere it links back to them.
  const href = (h: string) => (h.startsWith("#") && pathname !== "/" ? `/${h}` : h);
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
                <Link href={item.href}>{item.label}</Link>
                <div className="dropdown-menu">
                  {item.children.map((c) => (
                    <Link key={c.label} href={c.href}>
                      {c.label}
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <a key={item.label} href={href(item.href)}>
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
