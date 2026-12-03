"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer, RoundedBox, ContactShadows, PerformanceMonitor } from "@react-three/drei";
import { useEffect, useMemo, useRef, useState, type RefObject } from "react";
import * as THREE from "three";
import { makeScreens } from "./screens";
import { asset } from "@/lib/asset";

export type Scroll = { p: number };

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const sm = (a: number, b: number, v: number) => {
  const t = clamp((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const mix = THREE.MathUtils.lerp;

/** which build stage the screens show at scroll progress p */
export const stageAt = (p: number) => (p < 0.34 ? 0 : p < 0.5 ? 1 : p < 0.65 ? 2 : 3);

/** mirrored pairs: [x, y, z, shape, size] for the right side; the left side is the reflection */
const PAIRS = [
  [2.35, 1.55, -0.6, 0, 0.17],
  [3.55, 0.05, -1.4, 1, 0.3],
  [5.1, 1.25, -1.2, 2, 0.28],
  [2.5, -1.6, -0.4, 3, 0.2],
  [5.3, -1.15, -0.8, 0, 0.3],
] as const;
const PIECES = PAIRS.flatMap(([x, y, z, kind, size], i) =>
  [1, -1].map((side) => ({
    home: new THREE.Vector3(x * side, y, z),
    kind,
    tone: side > 0 ? i % 3 : (i + 1) % 3,
    size,
    spin: 0.12 + (i % 3) * 0.05,
  })),
);

function Pieces({ scroll, still }: { scroll: RefObject<Scroll>; still: number }) {
  const refs = useRef<(THREE.Mesh | null)[]>([]);
  const push = useRef(PIECES.map(() => new THREE.Vector3()));
  const tmp = useMemo(() => new THREE.Vector3(), []);
  const mats = useMemo(
    () =>
      ["#695af2", "#eeedf4", "#1a1c1d"].map(
        (color) =>
          new THREE.MeshPhysicalMaterial({ color, roughness: 0.18, metalness: 0.05, clearcoat: 1, clearcoatRoughness: 0.12 }),
      ),
    [],
  );
  useFrame(({ pointer, viewport, clock }, dt) => {
    const p = scroll.current.p;
    const t = still || clock.elapsedTime;
    const burst = still ? 1 : 1 - Math.pow(1 - clamp((clock.elapsedTime - 1) / 1.7), 4);
    const spread = (1 + sm(0.08, 0.34, p) * 0.9) * burst;
    const rush = Math.sin(sm(0.03, 0.3, p) * Math.PI) * 3.2;
    const mx = (pointer.x * viewport.width) / 2;
    const my = (pointer.y * viewport.height) / 2;
    PIECES.forEach((d, i) => {
      const m = refs.current[i];
      if (!m) return;
      tmp.set(d.home.x * spread, d.home.y * spread + Math.sin(t * 0.6 + i) * 0.12, d.home.z + rush * (0.4 + (i % 4) * 0.2));
      const dx = tmp.x - mx;
      const dy = tmp.y - my;
      const dist = Math.hypot(dx, dy);
      const force = Math.max(0, 1.5 - dist) * 0.9;
      push.current[i].lerp(new THREE.Vector3((dx / (dist || 1)) * force, (dy / (dist || 1)) * force, 0), 1 - Math.exp(-6 * dt));
      m.position.copy(tmp).add(push.current[i]);
      m.scale.setScalar(d.size * (1 - sm(0.76, 0.84, p)));
      m.rotation.set(t * d.spin + i + (1 - burst) * 8, t * d.spin * 0.7 + i * 2, i);
    });
  });
  return (
    <group>
      {PIECES.map((d, i) => (
        <mesh key={i} ref={(m) => void (refs.current[i] = m)} material={mats[d.tone]} scale={d.size}>
          {d.kind === 0 && <sphereGeometry args={[0.8, 48, 48]} />}
          {d.kind === 1 && <torusGeometry args={[0.8, 0.36, 32, 64]} />}
          {d.kind === 2 && <capsuleGeometry args={[0.5, 1.2, 12, 32]} />}
          {d.kind === 3 && <icosahedronGeometry args={[0.95, 0]} />}
        </mesh>
      ))}
    </group>
  );
}

/** the last beat: the other sample products come out, each running on its own screen */
const SHOTS = ["lab-wide", "clinic", "bp"] as const;
type Imgs = Record<(typeof SHOTS)[number], HTMLImageElement | null>;
type Ctx = CanvasRenderingContext2D;

const rect = (c: Ctx, x: number, y: number, w: number, h: number, r: number, color: string) => {
  c.fillStyle = color;
  c.beginPath();
  c.roundRect(x, y, w, h, r);
  c.fill();
};
const write = (c: Ctx, s: string, x: number, y: number, size: number, font: string, color = "#1a1c1d", weight = 700) => {
  c.fillStyle = color;
  c.font = `${weight} ${size}px ${font}`;
  c.fillText(s, x, y);
};
const cover = (c: Ctx, img: HTMLImageElement | null, x: number, y: number, w: number, h: number) => {
  rect(c, x, y, w, h, 0, "#262626");
  if (!img) return;
  const k = Math.max(w / img.naturalWidth, h / img.naturalHeight);
  const sw = w / k;
  const sh = h / k;
  c.drawImage(img, (img.naturalWidth - sw) / 2, (img.naturalHeight - sh) / 2, sw, sh, x, y, w, h);
};

/** a website: full photograph, name, headline, one button */
function site(c: Ctx, f: string, img: HTMLImageElement | null, name: string, head: string, act: string, color: string) {
  cover(c, img, 0, 0, 960, 600);
  const shade = c.createLinearGradient(0, 220, 0, 600);
  shade.addColorStop(0, "rgba(5,8,16,0)");
  shade.addColorStop(1, "rgba(5,8,16,.82)");
  c.fillStyle = shade;
  c.fillRect(0, 0, 960, 600);
  rect(c, 0, 0, 960, 84, 0, "#ffffff");
  write(c, name, 40, 54, 36, f);
  write(c, "About     Visit     Contact", 600, 52, 24, f, "#474555", 500);
  write(c, head, 40, 466, 60, f, "#ffffff");
  rect(c, 40, 498, 260, 68, 34, color);
  write(c, act, 72, 542, 28, f, "#ffffff");
}

/** an app: title, a photograph or a total, a list, one button */
function app(c: Ctx, f: string, img: HTMLImageElement | null, name: string, rows: string[][], act: string, color: string) {
  rect(c, 0, 0, 390, 810, 0, "#ffffff");
  write(c, name, 28, 112, 46, f);
  if (img) {
    c.save();
    c.beginPath();
    c.roundRect(28, 142, 334, 300, 28);
    c.clip();
    cover(c, img, 28, 142, 334, 300);
    c.restore();
  } else {
    rect(c, 28, 142, 334, 300, 28, color);
    write(c, "Paid this month", 56, 200, 24, f, "#c9cee0", 500);
    write(c, "$18,400", 56, 272, 62, f, "#ffffff");
    [60, 96, 74, 128, 104, 168].forEach((h, i) => rect(c, 56 + i * 48, 412 - h, 30, h, 8, i === 5 ? "#b8b0ff" : "#565d78"));
  }
  rows.forEach(([a, b], i) => {
    const y = 470 + i * 76;
    rect(c, 28, y, 334, 64, 16, "#f9f9fb");
    write(c, a, 48, y + 40, 22, f);
    c.textAlign = "right";
    write(c, b, 342, y + 40, 20, f, "#474555", 500);
    c.textAlign = "left";
  });
  rect(c, 28, 716, 334, 64, 32, color);
  c.textAlign = "center";
  write(c, act, 195, 756, 24, f, "#ffffff");
  c.textAlign = "left";
}

const FINALE = [
  // [kind, side, x, y]: x is the distance from the centre in the wide layout
  { kind: "site", side: -1, x: 3.7, y: -0.35 },
  { kind: "phone", side: -1, x: 2.5, y: -0.8 },
  { kind: "phone", side: 1, x: 2.45, y: -0.8 },
  { kind: "site", side: 1, x: 3.7, y: -0.35 },
] as const;

function makeFinale(f: string, img: Imgs) {
  const draws: ((c: Ctx) => void)[] = [
    (c) => site(c, f, img["lab-wide"], "City Lab", "Reports on your phone.", "Book a test", "#695af2"),
    (c) => app(c, f, null, "Billing", [["Consultation", "Paid"], ["Lab test", "Sent"], ["Pharmacy", "Draft"]], "New bill", "#1a1c1d"),
    (c) => app(c, f, img.bp, "Rounds", [["Vitals taken", "Done"], ["Notes added", "Done"], ["Discharge", "Next"]], "Save round", "#695af2"),
    (c) => site(c, f, img.clinic, "Smile Dental", "Gentle care, on time.", "Book a visit", "#695af2"),
  ];
  return draws.map((draw, i) => {
    const cv = document.createElement("canvas");
    const phone = FINALE[i].kind === "phone";
    cv.width = phone ? 390 : 960;
    cv.height = phone ? 810 : 600;
    draw(cv.getContext("2d")!);
    const t = new THREE.CanvasTexture(cv);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    return t;
  });
}

function Finale({ scroll }: { scroll: RefObject<Scroll> }) {
  const refs = useRef<(THREE.Group | null)[]>([]);
  const [maps, setMaps] = useState<THREE.CanvasTexture[]>([]);
  useEffect(() => {
    let made: THREE.CanvasTexture[] = [];
    let gone = false;
    Promise.all(
      SHOTS.map((n) => {
        const img = new Image();
        img.src = asset(`/work/care/${n}.webp`);
        return img.decode().then(() => img, () => null);
      }),
    ).then(async ([lab, clinic, bp]) => {
      await document.fonts.ready;
      if (gone) return;
      made = makeFinale(getComputedStyle(document.body).fontFamily, { "lab-wide": lab, clinic, bp });
      setMaps(made);
    });
    return () => {
      gone = true;
      made.forEach((t) => t.dispose());
    };
  }, []);

  useFrame(({ size, clock, pointer }) => {
    const p = scroll.current.p;
    const aspect = size.width / size.height;
    const wide = aspect > 1;
    const halfW = Math.tan(THREE.MathUtils.degToRad(17.5)) * 7.5 * aspect;
    // everything is scaled to the window so no screen can be cut off at an edge
    const fit = wide ? Math.min(1, halfW / 4.9) : Math.min(1, halfW / 1.15);
    refs.current.forEach((g, i) => {
      if (!g) return;
      const d = FINALE[i];
      const k = sm(0.8 + (i % 2) * 0.015, 0.9 + (i % 2) * 0.015, p);
      // upright phones show only the two websites, side by side under the devices
      g.visible = k > 0 && (wide || d.kind === "site");
      const x = d.side * (wide ? d.x : 0.56) * fit;
      const y = (wide ? d.y : -1.38) * (wide ? fit : 1);
      g.position.set(x * (0.35 + 0.65 * k), y - (1 - k) * 2.2 + Math.sin(clock.elapsedTime * 0.8 + i * 2) * 0.025, 0);
      g.rotation.y = -d.side * (0.16 + (1 - k) * 1.4) + pointer.x * 0.08;
      g.scale.setScalar(fit * (wide ? 1 : 0.62) * (0.4 + 0.6 * k));
    });
  });

  const body = <meshPhysicalMaterial color="#8d93a8" metalness={0.85} roughness={0.3} clearcoat={0.6} />;

  return (
    <>
      {maps.length > 0 &&
        FINALE.map((d, i) => {
          const phone = d.kind === "phone";
          const [w, h] = phone ? [0.7, 1.45] : [1.65, 1.03];
          return (
            <group key={i} ref={(g) => void (refs.current[i] = g)} visible={false}>
              <RoundedBox args={[w + 0.08, h + 0.08, 0.08]} radius={0.035} smoothness={4}>
                {body}
              </RoundedBox>
              <mesh position-z={0.043}>
                <planeGeometry args={[w, h]} />
                <meshBasicMaterial map={maps[i]} toneMapped={false} />
              </mesh>
              {!phone && (
                <>
                  <mesh position={[0, -h / 2 - 0.2, -0.04]}>
                    <boxGeometry args={[0.16, 0.34, 0.04]} />
                    {body}
                  </mesh>
                  <RoundedBox args={[0.7, 0.05, 0.3]} radius={0.02} position={[0, -h / 2 - 0.38, 0]}>
                    {body}
                  </RoundedBox>
                </>
              )}
            </group>
          );
        })}
    </>
  );
}

function PointerLight() {
  const light = useRef<THREE.PointLight>(null);
  useFrame(({ pointer, viewport }) => {
    light.current!.position.set((pointer.x * viewport.width) / 2, (pointer.y * viewport.height) / 2, 1.8);
  });
  return <pointLight ref={light} color="#a99cff" intensity={22} distance={7} />;
}

function Rig({ scroll, still }: { scroll: RefObject<Scroll>; still: number }) {
  const set = useRef<THREE.Group>(null);
  const devices = useRef<THREE.Group>(null);
  const lid = useRef<THREE.Group>(null);
  const phone = useRef<THREE.Group>(null);
  const deskMat = useRef<THREE.MeshBasicMaterial>(null);
  const phoneMat = useRef<THREE.MeshBasicMaterial>(null);
  const size = useThree((s) => s.size);
  const [screens, setScreens] = useState<ReturnType<typeof makeScreens> | null>(null);

  useEffect(() => {
    let made: ReturnType<typeof makeScreens> | null = null;
    let gone = false;
    const load = (name: string) => {
      const img = new Image();
      img.src = asset(`/work/care/${name}.webp`);
      return img.decode().then(() => img, () => null);
    };
    Promise.all([load("consult"), load("bp"), load("consult"), load("dental"), document.fonts.ready]).then(([main, heart, general, dental]) => {
      if (gone) return;
      // 20 is the large picture; 40, 90 and 4 are the three department cards
      made = makeScreens(getComputedStyle(document.body).fontFamily, main, { 40: heart, 90: general, 4: dental });
      setScreens(made);
    });
    return () => {
      gone = true;
      made && [...made.desktop, ...made.mobile].forEach((t) => t.dispose());
    };
  }, []);

  useFrame(({ camera, pointer, clock }) => {
    const p = scroll.current.p;
    const t = still || clock.elapsedTime;
    const aspect = size.width / size.height;
    const wide = aspect > 1;
    const open = sm(0.04, 0.24, p); // framed hero -> full screen
    const finale = sm(0.79, 0.9, p); // devices step back and the wall of screens arrives
    const s = wide ? Math.min(1, aspect / 1.6) : aspect * 0.92;
    const arrive = 1 - Math.pow(1 - clamp((t - 0.7) / 1.8), 4);
    const g = set.current!;
    g.scale.setScalar(s * mix(wide ? 0.7 : 0.9, wide ? 0.86 : 1, open) * (1 - finale * (wide ? 0.24 : 0.1)));
    g.position.set(wide ? mix(0, 0.95, open) * (1 - finale) - 0.1 * s * finale : 0, mix(wide ? -0.62 : -0.7, wide ? 0.05 : 0.48, open) - finale * (wide ? 0.45 : 0.6), 0);

    const d = devices.current!;
    d.rotation.y = (mix(-0.5, -0.22, open) + sm(0.34, 0.8, p) * 0.3 + pointer.x * 0.12) * (1 - finale) - (1 - arrive) * 2.4 + sm(0.04, 0.24, p) * Math.PI * 2;
    d.rotation.x = (0.1 - pointer.y * 0.06) * (1 - finale);
    d.position.y = Math.sin(t * 0.7) * 0.05 * (1 - finale) - (1 - arrive) * 3;
    const opened = 1 - Math.pow(1 - clamp((t - 1.5) / 1.6), 3);
    lid.current!.rotation.x = mix(1.5, mix(0.5, -0.06, sm(0, 0.2, p)), opened);

    const stage = stageAt(p);
    if (screens && deskMat.current && phoneMat.current) {
      const first = p < 0.1; // the hero shows the finished product; the story then rewinds to paper
      const k = first ? 3 : stage;
      if (deskMat.current.map !== screens.desktop[k]) {
        deskMat.current.map = screens.desktop[k];
        deskMat.current.color.set("#ffffff");
        deskMat.current.needsUpdate = true;
        phoneMat.current.map = screens.mobile[k];
        phoneMat.current.color.set("#ffffff");
        phoneMat.current.needsUpdate = true;
      }
    }

    camera.position.set(0, 0, 7.5);
    camera.lookAt(0, 0, 0);
  });

  const metal = <meshPhysicalMaterial color="#b9bdc9" metalness={0.9} roughness={0.32} clearcoat={0.4} />;

  return (
    <group ref={set}>
      <group ref={devices}>
        {/* laptop */}
        <group position={[-0.35, -0.95, 0]}>
          <RoundedBox args={[3.7, 0.13, 2.4]} radius={0.06} smoothness={4}>
            {metal}
          </RoundedBox>
          {Array.from({ length: 60 }, (_, i) => (
            <mesh key={i} position={[-1.52 + (i % 12) * 0.276, 0.072, -0.82 + Math.floor(i / 12) * 0.25]}>
              <boxGeometry args={[0.23, 0.02, 0.2]} />
              <meshStandardMaterial color="#14161d" roughness={0.5} />
            </mesh>
          ))}
          <mesh position={[0, 0.07, 0.75]} rotation-x={-Math.PI / 2}>
            <planeGeometry args={[1.25, 0.65]} />
            <meshStandardMaterial color="#9ea3b1" metalness={0.8} roughness={0.5} />
          </mesh>
          <group ref={lid} position={[0, 0.07, -1.18]}>
            <group position={[0, 1.18, 0]}>
              <RoundedBox args={[3.7, 2.36, 0.08]} radius={0.04} smoothness={4}>
                {metal}
              </RoundedBox>
              <mesh position={[0, 0, 0.042]}>
                <planeGeometry args={[3.62, 2.29]} />
                <meshStandardMaterial color="#050505" roughness={0.15} />
              </mesh>
              <mesh position={[0, 0, 0.044]}>
                <planeGeometry args={[3.46, 2.1625]} />
                <meshBasicMaterial ref={deskMat} color="#1a1d29" toneMapped={false} />
              </mesh>
            </group>
          </group>
        </group>
        {/* phone */}
        <group ref={phone} position={[1.75, -0.2, 1.15]}>
          <RoundedBox args={[0.98, 1.98, 0.11]} radius={0.055} smoothness={6}>
            <meshPhysicalMaterial color="#23252e" metalness={0.85} roughness={0.28} clearcoat={1} />
          </RoundedBox>
          <mesh position={[0, 0, 0.057]}>
            <planeGeometry args={[0.89, 1.848]} />
            <meshBasicMaterial ref={phoneMat} color="#1a1d29" toneMapped={false} />
          </mesh>
          <mesh position={[0, 0.87, 0.06]} rotation-z={Math.PI / 2}>
            <capsuleGeometry args={[0.028, 0.16, 8, 16]} />
            <meshBasicMaterial color="#050505" />
          </mesh>
        </group>
        <ContactShadows position={[0, -1.25, 0.4]} opacity={0.65} scale={9} blur={2.4} far={2.4} frames={1} />
      </group>
      <Pieces scroll={scroll} still={still} />
    </group>
  );
}

export default function StudioScene({ scroll, active, low }: { scroll: RefObject<Scroll>; active: boolean; low: boolean }) {
  const [slow, setSlow] = useState(false);
  return (
    <Canvas
      dpr={slow ? 1 : low ? [1, 1.25] : [1, 1.6]}
      camera={{ position: [0, 0, 7.5], fov: 35 }}
      frameloop={active ? "always" : "never"}
      gl={{ antialias: true, powerPreference: "high-performance" }}
      eventSource={typeof document !== "undefined" ? document.body : undefined}
      eventPrefix="client"
    >
      <PerformanceMonitor onDecline={() => setSlow(true)} />
      <color attach="background" args={["#141414"]} />
      <ambientLight intensity={0.35} />
      <directionalLight position={[4, 5, 6]} intensity={1.6} />
      <pointLight position={[-5, 1, 2]} intensity={30} color="#695af2" />
      <Environment resolution={256} frames={1}>
        <Lightformer intensity={2.4} position={[0, 4, 3]} scale={[8, 2, 1]} />
        <Lightformer intensity={1.4} position={[-5, 0, 2]} rotation-y={Math.PI / 2} scale={[6, 1.2, 1]} color="#9a8fff" />
        <Lightformer intensity={1.8} position={[5, 1, 1]} rotation-y={-Math.PI / 2} scale={[6, 0.8, 1]} />
        <Lightformer intensity={0.7} position={[0, -3, 4]} scale={[7, 1, 1]} />
      </Environment>
      <PointerLight />
      <Finale scroll={scroll} />
      <Rig scroll={scroll} still={0} />
    </Canvas>
  );
}
