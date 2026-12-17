import React from "react";
import { BsLinkedin, BsGithub } from "react-icons/bs";
import { tilt } from "../../tilt";

// Infinite scrolling strip; list doubled so the loop is seamless.
export const Marquee = ({ items }) => (
  <div className="marquee" aria-label="Tech stack">
    <div className="marqueeTrack">
      {[...items, ...items].map((t, i) => <span key={i} aria-hidden={i >= items.length}>{t}</span>)}
    </div>
  </div>
);

const Header = ({ profile: p }) => {
  const parts = p.name.trim().split(" ");
  const last = parts.length > 1 ? parts.pop() : "";
  return (
    <header id="home" className="hero container">
      <div className="heroText">
        {p.status && <span className="status"><i /> {p.status}</span>}
        <span className="eyebrow">Hello, I'm</span>
        <h1 className="heroName">
          {parts.join(" ")} <span className="gradient">{last}</span>
        </h1>
        <p className="heroRole">{p.role}</p>
        <p className="heroBlurb">{p.blurb}</p>
        <div className="cta">
          <a href="#portfolio" className="btn btn-primary">View Projects</a>
          {p.resume && <a href={p.resume} download={`${p.name.replace(/ /g, "_")}_Resume.pdf`} className="btn">Download CV</a>}
          <a href="#contact" className="btn">Contact Me</a>
        </div>
        <div className="socials">
          {p.linkedin && <a href={p.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><BsLinkedin /></a>}
          {p.github && <a href={p.github} target="_blank" rel="noreferrer" aria-label="GitHub"><BsGithub /></a>}
        </div>
      </div>

      <div className="heroStage">
        <div className="heroCard" {...tilt(16)}>
          <img src={p.photo} alt={p.name} />
          {p.heroChips.slice(0, 3).map((c, i) => <span key={i} className={`chip chip${i + 1}`}>{c}</span>)}
        </div>
      </div>
    </header>
  );
};

export default Header;
