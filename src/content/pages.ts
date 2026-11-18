import type { FormSpec } from "@/components/TildaForm";
import data from "./pages.json";
import { parkDirectoryOf } from "./parks";

// Every subpage of mipa.mn, converted from the original Tilda pages.
export type Block =
  | { id: string; type: string; kind: "html"; html: string; bg?: string; bgImage?: string; css?: string }
  | { id: string; type: string; kind: "custom"; html: string; css: string }
  | { id: string; type: string; kind: "form"; form: FormSpec };

export type PageContent = {
  route: string;
  title: string;
  description: string;
  ogImage: string;
  hideFooter: boolean;
  blocks: Block[];
};

const pages = data as unknown as Record<string, PageContent>;

export function getPage(route: string): PageContent | undefined {
  return pages[route];
}

export function allRoutes(): string[] {
  return Object.keys(pages);
}

// Tilda page titles that aren't fit to show as a heading or in search results
// (placeholders, English names, whole titles in capitals)
const TITLE_OVERRIDES: Record<string, string> = {
  "/mnmainblog": "Мэдээ, мэдээлэл",
  "/mnabout": "Бидний тухай",
  "/mnitp-2025": "ITP Форум-2025 боллоо",
  "/mnpdacconference2025": "PDAC 2025 олон улсын уул уурхайн чуулган",
  "/mnmemorandumofcooperationbetweentheuniversityoffinanceandeconomics":
    "Санхүү эдийн засгийн их сургууль, МҮТПНХ хамтын ажиллагааны санамж бичиг байгууллаа",
  "/mn/theunitedassociationofmongoliasindustrialandtechnological":
    "МҮТПНХ болон «Монголын логистикийн холбоо» хамтран ажиллах санамж бичиг байгууллаа",
  "/mn/uildervtechnologypark": "Үйлдвэрлэл, технологийн парк байгуулах зориулалтаар газрыг улсын тусгай хэрэгцээнд авлаа",
  "/onapprovalofproceduresextensionoftax": "Татвар төлөх хугацааг сунгах, хэсэгчлэн төлүүлэх, татвараас чөлөөлөх журам",
};

export function pageTitle(page: PageContent) {
  return TITLE_OVERRIDES[page.route] ?? page.title;
}

// The page's own description, or the start of its text when it has none (or only repeats the title)
export function pageDescription(page: PageContent) {
  const own = page.description.trim();
  if (own && own.toLowerCase() !== page.title.trim().toLowerCase() && own.length > 40) return own;
  const text = page.blocks
    .map((b) => (b.kind === "form" ? "" : b.html))
    .join(" ")
    .replace(/<br\s*\/?>/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, "&")
    .replace(/&[a-z]+;/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  const body = text.startsWith(page.title) ? text.slice(page.title.length).trim() : text;
  return body.length > 160 ? body.slice(0, 157).replace(/\s+\S*$/, "") + "…" : body || pageTitle(page);
}

// The page whose card list links here (e.g. a park's "Хүнд үйлдвэрийн парк"), for the back link
let parents: Map<string, string> | undefined;
export function parentOf(route: string): { route: string; title: string } | undefined {
  const directory = parkDirectoryOf(route);
  if (directory) return directory;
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
