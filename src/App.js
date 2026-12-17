import { Suspense, lazy, useEffect, useRef, useState } from "react";
import Header, { Marquee } from "./components/Header/Header";
import Navbar from "./components/Navbar/Navbar";
import About from "./components/About/About";
import Expirence from "./components/Expirence/Expirence";
import Contact from "./components/Contact/Contact";
import Service from "./components/Services/Service";
import Portfolio from "./components/Portfolio/Portfolio";
import Work from "./components/Work/Work";
import Footer from "./components/Footer/Footer";
import Project from "./components/Project/Project";
import { merge } from "./content";
import { API } from "./api";

const Admin = lazy(() => import("./admin/Admin")); // separate chunk; visitors never download it

const isAdmin = () => window.location.hash.startsWith("#/admin");
const projectId = () => (window.location.hash.match(/^#\/project\/(.+)/) || [])[1] || null;

function Site() {
  const [c, setC] = useState(() => merge({}));
  const [project, setProject] = useState(projectId);

  // #/project/<slug> opens a project page; any other hash is a section anchor.
  useEffect(() => {
    const onHash = () => setProject(projectId());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  // After switching views, go to the top of a project page; coming back, return to the
  // card you opened (or the anchored section). Waits a frame so the page is laid out.
  const last = useRef(null);
  useEffect(() => {
    if (project) {
      last.current = project;
      window.scrollTo({ top: 0, behavior: "instant" });
      return;
    }
    const target = (window.location.hash === "#portfolio" && last.current && document.getElementById(`p-${last.current}`)) || document.getElementById(window.location.hash.slice(1));
    const id = requestAnimationFrame(() => target?.scrollIntoView({ block: target.id.startsWith("p-") ? "center" : "start", behavior: "instant" }));
    return () => cancelAnimationFrame(id);
  }, [project]);

  // Show bundled content instantly, then swap in whatever the admin saved.
  useEffect(() => {
    if (!API) return; // no backend configured
    fetch(`${API}/api/content`)
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => data && setC(merge(data)))
      .catch(() => {}); // API down: keep defaults
  }, []);

  // Fade/rise cards and headings into view once as they enter the viewport.
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add("in");
          io.unobserve(e.target);
        }),
      { threshold: 0.12 }
    );
    document.querySelectorAll("main :is(.card, .title, .subTitle):not(.in)").forEach((el) => {
      el.classList.add("reveal");
      io.observe(el);
    });
    return () => io.disconnect();
  }, [c, project]);

  return (
    <>
      {/* Aurora background: drifting color glows over a faint grid (pure CSS, see .backdrop) */}
      <div className="backdrop" aria-hidden="true"><i /><i /><i /></div>
      <div className="progress" />
      {project ? (
        <main>
          <Project projects={c.majorProjects} id={project} />
        </main>
      ) : (
        <>
          <Header profile={c.profile} />
          <Marquee items={c.techStrip} />
          <main>
            <About stats={c.stats} about={c.about} />
            <Work experience={c.experience} education={c.education} />
            <Portfolio major={c.majorProjects} mini={c.miniProjects} />
            <Expirence skills={c.skills} />
            <Service services={c.services} />
            <Contact profile={c.profile} />
          </main>
        </>
      )}
      <Navbar profile={c.profile} />
      <Footer profile={c.profile} />
    </>
  );
}

function App() {
  const [admin, setAdmin] = useState(isAdmin);
  useEffect(() => {
    const onHash = () => setAdmin(isAdmin());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  return admin ? (
    <Suspense fallback={<p className="adminLoading">Loading admin…</p>}>
      <Admin />
    </Suspense>
  ) : (
    <Site />
  );
}

export default App;
