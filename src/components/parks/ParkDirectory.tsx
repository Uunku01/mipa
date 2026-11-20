import Link from "next/link";
import { PENDING, type Park } from "@/content/parks";

type Directory = { crumb: string; eyebrow: string; title: string; lead: string; source?: string; parks: Park[] };

export function ParkCard({ park }: { park: Park }) {
  const photo = park.image ? (
    <img src={park.image} alt={park.name} loading="lazy" />
  ) : (
    <span className="pk-placeholder">
      <small>ҮЙЛДВЭРЛЭЛ, ТЕХНОЛОГИЙН ПАРК</small>
      {park.place}
    </span>
  );
  return (
    <article className="pk-card">
      {park.page ? (
        <Link href={park.page} className="pk-image">
          {photo}
        </Link>
      ) : (
        <div className="pk-image">{photo}</div>
      )}
      <div className="pk-body">
        <p className="pk-place">{park.place}</p>
        <h2>{park.page ? <Link href={park.page}>{park.name}</Link> : park.name}</h2>
        <p>{park.text}</p>
        {!park.page && !park.link && <p className="pk-pending">{PENDING}</p>}
        {(park.page || park.link) && (
          <div className="pk-actions">
            {park.page && (
              <Link href={park.page} className="pk-button">
                Дэлгэрэнгүй →
              </Link>
            )}
            {park.link && (
              <a href={park.link.href} className="pk-button pk-button-light" target="_blank" rel="noopener noreferrer">
                {park.link.label}
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}

// /mnhuinpark and /mnlightindustrialpark
export function ParkDirectory({ data }: { data: Directory }) {
  return (
    <main className="tilda-page">
      <header className="page-head">
        <div>
          <Link href="/#mipa-parks" className="page-back" data-nosnippet>
            ← {data.crumb}
          </Link>
          <p className="page-eyebrow">{data.eyebrow}</p>
          <h1>{data.title}</h1>
          <p className="page-lead">{data.lead}</p>
        </div>
      </header>
      <section className="pk-wrap">
        <div className="pk-grid">
          {data.parks.map((p) => (
            <ParkCard key={p.name} park={p} />
          ))}
        </div>
        {data.source && <p className="pk-source">{data.source}</p>}
      </section>
    </main>
  );
}
