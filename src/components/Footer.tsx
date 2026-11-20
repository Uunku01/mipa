import Link from "next/link";
import { ADDRESS, CONTACT, LOGO, NAV } from "@/content/site";

export function Footer() {
  return (
    <footer className="site-footer" id="contact" data-nosnippet>
      <div className="footer-grid">
        <div className="footer-about">
          <img src={LOGO} alt="" width={64} height={64} />
          <p className="footer-name">Монголын үйлдвэрлэл технологийн паркуудын нэгдсэн холбоо</p>
          <p className="footer-motto">Хүний төлөө. Байгалийн төлөө. Хөгжлийн төлөө.</p>
        </div>
        <div>
          <h2>Цэс</h2>
          <ul className="footer-links">
            {NAV.map((n) => (
              <li key={n.href}>
                <Link href={n.href}>{n.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2>Холбоо барих</h2>
          <address>
            {ADDRESS[0]},
            <br />
            {ADDRESS[1]}
          </address>
          <ul className="footer-contact">
            <li>
              <a href={CONTACT.phoneHref}>{CONTACT.phone}</a>
            </li>
            <li>
              <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
            </li>
            <li>
              <a href={CONTACT.facebook} target="_blank" rel="noopener noreferrer">
                Facebook ↗
              </a>
            </li>
            <li>
              <a href={CONTACT.mapLink} target="_blank" rel="noopener noreferrer">
                Google Maps дээр нээх ↗
              </a>
            </li>
          </ul>
        </div>
        <iframe title="Байршил" src={CONTACT.mapEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} МҮТПНХ · MIPA</span>
        <span>www.mipa.mn</span>
      </div>
    </footer>
  );
}
