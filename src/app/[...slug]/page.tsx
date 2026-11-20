import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { SectionPage } from "@/components/SectionPage";
import { TildaPage } from "@/components/TildaPage";
import { AmataPage } from "@/components/parks/AmataPage";
import { ParkDirectory } from "@/components/parks/ParkDirectory";
import { allRoutes, getPage, pageDescription, pageTitle } from "@/content/pages";
import { AMATA, HEAVY_PARKS, LIGHT_PARKS } from "@/content/parks";
import { SECTIONS, getSection } from "@/content/sections";
import { PENDING_TRANSLATION_SCRIPT } from "@/lib/pendingView";

type Props = { params: Promise<{ slug: string[] }> };

// Pages that mipa.mn builds with its own scripts rather than Tilda blocks
const BUILT_PAGES: Record<string, { title: string; description: string; content: ReactNode }> = {
  "/mnhuinpark": { title: HEAVY_PARKS.title, description: HEAVY_PARKS.lead, content: <ParkDirectory data={HEAVY_PARKS} /> },
  "/mnlightindustrialpark": { title: LIGHT_PARKS.title, description: LIGHT_PARKS.lead, content: <ParkDirectory data={LIGHT_PARKS} /> },
  "/mnamatautp": { title: AMATA.title, description: AMATA.lead, content: <AmataPage /> },
};

export const dynamicParams = false;

export function generateStaticParams() {
  return [...SECTIONS.map((s) => s.route), ...allRoutes()].map((route) => ({ slug: route.slice(1).split("/") }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const route = "/" + (await params).slug.join("/");
  const section = getSection(route);
  if (section) return { title: section.title, description: section.description, alternates: { canonical: route } };
  const page = getPage(route);
  if (!page) return {};
  const built = BUILT_PAGES[route];
  return {
    title: built?.title ?? pageTitle(page),
    description: built?.description ?? pageDescription(page),
    alternates: { canonical: route },
    openGraph: page.ogImage ? { images: [page.ogImage] } : undefined,
  };
}

export default async function SubPage({ params }: Props) {
  const route = "/" + (await params).slug.join("/");
  const section = getSection(route);
  if (section) {
    return (
      <>
        <script dangerouslySetInnerHTML={{ __html: PENDING_TRANSLATION_SCRIPT }} />
        <Header />
        <SectionPage section={section} />
        <Footer />
      </>
    );
  }
  const page = getPage(route);
  if (!page) notFound();

  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: PENDING_TRANSLATION_SCRIPT }} />
      <Header />
      {BUILT_PAGES[route]?.content ?? <TildaPage page={page} />}
      {!page.hideFooter && <Footer />}
    </>
  );
}
