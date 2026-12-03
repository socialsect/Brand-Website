import * as THREE from "three";

/** Rounded rectangle, centred on the origin. */
export function rrect(w: number, h: number, r: number, left = false): THREE.Shape {
  const s = new THREE.Shape();
  const x0 = left ? 0 : -w / 2;
  const y0 = -h / 2;
  const rr = Math.min(r, w / 2, h / 2);
  if (rr < 0.001) {
    s.moveTo(x0, y0);
    s.lineTo(x0 + w, y0);
    s.lineTo(x0 + w, y0 + h);
    s.lineTo(x0, y0 + h);
    s.closePath();
    return s;
  }
  s.moveTo(x0 + rr, y0);
  s.lineTo(x0 + w - rr, y0);
  s.absarc(x0 + w - rr, y0 + rr, rr, -Math.PI / 2, 0, false);
  s.lineTo(x0 + w, y0 + h - rr);
  s.absarc(x0 + w - rr, y0 + h - rr, rr, 0, Math.PI / 2, false);
  s.lineTo(x0 + rr, y0 + h);
  s.absarc(x0 + rr, y0 + h - rr, rr, Math.PI / 2, Math.PI, false);
  s.lineTo(x0, y0 + rr);
  s.absarc(x0 + rr, y0 + rr, rr, Math.PI, Math.PI * 1.5, false);
  return s;
}

/** Outline-only version of a rounded rectangle (a hand-cut frame). */
export function frame(w: number, h: number, r: number, t: number, left = false): THREE.Shape {
  const outer = rrect(w, h, r, left);
  const iw = Math.max(0.01, w - t * 2);
  const ih = Math.max(0.01, h - t * 2);
  const inner = rrect(iw, ih, Math.max(0.02, r - t), false);
  const hole = new THREE.Path(inner.getPoints(10).map((p) => new THREE.Vector2(p.x + (left ? w / 2 : 0), p.y)));
  outer.holes.push(hole);
  return outer;
}

export function disc(r: number): THREE.Shape {
  const s = new THREE.Shape();
  s.absarc(0, 0, r, 0, Math.PI * 2, false);
  return s;
}

/** A cog with `teeth` teeth and a centre hole. */
export function gear(teeth: number, ro: number, ri: number, hole: number): THREE.Shape {
  const s = new THREE.Shape();
  const step = (Math.PI * 2) / teeth;
  for (let i = 0; i < teeth; i++) {
    const a = i * step;
    const pts = [
      [ri, a],
      [ro, a + step * 0.18],
      [ro, a + step * 0.5 - step * 0.12],
      [ri, a + step * 0.5],
    ] as const;
    pts.forEach(([r, ang], j) => {
      const x = Math.cos(ang) * r;
      const y = Math.sin(ang) * r;
      if (i === 0 && j === 0) s.moveTo(x, y);
      else s.lineTo(x, y);
    });
  }
  s.closePath();
  const h = new THREE.Path();
  h.absarc(0, 0, hole, 0, Math.PI * 2, true);
  s.holes.push(h);
  return s;
}

/** A tall curtain panel with a scalloped lower edge. */
export function drape(w: number, h: number): THREE.Shape {
  const s = new THREE.Shape();
  s.moveTo(-w / 2, h / 2);
  s.lineTo(w / 2, h / 2);
  s.lineTo(w / 2, -h / 2);
  const n = 4;
  for (let i = 0; i < n; i++) {
    const x1 = w / 2 - (w / n) * i;
    const x2 = w / 2 - (w / n) * (i + 1);
    s.quadraticCurveTo((x1 + x2) / 2, -h / 2 - 0.5, x2, -h / 2);
  }
  s.lineTo(-w / 2, h / 2);
  return s;
}

/** A triangle (for the spotlight beam). */
export function tri(w: number, h: number): THREE.Shape {
  const s = new THREE.Shape();
  s.moveTo(0, 0);
  s.lineTo(-w / 2, -h);
  s.lineTo(w / 2, -h);
  s.closePath();
  return s;
}

export function extrude(shape: THREE.Shape, depth = 0.08, curveSegments = 10): THREE.ExtrudeGeometry {
  const g = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: false, curveSegments });
  return g;
}

const cache = new Map<string, THREE.ExtrudeGeometry>();
/** Memoised geometry so identical cut-outs share one buffer. */
export function geo(key: string, make: () => THREE.Shape, depth = 0.08, curveSegments = 10): THREE.ExtrudeGeometry {
  const k = `${key}:${depth}:${curveSegments}`;
  let g = cache.get(k);
  if (!g) {
    g = extrude(make(), depth, curveSegments);
    cache.set(k, g);
  }
  return g;
}
