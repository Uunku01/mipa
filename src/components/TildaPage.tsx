import Link from "next/link";
import type { CSSProperties } from "react";
import { pageTitle, parentOf, type Block, type PageContent } from "@/content/pages";
import { TildaForm } from "./TildaForm";

// Renders a page converted from the original Tilda site in the site's own look: a page header,
// readable text columns and card grids. Tilda's per-block colours and font sizes are dropped so
// every page reads the same way; hand-written custom blocks keep their own styling.

// Blocks that are mostly running text get a narrow, readable column
const TEXT_TYPES = new Set(["106", "127", "1152", "3", "4", "22", "191", "849", "1032", "469", "255", "720"]);

const plain = (html: string) => html.replace(/\sstyle="[^"]*"/g, "");

function hasCover(block: Block | undefined) {
  return block?.kind === "html" && block.type === "18" && block.html.includes("<h1");
}

export function TildaPage({ page }: { page: PageContent }) {
  const title = pageTitle(page);
  const parent = parentOf(page.route);
  const back = parent ?? (page.lang === "en" ? { route: "/en", title: "Home" } : { route: "/", title: "Нүүр хуудас" });
  const [first] = page.blocks;
  // Pages starting with a hand-written section or a photo cover bring their own heading
  const ownHeading = first?.kind === "custom" || hasCover(first) || (first?.kind === "html" && !!first.bgImage);
  // The heading block repeated by the page header is left out
  const blocks = page.blocks.filter(
    (b) => !(b.kind === "html" && b.type === "127" && b.html.replace(/<[^>]+>/g, "").trim() === title.trim())
  );

  return (
    <main className="tilda-page">
      {!ownHeading && (
        <header className="page-head">
          <div>
            <Link href={back.route} className="page-back">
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
              {b.css && <style dangerouslySetInnerHTML={{ __html: b.css }} />}
              <div dangerouslySetInnerHTML={{ __html: b.html }} />
            </section>
          );
        }
        if (i === 0 && hasCover(b)) {
          return (
            <section key={b.id} className="tb tb-cover">
              <div className="tb-cover-inner" dangerouslySetInnerHTML={{ __html: plain(b.html) }} />
              <Link href={back.route} className="page-back page-back-light">
                ← {back.title}
              </Link>
            </section>
          );
        }
        // Background photos (e.g. the English home page) stay, with white text over a dark overlay
        const style: CSSProperties = {};
        if (b.bgImage) style.backgroundImage = `linear-gradient(#0b2533b3,#0b2533b3),url('${b.bgImage}')`;
        const cls = ["tb", `tb-${b.type}`, TEXT_TYPES.has(b.type) && "tb-text", b.bgImage && "tb-photo"].filter(Boolean).join(" ");
        return (
          <section key={b.id} className={cls} style={style}>
            <div className="tb-wrap" dangerouslySetInnerHTML={{ __html: plain(b.html) }} />
          </section>
        );
      })}
    </main>
  );
}
