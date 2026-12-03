"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef, useState, type RefObject } from "react";
import * as THREE from "three";
import { PerformanceMonitor } from "@react-three/drei";
import { Bloom, EffectComposer } from "@react-three/postprocessing";
import type { Scroll } from "./StudioScene";

const RINGS = 70;
const GAP = 2.4;
const COLORS = ["#8b7ef5", "#695af2", "#c9c2ff", "#a99cff", "#ffffff"].map((c) => new THREE.Color(c));

/** fixed scatter of dust along the whole flight */
const DUST = (() => {
  const a = new Float32Array(1400 * 3);
  const rnd = (n: number) => {
    const v = Math.sin(n * 91.7) * 43758.5453;
    return v - Math.floor(v);
  };
  for (let i = 0; i < 1400; i++) {
    const ang = rnd(i) * Math.PI * 2;
    const r = 1.5 + rnd(i + 0.3) * 8;
    a[i * 3] = Math.cos(ang) * r;
    a[i * 3 + 1] = Math.sin(ang) * r;
    a[i * 3 + 2] = 6 - rnd(i + 0.7) * RINGS * GAP;
  }
  return a;
})();

/** A flight through frames shaped like screens: wide browser windows turning into tall phone screens. */
function Flight({ scroll }: { scroll: RefObject<Scroll> }) {
  const mesh = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const smooth = useRef(0);
  useFrame(({ camera, clock, pointer }, dt) => {
    smooth.current = THREE.MathUtils.damp(smooth.current, scroll.current.p, 14, dt);
    const p = smooth.current;
    const t = clock.elapsedTime;
    const m = mesh.current!;
    let n = 0;
    for (let i = 0; i < RINGS; i++) {
      const z = -i * GAP;
      const tall = Math.min(1, i / (RINGS * 0.7));
      const w = THREE.MathUtils.lerp(7.2, 4, tall);
      const h = THREE.MathUtils.lerp(4.4, 6.4, tall);
      const roll = i * 0.07 + t * 0.12;
      const c = Math.cos(roll);
      const s = Math.sin(roll);
      const bars: [number, number, number, number][] = [
        [0, h / 2, w, 0.06],
        [0, -h / 2, w, 0.06],
        [-w / 2, 0, 0.06, h],
        [w / 2, 0, 0.06, h],
      ];
      for (const [x, y, bw, bh] of bars) {
        dummy.position.set(x * c - y * s, x * s + y * c, z);
        dummy.rotation.set(0, 0, roll);
        dummy.scale.set(bw, bh, 0.06);
        dummy.updateMatrix();
        m.setMatrixAt(n, dummy.matrix);
        m.setColorAt(n, COLORS[(i + Math.floor(i / 9)) % COLORS.length]);
        n++;
      }
    }
    m.instanceMatrix.needsUpdate = true;
    if (m.instanceColor) m.instanceColor.needsUpdate = true;

    const camZ = 6 - p * (RINGS - 8) * GAP;
    camera.position.set(pointer.x * 0.5, pointer.y * 0.35, camZ);
    camera.lookAt(0, 0, camZ - 8);
  });

  return (
    <>
      <instancedMesh ref={mesh} args={[undefined, undefined, RINGS * 4]} frustumCulled={false}>
        <boxGeometry />
        <meshBasicMaterial toneMapped={false} />
      </instancedMesh>
      <points frustumCulled={false}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[DUST, 3]} />
        </bufferGeometry>
        <pointsMaterial size={0.05} color="#cfc9ff" />
      </points>
    </>
  );
}

export default function Tunnel({ scroll, active }: { scroll: RefObject<Scroll>; active: boolean }) {
  const [rich, setRich] = useState(() => window.innerWidth > 900 && (navigator.hardwareConcurrency ?? 8) > 4);
  return (
    <Canvas dpr={rich ? [1, 1.4] : 1} camera={{ position: [0, 0, 6], fov: 62 }} frameloop={active ? "always" : "never"}>
      <color attach="background" args={["#050505"]} />
      <fog attach="fog" args={["#050505", 6, 46]} />
      <PerformanceMonitor onDecline={() => setRich(false)} />
      <Flight scroll={scroll} />
      {rich && (
        <EffectComposer multisampling={0}>
          <Bloom intensity={0.9} luminanceThreshold={0.35} mipmapBlur />
        </EffectComposer>
      )}
    </Canvas>
  );
}
