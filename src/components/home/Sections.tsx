import {
  ABOUT,
  AGRI,
  BENEFITS,
  CONCEPT,
  DOMESTIC_PARTNERS,
  FOREIGN_PARTNERS,
  FORUM,
  HERO,
  MANAGEMENT,
  MEMBERSHIP,
  POLICY,
  PURPOSE,
  SERVICES,
  SERVICE_LIST,
  SHORTCUTS,
  SYSTEMS,
  TAX,
} from "@/content/home";
import { AMATA, HEAVY_PARKS, LIGHT_PARKS, type Park } from "@/content/parks";
import { SmartLink } from "@/components/SmartLink";
import { ParkCard } from "@/components/parks/ParkDirectory";

export function Hero() {
  return (
    <section className="hero" style={{ backgroundImage: `linear-gradient(90deg,#103442ee,#103442a8),url('${HERO.image}')` }}>
      <div className="hero-inner">
        <div className="hero-kicker">{HERO.kicker}</div>
        <h1>{HERO.title}</h1>
        <p>{HERO.lead}</p>
        <div className="hero-actions">
          {HERO.actions.map((a) => (
            <a key={a.href} href={a.href} className={a.primary ? "button" : "button button-outline"}>
              {a.label} <span aria-hidden>{a.icon}</span>
            </a>
          ))}
        </div>
        <p className="hero-note">{HERO.note}</p>
      </div>
    </section>
  );
}

export function Shortcuts() {
  return (
    <div className="shortcuts">
      {SHORTCUTS.map((s) => (
        <SmartLink key={s.href} href={s.href}>
          <span>
            <small>{s.tag}</small>
            <strong>{s.title}</strong>
            <p>{s.text}</p>
          </span>
          <span className="shortcuts-arrow" aria-hidden>
            ↗
          </span>
        </SmartLink>
      ))}
    </div>
  );
}

// The "Паркууд" view: parks with a photo from each directory, plus the foreign-experience page
const PARK_GROUPS: { title: string; href: string; all: string; parks: Park[] }[] = [
  {
    title: HEAVY_PARKS.title,
    href: "/mnhuinpark",
    all: `Бүх ${HEAVY_PARKS.parks.length} паркийг үзэх →`,
    parks: HEAVY_PARKS.parks.filter((p) => p.image),
  },
  { title: LIGHT_PARKS.title, href: "/mnlightindustrialpark", all: "Дэлгэрэнгүй →", parks: LIGHT_PARKS.parks },
  {
    title: "Гадны туршлага",
    href: "/mnamatautp",
    all: "Дэлгэрэнгүй →",
    parks: [{ name: AMATA.title, place: "Тайланд · Вьетнам · Лаос · Мьянмар", text: AMATA.lead, image: AMATA.image, page: "/mnamatautp" }],
  },
];

