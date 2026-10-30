import type { CSSProperties } from "react";
import type { PageContent } from "@/content/pages";
import { TildaForm } from "./TildaForm";

// Renders a page converted from the original Tilda site, one block per section.
export function TildaPage({ page }: { page: PageContent }) {
  return (
    <main className="tilda-page">
      {page.blocks.map((b) => {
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
        const style: CSSProperties = {};
        if (b.bg) style.backgroundColor = b.bg;
        if (b.bgImage) style.backgroundImage = `linear-gradient(#0b253399,#0b253399),url('${b.bgImage}')`;
        return (
          <section key={b.id} data-rec={b.id} className={`tb tb-${b.type}${b.bg || b.bgImage ? " tb-dark" : ""}`} style={style}>
            {b.css && <style dangerouslySetInnerHTML={{ __html: b.css }} />}
            <div className="tb-wrap" dangerouslySetInnerHTML={{ __html: b.html }} />
          </section>
        );
      })}
    </main>
  );
}
