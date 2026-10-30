import { CONTACT } from "@/content/site";

const TEXT = {
  mn: {
    title: "Бидэнтэй холбогдох",
    address: ["Сүхбаатар дүүрэг, 1-р хороо,", "Юнион бюлдинг оффис, В блок 401 тоот"],
    map: "Google Maps дээр нээх ↗",
  },
  en: {
    title: "Feel free to contact us!",
    lead: "Whether it's writing, calling, or visiting – we are always happy to communicate with our customers.",
    address: ["Atimos 48, SBD - 6 khoroo, Ulaanbaatar 14200"],
    map: "Google map ↗",
  },
};

export function Footer({ lang = "mn" }: { lang?: "mn" | "en" }) {
  const t = TEXT[lang];
  return (
    <footer className="site-footer" id="contact">
      <div className="footer-grid">
        <div>
          <h2>{t.title}</h2>
          {"lead" in t && <p className="footer-lead">{t.lead}</p>}
          <p>
            {t.address.map((line, i) => (
              <span key={i}>
                {line}
                {i < t.address.length - 1 && <br />}
              </span>
            ))}
          </p>
          <div className="contact-actions">
            <a href={CONTACT.phoneHref}>{CONTACT.phone}</a>
            <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
            <a href={CONTACT.facebook} target="_blank" rel="noopener noreferrer">
              Facebook ↗
            </a>
          </div>
          <a className="map-link" href={lang === "en" ? CONTACT.mapShort : CONTACT.mapLink} target="_blank" rel="noopener noreferrer">
            {t.map}
          </a>
        </div>
        <iframe title="Map" src={CONTACT.mapEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
      </div>
    </footer>
  );
}
