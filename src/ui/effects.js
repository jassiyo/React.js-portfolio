import React, { useEffect, useRef, useState } from "react";

export const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
export const finePointer = () => window.matchMedia("(hover: hover) and (pointer: fine)").matches;

// Elements with data-reveal fade/rise in once when they scroll into view.
// `key` re-runs the scan when the rendered content changes.
export function useReveal(key) {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add("in");
          io.unobserve(e.target);
        }),
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );
    document.querySelectorAll("[data-reveal]:not(.in)").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [key]);
}

// Dot cursor that trails the pointer, grows over links and shows data-cursor labels.
export function Cursor() {
  const ref = useRef(null);
  useEffect(() => {
    if (!finePointer() || reducedMotion()) return;
    const el = ref.current;
    document.documentElement.classList.add("has-cursor");
    let x = -100, y = -100, tx = -100, ty = -100, raf;
    const move = (e) => {
      tx = e.clientX;
      ty = e.clientY;
    };
    const over = (e) => {
      const t = e.target?.closest?.("a, button, [data-cursor], label");
      el.classList.toggle("hover", !!t);
      el.classList.toggle("label", !!t?.dataset.cursor);
      el.dataset.label = t?.dataset.cursor || "";
    };
    const loop = () => {
      x += (tx - x) * 0.22;
      y += (ty - y) * 0.22;
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    // Wheel scrolling changes what's under a still pointer without pointer events.
    const onScroll = () => over({ target: document.elementFromPoint(tx, ty) });
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerover", over);
    window.addEventListener("scroll", onScroll, { passive: true });
    loop();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", over);
      window.removeEventListener("scroll", onScroll);
      document.documentElement.classList.remove("has-cursor");
    };
  }, []);
  return <div ref={ref} className="cursor" aria-hidden="true"><span /></div>;
}

// 0 -> 100 counter, then the curtain lifts. Once per browser session.
export function Preloader({ name, onDone }) {
  const [n, setN] = useState(0);
  const [phase, setPhase] = useState(() => (sessionStorage.getItem("introSeen") || reducedMotion() ? "gone" : "count"));

  useEffect(() => {
    if (phase !== "count") return;
    const t0 = performance.now();
    let raf;
    const tick = (t) => {
      const p = Math.min(1, (t - t0) / 1300);
      setN(Math.round(100 * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
      else setPhase("out");
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [phase]);

  useEffect(() => {
    if (phase === "count") return;
    onDone();
    if (phase !== "out") return;
    sessionStorage.setItem("introSeen", "1");
    const id = setTimeout(() => setPhase("gone"), 1100);
    return () => clearTimeout(id);
  }, [phase, onDone]);

  if (phase === "gone") return null;
  return (
    <div className={`preloader ${phase}`} aria-hidden="true">
      <span className="pl-name">{name}</span>
      <span className="pl-count">{n}</span>
    </div>
  );
}

// Paragraph whose words light up as it scrolls through the viewport.
export function LitText({ text }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    const spans = el.querySelectorAll("span");
    if (reducedMotion()) {
      spans.forEach((s) => s.classList.add("lit"));
      return;
    }
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (window.innerHeight * 0.85 - r.top) / (r.height + window.innerHeight * 0.2)));
      const k = Math.round(p * spans.length);
      spans.forEach((s, i) => s.classList.toggle("lit", i < k));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [text]);
  return <p ref={ref} className="lit-text">{text.split(" ").map((w, i) => <span key={i}>{w} </span>)}</p>;
}

const istNow = () => new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: "Asia/Kolkata" });

export function useClock() {
  const [t, setT] = useState(istNow);
  useEffect(() => {
    const id = setInterval(() => setT(istNow()), 15000);
    return () => clearInterval(id);
  }, []);
  return t;
}
