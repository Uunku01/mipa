import { CONTACT } from "@/content/site";

export function Footer() {
  return (
    <footer className="site-footer" id="contact" data-nosnippet>
      <div className="footer-grid">
        <div>
          <h2>Бидэнтэй холбогдох</h2>
          <p>
            Сүхбаатар дүүрэг, 1-р хороо,
            <br />
            Юнион бюлдинг оффис, В блок 401 тоот
          </p>
          <div className="contact-actions">
            <a href={CONTACT.phoneHref}>{CONTACT.phone}</a>
            <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
            <a href={CONTACT.facebook} target="_blank" rel="noopener noreferrer">
              Facebook ↗
            </a>
          </div>
          <a className="map-link" href={CONTACT.mapLink} target="_blank" rel="noopener noreferrer">
            Google Maps дээр нээх ↗
          </a>
        </div>
        <iframe title="Байршил" src={CONTACT.mapEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
      </div>
    </footer>
  );
}