export function Parks() {
  return (
    <section className="parks">
      <div className="mp-wrap">
        {PARK_GROUPS.map((g) => (
          <div key={g.title} className="parks-group">
            <div className="parks-head">
              <h2>{g.title}</h2>
              <SmartLink href={g.href}>{g.all}</SmartLink>
            </div>
            <div className="pk-grid pk-grid-3">
              {g.parks.map((p) => (
                <ParkCard key={p.name} park={p} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Purpose() {
  return (
    <section className="mp-section mp-tint">
      <div className="mp-wrap">
        <p className="mp-eyebrow">{PURPOSE.eyebrow}</p>
        <h2>{PURPOSE.title}</h2>
        <div className="mp-two">
          {PURPOSE.statements.map((s) => (
            <article key={s.title} className="mp-statement">
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </article>
          ))}
        </div>
        <h3 className="mp-subtitle">{PURPOSE.valuesTitle}</h3>
        <div className="mp-values">
          {PURPOSE.values.map((v) => (
            <article key={v.title}>
              <h4>{v.title}</h4>
              <p>{v.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Concept() {
  return (
    <section className="mp-section">
      <div className="mp-wrap">
        <p className="mp-eyebrow">{CONCEPT.eyebrow}</p>
        <h2>{CONCEPT.title}</h2>
        <p className="mp-lead">{CONCEPT.lead}</p>
        <div className="mp-two">
          {CONCEPT.definitions.map((d) => (
            <article key={d.title} className="mp-definition">
              <span>{d.tag}</span>
              <h3>{d.title}</h3>
              <p>{d.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section className="mp-section">
      <div className="mp-wrap">
        <p className="mp-eyebrow">{ABOUT.eyebrow}</p>
        <h2>{ABOUT.title}</h2>
        <p className="mp-lead">{ABOUT.lead}</p>
        <div className="mp-strategy">
          {ABOUT.strategies.map((s) => (
            <article key={s.num}>
              <span>{s.num}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Management() {
  return (
    <section className="team">
      <div className="mp-wrap">
        <h2>{MANAGEMENT.title}</h2>
        <p>{MANAGEMENT.text}</p>
      </div>
    </section>
  );
}

export function Policy() {
  return (
    <section className="mp-section mp-tint">
      <div className="mp-wrap">
        <p className="mp-eyebrow">{POLICY.eyebrow}</p>
        <h2>{POLICY.title}</h2>
        <div className="mp-two mp-three">
          {POLICY.items.map((i) => (
            <article key={i.title} className="mp-statement">
              <span className="mp-date">{i.date}</span>
              <h3>{i.title}</h3>
              <p>{i.text}</p>
              <SmartLink href={i.link.href}>{i.link.label}</SmartLink>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Tax() {
  return (
    <section className="tax">
      <div className="mp-wrap">
        <div className="mt-eyebrow">{TAX.eyebrow}</div>
        <h2>{TAX.title}</h2>
        <div className="mt-links">
          {TAX.links.map((l) => (
            <SmartLink key={l.href} href={l.href}>
              {l.label}
            </SmartLink>
          ))}
        </div>
        <figure>
          <a href={TAX.image} target="_blank" rel="noopener">
            <img src={TAX.image} alt={TAX.imageAlt} />
          </a>
          <figcaption>{TAX.caption}</figcaption>
        </figure>
        <p className="mt-note">{TAX.note}</p>
      </div>
    </section>
  );
}

export function Services() {
  return (
    <section className="mp-section mp-dark">
      <div className="mp-wrap">
        <p className="mp-eyebrow">{SERVICES.eyebrow}</p>
        <h2>{SERVICES.title}</h2>
        <p className="mp-lead">{SERVICES.lead}</p>
        <div className="mp-services">
          {SERVICES.items.map((s) => (
            <article key={s.num}>
              <span>{s.num}</span>
              <div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            </article>
          ))}
        </div>
        <a className="mp-cta" href={SERVICES.cta.href}>
          {SERVICES.cta.label}
        </a>
      </div>
    </section>
  );
}

export function Systems() {
  return (
    <section className="mp-section">
      <div className="mp-wrap">
        <p className="mp-eyebrow">{SYSTEMS.eyebrow}</p>
        <h2>{SYSTEMS.title}</h2>
        <p className="mp-lead">{SYSTEMS.lead}</p>
        <div className="mp-two">
          {SYSTEMS.groups.map((g) => (
            <div key={g.title}>
              <h3 className="mp-group">{g.title}</h3>
              {g.items.map((i) => (
                <details key={i.title}>
                  <summary>{i.title}</summary>
                  <p>{i.text}</p>
                </details>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Agri() {
  return (
    <section className="mp-section mp-tint">
      <div className="mp-wrap">
        <p className="mp-eyebrow">{AGRI.eyebrow}</p>
        <h2>{AGRI.title}</h2>
        <p className="mp-lead">{AGRI.lead}</p>
        <p>{AGRI.text}</p>
        <a className="mp-link" href={AGRI.link.href}>
          {AGRI.link.label}
        </a>
      </div>
    </section>
  );
}

export function ServiceList() {
  return (
    <section className="service-list">
      <div className="mp-wrap">
        <h2>{SERVICE_LIST.title}</h2>
        <ul>
          {SERVICE_LIST.items.map((s) => (
            <li key={s.href}>
              <SmartLink href={s.href}>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <span className="service-more">{SERVICE_LIST.more}</span>
              </SmartLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Benefits() {
  return (
    <section className="benefits">
      <div className="mp-wrap">
        <h2>{BENEFITS.title}</h2>
        <div className="accordion">
          {BENEFITS.items.map((b) => (
            <details key={b.title}>
              <summary>{b.title}</summary>
              <div className="text" dangerouslySetInnerHTML={{ __html: b.html }} />
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Membership() {
  return (
    <section className="membership">
      <div className="mw">
        <div className="tag">{MEMBERSHIP.tag}</div>
        <h2>{MEMBERSHIP.title}</h2>
        <p>{MEMBERSHIP.lead}</p>
        <div className="mb">
          {MEMBERSHIP.benefits.map((b) => (
            <div key={b.title}>
              <b>{b.title}</b>
              <p>{b.text}</p>
            </div>
          ))}
        </div>
        <div className="tag">{MEMBERSHIP.membersTag}</div>
        {MEMBERSHIP.members.map((m) => (
          <div key={m.name} className="member">
            <div className="tag">{m.tag}</div>
            <h3>{m.name}</h3>
            <p>{m.text}</p>
            <a href={m.link.href} target="_blank" rel="noopener">
              {m.link.label}
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Forum() {
  return (
    <div className="archive">
      <div>
        <small>{FORUM.tag}</small>
        <h2>{FORUM.title}</h2>
        <p>{FORUM.text}</p>
      </div>
      <SmartLink href={FORUM.link.href}>{FORUM.link.label}</SmartLink>
    </div>
  );
}

export function ForeignPartners() {
  return (
    <section className="mp-section">
      <div className="mp-wrap">
        <p className="mp-eyebrow">{FOREIGN_PARTNERS.eyebrow}</p>
        <h2>{FOREIGN_PARTNERS.title}</h2>
        <p className="mp-lead">{FOREIGN_PARTNERS.lead}</p>
        <div className="mp-two">
          {FOREIGN_PARTNERS.items.map((p) => (
            <article key={p.name} className="mp-statement partner-card">
              <img className="partner-logo" src={p.logo} alt={`${p.name} лого`} loading="lazy" />
              <h3>{p.name}</h3>
              <small>{p.focus}</small>
              <p>
                <a href={p.href} target="_blank" rel="noopener noreferrer">
                  {FOREIGN_PARTNERS.linkLabel}
                </a>
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function DomesticPartners() {
  return (
    <section className="domestic">
      <div className="mp-wrap">
        <b className="domestic-tag">{DOMESTIC_PARTNERS.tag}</b>
        <h2>{DOMESTIC_PARTNERS.title}</h2>
        <div className="dp">
          {DOMESTIC_PARTNERS.groups.map((g) => (
            <div key={g.title}>
              <h2>{g.title}</h2>
              <p>{g.text}</p>
              {g.items.map((i) => (
                <div key={i.name} className="dp-card">
                  {"href" in i && i.href ? (
                    <a href={i.href} target="_blank" rel="noopener">
                      <img src={i.logo} alt="" loading="lazy" />
                    </a>
                  ) : (
                    <img src={i.logo} alt="" loading="lazy" />
                  )}
                  <h3>{i.name}</h3>
                  {"href" in i && i.href && (
                    <a className="dp-link" href={i.href} target="_blank" rel="noopener">
                      {DOMESTIC_PARTNERS.linkLabel}
                    </a>
                  )}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
