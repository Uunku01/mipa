import Link from "next/link";
import { pageTitle, parentOf, type Block, type PageContent } from "@/content/pages";
import { TildaForm } from "./TildaForm";

// Renders a page converted from the original Tilda site in the site's own look: a page header,
// readable text columns and card grids. Tilda's per-block colours and font sizes are dropped so
// every page reads the same way; hand-written custom blocks keep their own styling.

// Blocks that are mostly running text get a narrow, readable column
const TEXT_TYPES = new Set(["106", "127", "1152", "3", "4", "22", "191", "849", "1032", "469", "255", "720"]);

const plain = (html: string) => html.replace(/\sstyle="[^"]*"/g, "");

// Hand-written blocks from the original site keep their layout but take the site's current colours
const RECOLOR: Record<string, string> = {
  "#167765": "#1a56a6",
  "#087a68": "#1a56a6",
  "#123542": "#0b2340",
  "#103b4b": "#0b2340",
  "#123b49": "#0b2340",
  "#526870": "#5a6878",
  "#536a72": "#5a6878",
  "#7fa4a9": "#8a9bb0",
  "#eef6ef": "#f3f6fa",
  "#f8fbf7": "#f8fafc",
  "#f5f8f5": "#f3f6fa",
  "#edf5ef": "#f3f6fa",
  "#f1f7f2": "#f3f6fa",
  "#e9efeb": "#e6ecf3",
  "#dbe6df": "#e1e7ef",
  "#d6e3da": "#e1e7ef",
  "#d7e4da": "#e1e7ef",
  "#d4e2d8": "#e1e7ef",
  "#dbeee8": "#e8f0fa",
  "#b9e4d8": "#e9cf8f",
};
const recolor = (code: string) => code.replace(/#[0-9a-f]{6}/gi, (c) => RECOLOR[c.toLowerCase()] ?? c);

function hasCover(block: Block | undefined) {
  return block?.kind === "html" && block.type === "18" && block.html.includes("<h1");
}

export function TildaPage({ page }: { page: PageContent }) {
  const title = pageTitle(page);
  const parent = parentOf(page.route);
  const back = parent ?? { route: "/", title: "Нүүр хуудас" };
  const [first] = page.blocks;
  // Pages starting with a hand-written section or a photo cover bring their own heading
  const ownHeading = first?.kind === "custom" || hasCover(first);
  // The heading block repeated by the page header is left out
  const blocks = page.blocks.filter(
    (b) => !(b.kind === "html" && b.type === "127" && b.html.replace(/<[^>]+>/g, "").trim() === title.trim())
  );

  return (
    <main className="tilda-page">
      {!ownHeading && (
        <header className="page-head">
          <div>
            <Link href={back.route} className="page-back" data-nosnippet>
              ← {back.title}
            </Link>
            <h1>{title}</h1>
          </div>
        </header>
      )}
      {blocks.map((b, i) => {
        if (b.kind === "form") {
          return (
            <section key={b.id} className={`tb tb-${b.type}`}>
              <div className="tb-wrap">
                <TildaForm form={b.form} />
              </div>
            </section>
          );
        }
        if (b.kind === "custom") {
          return (
            <section key={b.id} className="tb tb-custom">
              {b.css && <style dangerouslySetInnerHTML={{ __html: recolor(b.css) }} />}
              <div dangerouslySetInnerHTML={{ __html: recolor(b.html) }} />
            </section>
          );
        }
        if (i === 0 && hasCover(b)) {
          return (
            <section key={b.id} className="tb tb-cover">
              <div className="tb-cover-inner" dangerouslySetInnerHTML={{ __html: plain(b.html) }} />
              <Link href={back.route} className="page-back page-back-light" data-nosnippet>
                ← {back.title}
              </Link>
            </section>
          );
        }
        const cls = ["tb", `tb-${b.type}`, TEXT_TYPES.has(b.type) && "tb-text"].filter(Boolean).join(" ");
        return (
          <section key={b.id} className={cls}>
            <div className="tb-wrap" dangerouslySetInnerHTML={{ __html: plain(b.html) }} />
          </section>
        );
      })}
    </main>
  );
}
