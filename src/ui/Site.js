import React, { useCallback, useEffect, useRef, useState } from "react";
import emailjs from "emailjs-com";
import { merge, slug } from "../content";
import { API } from "../api";
import { createPortal } from "react-dom";
import { Cursor, LitText, Preloader, Roll, finePointer, naturalTop, reducedMotion, useClock, useMagnetic, useReveal, useStack, useTheme } from "./effects";
import Project from "./Project";
import "./site.css";

const projectId = () => (window.location.hash.match(/^#\/project\/(.+)/) || [])[1] || null;
const NAV = ["about", "work", "projects", "contact"];

/* ---------- shared bits ---------- */

const Head = ({ no, label, children }) => (
  <div className="sec-head" data-reveal>
    <span className="sec-no">({no})</span>
    <span className="sec-label">{label}</span>
    <h2 className="sec-title">{children}</h2>
  </div>
);

function Nav({ profile }) {
  const initials = profile.name.split(" ").map((w) => w[0]).join("");
  const [theme, nextTheme] = useTheme();
  return (
    <nav className="nav">
      <a href="#home" className="nav-logo">{initials}<sup>©</sup></a>
      <div className="nav-links">
        {NAV.map((id) => <a key={id} href={`#${id}`}><Roll>{id[0].toUpperCase() + id.slice(1)}</Roll></a>)}
      </div>
      <div className="nav-right">
        <button type="button" className="theme-btn" onClick={nextTheme} data-magnetic aria-label={`Color theme: ${theme}. Switch to the next theme`}>
          <i aria-hidden="true" /><Roll>{theme}</Roll>
        </button>
        {profile.resume && <a href={profile.resume} download={`${profile.name.replace(/ /g, "_")}_Resume.pdf`} className="nav-cta" data-magnetic><Roll>Résumé ↓</Roll></a>}
      </div>
    </nav>
  );
}

function Footer({ profile }) {
  const time = useClock();
  return (
    <footer className="footer">
      <div className="foot-row">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <span>Delhi NCR · {time} IST</span>
        <span className="foot-links">
          {profile.linkedin && <a href={profile.linkedin} target="_blank" rel="noreferrer" className="ulink">LinkedIn</a>}
          {profile.github && <a href={profile.github} target="_blank" rel="noreferrer" className="ulink">GitHub</a>}
          <a href="#home" className="ulink">Back to top ↑</a>
        </span>
      </div>
      <div className="foot-name" aria-hidden="true">{profile.name}</div>
    </footer>
  );
}

/* ---------- sections ---------- */

function Hero({ profile, ready }) {
  const time = useClock();
  const [first, ...rest] = profile.name.split(" ");
  return (
    <header id="home" className={`hero ${ready ? "ready" : ""}`}>
      <div className="hero-meta">
        <span>{profile.role}</span>
        {profile.status && <span className="status"><i />{profile.status}</span>}
        <span>IST {time}</span>
      </div>
      <h1 className="hero-name" aria-label={profile.name}>
        <span className="line"><span>{first}</span></span>
        <span className="line row2">
          {profile.photo && <span className="hero-photo"><img src={profile.photo} alt="" /></span>}
          <span><em>{rest.join(" ")}</em></span>
        </span>
      </h1>
      <div className="hero-foot">
        <p className="hero-blurb">{profile.blurb}</p>
        <div className="hero-cta">
          <a href="#projects" className="pill dark" data-magnetic>Selected work ↓</a>
          <a href="#contact" className="pill" data-magnetic>Get in touch</a>
        </div>
      </div>
    </header>
  );
}

const Marquee = ({ items }) => {
  const row = items.flatMap((t, i) => [<span key={`t${i}`}>{t}</span>, <span key={`s${i}`} className="star">✺</span>]);
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">{row}{row.map((el, i) => React.cloneElement(el, { key: `b${i}` }))}</div>
    </div>
  );
};

const About = ({ about, stats }) => (
  <section id="about" className="sec">
    <Head no="01" label="About">A developer who <em>cares</em> about the details.</Head>
    <LitText text={about} />
    <div className="stats">
      {stats.map((s, i) => (
        <div key={i} className="stat" data-reveal>
          <b>{s.value}</b>
          <span>{s.title}</span>
        </div>
      ))}
    </div>
  </section>
);

const Work = ({ experience, education }) => (
  <section id="work" className="sec">
    <Head no="02" label="Experience">Where I've <em>shipped</em></Head>
    {experience.map((j, i) => (
      <article key={i} className="job" data-reveal>
        <div className="job-when">{j.when}</div>
        <div>
          <h3>{j.company}</h3>
          <p className="job-role">{j.role}</p>
        </div>
        <ul className="job-points">{j.points.map((p, k) => <li key={k}>{p}</li>)}</ul>
      </article>
    ))}
    <h4 className="sub">Education</h4>
    {education.map((e, i) => (
      <div key={i} className="edu-row" data-reveal>
        <b>{e.name}</b>
        <span>{e.what}</span>
        <span>{e.extra}</span>
      </div>
    ))}
  </section>
);

// Index of major projects; a screenshot follows the cursor over the hovered row.
function ProjectIndex({ projects }) {
  const box = useRef(null);
  const [active, setActive] = useState(-1);
  useEffect(() => {
    if (!finePointer() || reducedMotion()) return;
    let x = 0, y = 0, tx = 0, ty = 0, raf;
    const move = (e) => {
      tx = e.clientX;
      ty = e.clientY;
    };
    const loop = () => {
      x += (tx - x) * 0.12;
      y += (ty - y) * 0.12;
      if (box.current) box.current.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) rotate(${(tx - x) * 0.04}deg)`;
      raf = requestAnimationFrame(loop);
    };
    // Wheel scrolling moves rows under a still pointer without pointer events: re-check.
    const onScroll = () => {
      const row = document.elementFromPoint(tx, ty)?.closest(".index-row");
      setActive(row ? Number(row.dataset.i) : -1);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("scroll", onScroll, { passive: true });
    loop();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div className="index" data-reveal onPointerLeave={() => setActive(-1)}>
      {projects.map((p, i) => (
        <a key={i} id={`p-${slug(p.title)}`} href={`#/project/${slug(p.title)}`} className="index-row" data-i={i} data-cursor="View" onPointerEnter={() => setActive(i)}>
          <span className="index-no">{String(i + 1).padStart(2, "0")}</span>
          <span className="index-title">{p.title}</span>
          <span className="index-kind">{p.kind}</span>
          <span className="index-tags">{p.tags.slice(0, 3).join(" · ")}</span>
          <span className="index-arrow">→</span>
          {p.screenshots[0] && <img className="index-thumb" src={p.screenshots[0]} alt="" loading="lazy" />}
        </a>
      ))}
      {/* In <body>: a scaled (stacked) section would otherwise trap position: fixed. */}
      {createPortal(
        <div ref={box} className={`index-preview ${active >= 0 ? "show" : ""}`} aria-hidden="true">
          {projects.map((p, i) => p.screenshots[0] && <img key={i} src={p.screenshots[0]} alt="" className={i === active ? "on" : ""} />)}
        </div>,
        document.body
      )}
    </div>
  );
}

