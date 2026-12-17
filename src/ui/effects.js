import React, { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";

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

export const THEMES = ["night", "paper", "forest", "sand"];

// Cycles html[data-theme] (set before first paint by public/index.html). Where supported,
// the new theme grows as a circle from the click point (View Transitions API).
export function useTheme() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || THEMES[0]);
  const next = (e) => {
    const t = THEMES[(THEMES.indexOf(theme) + 1) % THEMES.length];
    const apply = () => {
      document.documentElement.dataset.theme = t;
      localStorage.setItem("theme", t);
      flushSync(() => setTheme(t));
    };
    if (!document.startViewTransition || reducedMotion()) return apply();
    const x = e?.clientX ?? window.innerWidth - 40;
    const y = e?.clientY ?? 30;
    const r = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
    document.startViewTransition(apply).ready.then(() =>
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
        { duration: 900, easing: "cubic-bezier(0.16, 1, 0.3, 1)", pseudoElement: "::view-transition-new(root)" }
      )
    );
  };
  return [theme, next];
}

// Buttons marked data-magnetic lean toward the pointer while it is over them.
export function useMagnetic() {
  useEffect(() => {
    if (!finePointer() || reducedMotion()) return;
    let current = null;
    const reset = () => {
      if (current) current.style.transform = "";
      current = null;
    };
    const move = (e) => {
      const el = e.target.closest?.("[data-magnetic]");
      if (el !== current) reset();
      if (!el) return;
      current = el;
      const r = el.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      el.style.transform = `translate(${dx * 0.3}px, ${dy * 0.4}px)`;
    };
    window.addEventListener("pointermove", move);
    document.addEventListener("pointerleave", reset);
    return () => {
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", reset);
    };
  }, []);
}

// Link text that rolls up to a copy of itself on hover (styles: .roll).
export const Roll = ({ children }) => (
  <span className="roll"><span data-text={children}>{children}</span></span>
);

// Page y of an element as laid out, ignoring sticky offsets: the browser's own anchor
// scrolling uses the pinned position of .stack sections and overshoots.
export function naturalTop(el) {
  let y = 0;
  for (let n = el; n && n !== document.body; n = n.offsetParent) {
    if (n.classList.contains("stack")) {
      let top = n.parentElement.getBoundingClientRect().top + window.scrollY;
      for (const s of n.parentElement.children) {
        if (s === n) break;
        top += s.offsetHeight;
      }
      return y + top;
    }
    y += n.offsetTop;
  }
  return y;
}

// Stacked sections: each .stack is sticky, pinned so its bottom meets the viewport bottom
// (taller sections scroll fully first). As the next one slides over it, --cover goes 0 -> 1,
// which CSS uses to shrink and dim the covered section.
export function useStack(key) {
  useEffect(() => {
    const stacks = [...document.querySelectorAll(".stack")];
    if (!stacks.length) return;
    const covers = [...stacks.slice(1), document.querySelector(".footer")];
    const pin = () => stacks.forEach((el) => (el.style.top = `${Math.min(0, window.innerHeight - el.offsetHeight)}px`));
    let raf = 0;
    const update = () => {
      raf = 0;
      stacks.forEach((el, i) => {
        const top = covers[i]?.getBoundingClientRect().top ?? Infinity;
        const p = Math.min(1, Math.max(0, 1 - top / window.innerHeight));
        el.style.setProperty("--cover", p.toFixed(3));
      });
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    const onResize = () => {
      pin();
      onScroll();
    };
    pin();
    update();
    const ro = new ResizeObserver(onResize); // content (API data, images, fonts) changes heights
    stacks.forEach((el) => ro.observe(el));
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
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
