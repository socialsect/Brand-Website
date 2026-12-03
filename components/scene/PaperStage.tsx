"use client";

import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import gsap from "gsap";
import { stageStore as store } from "@/lib/stageStore";
import { disc, drape, frame, gear, rrect, geo } from "./shapes";

/* ------------------------------------------------------------------ */
/* Tokens: identical to the CSS custom properties so DOM and WebGL match */
/* ------------------------------------------------------------------ */
const C = {
  blue: "#2233ff",
  red: "#ff3b1f",
  ink: "#0a0a0a",
  navy: "#050a5c",
  white: "#ffffff",
  paper: "#f3f3f3",
} as const;

const BACKDROPS = [C.blue, C.white, C.red, C.navy, C.ink] as const;
const CURSOR_ON = [C.white, C.red, C.white, C.red, C.red] as const;

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const ease = (t: number) => {
  const x = clamp01(t);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
};
const outBack = (t: number) => {
  const x = clamp01(t);
  const c1 = 1.5;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
};
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const smooth = (a: number, b: number, v: number) => {
  const t = clamp01((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};

const FOV = 35;
const TAN = Math.tan((FOV * Math.PI) / 360);

/* ------------------------------------------------------------------ */
/* Derived per-frame state (one writer: <Driver/>, many readers)        */
/* ------------------------------------------------------------------ */
const S = {
  aspect: 1.7,
  d: 16,
  vw: 17,
  vh: 9.5,
  landscape: 1,
  baseT: 0,
  lineT: 0,
  fillT: 0,
  expl: 0,
  gearT: 0,
  barT: 0,
  lightT: 0,
  confT: 0,
  heroOut: 0,
  open: 0,
  intro: 0,
  coarse: false,
  reduced: false,
};

const vwAt = (z: number) => 2 * (S.d - z) * TAN * S.aspect;
const vhAt = (z: number) => 2 * (S.d - z) * TAN;

/* ------------------------------------------------------------------ */
/* Paper: one cut-out mesh whose motion is described by a tick function */
/* ------------------------------------------------------------------ */
type Tick = (m: THREE.Mesh, t: number, dt: number) => void;
type V3 = [number, number, number];

function Paper({
  g,
  color,
  position = [0, 0, 0],
  rotation,
  tick,
  cast = true,
  receive = true,
}: {
  g: THREE.BufferGeometry;
  color: string;
  position?: V3;
  rotation?: V3;
  tick?: Tick;
  cast?: boolean;
  receive?: boolean;
}) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((st, dt) => {
    if (tick && ref.current) tick(ref.current, st.clock.elapsedTime, dt);
  });
  return (
    <mesh ref={ref} geometry={g} position={position} rotation={rotation} castShadow={cast} receiveShadow={receive}>
      <meshLambertMaterial color={color} />
    </mesh>
  );
}

/* ------------------------------------------------------------------ */
/* Driver: reads scroll + pointer, writes S, moves camera + root group  */
/* ------------------------------------------------------------------ */
function Driver({ root }: { root: React.RefObject<THREE.Group | null> }) {
  const { camera, size, invalidate } = useThree();
  const pointer = useRef({ x: 0, y: 0 });
  const introStart = useRef(0);

  useEffect(() => {
    const tick = () => {
      if (store.active) invalidate();
    };
    gsap.ticker.add(tick);
    return () => gsap.ticker.remove(tick);
  }, [invalidate]);

  useFrame((_, dtRaw) => {
    const dt = Math.min(dtRaw, 0.05);
    const aspect = size.width / size.height;
    S.aspect = aspect;
    S.landscape = smooth(0.75, 1.35, aspect);

    // Visible width we want the layout to span: tighter on phones so the scene stays large.
    const wTarget = lerp(9.5, 17, S.landscape);
    S.d = wTarget / (2 * TAN * aspect);
    S.vw = wTarget;
    S.vh = 2 * S.d * TAN;

    // intro: the curtain parts once the stage is ready
    if (introStart.current === 0) introStart.current = performance.now();
    store.intro = S.reduced ? 1 : Math.min(1, (performance.now() - introStart.current) / 2800);
    S.intro = store.intro;

    const f = store.fly;
    const a = store.act;
    S.heroOut = ease(f[1]);
    S.baseT = ease(clamp01(f[1] * 1.3));
    S.lineT = ease(clamp01(f[1] * 1.15 - 0.15));
    S.fillT = ease(clamp01(f[2] * 0.4 + a[1] * 2.4));
    S.expl = ease(clamp01((a[1] - 0.25) / 0.6)) * (1 - ease(clamp01((a[2] - 0.05) / 0.7)));
    S.gearT = ease(f[3]) * (1 - ease(clamp01(f[4] * 1.6)));
    S.barT = ease(clamp01(a[2] * 1.15));
    S.lightT = ease(clamp01(a[3] * 3.2));
    S.confT = ease(clamp01((a[3] - 0.2) * 2.2));
    const introOpen = ease(clamp01((store.intro - 0.18) / 0.82));
    S.open = introOpen * (1 - ease(store.close));

    // pointer easing
    pointer.current.x = lerp(pointer.current.x, store.px, 1 - Math.exp(-dt * 4));
    pointer.current.y = lerp(pointer.current.y, store.py, 1 - Math.exp(-dt * 4));
    const px = S.coarse ? 0 : pointer.current.x;
    const py = S.coarse ? 0 : pointer.current.y;

    // camera: slow dolly in, sway between acts, pointer parallax
    const p = store.p;
    const sway = Math.sin(p * Math.PI * 2.0) * 0.5;
    camera.position.set(px * 0.9 + sway, py * 0.5, S.d - 1.4 * ease(p));
    camera.lookAt(0, 0, 0);

    // layout of the whole set inside the viewport: text on the left, set on the right (landscape),
    // or set below / above the copy (portrait).
    const g = root.current;
    if (g) {
      const toActs = ease(f[1]);
      const offX = lerp(0.215, 0.18, toActs) * S.vw * S.landscape;
      // Portrait: the set sits in a band above the copy (acts) or below it (hero).
      // The product spans roughly 9.5 wide by 7.75 tall in local units.
      const sAct = Math.min((0.94 * S.vw) / 9.5, (0.43 * S.vh) / 7.75);
      const sPortrait = lerp(S.vw / 12.5, sAct, toActs);
      const offYPortrait = lerp(-0.2 * S.vh, 0.195 * S.vh + sAct, toActs);
      const offY = (1 - S.landscape) * offYPortrait;
      const s = lerp(sPortrait, S.vw / 19.3, S.landscape);
      g.position.set(offX, offY, 0);
      g.scale.setScalar(s);
    }
  }, -10);

  return null;
}

/* ------------------------------------------------------------------ */
/* Backdrops: five flat sheets flown in from the flies, one per act      */
/* ------------------------------------------------------------------ */
function Backdrops() {
  const g = useMemo(() => geo("backdrop", () => rrect(120, 80, 0), 0.05), []);
  return (
    <>
      {BACKDROPS.map((c, i) => (
        <Paper
          key={i}
          g={g}
          color={c}
          cast={i !== 0}
          position={[0, 0, -9 + i * 0.12]}
          tick={(m) => {
            const fly = i === 0 ? 1 : ease(store.fly[i]);
            m.position.y = (1 - fly) * 90;
          }}
        />
      ))}
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Curtains: red velvet that opens on load and closes at the end         */
/* ------------------------------------------------------------------ */
function Curtains() {
  const N = 9;
  const left = useRef<THREE.Group>(null);
  const right = useRef<THREE.Group>(null);
  const strip = useMemo(() => geo("curtain-strip", () => rrect((1 / N) * 1.35, 44, 0), 0.08), []);
  useFrame(() => {
    const z = 4.5;
    const W = vwAt(z) / 2 + 0.6;
    const shift = (W + 0.4) * S.open;
    if (left.current) {
      left.current.scale.x = W;
      left.current.position.set(-W / 2 - shift, 0, z);
    }
    if (right.current) {
      right.current.scale.x = W;
      right.current.position.set(W / 2 + shift, 0, z);
    }
  });
  const strips = Array.from({ length: N }, (_, i) => i);
  return (
    <>
      {[left, right].map((ref, side) => (
        <group key={side} ref={ref}>
          {strips.map((i) => (
            <mesh
              key={i}
              geometry={strip}
              position={[-0.5 + (i + 0.5) / N, 0, (i % 2) * 0.32]}
              receiveShadow
            >
              <meshLambertMaterial color={i % 2 ? C.red : "#f2351a"} />
            </mesh>
          ))}
        </group>
      ))}
    </>
  );
}

/* ------------------------------------------------------------------ */
/* A paper cursor that follows the pointer across the stage              */
/* ------------------------------------------------------------------ */
function CursorArrow() {
  const g = useMemo(
    () =>
      geo(
        "cursor",
        () => {
          const s = new THREE.Shape();
          s.moveTo(0, 0);
          s.lineTo(0, -1.7);
          s.lineTo(0.44, -1.3);
          s.lineTo(0.78, -2.05);
          s.lineTo(1.1, -1.9);
          s.lineTo(0.76, -1.18);
          s.lineTo(1.3, -1.14);
          s.closePath();
          return s;
        },
        0.1,
      ),
    [],
  );
  const mesh = useRef<THREE.Mesh>(null);
  const mat = useRef<THREE.MeshLambertMaterial>(null);
  useFrame(() => {
    const m = mesh.current;
    if (!m) return;
    const z = 3;
    const tx = store.px * (vwAt(z) / 2) - 0.1;
    const ty = store.py * (vhAt(z) / 2) + 0.1;
    m.position.x = lerp(m.position.x, tx, 0.18);
    m.position.y = lerp(m.position.y, ty, 0.18);
    m.position.z = z;
    m.visible = !S.coarse && !S.reduced && S.landscape > 0.5 && S.open > 0.6;
    let idx = 0;
    for (let i = 1; i < 5; i++) if (store.fly[i] > 0.5) idx = i;
    mat.current?.color.set(CURSOR_ON[idx]);
  });
  return (
    <mesh ref={mesh} geometry={g} castShadow scale={0.8}>
      <meshLambertMaterial ref={mat} color={C.white} />
    </mesh>
  );
}

/* ------------------------------------------------------------------ */
/* Hero set: a toy-theatre skyline of paper browsers and phones          */
/* ------------------------------------------------------------------ */
type HeroItemDef = {
  kind: "browser" | "phone";
  x: number;
  y: number;
  z: number;
  s: number;
  rot: number;
  body: string;
  bar: string;
  block: string;
};

const HERO_ITEMS: HeroItemDef[] = [
  { kind: "browser", x: -2.4, y: 2.9, z: -6, s: 1.25, rot: 0.04, body: C.navy, bar: C.ink, block: C.blue },
  { kind: "browser", x: 3.6, y: -1.7, z: -6.5, s: 1.35, rot: -0.03, body: C.navy, bar: C.ink, block: C.red },
  { kind: "browser", x: 2.5, y: 3.5, z: -4, s: 0.95, rot: -0.05, body: C.white, bar: C.ink, block: C.blue },
  { kind: "browser", x: -2.6, y: -2.3, z: -2.6, s: 1.0, rot: 0.05, body: C.white, bar: C.ink, block: C.red },
  { kind: "phone", x: 4.3, y: 1.7, z: -1.4, s: 0.9, rot: -0.08, body: C.ink, bar: C.white, block: C.red },
  { kind: "browser", x: 0.7, y: 0.1, z: 0, s: 1.1, rot: 0.02, body: C.red, bar: C.ink, block: C.white },
  { kind: "phone", x: -0.5, y: -3.3, z: 1.4, s: 0.82, rot: 0.1, body: C.white, bar: C.ink, block: C.blue },
  { kind: "phone", x: 4.1, y: -3.4, z: 1.8, s: 0.7, rot: -0.12, body: C.blue, bar: C.white, block: C.white },
];

function HeroItem({ def, i }: { def: HeroItemDef; i: number }) {
  const ref = useRef<THREE.Group>(null);
  const isB = def.kind === "browser";
  const W = isB ? 4.4 : 1.9;
  const H = isB ? 3.0 : 3.7;
  const gBody = useMemo(() => geo(`hb-${def.kind}`, () => rrect(W, H, isB ? 0.22 : 0.34), 0.1), [W, H, isB, def.kind]);
  const gBar = useMemo(() => geo(`hbar-${def.kind}`, () => rrect(W, isB ? 0.42 : 0.5, 0.16), 0.1), [W, isB, def.kind]);
  const gBlockA = useMemo(() => geo(`hba-${def.kind}`, () => rrect(W * 0.82, isB ? 1.0 : 1.2, 0.14), 0.1), [W, isB, def.kind]);
  const gBlockB = useMemo(() => geo(`hbb-${def.kind}`, () => rrect(W * 0.38, isB ? 0.72 : 0.52, 0.12), 0.1), [W, isB, def.kind]);
  const gDot = useMemo(() => geo("hdot", () => disc(0.07), 0.12), []);

  useFrame((st) => {
    const g = ref.current;
    if (!g) return;
    const t = st.clock.elapsedTime;
    const drop = clamp01(S.intro * 1.7 - i * 0.1);
    const fall = 1 - outBack(drop);
    const out = S.heroOut;
    g.position.set(def.x * 0.84, def.y * 0.9 + fall * 12 + Math.sin(t * 0.7 + i * 1.7) * 0.12 + out * (6 + i), def.z);
    g.rotation.set(0, Math.sin(t * 0.4 + i) * 0.04, def.rot + fall * 0.4 + out * (i % 2 ? 0.4 : -0.4));
    g.scale.setScalar(def.s * 0.84);
    g.visible = out < 0.999;
  });

  return (
    <group ref={ref}>
      <Paper g={gBody} color={def.body} />
      <Paper g={gBar} color={def.bar} position={[0, H / 2 - (isB ? 0.21 : 0.25), 0.1]} />
      {isB && (
        <>
          <Paper g={gDot} color={C.red} position={[-W / 2 + 0.3, H / 2 - 0.21, 0.22]} cast={false} />
          <Paper g={gDot} color={C.white} position={[-W / 2 + 0.52, H / 2 - 0.21, 0.22]} cast={false} />
          <Paper g={gDot} color={C.blue} position={[-W / 2 + 0.74, H / 2 - 0.21, 0.22]} cast={false} />
        </>
      )}
      <Paper g={gBlockA} color={def.block} position={[0, isB ? 0.25 : 0.55, 0.12]} />
      <Paper g={gBlockB} color={def.bar === C.white ? C.white : C.ink} position={[isB ? -W * 0.22 : -0.45, isB ? -0.78 : -0.7, 0.14]} />
      <Paper g={gBlockB} color={def.bar === C.white ? C.white : C.ink} position={[isB ? W * 0.22 : 0.45, isB ? -0.78 : -0.7, 0.14]} />
    </group>
  );
}

function HeroSet() {
  return (
    <>
      {HERO_ITEMS.map((d, i) => (
        <HeroItem key={i} def={d} i={i} />
      ))}
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Product set: a browser + a phone, drawn, filled, exploded, assembled  */
/* ------------------------------------------------------------------ */
type LayerDef = {
  w: number;
  h: number;
  r: number;
  x: number;
  y: number;
  color: string;
};

function Layer({ d, i, n, gap, baseZ = 0, always = false }: { d: LayerDef; i: number; n: number; gap: number; baseZ?: number; always?: boolean }) {
  const key = `${d.w}-${d.h}-${d.r}`;
  const gFill = useMemo(() => geo(`lf-${key}`, () => rrect(d.w, d.h, d.r, true), 0.1), [key, d.w, d.h, d.r]);
  const gLine = useMemo(() => geo(`ll-${key}`, () => frame(d.w, d.h, d.r, 0.07, true), 0.06), [key, d.w, d.h, d.r]);
  const ax = d.x - d.w / 2;
  const reveal = (t: number) => ease(t * (n + 1) - i * 0.9);

  return (
    <>
      <Paper
        g={gFill}
        color={d.color}
        position={[ax, d.y, baseZ]}
        tick={(m) => {
          const r = always ? S.baseT : reveal(S.fillT);
          m.visible = r > 0.002;
          m.scale.set(Math.max(0.0001, r), 1, 1);
          m.position.z = baseZ + i * gap * S.expl + i * 0.025;
        }}
      />
      <Paper
        g={gLine}
        color={C.ink}
        position={[ax, d.y, baseZ + 0.02]}
        cast={false}
        tick={(m) => {
          const r = reveal(S.lineT);
          const filled = always ? S.fillT > 0.02 : reveal(S.fillT) > 0.995;
          m.visible = r > 0.002 && !filled;
          m.scale.set(Math.max(0.0001, r), 1, 1);
          m.position.z = baseZ + 0.06 + i * gap * S.expl;
        }}
      />
    </>
  );
}

const BROWSER_LAYERS: LayerDef[] = [
  { w: 7, h: 4.6, r: 0.28, x: 0, y: 0, color: C.white },
  { w: 7, h: 0.62, r: 0.22, x: 0, y: 1.99, color: C.ink },
  { w: 6.2, h: 1.9, r: 0.2, x: 0, y: 0.55, color: C.blue },
  { w: 3.4, h: 0.16, r: 0.08, x: -1.4, y: -0.7, color: C.ink },
  { w: 2.5, h: 0.16, r: 0.08, x: -1.85, y: -1.0, color: C.ink },
  { w: 1.85, h: 0.82, r: 0.16, x: -2.15, y: -1.72, color: C.red },
  { w: 1.85, h: 0.82, r: 0.16, x: 0, y: -1.72, color: C.navy },
  { w: 1.85, h: 0.82, r: 0.16, x: 2.15, y: -1.72, color: C.ink },
  { w: 1.5, h: 0.46, r: 0.23, x: 2.1, y: -0.85, color: C.red },
];

const PHONE_LAYERS: LayerDef[] = [
  { w: 2.8, h: 5.6, r: 0.46, x: 0, y: 0, color: C.white },
  { w: 2.46, h: 5.2, r: 0.34, x: 0, y: 0, color: C.navy },
  { w: 2.1, h: 1.3, r: 0.2, x: 0, y: 1.45, color: C.red },
  { w: 2.1, h: 0.55, r: 0.16, x: 0, y: 0.3, color: C.white },
  { w: 2.1, h: 0.55, r: 0.16, x: 0, y: -0.45, color: C.white },
  { w: 1.4, h: 0.55, r: 0.16, x: -0.35, y: -1.2, color: C.blue },
];

function Product() {
  const root = useRef<THREE.Group>(null);
  const phone = useRef<THREE.Group>(null);
  const browser = useRef<THREE.Group>(null);
  const gGearA = useMemo(() => geo("gearA", () => gear(12, 1.1, 0.88, 0.34), 0.12), []);
  const gGearB = useMemo(() => geo("gearB", () => gear(8, 0.72, 0.56, 0.22), 0.12), []);
  const gGearC = useMemo(() => geo("gearC", () => gear(10, 1.25, 1.0, 0.36), 0.12), []);
  const gBarBg = useMemo(() => geo("bar-bg", () => rrect(7, 0.3, 0.15, true), 0.1), []);
  const gBar = useMemo(() => geo("bar", () => rrect(7, 0.3, 0.15, true), 0.12), []);
  const gLight = useMemo(
    () =>
      geo(
        "foot",
        () => {
          const s = new THREE.Shape();
          s.absarc(0, 0, 0.34, 0, Math.PI, false);
          s.closePath();
          return s;
        },
        0.14,
      ),
    [],
  );
  const gPool = useMemo(() => geo("pool", () => disc(5.2), 0.02, 96), []);
  const gPDot = useMemo(() => geo("pdot", () => disc(0.09), 0.1), []);
  const poolMat = useRef<THREE.MeshBasicMaterial>(null);

  useFrame((st) => {
    const t = st.clock.elapsedTime;
    const g = root.current;
    if (!g) return;
    g.visible = S.baseT > 0.001;
    const out = 1 - S.baseT;
    g.position.y = out * -8;
    g.rotation.y = Math.sin(t * 0.35) * 0.08;
    if (phone.current) {
      phone.current.position.set(3.9, -0.7 + Math.sin(t * 0.9) * 0.07, 1.2);
      phone.current.rotation.set(0.1 * S.expl, -0.22 - S.expl * 0.35, -0.06);
    }
    if (browser.current) {
      browser.current.position.set(-0.7, 0.55, 0);
      browser.current.rotation.set(0.12 * S.expl, 0.05 - 0.5 * S.expl, 0.015);
    }
    if (poolMat.current) poolMat.current.opacity = 0.1 * S.lightT;
  });

  return (
    <group ref={root}>
      {/* spotlight pool for the launch */}
      <mesh geometry={gPool} position={[0.5, 0, -5]}>
        <meshBasicMaterial ref={poolMat} color={C.white} transparent opacity={0} depthWrite={false} />
      </mesh>

      <group ref={browser}>
        {BROWSER_LAYERS.map((d, i) => (
          <Layer key={i} d={d} i={i} n={BROWSER_LAYERS.length} gap={0.85} always={i === 0} />
        ))}
        {/* window dots */}
        {[C.red, C.white, C.blue].map((c, i) => (
          <Paper
            key={i}
            g={gPDot}
            color={c}
            position={[-3.1 + i * 0.3, 1.99, 0.3]}
            cast={false}
            tick={(m) => {
              const r = ease(S.fillT * 3 - i * 0.3);
              m.visible = r > 0.01;
              m.scale.setScalar(Math.max(0.001, r));
              m.position.z = 0.3 + 2 * 0.85 * S.expl;
            }}
          />
        ))}
      </group>

      <group ref={phone}>
        {PHONE_LAYERS.map((d, i) => (
          <Layer key={i} d={d} i={i} n={PHONE_LAYERS.length} gap={0.8} always={i === 0} />
        ))}
      </group>

      {/* build: gears */}
      <Paper
        g={gGearA}
        color={C.white}
        position={[-2.7, -3.7, -2.2]}
        tick={(m, t) => {
          m.visible = S.gearT > 0.01;
          m.scale.setScalar(Math.max(0.001, S.gearT));
          m.rotation.z = t * 0.5;
        }}
      />
      <Paper
        g={gGearB}
        color={C.red}
        position={[-1.2, -4.25, -2.2]}
        tick={(m, t) => {
          m.visible = S.gearT > 0.01;
          m.scale.setScalar(Math.max(0.001, S.gearT));
          m.rotation.z = -t * 0.75 + 0.3;
        }}
      />
      <Paper
        g={gGearC}
        color={C.blue}
        position={[4.9, 3.7, -2.6]}
        tick={(m, t) => {
          m.visible = S.gearT > 0.01;
          m.scale.setScalar(Math.max(0.001, S.gearT));
          m.rotation.z = t * 0.4;
        }}
      />

      {/* build: progress bar */}
      <Paper
        g={gBarBg}
        color={C.white}
        position={[-3.4, -2.75, 0.2]}
        tick={(m) => {
          m.visible = S.gearT > 0.01;
          m.scale.set(Math.max(0.001, S.gearT), 1, 1);
        }}
      />
      <Paper
        g={gBar}
        color={C.red}
        position={[-3.4, -2.75, 0.32]}
        tick={(m) => {
          m.visible = S.barT > 0.005;
          m.scale.set(Math.max(0.001, S.barT), 0.72, 1);
        }}
      />

      {/* launch: footlights */}
      {Array.from({ length: 11 }, (_, i) => (
        <Paper
          key={i}
          g={gLight}
          color={C.white}
          position={[-6.5 + i * 1.3, -4.6, 1.8]}
          cast={false}
          tick={(m) => {
            const r = outBack(S.lightT * 1.8 - Math.abs(i - 5) * 0.12);
            m.visible = r > 0.01;
            m.scale.setScalar(Math.max(0.001, r));
          }}
        />
      ))}
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* Confetti: instanced paper scraps for the curtain call                */
/* ------------------------------------------------------------------ */
function Confetti({ count }: { count: number }) {
  const ref = useRef<THREE.InstancedMesh>(null);
  const g = useMemo(() => geo("confetti", () => rrect(0.2, 0.34, 0.03), 0.02), []);
  const data = useMemo(() => {
    const rnd = (i: number, k: number) => {
      const x = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453;
      return x - Math.floor(x);
    };
    return Array.from({ length: count }, (_, i) => ({
      x: -0.05 + rnd(i, 1) * 1.05,
      y: rnd(i, 2),
      z: -3 + rnd(i, 3) * 6,
      sp: 0.35 + rnd(i, 4) * 0.7,
      rs: (rnd(i, 5) - 0.5) * 4,
      ph: rnd(i, 6) * 6.28,
      col: [C.red, C.blue, C.white, C.paper, C.red][Math.floor(rnd(i, 7) * 5)],
    }));
  }, [count]);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  useEffect(() => {
    const m = ref.current;
    if (!m) return;
    const c = new THREE.Color();
    data.forEach((d, i) => m.setColorAt(i, c.set(d.col)));
    if (m.instanceColor) m.instanceColor.needsUpdate = true;
  }, [data]);

  useFrame((st) => {
    const m = ref.current;
    if (!m) return;
    m.visible = S.confT > 0.01;
    if (!m.visible) return;
    const t = st.clock.elapsedTime;
    const w = vwAt(0) / 2;
    const h = vhAt(0);
    data.forEach((d, i) => {
      const fall = (d.y + t * 0.09 * d.sp) % 1;
      const y = h * (0.6 - fall * 1.3);
      dummy.position.set((d.x * 2 - 1) * w + Math.sin(t * d.sp + d.ph) * 0.5, y, d.z);
      dummy.rotation.set(t * d.rs, t * d.rs * 0.6, d.ph + t * d.rs * 0.3);
      dummy.scale.setScalar(S.confT);
      dummy.updateMatrix();
      m.setMatrixAt(i, dummy.matrix);
    });
    m.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={ref} args={[g, undefined, count]} castShadow frustumCulled={false}>
      <meshLambertMaterial color="#ffffff" side={THREE.DoubleSide} />
    </instancedMesh>
  );
}

/* ------------------------------------------------------------------ */
/* Scene                                                                */
/* ------------------------------------------------------------------ */
function Scene({ confetti }: { confetti: number }) {
  const root = useRef<THREE.Group>(null);
  const light = useRef<THREE.DirectionalLight>(null);
  const { size } = useThree();

  useEffect(() => {
    S.coarse = window.matchMedia("(pointer: coarse)").matches;
    S.reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);

  useEffect(() => {
    const l = light.current;
    if (!l) return;
    l.target.position.set(0, 0, 0);
    l.target.updateMatrixWorld();
  }, [size]);

  return (
    <>
      <color attach="background" args={[C.blue]} />
      <ambientLight intensity={2.25} />
      <directionalLight
        ref={light}
        position={[-5, 8, 12]}
        intensity={1.05}
        castShadow
        shadow-mapSize={[size.width < 800 ? 1024 : 2048, size.width < 800 ? 1024 : 2048]}
        shadow-camera-left={-22}
        shadow-camera-right={22}
        shadow-camera-top={22}
        shadow-camera-bottom={-22}
        shadow-camera-near={1}
        shadow-camera-far={50}
        shadow-bias={-0.0004}
        shadow-normalBias={0.03}
        shadow-radius={4}
      />
      <Driver root={root} />
      <Backdrops />
      <group ref={root}>
        <HeroSet />
        <Product />
      </group>
      <Confetti count={confetti} />
      <Curtains />
      <CursorArrow />
    </>
  );
}

export default function PaperStage({ lowPower }: { lowPower: boolean }) {
  return (
    <Canvas
      shadows
      frameloop="demand"
      dpr={lowPower ? [1, 1.25] : [1, 1.75]}
      camera={{ fov: FOV, near: 0.5, far: 80, position: [0, 0, 16] }}
      gl={{ antialias: true, alpha: false, powerPreference: "high-performance" }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.NoToneMapping;
      }}
      aria-hidden
    >
      <Scene confetti={lowPower ? 50 : 110} />
    </Canvas>
  );
}
