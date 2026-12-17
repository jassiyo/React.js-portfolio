import React from "react";
import { FiExternalLink, FiGithub } from "react-icons/fi";
import { tilt } from "../../tilt";

const hostOf = (url) => {
  try {
    return new URL(url).hostname.replace("www.", "");
  } catch {
    return url;
  }
};

const Preview = ({ p }) => (
  <div className="projectPreview">
    {p.noEmbed ? (
      <div className="previewFallback">{hostOf(p.live)}</div>
    ) : (
      <iframe src={p.live} title={`${p.title} preview`} loading="lazy" tabIndex={-1} />
    )}
  </div>
);

const Links = ({ p }) => (
  <div className="cta">
    {p.live && <a href={p.live} className="btn btn-primary" target="_blank" rel="noreferrer"><FiExternalLink /> Live</a>}
    {p.repo && <a href={p.repo} className="btn" target="_blank" rel="noreferrer"><FiGithub /> Code</a>}
  </div>
);

const Tags = ({ tags }) => <div className="tags">{tags.map((t, i) => <span key={i}>{t}</span>)}</div>;

const Portfolio = ({ major, mini }) => (
  <section id="portfolio" className="container">
    <span className="eyebrow">Live &amp; deployed</span>
    <h2 className="title">Projects</h2>

    <h3 className="subTitle"><span className="gradient">Major</span> Projects</h3>
    <div className="majorList">
      {major.map((p, i) => (
        <article key={i} className={`card majorCard ${i % 2 ? "flip" : ""}`} {...tilt(5)}>
          <Preview p={p} />
          <div className="majorBody">
            <small className="kind">{p.kind}</small>
            <h3>{p.title}</h3>
            <p className="projectDesc">{p.desc}</p>
            <ul className="highlights">{p.highlights.map((h, k) => <li key={k}>{h}</li>)}</ul>
            <Tags tags={p.tags} />
            <Links p={p} />
          </div>
        </article>
      ))}
    </div>

    <h3 className="subTitle"><span className="gradient">Mini</span> Projects</h3>
    <div className="threeCol">
      {mini.map((p, i) => (
        <article key={i} className="card projectCard" {...tilt(10)}>
          <Preview p={p} />
          <h3>{p.title}</h3>
          <p className="projectDesc">{p.desc}</p>
          <Tags tags={p.tags} />
          <Links p={p} />
        </article>
      ))}
    </div>
  </section>
);

export default Portfolio;
