import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { TildaPage } from "@/components/TildaPage";
import { allRoutes, getPage, pageTitle } from "@/content/pages";
import { PENDING_TRANSLATION_SCRIPT } from "@/lib/pendingView";

type Props = { params: Promise<{ slug: string[] }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return allRoutes().map((route) => ({ slug: route.slice(1).split("/") }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = getPage("/" + (await params).slug.join("/"));
  if (!page) return {};
  return {
    title: pageTitle(page),
    description: page.description || undefined,
    openGraph: page.ogImage ? { images: [page.ogImage] } : undefined,
  };
}

export default async function SubPage({ params }: Props) {
  const page = getPage("/" + (await params).slug.join("/"));
  if (!page) notFound();

  return (
    <div lang={page.lang}>
      {page.lang === "mn" && <script dangerouslySetInnerHTML={{ __html: PENDING_TRANSLATION_SCRIPT }} />}
      <Header lang={page.lang} alternates={page.alternates} />
      <TildaPage page={page} />
      {!page.hideFooter && <Footer lang={page.lang} />}
    </div>
  );
}
