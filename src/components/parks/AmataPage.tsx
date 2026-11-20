import Link from "next/link";
import { AMATA } from "@/content/parks";

// /mnamatautp: the AMATA industrial cities as foreign experience
export function AmataPage() {
  return (
    <main className="tilda-page">
      <header className="page-head">
        <div>
          <Link href="/#mipa-parks" className="page-back" data-nosnippet>
            ← {AMATA.crumb}
          </Link>
          <p className="page-eyebrow">{AMATA.eyebrow}</p>
          <h1>{AMATA.title}</h1>
          <p className="page-lead">{AMATA.lead}</p>
        </div>
      </header>

      <section className="am-intro">
        <img src={AMATA.image} alt={AMATA.title} />
        <div>
          <p>{AMATA.intro}</p>
          <h2>{AMATA.modelTitle}</h2>
          <p>{AMATA.model}</p>
          <a className="pk-button pk-button-light" href={AMATA.link.href} target="_blank" rel="noopener noreferrer">
            {AMATA.link.label}
          </a>
        </div>
      </section>

      <section className="am-section">
        <div className="am-cards am-cards-3">
          {AMATA.highlights.map((h) => (
            <article key={h.title} className="am-card">
              <small>{h.tag}</small>
              <h3>{h.title}</h3>
              <p>{h.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="am-section">
        <p className="page-eyebrow">{AMATA.locationsEyebrow}</p>
        <h2>{AMATA.locationsTitle}</h2>
        <div className="am-cards am-cards-4">
          {AMATA.locations.map((l) => (
            <article key={l.tag} className="am-card">
              <small>{l.tag}</small>
              <h3>{l.title}</h3>
              <p>{l.text}</p>
              <a href={l.link.href} target="_blank" rel="noopener noreferrer">
                {l.link.label}
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="am-section am-ideas">
        <p className="page-eyebrow">{AMATA.ideasEyebrow}</p>
        <h2>{AMATA.ideasTitle}</h2>
        <div className="am-cards am-cards-4">
          {AMATA.ideas.map((i) => (
            <article key={i.title} className="am-idea">
              <h3>{i.title}</h3>
              <p>{i.text}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
