// Spread onto any element: it tilts toward the cursor in 3D. Children with translateZ pop out.
const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const tilt = (max = 12) =>
  still
    ? {}
    : {
        onPointerMove: (e) => {
          const el = e.currentTarget;
          const r = el.getBoundingClientRect();
          const x = (e.clientX - r.left) / r.width - 0.5;
          const y = (e.clientY - r.top) / r.height - 0.5;
          el.style.transform = `rotateX(${-y * max}deg) rotateY(${x * max}deg)`;
          el.style.setProperty("--gx", `${(x + 0.5) * 100}%`);
          el.style.setProperty("--gy", `${(y + 0.5) * 100}%`);
        },
        onPointerLeave: (e) => (e.currentTarget.style.transform = ""),
      };
