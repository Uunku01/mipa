import Link from "next/link";
import { ABOUT, HERO, MEMBERSHIP, NEWS, SERVICES } from "@/content/home";
import { HEAVY_PARKS, LIGHT_PARKS } from "@/content/parks";
import { CONTACT } from "@/content/site";
import { SmartLink } from "@/components/SmartLink";
import { PartnerMarquee } from "./PartnerMarquee";
import { Purpose, Shortcuts } from "./Sections";

// The home page: a short overview of every section, each leading to its own page.

const STATS = [
  { value: String(HEAVY_PARKS.parks.length), label: "Хүнд үйлдвэрийн парк" },
  { value: String(LIGHT_PARKS.parks.length), label: "Хөнгөн үйлдвэрийн парк" },
  { value: "2016", label: "Үүсгэн байгуулагдсан" },
  { value: "3", label: "Стратегийн чиглэл" },
];

function SectionHead({ eyebrow, title, more }: { eyebrow: string; title: string; more?: { label: string; href: string } }) {
  return (
    <div className="hs-head">
      <div>
        <p className="mp-eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
      </div>
      {more && (
        <Link className="hs-more" href={more.href}>
          {more.label} <span aria-hidden>→</span>
        </Link>
      )}
    </div>
  );
}

export function Landing() {
  return (
    <>
      <section className="home-hero" style={{ backgroundImage: `url('${HERO.image}')` }}>
        <div className="home-hero-inner">
          <p className="home-hero-kicker">{HERO.kicker}</p>
          <h1>{HERO.title}</h1>
          <p className="home-hero-lead">{HERO.lead}</p>
          <div className="home-hero-actions">
            <Link href="/parks" className="button">
              Паркуудтай танилцах
            </Link>
            <Link href="/about" className="button button-outline">
              Бидний тухай
            </Link>
          </div>
        </div>
      </section>

      <div className="stats">
        {STATS.map((s) => (
          <div key={s.label}>
            <strong>{s.value}</strong>
            <span>{s.label}</span>
          </div>
        ))}
      </div>

      <section className="hs hs-tint hs-about">
        <div className="mp-wrap hs-split">
          <div>
            <p className="mp-eyebrow">{ABOUT.eyebrow}</p>
            <h2>{ABOUT.title}</h2>
            <p className="hs-lead">
              <span className="scrub">{ABOUT.lead}</span>
            </p>
            <Link className="hs-more" href="/about">
              Холбооны тухай дэлгэрэнгүй <span aria-hidden>→</span>
            </Link>
          </div>
          <ol className="hs-steps">
            {ABOUT.strategies.map((s) => (
              <li key={s.num}>
                <span>{s.num}</span>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="hs">
        <div className="mp-wrap">
          <SectionHead eyebrow="ПАРКУУД" title="Үйлдвэрлэл, технологийн паркууд" more={{ label: "Бүх паркууд", href: "/parks" }} />
        </div>
        <Shortcuts />
      </section>

      <Purpose />

      <section className="hs">
        <div className="mp-wrap">
          <SectionHead eyebrow={SERVICES.eyebrow} title={SERVICES.title} more={{ label: "Бүх үйлчилгээ", href: "/services" }} />
          <div className="hs-services">
            {SERVICES.items.map((s) => (
              <article key={s.num}>
                <span>{s.num}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <PartnerMarquee />

      <section className="hs">
        <div className="mp-wrap">
          <SectionHead eyebrow={NEWS.eyebrow} title="Сүүлийн мэдээ" more={{ label: "Бүх мэдээ", href: "/news" }} />
          <div className="hs-news">
            {NEWS.list.slice(0, 3).map((n) => (
              <SmartLink key={n.href} href={n.href} className="hs-news-card">
                <img src={n.image} alt="" loading="lazy" />
                <span>
                  <h3>{n.title}</h3>
                  <em>Дэлгэрэнгүй →</em>
                </span>
              </SmartLink>
            ))}
          </div>
        </div>
      </section>

      <section className="hs-cta">
        <div className="mp-wrap">
          <div>
            <h2>Холбооны гишүүн болох</h2>
            <p>{MEMBERSHIP.lead}</p>
          </div>
          <div className="hs-cta-actions">
            <Link href="/membership" className="button button-light">
              Гишүүнчлэлийн тухай
            </Link>
            <a href={`mailto:${CONTACT.email}`} className="button button-outline">
              {CONTACT.email}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
