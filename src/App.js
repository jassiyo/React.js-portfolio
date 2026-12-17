import { Suspense, lazy, useEffect, useState } from "react";
import Header, { Marquee } from "./components/Header/Header";
import Navbar from "./components/Navbar/Navbar";
import About from "./components/About/About";
import Expirence from "./components/Expirence/Expirence";
import Contact from "./components/Contact/Contact";
import Service from "./components/Services/Service";
import Portfolio from "./components/Portfolio/Portfolio";
import Work from "./components/Work/Work";
import Footer from "./components/Footer/Footer";
import Scene from "./components/Scene/Scene";
import defaults, { merge } from "./content";
import { API } from "./api";

const Admin = lazy(() => import("./admin/Admin")); // separate chunk; visitors never download it

const isAdmin = () => window.location.hash.startsWith("#/admin");

function Site() {
  const [c, setC] = useState(defaults);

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
    document.querySelectorAll("main :is(.card, .title, .subTitle):not(.reveal)").forEach((el) => {
      el.classList.add("reveal");
      io.observe(el);
    });
    return () => io.disconnect();
  }, [c]);

  return (
    <>
      <Scene />
      <div className="progress" />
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
