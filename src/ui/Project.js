import React from "react";
import { slug } from "../content";

const Numbered = ({ label, items }) =>
  items?.length > 0 && (
    <div data-reveal>
      <span className="sec-label">{label}</span>
      <ol className="numbered">{items.map((x, i) => <li key={i}>{x}</li>)}</ol>
    </div>
  );

export default function Project({ projects, id }) {
  const i = projects.findIndex((p) => slug(p.title) === id);
  const p = projects[i];
  if (!p)
    return (
      <article className="pp">
        <a href="#projects" className="ulink">← All work</a>
        <h1 className="pp-title">Project not found</h1>
      </article>
    );

  const next = projects[(i + 1) % projects.length];
  const shots = p.screenshots || [];
  const features = p.features?.length ? p.features : p.highlights;

  return (
    <article className="pp">
      <a href="#projects" className="ulink pp-back">← All work</a>
      <p className="pp-kind">{String(i + 1).padStart(2, "0")} / {p.kind}</p>
      <h1 className="pp-title">{p.title}</h1>

      <div className="pp-meta" data-reveal>
        <div><span className="sec-label">Type</span><b>{p.kind}</b></div>
        <div><span className="sec-label">Stack</span><b>{p.tags.join(", ")}</b></div>
        <div>
          <span className="sec-label">Links</span>
          <b>
            {p.live && <a href={p.live} target="_blank" rel="noreferrer" className="ulink">Live site ↗</a>}
            {p.repo && <a href={p.repo} target="_blank" rel="noreferrer" className="ulink">Source ↗</a>}
          </b>
        </div>
      </div>

      <p className="pp-lead" data-reveal>{p.desc}</p>

      {shots.length > 0 ? (
        <div className="pp-shots">
          {shots.map((s, k) => (
            <a key={k} href={s} target="_blank" rel="noreferrer" data-cursor="Zoom" data-reveal>
              <img src={s} alt={`${p.title} screen ${k + 1}`} loading={k ? "lazy" : "eager"} />
            </a>
          ))}
        </div>
      ) : (
        !p.noEmbed && p.live && (
          <div className="pp-live" data-reveal>
            <iframe src={p.live} title={`${p.title} live preview`} loading="lazy" />
          </div>
        )
      )}

      {p.purpose && (
        <section className="pp-purpose" data-reveal>
          <span className="sec-label">Purpose</span>
          <blockquote>{p.purpose}</blockquote>
        </section>
      )}

      <section className="pp-cols">
        <Numbered label="What I did" items={p.role} />
        <Numbered label="Key features" items={features} />
      </section>

      {projects.length > 1 && (
        <a href={`#/project/${slug(next.title)}`} className="pp-next" data-cursor="Next">
          <span className="sec-label">Next project</span>
          <b>{next.title} →</b>
        </a>
      )}
    </article>
  );
}