const Projects = ({ major, mini }) => (
  <section id="projects" className="sec">
    <Head no="03" label="Selected work">Projects, <em>live</em> &amp; shipped</Head>
    <ProjectIndex projects={major} />
    <h4 className="sub">Smaller builds</h4>
    <div className="minis">
      {mini.map((p, i) => (
        <article key={i} className="mini" data-reveal>
          <a href={p.live || p.repo} target="_blank" rel="noreferrer" className="mini-img" data-cursor="Open">
            {p.screenshots[0] ? <img src={p.screenshots[0]} alt={`${p.title} screenshot`} loading="lazy" /> : <span>{p.title}</span>}
          </a>
          <h3>{p.title}</h3>
          <p>{p.desc}</p>
          <div className="mini-links">
            {p.live && <a href={p.live} target="_blank" rel="noreferrer" className="ulink">Live ↗</a>}
            {p.repo && <a href={p.repo} target="_blank" rel="noreferrer" className="ulink">Code ↗</a>}
          </div>
        </article>
      ))}
    </div>
  </section>
);

const Capabilities = ({ services, skills }) => (
  <section id="capabilities" className="sec dark">
    <Head no="04" label="Capabilities">What I <em>bring</em></Head>
    <div className="caps">
      {services.map((s, i) => (
        <div key={i} className="cap" data-reveal>
          <span className="cap-no">{String(i + 1).padStart(2, "0")}</span>
          <h3>{s.title}</h3>
          <ul>{s.items.map((it, k) => <li key={k}>{it}</li>)}</ul>
        </div>
      ))}
    </div>
    <div className="skills">
      {skills.map((g, i) => (
        <div key={i} className="skill-row" data-reveal>
          <span className="skill-title">{g.title}</span>
          <span className="skill-items">{g.items.join(", ")}</span>
        </div>
      ))}
    </div>
  </section>
);

