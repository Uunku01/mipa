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
  Parks,
  Policy,
  Purpose,
  ServiceList,
  Services,
  Shortcuts,
  Systems,
  Tax,
} from "./Sections";
import { News } from "./News";
import { useHash } from "@/lib/useHash";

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
  "mipa-parks": {
    title: "Паркууд",
    content: (
      <>
        <Shortcuts />
        <Parks />
      </>
    ),
  },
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

const isContact = (h: string) => h === "contact" || h === "mipa-contact";

export function HomeViews() {
  const hash = useHash();
  // "#contact" scrolls to the footer and keeps whatever view is open
  const [viewKey, setViewKey] = useState("");

  useEffect(() => {
    if (isContact(hash)) {
      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
      return;
    }
    setViewKey(hash in VIEWS ? hash : "");
  }, [hash]);

  const view = VIEWS[viewKey];

  // Every view starts at the top, like switching pages
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [viewKey]);

  // Next.js applies the page's metadata title after hydration; put the view's title back when it does.
  // (Only then: the page translator may legitimately replace the title with a translation.)
  useEffect(() => {
    const title = view ? `${view.title} | МҮТПНХ` : SITE_TITLE;
    document.title = title;
    const head = document.querySelector("head");
    if (!head) return;
    const observer = new MutationObserver(() => {
      if (document.title === SITE_TITLE && title !== SITE_TITLE) document.title = title;
    });
    observer.observe(head, { subtree: true, childList: true, characterData: true });
    return () => observer.disconnect();
  }, [view]);

  useEffect(() => {
    if (isContact(hash) || viewKey === (hash in VIEWS ? hash : "")) document.documentElement.removeAttribute("data-view-pending");
  }, [hash, viewKey]);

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
          <a className="viewbar-back" href="#home" data-nosnippet>
            Нүүр хуудас
          </a>
          <h1>{view.title}</h1>
          {view.tabs && (
            <nav>
              {view.tabs.map((t) => (
                <a key={t.id} href={`#${t.id}`} aria-current={t.id === viewKey ? "page" : undefined}>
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
