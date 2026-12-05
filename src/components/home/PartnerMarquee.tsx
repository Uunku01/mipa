import Link from "next/link";
import { DOMESTIC_PARTNERS, FOREIGN_PARTNERS } from "@/content/home";

type Logo = { name: string; logo: string; href?: string };

const LOGOS: Logo[] = [
  ...FOREIGN_PARTNERS.items,
  ...DOMESTIC_PARTNERS.groups.flatMap((g) => g.items as readonly Logo[]),
];

function Strip({ hidden }: { hidden?: boolean }) {
  return (
    <ul className="marquee-list" aria-hidden={hidden || undefined}>
      {LOGOS.map((p) => (
        <li key={p.name}>
          {p.href ? (
            <a href={p.href} target="_blank" rel="noopener noreferrer" tabIndex={hidden ? -1 : undefined} title={p.name}>
              <img src={p.logo} alt={hidden ? "" : p.name} loading="lazy" />
            </a>
          ) : (
            <img src={p.logo} alt={hidden ? "" : p.name} title={p.name} loading="lazy" />
          )}
        </li>
      ))}
    </ul>
  );
}

// Partner logos running right to left; the list is drawn twice so the loop has no gap.
// Logos in their own colours. Stops while hovered, and stands still for visitors who prefer reduced motion.
export function PartnerMarquee() {
  return (
    <section className="hs marquee-section">
      <div className="mp-wrap hs-head">
        <div>
          <p className="mp-eyebrow">ТҮНШ БАЙГУУЛЛАГУУД</p>
          <h2>Хамтын ажиллагаа</h2>
        </div>
        <Link className="hs-more" href="/partners">
          Бүх түншүүд <span aria-hidden>→</span>
        </Link>
      </div>
      <div className="marquee">
        <div className="marquee-track">
          <Strip />
          <Strip hidden />
        </div>
      </div>
    </section>
  );
}
