import type { FormSpec } from "@/components/TildaForm";
import data from "./pages.json";

// Every subpage of mipa.mn, converted from the original Tilda pages.
export type Block =
  | { id: string; type: string; kind: "html"; html: string; bg?: string; bgImage?: string; css?: string }
  | { id: string; type: string; kind: "custom"; html: string; css: string }
  | { id: string; type: string; kind: "form"; form: FormSpec };

export type PageContent = {
  route: string;
  lang: "mn" | "en";
  title: string;
  description: string;
  ogImage: string;
  hideFooter: boolean;
  alternates: Record<string, string>;
  blocks: Block[];
};

const pages = data as unknown as Record<string, PageContent>;

export function getPage(route: string): PageContent | undefined {
  return pages[route];
}

export function allRoutes(): string[] {
  return Object.keys(pages);
}