function Contact({ profile }) {
  const form = useRef(null);
  const [status, setStatus] = useState("");
  const send = (e) => {
    e.preventDefault();
    setStatus("Sending…");
    emailjs
      .sendForm("service_toecz9w", "template_oxr8189", form.current, "-IovJlq6uwUXt1uT7")
      .then(() => {
        setStatus("Message sent. Thank you!");
        form.current.reset();
      })
      .catch(() => setStatus("Could not send. Please email me directly."));
  };
  const phone = (profile.phone || "").replace(/\D/g, "");
  return (
    <section id="contact" className="sec contact">
      <span className="sec-label">(05) Contact</span>
      <h2 className="mega" data-reveal>Let's <em>talk.</em></h2>
      <a className="mail" href={`mailto:${profile.email}`} data-cursor="Write">{profile.email}</a>
      <div className="contact-grid">
        <div className="contact-links" data-reveal>
          {phone && <a href={`https://api.whatsapp.com/send?phone=${phone}`} target="_blank" rel="noreferrer"><span>WhatsApp</span><span>{profile.phone} ↗</span></a>}
          {profile.linkedin && <a href={profile.linkedin} target="_blank" rel="noreferrer"><span>LinkedIn</span><span>↗</span></a>}
          {profile.github && <a href={profile.github} target="_blank" rel="noreferrer"><span>GitHub</span><span>↗</span></a>}
          {profile.resume && <a href={profile.resume} download={`${profile.name.replace(/ /g, "_")}_Resume.pdf`}><span>Résumé</span><span>↓</span></a>}
        </div>
        <form ref={form} onSubmit={send} className="form" data-reveal>
          <input name="name" placeholder="Your name" aria-label="Your name" required />
          <input type="email" name="email" placeholder="Your email" aria-label="Your email" required />
          <textarea name="message" rows={4} placeholder="Tell me about the role or project" aria-label="Your message" required />
          <button type="submit" className="pill dark" data-magnetic>Send message →</button>
          {status && <small role="status">{status}</small>}
        </form>
      </div>
    </section>
  );
}

/* ---------- page ---------- */

export default function Site() {
  const [c, setC] = useState(() => merge({}));
  const [project, setProject] = useState(projectId);
  const [ready, setReady] = useState(false);
  const onIntroDone = useCallback(() => setReady(true), []);
  const last = useRef(null);

  // Bundled content renders instantly; whatever the admin saved replaces it.
  useEffect(() => {
    if (!API) return;
    fetch(`${API}/api/content`)
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => data && setC(merge(data)))
      .catch(() => {});
  }, []);

  useEffect(() => {
    const onHash = () => setProject(projectId());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  // Project page opens at the top; coming back lands on the row you opened.
  useEffect(() => {
    if (project) {
      last.current = project;
      window.scrollTo({ top: 0, behavior: "instant" });
      return;
    }
    const hash = window.location.hash;
    const target = (hash === "#projects" && last.current && document.getElementById(`p-${last.current}`)) || document.getElementById(hash.slice(1));
    const id = requestAnimationFrame(() => {
      if (!target) return;
      const center = target.id.startsWith("p-") ? (window.innerHeight - target.offsetHeight) / 2 : 0;
      window.scrollTo({ top: naturalTop(target) - center, behavior: "instant" });
    });
    return () => cancelAnimationFrame(id);
  }, [project]);

  // In-page anchor links (#about…) scroll to the section's laid-out position.
  useEffect(() => {
    const onClick = (e) => {
      const a = e.target.closest('a[href^="#"]');
      if (!a || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const href = a.getAttribute("href");
      const el = !href.startsWith("#/") && document.getElementById(href.slice(1));
      if (!el) return; // routes and sections not on this page: normal hash navigation
      e.preventDefault();
      window.history.pushState(null, "", href);
      window.scrollTo({ top: naturalTop(el), behavior: reducedMotion() ? "auto" : "smooth" });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  useReveal(`${project}|${c.majorProjects.length}|${c.about.length}`);
  useStack(project);
  useMagnetic();

  return (
    <>
      <Preloader name={c.profile.name} onDone={onIntroDone} />
      <Cursor />
      <div className="grain" aria-hidden="true" />
      <Nav profile={c.profile} />
      {project ? (
        <main>
          <Project projects={c.majorProjects} id={project} />
        </main>
      ) : (
        // Each .stack pins in place while the next one slides up over it (see useStack).
        <main>
          <div className="stack"><Hero profile={c.profile} ready={ready} /></div>
          <div className="stack"><Marquee items={c.techStrip} /><About about={c.about} stats={c.stats} /></div>
          <div className="stack"><Work experience={c.experience} education={c.education} /></div>
          <div className="stack"><Projects major={c.majorProjects} mini={c.miniProjects} /></div>
          <div className="stack dark"><Capabilities services={c.services} skills={c.skills} /></div>
          <div className="stack"><Contact profile={c.profile} /></div>
        </main>
      )}
      <Footer profile={c.profile} />
    </>
  );
}
