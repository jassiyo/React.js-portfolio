import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

// Shared input state, read every frame (canvas sits behind the page so it gets no pointer events).
const input = { x: 0, y: 0, scroll: 0 };
const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const COLS = 140;
const ROWS = 70;
const GAP = 0.32;

// A sea of particles rolling like a wave, coloured cyan -> violet with depth.
function Wave() {
  const ref = useRef();
  const [positions, colors] = useMemo(() => {
    const p = new Float32Array(COLS * ROWS * 3);
    const c = new Float32Array(COLS * ROWS * 3);
    const a = new THREE.Color("#38bdf8");
    const b = new THREE.Color("#8b5cf6");
    const tmp = new THREE.Color();
    for (let i = 0; i < COLS; i++)
      for (let j = 0; j < ROWS; j++) {
        const k = (i * ROWS + j) * 3;
        p[k] = (i - COLS / 2) * GAP;
        p[k + 2] = -j * GAP + 4;
        tmp.lerpColors(a, b, j / ROWS).toArray(c, k);
      }
    return [p, c];
  }, []);

  useFrame(({ clock }) => {
    const t = still ? 0 : clock.elapsedTime * 0.6;
    const pos = ref.current.geometry.attributes.position;
    const arr = pos.array;
    for (let k = 0; k < arr.length; k += 3) {
      const x = arr[k];
      const z = arr[k + 2];
      arr[k + 1] = Math.sin(x * 0.35 + t) * 0.45 + Math.cos(z * 0.45 + t * 0.8) * 0.45;
    }
    pos.needsUpdate = true;
  });

  return (
    <points ref={ref} position={[0, -2.2, 0]}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={COLS * ROWS} array={positions} itemSize={3} />
        <bufferAttribute attach="attributes-color" count={COLS * ROWS} array={colors} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.05} vertexColors transparent opacity={0.85} sizeAttenuation />
    </points>
  );
}

function Stars({ count = 1200 }) {
  const positions = useMemo(() => {
    const p = new Float32Array(count * 3);
    for (let i = 0; i < p.length; i += 3) {
      p[i] = (Math.random() - 0.5) * 80;
      p[i + 1] = Math.random() * 30 - 2;
      p[i + 2] = -Math.random() * 40 - 5;
    }
    return p;
  }, [count]);
  return (
    <points>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.08} color="#cbd5e1" transparent opacity={0.6} />
    </points>
  );
}

// Camera eases toward the mouse and rises over the wave as you scroll.
function Rig() {
  useFrame(({ camera }) => {
    const s = Math.min(input.scroll, 4);
    camera.position.x += (input.x * 1.2 - camera.position.x) * 0.04;
    camera.position.y += (1 + s * 0.6 - input.y * 0.6 - camera.position.y) * 0.04;
    camera.lookAt(0, -1 - s * 0.3, -6);
  });
  return null;
}

const Scene = () => {
  useEffect(() => {
    const move = (e) => {
      input.x = (e.clientX / window.innerWidth) * 2 - 1;
      input.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    const scroll = () => (input.scroll = window.scrollY / window.innerHeight);
    window.addEventListener("pointermove", move);
    window.addEventListener("scroll", scroll, { passive: true });
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("scroll", scroll);
    };
  }, []);

  return (
    <div className="scene" aria-hidden="true">
      <Canvas camera={{ position: [0, 1, 6], fov: 60 }} dpr={[1, 2]}>
        <fog attach="fog" args={["#060914", 6, 22]} />
        <Stars />
        <Wave />
        <Rig />
      </Canvas>
    </div>
  );
};

export default Scene;
