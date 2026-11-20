import Link from "next/link";
import type { ReactNode } from "react";
import { GROUPS, SECTIONS, type Section } from "@/content/sections";
import {
  About,
  Agri,
  Benefits,
  Concept,
  DomesticPartners,
  ForeignPartners,
  Forum,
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
} from "./home/Sections";
import { News } from "./home/News";

const CONTENT: Record<string, ReactNode> = {
  "/about": (
    <>
      <About />
      <Purpose />
      <Concept />
    </>
  ),
  "/about/management": <Management />,
  "/about/law": (
    <>
      <Policy />
      <Tax />
    </>
  ),
  "/parks": (
    <>
      <Shortcuts />
      <Parks />
    </>
  ),
  "/services": (
    <>
      <Services />
      <ServiceList />
    </>
  ),
  "/services/systems": <Systems />,
  "/services/agriculture": <Agri />,
  "/services/members": (
    <>
      <Benefits />
      <ServiceList />
    </>
  ),
  "/membership": <Membership />,
  "/partners": <ForeignPartners />,
  "/partners/domestic": <DomesticPartners />,
  "/news": <News />,
  "/forum": <Forum />,
};

export function SectionPage({ section }: { section: Section }) {
  const group = section.group ? GROUPS[section.group] : undefined;
  const tabs = section.group ? SECTIONS.filter((s) => s.group === section.group) : [];
  return (
    <main className="tilda-page section-page">
      <header className="page-head">
        <div>
          <nav className="crumbs" aria-label="Байршил" data-nosnippet>
            <Link href="/">Нүүр хуудас</Link>
            {group && group.route !== section.route && (
              <>
                <span aria-hidden>/</span>
                <Link href={group.route}>{group.title}</Link>
              </>
            )}
          </nav>
          <h1>{section.title}</h1>
          {tabs.length > 1 && (
            <nav className="page-tabs">
              {tabs.map((t) => (
                <Link key={t.route} href={t.route} aria-current={t.route === section.route ? "page" : undefined}>
                  {t.label}
                </Link>
              ))}
            </nav>
          )}
        </div>
      </header>
      {CONTENT[section.route]}
    </main>
  );
}
