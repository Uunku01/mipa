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

// Tilda page titles that aren't fit to show as a heading
const TITLE_OVERRIDES: Record<string, string> = {
  "/mnmainblog": "Мэдээ, мэдээлэл",
  "/mnabout": "Бидний тухай",
  "/enabout": "About us",
  "/enmainblog": "News",
  "/en": "Mongolian Industrial Technology Parks Association",
};

export function pageTitle(page: PageContent) {
  return TITLE_OVERRIDES[page.route] ?? page.title.replace(/^Eng\./, "");
}

// The page whose card list links here (e.g. a park's "Хүнд үйлдвэрийн парк"), for the back link
let parents: Map<string, string> | undefined;
export function parentOf(route: string): { route: string; title: string } | undefined {
  if (!parents) {
    parents = new Map();
    for (const page of Object.values(pages)) {
      for (const b of page.blocks) {
        if (b.kind !== "html" || b.type !== "404") continue;
        for (const m of b.html.matchAll(/href="(\/[^"#]+)"/g)) if (!parents.has(m[1]) && m[1] !== page.route) parents.set(m[1], page.route);
      }
    }
  }
  const parent = parents.get(route);
  return parent && pages[parent] ? { route: parent, title: pageTitle(pages[parent]) } : undefined;
}
