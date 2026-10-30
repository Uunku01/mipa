import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { TildaPage } from "@/components/TildaPage";
import { AmataPage } from "@/components/parks/AmataPage";
import { ParkDirectory } from "@/components/parks/ParkDirectory";
import { allRoutes, getPage, pageTitle } from "@/content/pages";
import { AMATA, HEAVY_PARKS, LIGHT_PARKS } from "@/content/parks";
import { PENDING_TRANSLATION_SCRIPT } from "@/lib/pendingView";

type Props = { params: Promise<{ slug: string[] }> };

// Pages that mipa.mn builds with its own scripts rather than Tilda blocks
const BUILT_PAGES: Record<string, { title: string; content: ReactNode }> = {
  "/mnhuinpark": { title: HEAVY_PARKS.title, content: <ParkDirectory data={HEAVY_PARKS} /> },
  "/mnlightindustrialpark": { title: LIGHT_PARKS.title, content: <ParkDirectory data={LIGHT_PARKS} /> },
  "/mnamatautp": { title: AMATA.title, content: <AmataPage /> },
};

export const dynamicParams = false;

export function generateStaticParams() {
  return allRoutes().map((route) => ({ slug: route.slice(1).split("/") }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const route = "/" + (await params).slug.join("/");
  const page = getPage(route);
  if (!page) return {};
  return {
    title: BUILT_PAGES[route]?.title ?? pageTitle(page),
    description: page.description || undefined,
    openGraph: page.ogImage ? { images: [page.ogImage] } : undefined,
  };
}

export default async function SubPage({ params }: Props) {
  const route = "/" + (await params).slug.join("/");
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
