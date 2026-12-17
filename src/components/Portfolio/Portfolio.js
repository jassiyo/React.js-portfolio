import React from "react";
import { FiArrowRight, FiExternalLink, FiGithub } from "react-icons/fi";
import { tilt } from "../../tilt";
import { slug } from "../../content";

const hostOf = (url) => {
  try {
    return new URL(url).hostname.replace("www.", "");
  } catch {
    return url;
  }
};

// First screenshot as the card image. No live iframes here: embedded apps that autofocus
// would scroll the whole page to themselves.
const Preview = ({ p }) => (
  <div className="projectPreview">
    {p.screenshots?.[0] ? (
      <img src={p.screenshots[0]} alt={`${p.title} screenshot`} loading="lazy" />
    ) : (
      <div className="previewFallback">{hostOf(p.live)}</div>
    )}
  </div>
);

const Links = ({ p }) => (
  <>
    {p.live && <a href={p.live} className="btn" target="_blank" rel="noreferrer"><FiExternalLink /> Live</a>}
    {p.repo && <a href={p.repo} className="btn" target="_blank" rel="noreferrer"><FiGithub /> Code</a>}
  </>
);

const Tags = ({ tags }) => <div className="tags">{tags.map((t, i) => <span key={i}>{t}</span>)}</div>;

const Portfolio = ({ major, mini }) => (
  <section id="portfolio" className="container">
    <span className="eyebrow">Live &amp; deployed</span>
    <h2 className="title">Projects</h2>

    <h3 className="subTitle"><span className="gradient">Major</span> Projects</h3>
    <div className="majorList">
      {major.map((p, i) => (
        <article
          key={i}
          id={`p-${slug(p.title)}`}
          className={`card majorCard clickable ${i % 2 ? "flip" : ""}`}
          onClick={(e) => !e.target.closest("a") && (window.location.hash = `#/project/${slug(p.title)}`)}
          {...tilt(5)}
        >
          <Preview p={p} />
          <div className="majorBody">
            <small className="kind">{p.kind}</small>
            <h3><a href={`#/project/${slug(p.title)}`}>{p.title}</a></h3>
            <p className="projectDesc">{p.desc}</p>
            <ul className="highlights">{p.highlights.map((h, k) => <li key={k}>{h}</li>)}</ul>
            <Tags tags={p.tags} />
            <div className="cta">
              <a href={`#/project/${slug(p.title)}`} className="btn btn-primary">View details <FiArrowRight /></a>
              <Links p={p} />
            </div>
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
          <div className="cta"><Links p={p} /></div>
        </article>
      ))}
    </div>
  </section>
);

export default Portfolio;
