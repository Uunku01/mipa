"use client";

import { useState } from "react";
import { NEWS, VIDEOS } from "@/content/home";
import { SmartLink } from "@/components/SmartLink";

export function News() {
  const [showAll, setShowAll] = useState(false);
  const list = showAll ? NEWS.list : NEWS.list.slice(0, NEWS.visible);

  return (
    <section className="news-hub">
      <div className="mp-wrap news-grid">
        <div className="news-main">
          <p className="mp-eyebrow">{NEWS.eyebrow}</p>
          <h2>{NEWS.title}</h2>
          <p className="mp-lead">{NEWS.lead}</p>

          <div className="fb-highlights">
            <p className="mp-eyebrow">{NEWS.highlights.eyebrow}</p>
            <h2>{NEWS.highlights.title}</h2>
            <p className="lead">{NEWS.highlights.lead}</p>
            <div className="fb-grid">
              {NEWS.highlights.items.map((n) => (
                <article key={n.title} className="fb-card">
                  <small>{n.tag}</small>
                  <h3>{n.title}</h3>
                  <p>{n.text}</p>
                  <a href={n.href} target="_blank" rel="noopener noreferrer">
                    {NEWS.highlights.linkLabel}
                  </a>
                </article>
              ))}
            </div>
          </div>

          <div className="fb-page">
            <h3>{NEWS.facebook.title}</h3>
            <iframe title={NEWS.facebook.title} src={NEWS.facebook.embed} height={620} loading="lazy" allow="encrypted-media" />
            <a href="https://www.facebook.com/mongolia.techpark.association" target="_blank" rel="noopener noreferrer">
              {NEWS.facebook.linkLabel}
            </a>
          </div>

          <div className="news-list">
            {list.map((n) => (
              <SmartLink key={n.href} href={n.href} className="news-card">
                <span className="news-img" style={{ backgroundImage: `url('${n.image}')` }} />
                <span className="news-text">
                  <small>{NEWS.listTag}</small>
                  <strong>{n.title}</strong>
                  <em>{NEWS.listMore}</em>
                </span>
              </SmartLink>
            ))}
            {!showAll && (
              <button type="button" className="news-more" onClick={() => setShowAll(true)}>
                {NEWS.showMore}
              </button>
            )}
          </div>
        </div>

        <Videos />
      </div>
    </section>
  );
}

function Videos() {
  const source = VIDEOS.sources[0];
  const [current, setCurrent] = useState<{ src: string; title: string; org: string; href: string; id?: string }>({
    src: `https://www.youtube.com/embed/videoseries?list=${source.list}&rel=0`,
    title: VIDEOS.channelTitle,
    org: source.org,
    href: `https://www.youtube.com/playlist?list=${source.list}`,
  });

  return (
    <aside className="news-official">
      <p className="mp-eyebrow">{VIDEOS.eyebrow}</p>
      <h2>{VIDEOS.title}</h2>
      <label htmlFor="video-source">{VIDEOS.sourceLabel}</label>
      <select
        id="video-source"
        onChange={(e) => {
          const s = VIDEOS.sources.find((x) => x.list === e.target.value) ?? source;
          setCurrent({
            src: `https://www.youtube.com/embed/videoseries?list=${s.list}&rel=0`,
            title: VIDEOS.channelTitle,
            org: s.org,
            href: `https://www.youtube.com/playlist?list=${s.list}`,
          });
        }}
      >
        {VIDEOS.sources.map((s) => (
          <option key={s.list} value={s.list}>
            {s.org}
          </option>
        ))}
      </select>
      <p>{VIDEOS.lead}</p>
      <div className="player">
        <iframe title={current.title} src={current.src} allow="accelerometer; encrypted-media; picture-in-picture" allowFullScreen loading="lazy" />
      </div>
      <div className="player-caption">
        <h3>{current.title}</h3>
        <p>{current.org}</p>
        <a href={current.href} target="_blank" rel="noopener noreferrer">
          {VIDEOS.watchLabel}
        </a>
      </div>

      <h3>{VIDEOS.savedTitle}</h3>
      <div className="video-options">
        {VIDEOS.saved.map((v) => (
          <button
            key={v.id}
            type="button"
            className="video-option"
            aria-pressed={current.id === v.id}
            onClick={() =>
              setCurrent({
                id: v.id,
                src: `https://www.youtube.com/embed/${v.id}?rel=0`,
                title: v.title,
                org: v.org,
                href: `https://www.youtube.com/watch?v=${v.id}`,
              })
            }
          >
            <img src={`https://i.ytimg.com/vi/${v.id}/mqdefault.jpg`} alt="" loading="lazy" />
            <span>
              <strong>{v.title}</strong>
              <small>{v.org}</small>
              <em>{v.note}</em>
            </span>
            <span className="play-icon" aria-hidden>
              ▶
            </span>
          </button>
        ))}
      </div>

      <h3>{VIDEOS.linksTitle}</h3>
      <div className="org-links">
        {VIDEOS.links.map((l, i) => (
          <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer">
            <span className="org-num">{String(i + 1).padStart(2, "0")}</span>
            <strong>{l.org}</strong>
            <span>{l.label}</span>
          </a>
        ))}
      </div>
    </aside>
  );
}
