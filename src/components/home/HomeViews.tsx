"use client";

import { useEffect, useState, type ReactNode } from "react";
import {
  About,
  Agri,
  Benefits,
  Concept,
  DomesticPartners,
  ForeignPartners,
  Forum,
  Hero,
  Management,
  Membership,
  Policy,
  Purpose,
  ServiceList,
  Services,
  Shortcuts,
  Systems,
  Tax,
} from "./Sections";
import { News } from "./News";

// The home page works like the original: each menu item shows its own "view" via the URL hash.
type Tab = { id: string; label: string };

const ABOUT_TABS: Tab[] = [
  { id: "mipa-about", label: "Бидний тухай" },
  { id: "mipa-management", label: "Удирдлага, зохион байгуулалтын бүтэц" },
  { id: "mipa-policy", label: "ҮТП-н хууль эрх зүйн орчин" },
];
const SERVICE_TABS: Tab[] = [
  { id: "mipa-services", label: "Үйлчилгээ" },
  { id: "mipa-systems", label: "Үйлдвэрлэлийн системүүд" },
  { id: "mipa-agri-cooperation", label: "ХАА-н систем" },
  { id: "mipa-benefits", label: "Гишүүдийн үйлчилгээ" },
];
const PARTNER_TABS: Tab[] = [
  { id: "mipa-international-partners", label: "Гадаад түншүүд" },
  { id: "mipa-domestic-partners", label: "Дотоодын хамтын ажиллагаа" },
];

type View = { title: string; tabs?: Tab[]; content: ReactNode };

const VIEWS: Record<string, View> = {
  "mipa-about": { title: "Бидний тухай", tabs: ABOUT_TABS, content: <About /> },
  "mipa-management": { title: "Удирдлага, зохион байгуулалтын бүтэц", tabs: ABOUT_TABS, content: <Management /> },
  "mipa-policy": { title: "ҮТП-н хууль эрх зүйн орчин", tabs: ABOUT_TABS, content: <Policy /> },
  "mipa-tax": { title: "ҮТП-н хууль эрх зүйн орчин", tabs: ABOUT_TABS, content: <Tax /> },
  "mipa-structure": { title: "Гишүүнчлэл", tabs: ABOUT_TABS, content: <Membership /> },
  "mipa-forum": { title: "Форум", content: <Forum /> },
  "mipa-news": { title: "Мэдээ, арга хэмжээ", content: <News /> },
  "mipa-parks": { title: "Паркууд", content: <Shortcuts /> },
  "mipa-services": {
    title: "Үйлчилгээ",
    tabs: SERVICE_TABS,
    content: (
      <>
        <Services />
        <ServiceList />
      </>
    ),
  },
  "mipa-systems": { title: "Үйлчилгээ", tabs: SERVICE_TABS, content: <Systems /> },
  "mipa-agri-cooperation": { title: "Үйлчилгээ", tabs: SERVICE_TABS, content: <Agri /> },
  "mipa-benefits": {
    title: "Үйлчилгээ",
    tabs: SERVICE_TABS,
    content: (
      <>
        <Benefits />
        <ServiceList />
      </>
    ),
  },
  "mipa-international-partners": { title: "Хамтын ажиллагаа", tabs: PARTNER_TABS, content: <ForeignPartners /> },
  "mipa-domestic-partners": { title: "Хамтын ажиллагаа", tabs: PARTNER_TABS, content: <DomesticPartners /> },
};

const SITE_TITLE = "Монголын үйлдвэрлэл технологийн паркуудын нэгдсэн холбоо";

function currentView() {
  return typeof window === "undefined" ? "" : decodeURIComponent(window.location.hash.slice(1));
}

export function HomeViews() {
  const [hash, setHash] = useState("");

  useEffect(() => {
    const sync = () => {
      const h = currentView();
      if (h === "mipa-contact" || h === "contact") {
        document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
        return;
      }
      setHash(h in VIEWS ? h : "");
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  const view = VIEWS[hash];

  // Every view starts at the top, like switching pages
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [hash]);

  useEffect(() => {
    document.title = view ? `${view.title} | МҮТПНХ` : SITE_TITLE;
    document.querySelectorAll<HTMLAnchorElement>(".site-nav a").forEach((a) => {
      const target = a.getAttribute("href")?.replace(/^\/?#/, "");
      const active = !!view && !!target && (target === hash || (view.tabs?.some((t) => t.id === target) && view.tabs?.some((t) => t.id === hash)));
      if (active) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
  }, [hash, view]);

  if (!view) {
    return (
      <>
        <Hero />
        <Shortcuts />
        <Purpose />
        <Concept />
      </>
    );
  }

  return (
    <>
      <section className="viewbar">
        <div>
          <a className="viewbar-back" href="#home">
            Нүүр хуудас
          </a>
          <h1>{view.title}</h1>
          {view.tabs && (
            <nav>
              {view.tabs.map((t) => (
                <a key={t.id} href={`#${t.id}`} aria-current={t.id === hash ? "page" : undefined}>
                  {t.label}
                </a>
              ))}
            </nav>
          )}
        </div>
      </section>
      {view.content}
    </>
  );
}
