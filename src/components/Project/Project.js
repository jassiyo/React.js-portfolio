import React from "react";
import { FiArrowLeft, FiArrowRight, FiExternalLink, FiGithub } from "react-icons/fi";
import { slug } from "../../content";

const List = ({ items }) => <ul className="highlights">{items.map((x, i) => <li key={i}>{x}</li>)}</ul>;

const Project = ({ projects, id }) => {
  const i = projects.findIndex((p) => slug(p.title) === id);
  const p = projects[i];
  if (!p)
    return (
      <section className="container projectPage">
        <h2 className="title">Project not found</h2>
        <a href="#portfolio" className="btn"><FiArrowLeft /> All projects</a>
      </section>
    );

  const prev = projects[(i - 1 + projects.length) % projects.length];
  const next = projects[(i + 1) % projects.length];
  const shots = p.screenshots || [];

  return (
    <section className="container projectPage">
      <a href="#portfolio" className="back"><FiArrowLeft /> All projects</a>

      <header className="projectHero">
        <small className="kind">{p.kind}</small>
        <h1 className="title">{p.title}</h1>
        <p className="lead">{p.desc}</p>
        <div className="tags">{p.tags.map((t, k) => <span key={k}>{t}</span>)}</div>
        <div className="cta">
          {p.live && <a href={p.live} className="btn btn-primary" target="_blank" rel="noreferrer"><FiExternalLink /> Live site</a>}
          {p.repo && <a href={p.repo} className="btn" target="_blank" rel="noreferrer"><FiGithub /> Source code</a>}
        </div>
      </header>

      {shots.length > 0 ? (
        <div className="shots">
          {shots.map((s, k) => (
            <a key={k} href={s} target="_blank" rel="noreferrer" className="card shot">
              <img src={s} alt={`${p.title} screen ${k + 1}`} loading="lazy" />
            </a>
          ))}
        </div>
      ) : (
        !p.noEmbed && p.live && (
          <div className="card livePreview">
            <iframe src={p.live} title={`${p.title} live preview`} loading="lazy" />
          </div>
        )
      )}

      <div className="detailGrid">
        {p.purpose && (
          <div className="card detailBlock">
            <h3>Purpose</h3>
            <p>{p.purpose}</p>
          </div>
        )}
        {p.role?.length > 0 && (
          <div className="card detailBlock">
            <h3>What I did</h3>
            <List items={p.role} />
          </div>
        )}
        {(p.features?.length ? p.features : p.highlights)?.length > 0 && (
          <div className="card detailBlock wide">
            <h3>Key features</h3>
            <List items={p.features?.length ? p.features : p.highlights} />
          </div>
        )}
      </div>

      <nav className="projectNav">
        <a href={`#/project/${slug(prev.title)}`} className="btn"><FiArrowLeft /> {prev.title}</a>
        <a href={`#/project/${slug(next.title)}`} className="btn">{next.title} <FiArrowRight /></a>
      </nav>
    </section>
  );
};

export default Project;
