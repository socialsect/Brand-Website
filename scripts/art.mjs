// Draws every picture on the site that is not a real photograph: the scenes of the six concept
// businesses, the small tiles inside their sample websites, and the screens that show how we work.
// Painted in vectors: light, shade, depth, reflections and a fine grain, so they read as real.
// Run: node scripts/art.mjs  ->  public/work/art/*.svg
import { mkdirSync, writeFileSync } from "node:fs";

const OUT = new URL("../public/work/art/", import.meta.url);
mkdirSync(OUT, { recursive: true });

const FONT = "Segoe UI, Helvetica Neue, Helvetica, Arial, sans-serif";
const MONO = "Cascadia Code, Consolas, Menlo, monospace";
const HAND = "Segoe Print, Bradley Hand, cursive";
const INK = "#11110f", PAPER = "#edeae3", SIGNAL = "#e5552b";

/* ---------- drawing kit ---------- */
let uid = 0, DEFS = [], BL = {}, seed = 7;
const id = (p) => `${p}${++uid}`;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const between = (a, b) => a + rnd() * (b - a);
const r = (x, y, w, h, f, rx = 0, extra = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}" ${extra}/>`;
const c = (x, y, rad, f, extra = "") => `<circle cx="${x}" cy="${y}" r="${rad}" fill="${f}" ${extra}/>`;
const e = (x, y, rx, ry, f, extra = "") => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" ${extra}/>`;
const p = (d, f, extra = "") => `<path d="${d}" fill="${f}" ${extra}/>`;
const s = (d, col, w = 4, extra = "") => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
const t = (x, y, str, size, f, weight = 500, anchor = "start", fam = FONT, extra = "") =>
  `<text x="${x}" y="${y}" font-family="${fam}" font-size="${size}" font-weight="${weight}" fill="${f}" text-anchor="${anchor}" ${extra}>${str}</text>`;
const stops = (a) => a.map(([o, col, op = 1]) => `<stop offset="${o}" stop-color="${col}" stop-opacity="${op}"/>`).join("");
const lin = (a, x1 = 0, y1 = 0, x2 = 0, y2 = 1) => {
  const k = id("l");
  DEFS.push(`<linearGradient id="${k}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">${stops(a)}</linearGradient>`);
  return `url(#${k})`;
};
const rad = (a, cx = 0.5, cy = 0.5, rr = 0.5, fx = cx, fy = cy) => {
  const k = id("r");
  DEFS.push(`<radialGradient id="${k}" cx="${cx}" cy="${cy}" r="${rr}" fx="${fx}" fy="${fy}">${stops(a)}</radialGradient>`);
  return `url(#${k})`;
};
const blur = (n) => {
  if (!BL[n]) {
    BL[n] = id("f");
    DEFS.push(`<filter id="${BL[n]}" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="${n}"/></filter>`);
  }
  return `filter="url(#${BL[n]})"`;
};
const glow = (x, y, rr, col, op = 0.6) => c(x, y, rr, rad([[0, col, op], [0.4, col, op * 0.35], [1, col, 0]]));
const shadow = (x, y, rx, ry, op = 0.35, b = 14) => e(x, y, rx, ry, "#000", `opacity="${op}" ${blur(b)}`);
const vignette = (w = 1600, h = 1000, op = 0.32) => r(0, 0, w, h, rad([[0.5, "#000", 0], [1, "#000", op]], 0.5, 0.5, 0.78));
// a scene drawn at 1600x1000 placed into any box, cropped like a photograph
const fit = (x, y, w, h, body, rx = 0) => {
  const k = id("k");
  return `<clipPath id="${k}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}"/></clipPath><g clip-path="url(#${k})"><svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice">${body}</svg></g>`;
};
const L = (name, draw, label, w = 1600, h = 1000, grain = 0.09) => {
  DEFS = []; BL = {}; seed = 7 + name.length * 131;
  const body = draw();
  const g = id("n");
  DEFS.push(`<filter id="${g}" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 0.5 0 0 0 0 0.5 0 0 0 0 0.5 0 0 0 0.9 0"/></filter>`);
  const noise = grain ? `<rect width="${w}" height="${h}" filter="url(#${g})" opacity="${grain}" style="mix-blend-mode:overlay"/>` : "";
  writeFileSync(new URL(`${name}.svg`, OUT), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${label}"><defs>${DEFS.join("")}</defs>${body}${noise}</svg>`);
};

/* ---------- sea and sky ---------- */
const SKY = {
  dawn: { top: "#b98a8c", mid: "#eeb08c", hor: "#fde3bd", sun: "#ff7b3a", core: "#ffe2ad", seaH: "#c9a9a0", seaM: "#4f7489", seaB: "#12313f", glint: "#ffd7a6", wl: "#f6cfae", wd: "#16313d", cloud: "#f7c8a6", far: "#7d7f8c", land: "#26363a" },
  noon: { top: "#5e9fcc", mid: "#a9d0e6", hor: "#eaf3f4", sun: "#fffbee", core: "#ffffff", seaH: "#a9d3dc", seaM: "#2f8aa1", seaB: "#0b4458", glint: "#ffffff", wl: "#d7f0f4", wd: "#0e4d61", cloud: "#ffffff", far: "#8fb2b8", land: "#3d5b4c" },
  dusk: { top: "#231d38", mid: "#7b3a55", hor: "#f2925f", sun: "#ff9a50", core: "#ffd59a", seaH: "#b5706a", seaM: "#3a3552", seaB: "#0f1224", glint: "#ffb47a", wl: "#f2a07a", wd: "#0f1224", cloud: "#c46a6a", far: "#5b4458", land: "#17142a" },
  night: { top: "#04070f", mid: "#101a31", hor: "#2c3a5c", sun: "#f3efe4", core: "#ffffff", seaH: "#38476a", seaM: "#152039", seaB: "#04070f", glint: "#e6e9f0", wl: "#8e9bb8", wd: "#04070f", cloud: "#26324f", far: "#1b2540", land: "#070a14" },
};
const horizon = (time = "dawn", hy = 600, sunX = 1060, sunR = 130, sunY) => {
  const k = SKY[time];
  sunY ??= time === "noon" ? hy - 340 : hy - 26;
  let g = r(-10, -10, 1620, hy + 20, lin([[0, k.top], [0.62, k.mid], [1, k.hor]]));
  if (time === "night") for (let i = 0; i < 140; i++) g += c(between(0, 1600), between(0, hy - 40), between(0.6, 2.2), "#ffffff", `opacity="${between(0.3, 0.9).toFixed(2)}"`);
  g += c(sunX, sunY, sunR * 5, rad([[0, k.sun, 0.5], [0.3, k.sun, 0.16], [1, k.sun, 0]]));
  for (let i = 0; i < 7; i++) g += e(between(-100, 1700), between(hy * 0.12, hy * 0.78), between(140, 340), between(10, 26), k.cloud, `opacity="${between(0.25, 0.6).toFixed(2)}" ${blur(14)}`);
  g += c(sunX, sunY, sunR, rad([[0, k.core], [0.6, k.sun], [1, k.sun]], 0.42, 0.4, 0.62));
  if (time === "night") g += c(sunX - sunR * 0.3, sunY - sunR * 0.2, sunR * 0.18, "#d9d4c6", 'opacity="0.6"') + c(sunX + sunR * 0.25, sunY + sunR * 0.3, sunR * 0.12, "#d9d4c6", 'opacity="0.5"');
  g += p(`M-20 ${hy}c160-30 300-44 470-34s260 22 360 34z`, k.far, 'opacity="0.75"') + p(`M1220 ${hy}c90-18 200-26 400-20v20z`, k.far, 'opacity="0.6"');
  g += r(-10, hy, 1620, 1010 - hy, lin([[0, k.seaH], [0.22, k.seaM], [1, k.seaB]]));
  // the sun's road on the water
  for (let i = 0; i < 46; i++) {
    const q = i / 46, y = hy + 3 + (1000 - hy) * q ** 1.7, w = between(30, 120) + q * 260, h = 2 + q * 7;
    g += r(sunX - w / 2 + between(-40, 40) * (1 + q * 2), y, w, h, k.glint, h / 2, `opacity="${(0.75 - q * 0.45).toFixed(2)}"`);
  }
  // waves, finer and closer together toward the horizon
  for (let i = 0; i < 90; i++) {
    const q = i / 90, y = hy + 6 + (1000 - hy) * q ** 1.8, len = 40 + q * 180, w = 1 + q * 4.5;
    for (let j = 0; j < 6; j++) {
      const x = between(-100, 1600);
      g += s(`M${x} ${y}q${len / 2} ${-(2 + q * 9)} ${len} 0`, j % 2 ? k.wd : k.wl, w, `opacity="${between(0.15, 0.45).toFixed(2)}"`);
    }
  }
  return g;
};
const boat = (x, y, k, time = "noon") => {
  const dark = time === "dusk" || time === "night";
  const hull = dark ? "#1a1a24" : lin([[0, "#ffffff"], [1, "#b8bec4"]]);
  const sail = dark ? lin([[0, "#3a3346"], [1, "#1c1826"]], 0, 0, 1, 0) : lin([[0, "#ffffff"], [0.7, "#e6e3dc"], [1, "#b9b6ae"]], 0, 0, 1, 0);
  const one = `${p("M-70 0h140l-26 24h-88z", hull)}${r(-72, -4, 144, 6, dark ? "#0d0d14" : "#8a8f96", 3)}${s("M-2 -4V-150", dark ? "#0d0d14" : "#6a6560", 3)}${p("M2 -12V-146C40 -110 58 -60 62 -12z", sail)}${p("M-6 -12V-120C-26 -90 -44 -52 -52 -12z", sail, 'opacity="0.9"')}`;
  return `<g transform="translate(${x} ${y}) scale(${k})">${one}<g transform="scale(1 -0.6)" opacity="0.22" ${blur(3)}>${one}</g></g>`;
};

/* ---------- the sea hotel: Moorings ---------- */
const deck = (time) => {
  const k = SKY[time];
  let g = horizon(time, 520, 800, 110);
  g += p("M770 520h60l430 520H340z", lin([[0, "#a4826a"], [1, "#4a3426"]]));
  for (let i = 0; i < 26; i++) {
    const q = (i / 26) ** 1.6, y = 520 + 480 * q, half = 30 + 470 * q;
    g += s(`M${800 - half} ${y}H${800 + half}`, "#2e2018", 1 + q * 3, 'opacity="0.55"');
  }
  for (let i = 0; i < 7; i++) {
    const q = (i / 7) ** 1.5, y = 540 + 470 * q, sp = 40 + 470 * q, w = 6 + q * 22, h = 40 + q * 150;
    g += r(800 - sp - w, y, w, h, lin([[0, "#5b4232"], [1, "#24180f"]], 0, 0, 1, 0)) + r(800 + sp, y, w, h, lin([[0, "#3a2a1f"], [1, "#1b120c"]], 0, 0, 1, 0));
    g += r(800 - sp - w, y + h, w, h * 0.5, "#000", 0, `opacity="0.25" ${blur(4)}`) + r(800 + sp, y + h, w, h * 0.5, "#000", 0, `opacity="0.25" ${blur(4)}`);
  }
  const lit = time === "dusk" || time === "night";
  for (const [x, hh] of [[700, 150], [904, 150], [610, 260], [994, 260]]) {
    g += r(x - 4, 600 - (hh - 150) * 0.6, 8, hh, "#1e1813") + c(x, 596 - (hh - 150) * 0.6, 12, lit ? "#ffd27a" : "#f4f1ea");
    if (lit) g += glow(x, 596 - (hh - 150) * 0.6, 90, "#ffc66b", 0.55);
  }
  return g + vignette();
};
const moor = {
  horizon: (time) => horizon(time) + boat(420, 650, 0.9, time) + vignette(1600, 1000, 0.25),
  pier: deck,
  bay: (time) => {
    const k = SKY[time];
    const lit = time === "dusk" || time === "night";
    let g = horizon(time, 640, 1240, 110);
    g += p("M-20 1000V470c120-30 220-10 300 40 90 60 170 70 260 150 70 60 90 160 70 340z", lin([[0, time === "noon" ? "#5d7a5a" : k.land], [1, time === "noon" ? "#2c3b2e" : "#05060a"]]));
    for (let i = 0; i < 40; i++) g += s(`M${between(0, 600)} ${between(560, 980)}l${between(10, 40)} ${between(4, 14)}`, "#000", 3, 'opacity="0.18"');
    g += p("M560 700c40 40 70 120 64 300h-30c6-150-10-240-60-290z", "#ffffff", `opacity="0.14" ${blur(8)}`);
    g += shadow(255, 484, 200, 14, 0.4, 8);
    g += r(90, 330, 330, 150, lin([[0, "#fbf7ef"], [1, "#d8cfc1"]], 0, 0, 1, 0)) + r(140, 260, 230, 80, lin([[0, "#f3ede2"], [1, "#cfc5b4"]], 0, 0, 1, 0));
    g += r(80, 318, 350, 14, "#2b2b2b") + r(130, 248, 250, 12, "#2b2b2b") + r(90, 332, 330, 10, "#000", 0, 'opacity="0.18"');
    const win = lit ? "#ffcf73" : lin([[0, "#9cc4d3"], [1, "#4f7d8f"]]);
    for (let i = 0; i < 6; i++) g += r(110 + i * 50, 358, 30, 38, win, 2) + r(110 + i * 50, 416, 30, 38, win, 2);
    for (let i = 0; i < 4; i++) g += r(160 + i * 50, 278, 28, 36, win, 2);
    if (lit) g += glow(255, 400, 260, "#ffbf63", 0.35);
    for (const [x, h] of [[60, 140], [450, 110], [500, 90]]) g += e(x, 480 - h / 2, 16, h / 2, lin([[0, "#3f5b3c"], [1, "#16241a"]], 0, 0, 1, 0)) + r(x - 2, 478, 4, 12, "#2a1f15");
    g += boat(980, 720, 0.7, time);
    return g + vignette();
  },
  room: (time) => {
    let g = r(0, 0, 1600, 1000, lin([[0, "#efe7da"], [1, "#d6cab8"]], 0, 0, 1, 0));
    g += fit(330, 110, 940, 620, horizon(time, 640, 960, 140));
    const frame = lin([[0, "#e2d8c8"], [1, "#b9ad99"]]);
    g += r(320, 100, 960, 20, frame) + r(320, 720, 960, 34, frame) + r(320, 100, 20, 650, frame) + r(1260, 100, 20, 650, frame) + r(790, 100, 20, 650, frame);
    g += r(340, 120, 920, 14, "#000", 0, `opacity="0.18" ${blur(6)}`);
    const drape = (x0, w, flip) => {
      let d = r(x0, 40, w, 820, SIGNAL);
      for (let i = 0; i < 6; i++) d += r(x0 + (i * w) / 6, 40, w / 12, 820, flip ? "#ffffff" : "#000", 0, `opacity="${flip ? 0.12 : 0.16}" ${blur(8)}`);
      return d + r(x0, 40, w, 820, lin([[0, "#000", 0], [1, "#000", 0.25]]));
    };
    g += drape(170, 190, false) + drape(1240, 190, true);
    g += p("M330 754L790 754 1180 1000H40z", "#fff6e6", `opacity="0.35" ${blur(20)}`);
    g += r(0, 760, 1600, 240, lin([[0, "#cdbb9f"], [1, "#9e8b6f"]]));
    for (let i = 0; i < 9; i++) g += s(`M0 ${780 + i * 26}H1600`, "#7d6b52", 2, 'opacity="0.25"');
    g += shadow(800, 1000, 470, 40, 0.45, 18);
    g += r(380, 700, 840, 330, lin([[0, "#fffdf8"], [1, "#e2dacd"]]), 40);
    for (let i = 0; i < 5; i++) g += s(`M${420 + i * 170} 780q60 40 110 10`, "#b9ae9c", 5, `opacity="0.6" ${blur(2)}`);
    g += r(380, 760, 840, 50, "#d5ccbe", 0, 'opacity="0.6"');
    g += r(430, 630, 300, 120, rad([[0, "#ffffff"], [1, "#e4ddd1"]], 0.45, 0.35, 0.7), 46) + r(870, 630, 300, 120, rad([[0, "#ffffff"], [1, "#e4ddd1"]], 0.45, 0.35, 0.7), 46);
    g += shadow(1375, 925, 90, 12, 0.4, 8) + r(1300, 760, 150, 160, lin([[0, "#b89a74"], [1, "#7e6446"]], 0, 0, 1, 0), 8);
    g += r(1371, 630, 8, 130, "#2c241b") + glow(1375, 590, 200, "#ffd590", 0.4) + p("M1310 640h130l-30-110h-70z", lin([[0, "#fff1cf"], [1, "#e7c587"]]));
    return g + vignette(1600, 1000, 0.28);
  },
  pool: (time) => {
    let g = horizon(time, 430, 1180, 100);
    g += r(-10, 520, 1620, 300, lin([[0, "#8fdbe4"], [0.5, "#3fb0c2"], [1, "#167a90"]]));
    for (let i = 0; i < 70; i++) {
      const x = between(-50, 1600), y = between(540, 800), w = between(40, 120);
      g += s(`M${x} ${y}c${w / 3} -14 ${w * 0.66} 14 ${w} 0`, "#e9fbff", between(2, 5), `opacity="${between(0.25, 0.6).toFixed(2)}"`);
    }
    g += r(-10, 520, 1620, 10, "#d7f4f7", 0, 'opacity="0.9"');
    g += r(-10, 812, 1620, 210, lin([[0, "#efe5d3"], [1, "#c8b796"]]));
    for (let i = 0; i < 12; i++) g += s(`M${i * 140} 812L${i * 170 - 200} 1000`, "#a8977a", 2, 'opacity="0.4"');
    g += r(-10, 812, 1620, 14, "#fbf6ec");
    const lounger = (x) => shadow(x + 180, 990, 220, 16, 0.4, 10) + p(`M${x} 900h300l40-60h40l-40 90H${x}z`, lin([[0, "#ffffff"], [1, "#d9d2c5"]])) + r(x + 20, 930, 12, 60, "#6d5a42") + r(x + 280, 930, 12, 60, "#6d5a42") + r(x + 40, 880, 120, 26, "#3fb0c2", 13);
    g += lounger(240) + lounger(820);
    g += e(706, 990, 240, 22, "#000", `opacity="0.3" ${blur(16)}`) + r(700, 640, 12, 350, lin([[0, "#7a6046"], [1, "#3e2f20"]], 0, 0, 1, 0));
    g += p("M500 660c50-140 360-140 412 0z", lin([[0, "#ff7a45"], [1, "#b33a18"]], 0, 0, 1, 0));
    for (let i = 0; i < 5; i++) g += s(`M706 560L${520 + i * 96} 660`, "#7a2610", 3, 'opacity="0.5"');
    return g + vignette(1600, 1000, 0.25);
  },
};

/* ---------- the candle-lit restaurant: Ember Table ---------- */
const flame = (x, y, k = 1) => glow(x, y - 40 * k, 260 * k, "#ffae4a", 0.5) + p(`M${x} ${y}c${-26 * k} ${-30 * k} ${-14 * k} ${-74 * k} 0 ${-96 * k} ${14 * k} ${22 * k} ${26 * k} ${66 * k} 0 ${96 * k}z`, lin([[0, "#fff4c4"], [0.5, "#ffb648"], [1, "#e26a1c"]])) + p(`M${x} ${y - 6 * k}c${-9 * k} ${-12 * k} ${-6 * k} ${-30 * k} 0 ${-40 * k} ${6 * k} ${10 * k} ${9 * k} ${28 * k} 0 ${40 * k}z`, "#ffffff", 'opacity="0.85"');
const wine = (x, y, k = 1) => {
  const glass = `opacity="0.28"`;
  return shadow(x, y + 236 * k, 50 * k, 8 * k, 0.35, 6) +
    p(`M${x - 48 * k} ${y}c0 ${74 * k} ${22 * k} ${116 * k} ${48 * k} ${118 * k} ${26 * k} -2 ${48 * k} ${-44 * k} ${48 * k} ${-118 * k}z`, "#ffffff", glass) +
    p(`M${x - 42 * k} ${y + 52 * k}c${4 * k} ${40 * k} ${20 * k} ${62 * k} ${42 * k} ${64 * k} ${22 * k} -2 ${38 * k} ${-24 * k} ${42 * k} ${-64 * k}z`, lin([[0, "#9a2236"], [1, "#4a0a16"]])) +
    e(x, y + 52 * k, 42 * k, 7 * k, "#c23a52", 'opacity="0.8"') +
    s(`M${x - 34 * k} ${y + 14 * k}c-2 ${30 * k} ${4 * k} ${56 * k} ${14 * k} ${74 * k}`, "#ffffff", 4 * k, 'opacity="0.55"') +
    r(x - 3 * k, y + 116 * k, 6 * k, 110 * k, "#ffffff", 3, 'opacity="0.5"') + e(x, y + 228 * k, 46 * k, 9 * k, "#ffffff", 'opacity="0.45"');
};
const plate = (x, y, rr, food = "") => shadow(x + 8, y + 14, rr, rr * 0.92, 0.45, 12) + c(x, y, rr, rad([[0, "#ffffff"], [0.85, "#f1ece4"], [1, "#d8d0c4"]], 0.42, 0.38, 0.65)) + c(x, y, rr * 0.72, rad([[0, "#f7f3ec"], [1, "#e6dfd3"]], 0.45, 0.4, 0.6)) + food;
const ember = {
  table: () => {
    let g = r(0, 0, 1600, 1000, rad([[0, "#6b3424"], [0.45, "#3a1d17"], [1, "#160a08"]], 0.35, 0.5, 0.75));
    for (let i = 0; i < 18; i++) g += c(between(800, 1600), between(80, 460), between(14, 46), ["#ffb862", "#ff8a4a", "#ffd9a0"][i % 3], `opacity="${between(0.12, 0.35).toFixed(2)}" ${blur(between(4, 12).toFixed(0))}`);
    g += r(0, 520, 1600, 190, "#000", 0, 'opacity="0.25"');
    for (let i = 0; i < 9; i++) g += r(i * 190 + 40, 556, 150, 128, lin([[0, "#3e2019"], [1, "#2a140f"]]), 6) + r(i * 190 + 40, 556, 150, 3, "#8a4a32", 0, 'opacity="0.5"');
    g += r(-10, 700, 1620, 320, lin([[0, "#f7f1e6"], [1, "#c9bfae"]])) + r(-10, 700, 1620, 26, lin([[0, "#ffffff"], [1, "#ddd5c7"]]));
    g += e(560, 760, 520, 120, "#ffd9a0", `opacity="0.35" ${blur(30)}`);
    g += plate(820, 790, 230, e(820, 776, 96, 54, rad([[0, "#c8643c"], [1, "#7a2e18"]])) + e(870, 760, 40, 20, "#5f7a3c") + e(780, 760, 26, 12, "#e9b949"));
    g += shadow(563, 744, 34, 8, 0.5, 5) + r(540, 470, 46, 274, lin([[0, "#fff8e8"], [0.6, "#efe2c6"], [1, "#c9b48c"]], 0, 0, 1, 0), 8) + flame(563, 466);
    g += wine(1090, 470) + wine(1230, 490, 0.92);
    g += shadow(355, 712, 70, 12, 0.5, 8);
    g += r(300, 380, 110, 330, lin([[0, "#2c4e3c"], [0.35, "#1a3326"], [1, "#0a1a12"]], 0, 0, 1, 0), 22) + r(330, 290, 50, 110, lin([[0, "#2c4e3c"], [1, "#0a1a12"]], 0, 0, 1, 0), 8);
    g += r(318, 500, 74, 116, lin([[0, "#f5ecdc"], [1, "#cfc2a8"]], 0, 0, 1, 0), 4) + r(332, 530, 46, 8, "#7a1f2b") + r(310, 400, 10, 290, "#ffffff", 5, 'opacity="0.28"');
    return g + vignette(1600, 1000, 0.4);
  },
  plates: () => {
    let g = r(0, 0, 1600, 1000, lin([[0, "#6a3324"], [1, "#3e1b12"]], 0, 0, 1, 1));
    for (let i = 0; i < 160; i++) g += s(`M${between(-100, 1600)} ${between(0, 1000)}h${between(100, 500)}`, i % 3 ? "#2c120b" : "#8a4a32", between(1, 3), `opacity="${between(0.15, 0.4).toFixed(2)}"`);
    for (let i = 0; i < 8; i++) g += r(0, i * 130, 1600, 4, "#1d0b06", 0, 'opacity="0.6"');
    g += e(760, 360, 700, 380, "#ffcf8a", `opacity="0.18" ${blur(60)}`);
    g += plate(420, 400, 220, c(380, 380, 72, rad([[0, "#d07446"], [1, "#7e3118"]], 0.4, 0.35, 0.7)) + c(462, 432, 44, rad([[0, "#8aa64e"], [1, "#4a6424"]])) + c(436, 344, 24, rad([[0, "#ffe38a"], [1, "#d49a20"]])) + s("M300 470c40 30 120 34 180 4", "#7a2e18", 8, 'opacity="0.7"'));
    g += plate(1080, 540, 250, e(1080, 540, 124, 84, rad([[0, "#f2dfb4"], [1, "#c8a66a"]])) + c(1040, 520, 30, rad([[0, "#e05a34"], [1, "#8a2a12"]])) + c(1124, 562, 24, rad([[0, "#e05a34"], [1, "#8a2a12"]])) + [0, 1, 2, 3].map((i) => e(1060 + i * 24, 492 + (i % 2) * 70, 14, 6, "#5f8a3c", `transform="rotate(${i * 40} ${1060 + i * 24} ${492 + (i % 2) * 70})"`)).join(""));
    g += plate(640, 820, 130, c(640, 820, 60, rad([[0, "#5a2a1e"], [1, "#2a0f0a"]])) + c(620, 800, 14, PAPER));
    const metal = lin([[0, "#f2f2f0"], [0.5, "#a8a8a4"], [1, "#e4e4e0"]], 0, 0, 1, 0);
    g += shadow(170, 420, 16, 190, 0.4, 6) + r(150, 220, 22, 380, metal, 10) + shadow(229, 420, 14, 180, 0.4, 6) + r(210, 230, 18, 360, metal, 9) + shadow(1400, 550, 16, 210, 0.4, 6) + r(1380, 330, 22, 420, metal, 10);
    g += shadow(1330, 226, 96, 96, 0.4, 10) + c(1320, 210, 90, rad([[0, "#b02a42"], [1, "#4a0a16"]], 0.4, 0.4, 0.6)) + c(1320, 210, 90, "none", 'stroke="#ffffff" stroke-width="8" opacity="0.4"') + p("M1260 170a80 80 0 0 1 60-50", "none", 'stroke="#ffffff" stroke-width="6" opacity="0.6"');
    g += shadow(830, 226, 122, 66, 0.45, 10) + e(820, 210, 120, 70, rad([[0, "#e0a564"], [1, "#9a5e26"]], 0.4, 0.35, 0.7)) + s("M740 200q80-40 160 0", "#7a4a1c", 7, 'opacity="0.7"') + s("M760 236q60-24 120 0", "#7a4a1c", 6, 'opacity="0.5"');
    return g + vignette(1600, 1000, 0.42);
  },
  window: () => {
    let g = r(0, 0, 1600, 1000, "#1b0f12");
    for (let y = 0; y < 1000; y += 56) for (let x = (y / 56) % 2 ? -56 : 0; x < 1600; x += 112) {
      const v = between(0, 1);
      g += r(x + 4, y + 4, 104, 48, v > 0.66 ? "#3a2026" : v > 0.33 ? "#30191e" : "#2a1519", 3);
    }
    g += e(800, 620, 620, 420, "#ffb85a", `opacity="0.3" ${blur(50)}`);
    g += p("M420 960V420c0-210 760-210 760 0v540z", "#2a1a14") + p("M450 960V430c0-180 700-180 700 0v530z", rad([[0, "#ffe2a0"], [0.6, "#f4b860"], [1, "#b8742e"]], 0.5, 0.75, 0.75));
    g += glow(620, 520, 120, "#fff3cc", 0.6) + glow(980, 540, 120, "#fff3cc", 0.6);
    g += r(450, 760, 700, 200, lin([[0, "#c98c3c"], [1, "#7a4a1c"]]));
    for (const x of [540, 860]) g += r(x, 640, 220, 24, "#3a1e14") + r(x + 20, 664, 14, 170, "#3a1e14") + r(x + 186, 664, 14, 170, "#3a1e14") + c(x + 110, 628, 10, "#fff4c4") + glow(x + 110, 620, 50, "#ffd27a", 0.7);
    g += c(640, 560, 58, "#2a1610") + r(598, 600, 84, 60, "#2a1610", 26) + c(960, 570, 54, "#2a1610") + r(920, 604, 80, 56, "#2a1610", 26);
    g += r(790, 430, 20, 530, "#1b0f12") + r(450, 590, 700, 16, "#1b0f12");
    g += p("M300 960h1000l220 60H80z", "#ffb85a", `opacity="0.25" ${blur(20)}`);
    g += s("M80 120q360 140 720 0t720 0", "#5a3a30", 3);
    for (let i = 0; i < 13; i++) {
      const x = 80 + i * 120, y = 120 + Math.sin((i / 6) * Math.PI) * 70 + 18;
      g += glow(x, y, 46, "#ffd27a", 0.55) + c(x, y, 9, "#fff6d6");
    }
    for (let i = 0; i < 9; i++) g += p(`M${360 + i * 98} 230h98l-10 74h-78z`, lin([[0, i % 2 ? "#f4efe4" : "#ef5f34"], [1, i % 2 ? "#bdb5a6" : "#9a2e12"]]));
    g += r(352, 226, 900, 10, "#120a0c");
    return g + vignette(1600, 1000, 0.45);
  },
};

/* ---------- the house on the hill: Haven ---------- */
const tree = (x, y, k, light = "#5c7d50", dark = "#22351f") => {
  const leaf = rad([[0, light], [1, dark]], 0.35, 0.3, 0.8);
  return shadow(x + 40 * k, y + 4, 110 * k, 16 * k, 0.35, 10) + r(x - 7 * k, y - 70 * k, 14 * k, 76 * k, "#3a2c20") + c(x - 54 * k, y - 80 * k, 58 * k, leaf) + c(x + 54 * k, y - 86 * k, 62 * k, leaf) + c(x, y - 130 * k, 74 * k, leaf) + c(x - 20 * k, y - 160 * k, 40 * k, leaf);
};
const hills = (time = "day") => {
  const dusk = time === "dusk";
  let g = r(0, 0, 1600, 1000, lin(dusk ? [[0, "#5c6f8c"], [0.6, "#e7b38c"], [1, "#f6d7ae"]] : [[0, "#a9c4d6"], [0.7, "#e2ebe6"], [1, "#f1f2ea"]]));
  g += glow(1260, 260, 360, dusk ? "#ffcf8a" : "#ffffff", 0.55) + c(1260, 260, 70, dusk ? "#ffe0a8" : "#fbfbf6");
  g += p("M-20 600c300-160 520-200 840-120s560 40 800-60v600H-20z", lin([[0, dusk ? "#8e8aa0" : "#b7c7bc"], [1, dusk ? "#7a8a86" : "#a3b6a4"]]));
  g += p("M-20 720c260-110 600-140 900-80s500 20 740-40v420H-20z", lin([[0, dusk ? "#6e7d64" : "#8fab88"], [1, "#6f8c66"]]));
  g += p("M-20 860c400-80 900-90 1640-30v200H-20z", lin([[0, "#58744c"], [1, "#2f4728"]]));
  for (let i = 0; i < 30; i++) g += e(between(0, 1600), between(640, 760), between(10, 24), between(8, 16), "#4a6440", `opacity="${between(0.4, 0.8).toFixed(2)}"`);
  return g;
};
const house = (lit) => {
  let g = shadow(800, 712, 330, 20, 0.45, 12);
  g += r(520, 470, 560, 240, lin([[0, "#fbf8f1"], [1, "#d9d1c2"]], 0, 0, 1, 0)) + r(760, 360, 460, 150, lin([[0, "#f2ede3"], [1, "#cdc4b3"]], 0, 0, 1, 0));
  g += r(760, 510, 460, 24, "#000", 0, `opacity="0.25" ${blur(6)}`);
  g += r(500, 456, 600, 22, "#262522") + r(740, 346, 500, 20, "#262522");
  const win = lit ? lin([[0, "#ffe2a0"], [1, "#f2a94e"]]) : lin([[0, "#c9dde6"], [0.5, "#86a9b8"], [1, "#4d6e7c"]]);
  for (let i = 0; i < 5; i++) g += r(550 + i * 100, 512, 80, 170, win, 2) + p(`M${550 + i * 100} 512h30l-30 60z`, "#ffffff", 'opacity="0.25"');
  for (let i = 0; i < 4; i++) g += r(790 + i * 100, 390, 80, 98, win, 2);
  if (lit) g += glow(800, 560, 420, "#ffc46b", 0.35);
  g += r(520, 700, 560, 14, "#bdb3a0");
  g += r(560, 720, 300, 60, lin([[0, "#7fd0dc"], [1, "#2f8fa3"]]), 6) + r(560, 720, 300, 6, "#d8f4f7");
  return g;
};
const haven = {
  hill: () => hills("dusk") + house(true) + p("M700 780c-40 70-160 130-300 180h170c120-60 190-120 210-180z", lin([[0, "#d9cfb8"], [1, "#a8987a"]])) + tree(380, 760, 1.25) + tree(1250, 770, 1) + tree(1400, 800, 0.8, "#6d8a5a") + vignette(1600, 1000, 0.3),
  room: () => {
    let g = r(0, 0, 1600, 1000, lin([[0, "#efe9de"], [1, "#d3c8b6"]], 0, 0, 1, 0));
    g += fit(560, 90, 900, 560, hills("day") + tree(500, 900, 1.6));
    const fr = lin([[0, "#d9cfbd"], [1, "#a99c86"]]);
    g += r(550, 80, 920, 18, fr) + r(550, 640, 920, 26, fr) + r(550, 80, 18, 586, fr) + r(1452, 80, 18, 586, fr) + r(1000, 80, 16, 586, fr);
    g += p("M568 666L1452 666 1300 1000H200z", "#fffbef", `opacity="0.4" ${blur(24)}`);
    g += r(0, 760, 1600, 240, lin([[0, "#cbb99d"], [1, "#9a8668"]]));
    g += shadow(760, 930, 560, 50, 0.3, 20) + e(760, 900, 520, 70, rad([[0, "#c9b896"], [1, "#a08a66"]]));
    g += shadow(640, 850, 440, 26, 0.5, 16);
    const fabric = lin([[0, "#7d9a76"], [1, "#4a6344"]]);
    g += r(240, 520, 760, 150, fabric, 50) + r(240, 600, 760, 220, lin([[0, "#6f8c68"], [1, "#3f573a"]]), 50) + r(200, 600, 110, 230, fabric, 40) + r(930, 600, 110, 230, fabric, 40);
    g += r(330, 556, 160, 124, rad([[0, "#ff7a4a"], [1, "#b33a18"]], 0.4, 0.35, 0.7), 34) + r(740, 556, 160, 124, rad([[0, "#ffffff"], [1, "#d8d1c4"]], 0.4, 0.35, 0.7), 34);
    g += r(260, 820, 18, 70, "#2c241b") + r(960, 820, 18, 70, "#2c241b");
    g += glow(135, 360, 240, "#ffd590", 0.45) + r(131, 400, 8, 470, "#1f1c18") + p("M70 400h130l-26-110h-78z", lin([[0, "#fff1cf"], [1, "#e7c587"]])) + e(135, 880, 60, 10, "#1f1c18");
    g += shadow(1250, 935, 80, 10, 0.4, 8) + r(1180, 780, 130, 150, lin([[0, "#c08a5e"], [1, "#7e5434"]], 0, 0, 1, 0), 16);
    for (let i = 0; i < 9; i++) {
      const a = -70 + i * 17;
      g += e(1245, 700, 26, 120, lin([[0, "#7fa070"], [1, "#2f4a2c"]]), `transform="rotate(${a} 1245 780)"`);
    }
    return g + vignette(1600, 1000, 0.28);
  },
  plan: () => {
    let g = r(0, 0, 1600, 1000, rad([[0, "#f2eee5"], [1, "#d6d0c3"]], 0.5, 0.45, 0.8));
    g += r(296, 170, 1040, 700, "#000", 0, `opacity="0.25" ${blur(18)}`) + r(280, 150, 1040, 700, "#faf8f2");
    g += r(300, 170, 600, 400, "#e3e9df") + r(920, 170, 380, 260, "#f1e5cd") + r(920, 450, 380, 380, "#e8dccb") + r(300, 590, 600, 240, "#f2e9dc");
    for (let i = 0; i < 30; i++) g += s(`M${300 + i * 20} 590v240`, "#d6c8b2", 2, 'opacity="0.5"');
    const wall = "#2a2925";
    g += r(280, 150, 1040, 20, wall) + r(280, 830, 1040, 20, wall) + r(280, 150, 20, 700, wall) + r(1300, 150, 20, 700, wall);
    g += r(900, 150, 20, 300, wall) + r(900, 540, 20, 310, wall) + r(920, 430, 380, 20, wall) + r(300, 570, 440, 20, wall) + r(830, 570, 70, 20, wall);
    g += r(500, 146, 160, 8, "#9cc4d3") + r(1296, 260, 8, 120, "#9cc4d3") + r(276, 300, 8, 180, "#9cc4d3");
    g += s("M740 580a90 90 0 0 1 90-90", "#8a857a", 3) + s("M910 450a90 90 0 0 1 90 90", "#8a857a", 3);
    g += shadow(530, 312, 150, 60, 0.25, 8) + r(380, 240, 300, 120, lin([[0, "#9db495"], [1, "#6f8c66"]]), 26) + r(400, 400, 160, 90, "#cbbfa8", 12) + c(780, 300, 50, rad([[0, "#ddd2bd"], [1, "#b3a68d"]]));
    g += r(980, 230, 260, 60, "#cbbfa8", 8) + r(1010, 330, 200, 60, "#cbbfa8", 8) + c(1040, 260, 14, "#9e9688") + c(1100, 260, 14, "#9e9688");
    g += shadow(1110, 630, 120, 100, 0.2, 10) + r(990, 520, 240, 200, "#d2bfa2", 14) + r(990, 520, 240, 54, "#fbf8f2", 14);
    g += r(360, 650, 180, 120, "#cbbfa8", 10) + c(720, 700, 70, "#cbbfa8");
    g += t(330, 540, "Living", 28, "#5d6b57", 600) + t(950, 410, "Kitchen", 28, "#7a6544", 600) + t(950, 800, "Bedroom", 28, "#6b5a45", 600) + t(330, 810, "Dining", 28, "#6b5a45", 600);
    g += s("M280 110h1040M280 96v28M1320 96v28", "#8a857a", 3) + t(800, 96, "14.2 m", 24, "#6a675f", 500, "middle");
    return g;
  },
};

/* ---------- the fitness studio: Pace ---------- */
const bikes = () => {
  let g = r(0, 0, 1600, 1000, lin([[0, "#0c0c0b"], [1, "#1f1d1a"]]));
  for (let i = 0; i < 4; i++) g += p(`M${180 + i * 400} 90L${40 + i * 400} 900h340z`, "#ffb35a", `opacity="0.12" ${blur(20)}`) + glow(240 + i * 400, 90, 140, "#ffb35a", 0.6) + e(240 + i * 400, 86, 60, 14, "#ffcf8a");
  g += r(0, 780, 1600, 220, lin([[0, "#2a2724"], [1, "#100f0e"]]));
  const bike = (x, k, col) => {
    const frame = lin([[0, col], [1, "#000"]], 0, 0, 1, 1);
    return `<g transform="translate(${x} 790) scale(${k})">` + shadow(80, 4, 260, 18, 0.6, 10) +
      c(220, -110, 100, rad([[0, "#9a9a96"], [0.7, "#4a4a46"], [1, "#2a2a28"]])) + c(220, -110, 26, "#111") +
      s("M-60 0h340M-40 0l40 -40M260 0l-40 -40", "#3a3a36", 18) +
      s("M0 -40L60 -320M60 -320L220 -110M0 -40L220 -110M150 -330L220 -110", frame, 20) +
      s("M60 -320l-20 -60", "#888", 12) + p("M-20 -398h120c10 0 10 22-4 26l-90 10c-20 2-30-30-26-36z", "#1a1a1a") +
      s("M150 -330l40 -60h70", frame, 16) + s("M260 -390l20 -10", "#1a1a1a", 22) + `</g>`;
  };
  g += bike(160, 1.15, SIGNAL) + bike(640, 1, "#d8d5cd") + bike(1060, 0.9, SIGNAL);
  return g + vignette(1600, 1000, 0.5);
};
const pace = {
  track: () => {
    let g = r(0, 0, 1600, 340, lin([[0, "#0a0a0f"], [1, "#22232c"]]));
    for (let i = 0; i < 5; i++) g += p(`M${180 + i * 320} 100L${-40 + i * 320} 700h440z`, "#fff3d6", `opacity="0.08" ${blur(24)}`) + glow(180 + i * 320, 80, 120, "#fff3d6", 0.6) + r(120 + i * 320, 64, 120, 36, "#fffbea", 6) + r(176 + i * 320, 100, 8, 200, "#1a1a1e");
    g += r(0, 240, 1600, 100, "#14151b") + [...Array(60)].map(() => c(between(0, 1600), between(250, 330), between(6, 12), ["#3a3c4a", "#2a2c38", "#4a3c3a"][Math.floor(between(0, 3))], 'opacity="0.8"')).join("");
    g += r(0, 330, 1600, 670, lin([[0, "#d0583a"], [1, "#8e2c16"]]));
    for (let i = 0; i < 200; i++) g += c(between(0, 1600), between(340, 1000), between(1, 3), "#000", 'opacity="0.15"');
    for (let i = 0; i < 6; i++) g += s(`M-100 ${980 - i * 100}C400 ${960 - i * 120} 700 ${440 - i * 20} 1700 ${420 - i * 14}`, "#f8f1e6", 5 + (5 - i), 'opacity="0.9"');
    g += s("M1180 350L1060 1000", "#f8f1e6", 18, 'stroke-dasharray="44 44"');
    g += shadow(1376, 860, 170, 26, 0.5, 14) + c(1360, 700, 160, lin([[0, "#f6f4ef"], [1, "#9a9690"]])) + c(1360, 700, 136, rad([[0, "#22221f"], [1, "#050505"]], 0.4, 0.35, 0.7));
    g += s("M1360 700V600M1360 700l64 40", "#f6f4ef", 12) + r(1338, 512, 44, 36, lin([[0, "#f6f4ef"], [1, "#9a9690"]]), 6) + p("M1260 640a120 120 0 0 1 60-70", "none", 'stroke="#ffffff" stroke-width="8" opacity="0.35"');
    return g + vignette(1600, 1000, 0.35);
  },
  weights: () => {
    let g = r(0, 0, 1600, 1000, lin([[0, "#0e0e0d"], [1, "#1c1b19"]]));
    g += p("M800 0L380 760h840z", "#fff1d6", `opacity="0.1" ${blur(30)}`) + glow(800, 20, 240, "#fff1d6", 0.5);
    g += r(0, 760, 1600, 240, lin([[0, "#2c2a27"], [1, "#0f0e0d"]]));
    const steel = lin([[0, "#8a8984"], [0.5, "#3a3936"], [1, "#6a6964"]]);
    g += r(160, 600, 1280, 24, steel, 6) + r(200, 624, 24, 136, steel) + r(1376, 624, 24, 136, steel);
    const bell = (x, col, k = 1) => {
      const y = 520 - (1 - k) * 60;
      return shadow(x, 600, 70 * k, 8, 0.5, 6) + s(`M${x - 46 * k} ${y - 58 * k}c0-90 92-90 92 0`, col, 20 * k) + c(x, y, 80 * k, rad([[0, "#ffffff", 0.0], [1, "#000", 0]])) + c(x, y, 80 * k, rad([[0, col], [1, "#000"]], 0.35, 0.3, 0.85)) + e(x - 26 * k, y - 30 * k, 22 * k, 12 * k, "#ffffff", `opacity="0.35" ${blur(4)}`) + r(x - 40 * k, y + 70 * k, 80 * k, 12, "#111", 6);
    };
    g += bell(340, SIGNAL) + bell(600, "#d8d5cd", 0.85) + bell(840, "#6a6964", 0.75) + bell(1060, SIGNAL, 0.7) + bell(1260, "#d8d5cd", 0.62);
    g += r(300, 840, 600, 60, lin([[0, "#4a5a62"], [1, "#22292d"]]), 30) + shadow(1150, 900, 220, 14, 0.5, 8) + r(980, 836, 360, 26, steel, 13) + r(960, 806, 50, 86, rad([[0, "#3a3a38"], [1, "#0a0a0a"]]), 12) + r(1310, 806, 50, 86, rad([[0, "#3a3a38"], [1, "#0a0a0a"]]), 12);
    g += r(0, 900, 1600, 100, "#000", 0, 'opacity="0.3"');
    return g + vignette(1600, 1000, 0.5);
  },
};

/* ---------- the pottery: Kiln & Co ---------- */
const vessel = (x, base, h, w, glaze) => {
  const y = base - h, b = w / 2, n = w * 0.18;
  const d = `M${x - n} ${y}C${x - n} ${y + h * 0.25} ${x - b} ${y + h * 0.35} ${x - b} ${y + h * 0.65}C${x - b} ${y + h * 0.9} ${x - b * 0.6} ${base} ${x - b * 0.5} ${base}H${x + b * 0.5}C${x + b * 0.6} ${base} ${x + b} ${y + h * 0.9} ${x + b} ${y + h * 0.65}C${x + b} ${y + h * 0.35} ${x + n} ${y + h * 0.25} ${x + n} ${y}Z`;
  return p(d, rad([[0, glaze], [0.55, glaze], [1, "#000"]], 0.32, 0.45, 0.85)) + p(d, lin([[0, "#ffffff", 0], [0.7, "#000", 0], [1, "#000", 0.35]], 0, 0, 1, 0)) + e(x - b * 0.42, y + h * 0.55, b * 0.12, h * 0.18, "#ffffff", `opacity="0.4" ${blur(5)}`);
};
const pot = (x, base, h, w, glaze) => shadow(x + 18, base, w * 0.55, 10, 0.45, 8) + vessel(x, base, h, w, glaze) + e(x, base - h, w * 0.18, 8, "#000000", 'opacity="0.35"');
const shelf = (y) => r(120, y + 14, 1360, 30, "#000", 0, `opacity="0.35" ${blur(10)}`) + r(120, y, 1360, 34, lin([[0, "#a7744f"], [1, "#6f4830"]])) + r(120, y, 1360, 4, "#c99a72");
const kiln = {
  shelf: () => {
    let g = r(0, 0, 1600, 1000, lin([[0, "#f6efe3"], [1, "#d9cbb4"]], 0, 0, 1, 0));
    for (let i = 0; i < 400; i++) g += c(between(0, 1600), between(0, 1000), between(1, 3), "#b8a68a", 'opacity="0.18"');
    g += p("M0 0h500L1100 1000H0z", "#fffaf0", `opacity="0.3" ${blur(30)}`);
    g += shelf(470) + shelf(870);
    g += pot(300, 470, 260, 190, "#c46a42") + pot(560, 470, 180, 150, "#4a7a76") + pot(800, 470, 300, 160, "#f6efe3") + pot(1060, 470, 210, 210, "#3a332c") + pot(1300, 470, 160, 140, "#d9a35f");
    g += shadow(400, 870, 170, 12, 0.45, 8) + e(380, 850, 170, 46, rad([[0, "#5a8a86"], [1, "#22403e"]])) + e(380, 820, 160, 26, "#1f3b39");
    g += pot(720, 870, 240, 200, "#c46a42") + pot(1020, 870, 170, 130, "#f6efe3") + pot(1260, 870, 280, 170, "#4a7a76");
    for (let i = 0; i < 26; i++) g += c(760 + between(-50, 50), between(220, 440), between(2, 5), "#6a5a46", 'opacity="0.6"');
    for (let i = 0; i < 5; i++) g += p(`M${1210 + i * 24} 620c0 30 6 60 0 90`, "none", `stroke="#2f5552" stroke-width="10" stroke-linecap="round" opacity="0.6"`);
    return g + vignette(1600, 1000, 0.3);
  },
  wheel: () => {
    let g = r(0, 0, 1600, 1000, lin([[0, "#efe3d2"], [1, "#cbb9a2"]], 0, 0, 1, 0));
    g += shelf(260) + [200, 420, 640, 1180, 1340].map((x, i) => pot(x, 260, 120 + (i % 2) * 40, 90 + (i % 3) * 20, ["#c46a42", "#4a7a76", "#f6efe3", "#3a332c", "#d9a35f"][i])).join("");
    g += r(0, 0, 1600, 320, "#efe3d2", 0, `opacity="0.4" ${blur(8)}`);
    g += r(0, 700, 1600, 300, lin([[0, "#cdb79c"], [1, "#9a8466"]]));
    g += shadow(800, 860, 560, 60, 0.4, 20) + e(800, 760, 520, 120, lin([[0, "#c9bba8"], [1, "#857565"]])) + e(800, 740, 470, 96, lin([[0, "#9f9282"], [1, "#5e554c"]])) + e(800, 720, 330, 60, rad([[0, "#a29a90"], [1, "#4a443e"]], 0.4, 0.3, 0.7));
    const clay = rad([[0, "#e2875c"], [0.6, "#b5603c"], [1, "#6e3018"]], 0.35, 0.3, 0.9);
    g += p("M520 470c30 150 130 240 280 240s250-90 280-240z", clay) + e(800, 470, 280, 54, lin([[0, "#c8724a"], [1, "#8f4528"]])) + e(800, 480, 238, 38, rad([[0, "#5a2814"], [1, "#8f4528"]]));
    for (let i = 0; i < 5; i++) g += s(`M${548 + i * 26} ${530 + i * 36}q${252 - i * 26} 40 ${504 - i * 52} 0`, "#7e3a1e", 3, 'opacity="0.5"');
    g += e(640, 560, 26, 70, "#ffffff", `opacity="0.35" ${blur(8)}`);
    for (let i = 0; i < 14; i++) g += c(between(500, 1100), between(620, 740), between(3, 8), "#9e5132", 'opacity="0.7"');
    g += shadow(1250, 680, 110, 16, 0.35, 8) + e(1240, 650, 110, 40, rad([[0, "#f6d27a"], [1, "#b88a2a"]])) + r(300, 600, 160, 18, "#7a4a2c", 9, 'transform="rotate(-20 380 610)"');
    return g + vignette(1600, 1000, 0.32);
  },
  box: () => {
    let g = r(0, 0, 1600, 1000, lin([[0, "#efe7da"], [1, "#cfc3b0"]]));
    g += shadow(820, 960, 420, 30, 0.45, 18);
    g += p("M420 480h760l-60 470H480z", lin([[0, "#d2a878"], [1, "#9a7046"]])) + p("M420 480l-140-150 300 30 40 120z", lin([[0, "#c49a6c"], [1, "#8a6038"]])) + p("M1180 480l140-150-300 30-40 120z", lin([[0, "#b3895c"], [1, "#7a5230"]]));
    g += p("M420 480h760l-8 60H428z", "#000", 'opacity="0.18"');
    g += p("M520 480c80-120 180-60 280-150 100 90 200 30 280 150z", lin([[0, "#ffffff"], [1, "#e6dccb"]])) + p("M580 480c60-80 140-40 220-110 80 70 160 30 220 110z", "#f1e7d6") + s("M640 470c40-40 80-50 120-90M860 470c-30-30-60-60-80-90", "#d8ccb6", 3);
    g += shadow(800, 500, 120, 14, 0.4, 6) + p("M690 300h220l-20 200H710z", lin([[0, "#3a6764"], [0.4, "#5a8e8a"], [1, "#22403e"]], 0, 0, 1, 0)) + e(800, 300, 110, 22, "#1f3b39") + e(800, 296, 104, 16, "#2f5552") + s("M910 340c80 0 80 110 0 110", "#3a6764", 22) + r(720, 310, 16, 170, "#ffffff", 8, `opacity="0.3" ${blur(3)}`);
    g += r(620, 640, 360, 170, "#f6f1e7", 6) + t(800, 715, "Kiln &amp; Co", 44, "#2a2622", 600, "middle") + t(800, 770, "Handle with care", 26, "#6b5a45", 500, "middle") + s("M440 600h720", "#c9a46b", 26, 'opacity="0.7"');
    return g + vignette(1600, 1000, 0.3);
  },
};

/* ---------- the coast tours: Longshore ---------- */
const route = {
  map: () => {
    let g = r(0, 0, 1600, 1000, lin([[0, "#2f7c86"], [1, "#16525c"]], 0, 0, 1, 1));
    const land = "M-20 -20h900c-60 120 20 220-80 330-90 100-60 230-180 300-120 70-170 210-300 300-110 80-220 60-360 110z";
    g += p(land, "#8fd0d4", `opacity="0.5" ${blur(26)}`) + p(land, "#4fa3aa", `opacity="0.6" ${blur(10)}`);
    g += p(land, lin([[0, "#efe5cc"], [1, "#d3c39e"]]));
    for (let i = 0; i < 220; i++) g += c(between(0, 760), between(0, 520), between(1, 3), "#b8a77f", 'opacity="0.35"');
    g += p("M-20 -20h500c-40 100 40 180-40 280s-180 160-460 220z", lin([[0, "#c5d4a6"], [1, "#9cb07a"]]));
    for (const d of ["M1200 640c80-50 200-40 240 30s-20 150-120 150-200-120-120-180z", "M1000 220c50-30 120-20 130 30s-40 70-90 60-80-60-40-90z"]) g += p(d, "#8fd0d4", `opacity="0.5" ${blur(16)}`) + p(d, lin([[0, "#efe5cc"], [1, "#cdbd96"]]));
    for (let i = 0; i < 8; i++) g += s(`M-40 ${100 + i * 120}q200 -20 400 0t400 0 400 0 400 0`, "#5fa9b0", 2, 'opacity="0.35"');
    g += s("M560 260C760 300 900 260 1060 250S1300 420 1330 620 1060 860 760 900", "#000", 10, `stroke-dasharray="2 22" opacity="0.25" ${blur(3)}`) + s("M560 260C760 300 900 260 1060 250S1300 420 1330 620 1060 860 760 900", SIGNAL, 8, 'stroke-dasharray="2 22"');
    for (const [x, y] of [[560, 260], [1060, 250], [1330, 650], [760, 900]]) g += shadow(x + 4, y + 8, 24, 10, 0.4, 4) + c(x, y, 22, "#ffffff") + c(x, y, 11, SIGNAL);
    g += boat(1180, 470, 0.45) + boat(900, 760, 0.38);
    g += c(1460, 140, 60, "#ffffff", 'opacity="0.12"') + c(1460, 140, 60, "none", 'stroke="#ffffff" stroke-width="3"') + p("M1460 90l14 50-14 50-14-50z", "#ffffff") + p("M1460 90l14 50h-14z", SIGNAL) + t(1460, 70, "N", 26, "#ffffff", 700, "middle");
    return g + vignette(1600, 1000, 0.3);
  },
  cliff: () => {
    let g = horizon("noon", 620, 300, 70);
    const cliff = "M820 1000V460c80-40 160-30 220-60 80-40 180-20 260 30 100 60 200 40 320 30v600z";
    g += p(cliff, lin([[0, "#d8b47a"], [0.5, "#a8834f"], [1, "#5e4528"]], 0, 0, 1, 0));
    for (let i = 0; i < 14; i++) g += s(`M820 ${520 + i * 34}c${between(200, 400)} ${between(-10, 20)} ${between(500, 700)} ${between(-20, 20)} 800 ${between(-10, 10)}`, "#5e4528", between(2, 5), `opacity="${between(0.2, 0.45).toFixed(2)}"`);
    g += p("M820 470c120-50 260-60 400-40s260 20 380 0v40c-120 30-260 20-380 0s-280-10-400 40z", lin([[0, "#8aa65c"], [1, "#4f6a34"]]));
    g += p("M820 1000c20-60 0-120-40-160", "none", 'stroke="#ffffff" stroke-width="18" opacity="0.5"');
    g += p("M1240 430L1420 120 1600 140V220L1260 440z", "#fff9d8", `opacity="0.35" ${blur(12)}`);
    const tower = lin([[0, "#ffffff"], [0.6, "#e6e2d8"], [1, "#9a958c"]], 0, 0, 1, 0);
    g += shadow(1240, 440, 60, 8, 0.4, 6) + p("M1180 440l14-220h52l14 220z", tower) + r(1190, 290, 60, 30, lin([[0, "#ff6a3a"], [1, "#a32e12"]], 0, 0, 1, 0)) + r(1186, 360, 68, 30, lin([[0, "#ff6a3a"], [1, "#a32e12"]], 0, 0, 1, 0));
    g += r(1184, 186, 72, 36, "#1c1c1c") + glow(1220, 200, 70, "#fff6c8", 0.8) + p("M1176 186l44-44 44 44z", lin([[0, "#ff6a3a"], [1, "#a32e12"]], 0, 0, 1, 0));
    g += boat(520, 740, 1.1);
    return g + vignette(1600, 1000, 0.25);
  },
};

/* ---------- small tiles inside the sample websites (600 x 600) ---------- */
const T = (body) => () => body() + vignette(600, 600, 0.3);
const TILE = {
  pool: T(() => r(0, 0, 600, 600, lin([[0, "#7fd3de"], [1, "#1f8aa0"]])) + [...Array(26)].map(() => s(`M${between(-20, 560)} ${between(20, 580)}c20 -10 40 10 70 0`, "#e9fbff", between(2, 5), `opacity="${between(0.3, 0.7).toFixed(2)}"`)).join("") + r(440, 0, 18, 600, lin([[0, "#ffffff"], [1, "#b8bec4"]], 0, 0, 1, 0)) + r(500, 0, 18, 600, lin([[0, "#ffffff"], [1, "#b8bec4"]], 0, 0, 1, 0)) + [0, 1, 2, 3, 4].map((i) => r(440, 60 + i * 110, 78, 14, "#e6e8ea") + r(440, 74 + i * 110, 78, 14, "#000", 0, `opacity="0.2" ${blur(4)}`)).join("")),
  dinner: T(() => r(0, 0, 600, 600, rad([[0, "#5a2c20"], [1, "#1e0d09"]])) + plate(300, 300, 190, c(282, 290, 62, rad([[0, "#d07446"], [1, "#7e3118"]], 0.4, 0.35, 0.7)) + c(340, 332, 34, rad([[0, "#8aa64e"], [1, "#4a6424"]]))) + r(60, 150, 16, 300, lin([[0, "#f2f2f0"], [0.5, "#a8a8a4"], [1, "#e4e4e0"]], 0, 0, 1, 0), 8) + r(524, 150, 16, 300, lin([[0, "#f2f2f0"], [0.5, "#a8a8a4"], [1, "#e4e4e0"]], 0, 0, 1, 0), 8)),
  drive: T(() => r(0, 0, 600, 600, lin([[0, "#7fb4d6"], [1, "#eaf3f4"]])) + p("M0 330c160-60 300-40 600-80v350H0z", lin([[0, "#3f8ea3"], [1, "#0b4458"]])) + p("M0 600c120-120 260-200 600-240v70c-300 40-430 110-540 170z", lin([[0, "#4a4a46"], [1, "#222220"]])) + s("M60 590c120-110 240-170 520-200", "#f4efe4", 5, 'stroke-dasharray="26 22"') + shadow(320, 452, 70, 10, 0.5, 5) + r(250, 404, 130, 50, lin([[0, "#ff7a45"], [1, "#a32e12"]]), 16, 'transform="rotate(-14 310 430)"') + r(268, 404, 60, 20, "#9cc4d3", 6, 'transform="rotate(-14 310 430)"')),
  cups: T(() => r(0, 0, 600, 600, lin([[0, "#f6efe3"], [1, "#d9cbb4"]])) + r(0, 420, 600, 180, lin([[0, "#a7744f"], [1, "#6f4830"]])) + [[150, "#c46a42"], [300, "#4a7a76"], [450, "#f6efe3"]].map(([x, col]) => shadow(x + 10, 424, 70, 8, 0.45, 6) + s(`M${x + 58} 310c50 0 50 70 0 70`, col, 16) + p(`M${x - 60} 280h120l-14 140h-92z`, rad([[0, col], [1, "#000"]], 0.3, 0.4, 0.9)) + e(x, 280, 60, 10, "#000", 'opacity="0.3"')).join("")),
  brunch: T(() => r(0, 0, 600, 600, lin([[0, "#f6e2c2"], [1, "#d8b98e"]])) + plate(250, 320, 170, e(240, 320, 92, 72, "#fffbf2") + c(240, 320, 38, rad([[0, "#ffd36a"], [1, "#e88a14"]], 0.4, 0.35, 0.7))) + shadow(480, 176, 86, 86, 0.4, 8) + c(470, 160, 80, rad([[0, "#8a5636"], [1, "#4a2a16"]])) + c(470, 160, 62, rad([[0, "#c08a5e"], [1, "#6b3e26"]], 0.4, 0.4, 0.6)) + r(60, 480, 220, 30, lin([[0, "#d8a060"], [1, "#9a6028"]]), 15)),
  events: T(() => r(0, 0, 600, 600, rad([[0, "#3a1e22"], [1, "#0e0607"]], 0.5, 0.7, 0.8)) + s("M0 120q300 140 600 0", "#5a3a30", 3) + [0, 1, 2, 3, 4, 5, 6].map((i) => { const x = 40 + i * 87, y = 140 + Math.sin((i / 6) * Math.PI) * 66; return glow(x, y, 40, "#ffd27a", 0.6) + c(x, y, 9, "#fff6d6"); }).join("") + r(80, 420, 440, 26, "#3a1e14") + r(110, 446, 16, 154, "#3a1e14") + r(474, 446, 16, 154, "#3a1e14") + r(240, 340, 20, 80, lin([[0, "#fff8e8"], [1, "#c9b48c"]], 0, 0, 1, 0)) + flame(250, 338, 0.5)),
  desk: T(() => r(0, 0, 600, 600, lin([[0, "#efe9de"], [1, "#d3c8b6"]], 0, 0, 1, 0)) + glow(480, 200, 200, "#ffd590", 0.5) + r(0, 420, 600, 180, lin([[0, "#b8875a"], [1, "#7e5434"]])) + shadow(300, 430, 200, 10, 0.5, 6) + r(140, 220, 300, 190, "#1a1a1a", 12) + r(154, 234, 272, 162, lin([[0, "#a9c4d6"], [1, "#e2ebe6"]])) + p("M110 410h360l30 20H80z", lin([[0, "#9a9a96"], [1, "#4a4a46"]])) + r(472, 220, 8, 200, "#1a1a1a") + p("M430 220h90l-20-70h-50z", lin([[0, "#fff1cf"], [1, "#e7c587"]]))),
  shore: T(() => fit(0, 0, 600, 600, horizon("noon", 600, 1100, 90) + p("M-20 1000V520c180 0 300 80 400 240 60 100 80 160 60 240z", lin([[0, "#d8b47a"], [1, "#6e5230"]], 0, 0, 1, 0)))),
  garden: T(() => fit(0, 0, 600, 600, hills("day")) + r(0, 440, 600, 160, lin([[0, "#7f9e6e"], [1, "#4a6640"]])) + tree(170, 470, 1.3) + tree(430, 480, 1, "#7a9a64") + shadow(340, 532, 90, 8, 0.4, 5) + r(260, 480, 160, 18, "#7a4a2c") + r(270, 498, 12, 50, "#4a2e1a") + r(398, 498, 12, 50, "#4a2e1a")),
  oysters: T(() => r(0, 0, 600, 600, lin([[0, "#e3ded2"], [1, "#b8b2a4"]])) + shadow(310, 316, 236, 236, 0.4, 14) + c(300, 300, 230, rad([[0, "#f1f6f6"], [1, "#9aa4a6"]])) + [...Array(110)].map(() => c(between(90, 510), between(90, 510), between(2, 5), "#ffffff", 'opacity="0.6"')).join("") + [0, 1, 2, 3, 4, 5].map((i) => { const a = (i / 6) * Math.PI * 2, x = 300 + Math.cos(a) * 130, y = 300 + Math.sin(a) * 130; return e(x, y, 68, 46, rad([[0, "#f6f1e6"], [0.6, "#c9c0ae"], [1, "#6a6458"]]), `transform="rotate(${(a * 180) / Math.PI} ${x} ${y})"`) + e(x, y, 36, 22, rad([[0, "#efe7d8"], [1, "#b9ae98"]]), `transform="rotate(${(a * 180) / Math.PI} ${x} ${y})"`); }).join("") + c(300, 300, 46, rad([[0, "#fff28a"], [1, "#d8b420"]], 0.4, 0.35, 0.7))),
  sunbed: T(() => r(0, 0, 600, 600, lin([[0, "#f1e3cc"], [1, "#d2bd98"]])) + shadow(300, 540, 240, 20, 0.45, 12) + p("M60 380h360l70-110h40l-70 140H60z", lin([[0, "#ffffff"], [1, "#d9d2c5"]])) + r(90, 410, 14, 120, "#6d5a42") + r(400, 410, 14, 120, "#6d5a42") + r(272, 60, 10, 300, "#5b4632") + p("M110 130c50-130 300-130 350 0z", lin([[0, "#ff7a45"], [1, "#b33a18"]], 0, 0, 1, 0)) + r(300, 330, 120, 40, "#3fb0c2", 20)),
  suite: T(() => fit(0, 0, 600, 600, moor.room("dawn"))),
  key: T(() => r(0, 0, 600, 600, rad([[0, "#3f7a93"], [1, "#163847"]])) + shadow(330, 330, 240, 60, 0.5, 14) + c(220, 300, 110, lin([[0, "#ffe2b8"], [0.5, "#d8a46a"], [1, "#8a5a2c"]], 0, 0, 1, 1)) + c(220, 300, 46, "#244b5e") + r(310, 280, 230, 40, lin([[0, "#ffe2b8"], [1, "#a8743c"]]), 10) + r(470, 320, 30, 60, "#b8844c") + r(410, 320, 30, 46, "#b8844c") + e(180, 250, 30, 14, "#ffffff", `opacity="0.5" ${blur(4)}`)),
  spa: T(() => r(0, 0, 600, 600, lin([[0, "#e9efe6"], [1, "#b9c6b6"]])) + shadow(300, 480, 220, 30, 0.4, 12) + e(300, 470, 220, 46, rad([[0, "#d8d0bf"], [1, "#9a917f"]])) + [[420, 150, 46, "#4e5b56"], [350, 110, 40, "#6a7a74"], [292, 72, 30, "#8a9a93"]].map(([y, rx, ry, col]) => e(300, y, rx, ry, rad([[0, col], [1, "#1f2724"]], 0.4, 0.3, 0.8)) + e(280, y - ry * 0.4, rx * 0.4, ry * 0.25, "#ffffff", `opacity="0.3" ${blur(4)}`)).join("") + r(60, 120, 200, 120, lin([[0, "#ffffff"], [1, "#d8d2c6"]]), 16) + r(60, 150, 200, 12, "#c9c1b0")),
  terrace: T(() => r(0, 0, 600, 600, lin([[0, "#9fc8de"], [1, "#f1e3cc"]])) + r(0, 430, 600, 170, lin([[0, "#d8b47a"], [1, "#a8834f"]])) + shadow(300, 470, 180, 14, 0.45, 8) + r(150, 330, 300, 22, "#4a3624") + r(180, 352, 14, 120, "#4a3624") + r(406, 352, 14, 120, "#4a3624") + r(294, 90, 10, 240, "#4a3624") + p("M120 140c40-100 320-100 360 0z", lin([[0, "#3f7a93"], [1, "#163847"]], 0, 0, 1, 0)) + wine(230, 240, 0.4) + wine(370, 240, 0.4)),
  boat: T(() => fit(0, 0, 600, 600, horizon("noon", 560, 500, 80) + boat(800, 640, 2.4))),
  wine: T(() => r(0, 0, 600, 600, rad([[0, "#9a2a3c"], [1, "#3a0a14"]], 0.6, 0.4, 0.8)) + shadow(210, 500, 70, 10, 0.5, 6) + r(150, 160, 110, 340, lin([[0, "#2c4e3c"], [0.35, "#1a3326"], [1, "#0a1a12"]], 0, 0, 1, 0), 24) + r(178, 80, 54, 100, lin([[0, "#2c4e3c"], [1, "#0a1a12"]], 0, 0, 1, 0), 10) + r(166, 300, 78, 110, lin([[0, "#f5ecdc"], [1, "#cfc2a8"]], 0, 0, 1, 0), 4) + r(160, 180, 10, 300, "#ffffff", 5, 'opacity="0.3"') + wine(410, 250, 1)),
  lap: T(() => r(0, 0, 600, 600, lin([[0, "#7fd3de"], [1, "#1f8aa0"]])) + [...Array(30)].map(() => s(`M${between(-20, 560)} ${between(20, 580)}c20 -10 40 10 70 0`, "#e9fbff", between(2, 4), `opacity="${between(0.3, 0.6).toFixed(2)}"`)).join("") + [0, 1, 2, 3, 4].map((i) => [...Array(20)].map((_, j) => c(j * 32, 50 + i * 120, 9, (j + i) % 2 ? SIGNAL : "#ffffff")).join("") + r(0, 58 + i * 120, 600, 8, "#000", 0, `opacity="0.2" ${blur(3)}`)).join("")),
  cove: T(() => fit(0, 0, 600, 600, horizon("noon", 480, 800, 70) + p("M-20 1000V300c180 0 260 160 330 300s80 280 70 400z", lin([[0, "#d8b47a"], [1, "#6e5230"]], 0, 0, 1, 0)) + p("M1620 1000V260c-200 20-280 180-350 340s-60 280-50 400z", lin([[0, "#5e4528"], [1, "#c9a46b"]], 0, 0, 1, 0)) + e(800, 960, 420, 90, lin([[0, "#f6e6c2"], [1, "#d8bf8e"]])))),
  table: T(() => r(0, 0, 600, 600, rad([[0, "#6a3324"], [1, "#2a110b"]])) + shadow(310, 316, 236, 236, 0.45, 14) + c(300, 300, 230, rad([[0, "#fbf6ec"], [1, "#d6ccbb"]])) + plate(200, 240, 70, c(200, 240, 34, rad([[0, "#d07446"], [1, "#7e3118"]]))) + plate(400, 360, 70, c(400, 360, 34, rad([[0, "#8aa64e"], [1, "#4a6424"]]))) + c(300, 300, 18, "#fff6d6") + glow(300, 300, 80, "#ffc66b", 0.5) + c(420, 200, 26, rad([[0, "#b02a42"], [1, "#4a0a16"]]))),
  bike: T(() => fit(0, 0, 600, 600, bikes())),
  vase: T(() => r(0, 0, 600, 600, lin([[0, "#4f8480"], [1, "#22403e"]])) + r(0, 470, 600, 130, lin([[0, "#2f5552"], [1, "#16302e"]])) + pot(300, 480, 380, 260, "#f6efe3") + [...Array(16)].map(() => c(between(230, 370), between(180, 440), between(3, 7), "#6a5a46", 'opacity="0.6"')).join("")),
  sofa: T(() => fit(0, 0, 600, 600, haven.room())),
  bread: T(() => r(0, 0, 600, 600, lin([[0, "#f6e2c2"], [1, "#c9a678"]])) + shadow(310, 450, 240, 40, 0.45, 14) + e(300, 330, 230, 130, rad([[0, "#e8a868"], [0.7, "#b8763c"], [1, "#6a3c18"]], 0.4, 0.35, 0.8)) + [0, 1, 2].map((i) => s(`M${160 + i * 110} 270q40 50 60 110`, "#f6d6a0", 12, 'opacity="0.8"') + s(`M${166 + i * 110} 276q40 50 60 110`, "#6a3c18", 4, 'opacity="0.6"')).join("") + [...Array(30)].map(() => c(between(120, 480), between(240, 420), 2, "#fff4dc", 'opacity="0.7"')).join("")),
};

/* ---------- devices and screens ---------- */
const BR = {
  moor: { name: "Moorings", nav: ["Rooms", "Dining", "Visit"], head: "Wake up by the water.", act: "Check dates", url: "moorings.com" },
  ember: { name: "Ember Table", nav: ["Menu", "Wine", "Visit"], head: "A table is waiting.", act: "Reserve a table", url: "embertable.com" },
  haven: { name: "Haven", nav: ["Buy", "Rent", "Tours"], head: "Come home to the view.", act: "Book a tour", url: "havenhomes.com" },
  pace: { name: "Pace", nav: ["Classes", "Plans", "Coaches"], head: "Your next class is at 6.", act: "Reserve", url: "pace.fit" },
  kiln: { name: "Kiln &amp; Co", nav: ["Shop", "Studio", "Cart"], head: "Made by hand.", act: "Shop new", url: "kilnandco.com" },
  route: { name: "Longshore", nav: ["Tours", "Dates", "Seats"], head: "Eight seats left Saturday.", act: "View tours", url: "longshore.tours" },
};
// a soft studio backdrop the device sits on
const backdrop = (col, w = 1600, h = 1000) => r(0, 0, w, h, rad([[0, col], [1, col]], 0.5, 0.4, 0.8)) + r(0, 0, w, h, rad([[0, "#ffffff", 0.22], [0.6, "#ffffff", 0], [1, "#000000", 0.28]], 0.5, 0.35, 0.85));
const chrome = (x, y, w, h, url, dark = false) =>
  r(x + 10, y + 36, w - 20, h - 20, "#000", 22, `opacity="0.45" ${blur(26)}`) +
  r(x, y, w, h, dark ? "#1c1c1a" : "#ffffff", 22) + r(x, y, w, 64, dark ? "#262624" : lin([[0, "#f7f5f1"], [1, "#e8e4dc"]]), 22) + r(x, y + 40, w, 24, dark ? "#262624" : "#e8e4dc") + r(x, y + 63, w, 1, "#000", 0, 'opacity="0.12"') +
  c(x + 36, y + 32, 9, "#e0675a") + c(x + 64, y + 32, 9, "#e8b44f") + c(x + 92, y + 32, 9, "#5fb36a") +
  r(x + w / 2 - 220, y + 14, 440, 36, dark ? "#1c1c1a" : "#ffffff", 18) + t(x + w / 2, y + 40, url, 20, dark ? "#a9a69f" : "#6a675f", 500, "middle");
const web = (b, scene, ground = "#d9d4c8") => {
  const B = BR[b];
  let g = backdrop(ground) + chrome(110, 80, 1380, 880, B.url);
  g += fit(110, 144, 1380, 816, scene, 0) + r(110, 144, 1380, 816, lin([[0, "#000", 0.35], [0.4, "#000", 0], [0.7, "#000", 0.1], [1, "#000", 0.5]]));
  g += t(170, 220, B.name, 34, "#ffffff", 700) + B.nav.map((n, i) => t(1040 + i * 140, 218, n, 24, "#ffffff", 600)).join("");
  g += t(170, 640, B.head, 84, "#ffffff", 700) + r(170, 690, 290, 74, PAPER, 37) + t(315, 737, B.act, 26, INK, 600, "middle");
  return g;
};
const phoneFrame = (x, y, w, h, inner) => {
  const k = id("ph");
  return r(x - 6, y + 40, w + 12, h, "#000", 64, `opacity="0.5" ${blur(30)}`) +
    r(x - 18, y - 18, w + 36, h + 36, lin([[0, "#5a5a58"], [0.5, "#1c1c1b"], [1, "#4a4a48"]], 0, 0, 1, 0), 66) + r(x - 12, y - 12, w + 24, h + 24, "#0b0b0b", 60) +
    r(x - 22, y + 180, 6, 70, "#3a3a38", 3) + r(x + w + 16, y + 220, 6, 110, "#3a3a38", 3) +
    `<clipPath id="${k}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="52"/></clipPath><g clip-path="url(#${k})">${inner}${p(`M${x} ${y}h${w * 0.7}L${x} ${y + h * 0.55}z`, "#ffffff", 'opacity="0.07"')}</g>` +
    r(x + w / 2 - 62, y + 14, 124, 34, "#000", 17);
};
const phone = (b, scene, rows, ground) => {
  const B = BR[b];
  const x = 560, y = 70, w = 480, h = 980;
  let inner = r(x, y, w, h, "#fbfaf7");
  inner += fit(x, y, w, 490, scene) + r(x, y, w, 120, lin([[0, "#000", 0.4], [1, "#000", 0]]));
  inner += t(x + 44, y + 40, "9:41", 22, "#ffffff", 600);
  inner += t(x + 36, y + 550, B.name, 26, "#6a675f", 600) + t(x + 36, y + 600, B.head, B.head.length > 22 ? 28 : 34, INK, 700);
  rows.forEach(([a, z], i) => (inner += r(x + 28, y + 640 + i * 92, w - 56, 78, "#efece6", 18) + t(x + 52, y + 688 + i * 92, a, 24, INK, 600) + t(x + w - 52, y + 688 + i * 92, z, 24, "#6a675f", 500, "end")));
  inner += r(x + 28, y + h - 120, w - 56, 80, SIGNAL, 40) + t(x + w / 2, y + h - 70, B.act, 26, INK, 700, "middle");
  return (ground === "none" ? "" : backdrop(ground)) + phoneFrame(x, y, w, h, inner);
};
const board = (title, kpis, bars, rows, accent = SIGNAL) => {
  let g = backdrop("#d9d4c8") + chrome(80, 60, 1440, 900, "dashboard.example");
  g += r(80, 124, 260, 836, "#f4f2ee") + t(120, 190, title, 28, INK, 700);
  ["Today", "Bookings", "Customers", "Staff", "Reports"].forEach((n, i) => (g += (i === 0 ? r(104, 226 + i * 64, 212, 50, "#e6e2da", 12) : "") + t(130, 260 + i * 64, n, 22, i === 0 ? INK : "#6a675f", 600)));
  kpis.forEach(([v, l], i) => (g += r(380 + i * 370, 160, 340, 150, "#f4f2ee", 18) + t(410 + i * 370, 240, v, 54, INK, 700) + t(410 + i * 370, 280, l, 20, "#6a675f", 500)));
  const max = Math.max(...bars.map((b) => b[1]));
  g += r(380, 340, 720, 580, "#f4f2ee", 18) + t(410, 390, "This week", 24, INK, 700);
  bars.forEach(([d, v], i) => {
    const hh = (v / max) * 380;
    g += r(420 + i * 96, 860 - hh, 60, hh, i === bars.length - 2 ? accent : "#bfbab0", 8) + t(450 + i * 96, 896, d, 18, "#6a675f", 600, "middle") + t(450 + i * 96, 846 - hh, String(v), 18, INK, 600, "middle");
  });
  g += r(1130, 340, 360, 580, "#f4f2ee", 18) + t(1160, 390, "Next up", 24, INK, 700);
  rows.forEach(([a, z], i) => (g += r(1150, 420 + i * 100, 320, 84, "#ffffff", 14) + t(1170, 458 + i * 100, a, 21, INK, 600) + t(1170, 486 + i * 100, z, 18, "#6a675f", 500)));
  return g;
};
const code = (file, lines, ground = "#e6e1d8") => {
  let g = backdrop(ground) + r(130, 116, 1340, 840, "#000", 22, `opacity="0.45" ${blur(26)}`) + r(120, 80, 1360, 860, "#161614", 22) + r(120, 80, 1360, 64, "#20201e", 22) + r(120, 120, 1360, 24, "#20201e");
  g += c(156, 112, 9, "#e0675a") + c(184, 112, 9, "#e8b44f") + c(212, 112, 9, "#5fb36a") + r(260, 92, 260, 52, "#161614", 10) + t(290, 125, file, 20, "#d8d5cd", 500, "start", MONO);
  const col = { k: "#ff7a50", s: "#a6d68f", n: "#f0c96a", p: "#e2dfd7", c: "#7d7a72", f: "#86c3e6" };
  lines.forEach((ln, i) => {
    g += t(170, 210 + i * 46, String(i + 1), 22, "#4d4b46", 500, "end", MONO);
    g += `<text x="200" y="${210 + i * 46}" font-family="${MONO}" font-size="24" xml:space="preserve">${ln.map(([k, str]) => `<tspan fill="${col[k]}">${str.replace(/</g, "&lt;").replace(/>/g, "&gt;")}</tspan>`).join("")}</text>`;
  });
  return g + r(120, 80, 1360, 860, lin([[0, "#ffffff", 0.05], [0.4, "#ffffff", 0], [1, "#000", 0]], 0, 0, 1, 1), 22);
};
const wire = (title) => {
  let g = backdrop("#e9e5dc");
  const box = (x, y, w, h) => r(x, y, w, h, "none", 10, 'stroke="#8f8b82" stroke-width="4"') + s(`M${x} ${y}L${x + w} ${y + h}M${x + w} ${y}L${x} ${y + h}`, "#c9c5bc", 3);
  g += r(214, 110, 1200, 860, "#000", 18, `opacity="0.3" ${blur(24)}`) + r(200, 80, 1200, 860, "#ffffff", 18);
  g += r(250, 130, 160, 26, "#8f8b82", 6) + [0, 1, 2].map((i) => r(980 + i * 130, 134, 100, 18, "#c9c5bc", 6)).join("");
  g += box(250, 200, 1100, 360) + r(300, 420, 520, 40, "#8f8b82", 8) + r(300, 480, 380, 26, "#c9c5bc", 8);
  g += [0, 1, 2].map((i) => box(250 + i * 377, 600, 346, 200) + r(250 + i * 377, 820, 240, 22, "#c9c5bc", 6)).join("");
  g += s("M1300 300c60 40 60 120 -20 150", SIGNAL, 5) + t(1150, 250, title, 32, SIGNAL, 600, "start", HAND, 'transform="rotate(-6 1150 250)"');
  g += s("M150 640c-30 60 10 120 80 120", SIGNAL, 5) + t(60, 610, "3 cards", 32, SIGNAL, 600, "start", HAND, 'transform="rotate(-8 60 610)"');
  return g;
};
const sketch = () => {
  let g = r(0, 0, 1600, 1000, lin([[0, "#d8c6a8"], [1, "#a88e6a"]], 0, 0, 1, 1));
  for (let i = 0; i < 120; i++) g += s(`M${between(-100, 1600)} ${between(0, 1000)}h${between(200, 600)}`, "#7a6040", between(1, 3), `opacity="${between(0.08, 0.2).toFixed(2)}"`);
  const pen = "#3a3833";
  g += `<g transform="rotate(-3 610 500)">` + r(176, 90, 900, 880, "#000", 6, `opacity="0.35" ${blur(18)}`) + r(160, 60, 900, 880, "#fbf8f1", 6) + [...Array(16)].map((_, i) => s(`M200 ${190 + i * 48}h820`, "#cfd9e6", 2)).join("") + s("M250 60v880", "#f0b4b4", 2);
  g += s("M290 220h260v360H290z", pen, 5) + s("M320 270h160M320 310h190M320 380h120", pen, 4) + s("M330 460h120v50H330z", SIGNAL, 5);
  g += s("M620 220h340v220H620z", pen, 5) + s("M620 220l340 220M960 220L620 440", pen, 3) + s("M620 480h150v100H620zM810 480h150v100H810z", pen, 5);
  g += s("M290 640h670", pen, 4) + s("M290 700h480M290 750h560", pen, 4) + t(300, 860, "Booking first, then rooms", 34, pen, 500, "start", HAND) + `</g>`;
  const note = (x, y, a, col, l1, l2) => `<g transform="rotate(${a} ${x + 150} ${y + 150})">` + r(x + 8, y + 16, 300, 300, "#000", 4, `opacity="0.3" ${blur(12)}`) + r(x, y, 300, 300, col, 4) + r(x, y, 300, 40, "#000", 0, 'opacity="0.06"') + t(x + 30, y + 110, l1, 34, INK, 600, "start", HAND) + t(x + 30, y + 160, l2, 34, INK, 600, "start", HAND) + `</g>`;
  g += note(1120, 160, 5, "#f6d06a", "Phone first", "big buttons") + note(1140, 560, -4, "#f6a98f", "Ask: who", "updates menu?");
  g += `<g transform="rotate(-24 1290 890)">` + r(1090, 896, 420, 22, "#000", 11, `opacity="0.3" ${blur(6)}`) + r(1080, 880, 420, 22, lin([[0, "#f4cf5a"], [1, "#c99a20"]]), 11) + r(1080, 880, 40, 22, "#e9a0a0", 6) + p("M1500 880l40 11-40 11z", "#e6c79a") + p("M1528 887l12 4-12 4z", "#3a3833") + `</g>`;
  return g + vignette(1600, 1000, 0.3);
};
const design = (b) => {
  const B = BR[b];
  let g = r(0, 0, 1600, 1000, lin([[0, "#232321"], [1, "#141413"]]));
  g += r(80, 80, 620, 400, "#f4f2ee", 14) + t(120, 300, "Aa", 200, INK, 700) + t(420, 180, B.name, 30, INK, 700) + t(420, 230, "Headings 64", 22, "#6a675f", 500) + t(420, 270, "Text 18", 22, "#6a675f", 500) + t(420, 310, "Buttons 16", 22, "#6a675f", 500);
  [{ moor: "#2f5d73", kiln: "#b5603c" }[b], PAPER, INK, SIGNAL, "#f2c46b"].forEach((col, i) => (g += c(150 + i * 120, 410, 44, col, col === PAPER ? 'stroke="#c9c5bc" stroke-width="3"' : "")));
  g += r(80, 520, 620, 400, "#f4f2ee", 14) + t(120, 580, "Buttons", 24, INK, 700);
  g += r(120, 620, 260, 70, SIGNAL, 35) + t(250, 664, B.act, 22, INK, 600, "middle") + r(400, 620, 260, 70, INK, 35) + t(530, 664, "Hover", 22, PAPER, 600, "middle");
  g += r(120, 720, 260, 70, "none", 35, `stroke="${INK}" stroke-width="3"`) + t(250, 764, "Secondary", 22, INK, 600, "middle") + r(400, 720, 260, 70, "#d9d4c8", 35) + t(530, 764, "Disabled", 22, "#8f8b82", 600, "middle");
  g += r(120, 820, 540, 60, "#ffffff", 12, 'stroke="#c9c5bc" stroke-width="3"') + t(144, 858, "Email address", 20, "#8f8b82", 500);
  g += r(760, 80, 760, 840, "#2c2c29", 14);
  const art = { moor: moor.room("noon"), kiln: kiln.shelf() }[b];
  g += phoneFrame(870, 150, 260, 540, fit(870, 150, 260, 540, art) + r(870, 150, 260, 540, lin([[0.5, "#000", 0], [1, "#000", 0.6]])) + t(892, 600, B.name, 26, "#fff", 700) + r(892, 624, 160, 40, PAPER, 20));
  g += phoneFrame(1200, 150, 260, 540, r(1200, 150, 260, 540, "#fbfaf7") + fit(1200, 150, 260, 160, art) + [0, 1, 2].map((i) => r(1218, 340 + i * 90, 224, 74, "#efece6", 14)).join("") + r(1218, 620, 224, 50, SIGNAL, 25));
  g += t(860, 790, "Home", 24, "#d8d5cd", 600) + t(1200, 790, "Booking", 24, "#d8d5cd", 600) + t(860, 840, "Approved", 20, "#8fc58f", 600) + t(1200, 840, "2 comments", 20, "#f2c46b", 600);
  return g;
};
const review = () => {
  let g = backdrop("#e3ded4") + chrome(90, 70, 1100, 860, "design: Haven / Home");
  g += fit(90, 134, 1100, 500, haven.hill()) + t(140, 560, "Come home to the view.", 54, "#ffffff", 700);
  g += [hills("day") + tree(800, 900, 2), haven.plan(), haven.room()].map((sc, i) => fit(130 + i * 350, 670, 320, 220, sc, 12)).join("");
  const pin = (x, y, n) => shadow(x + 3, y + 8, 26, 10, 0.4, 4) + c(x, y, 26, SIGNAL) + t(x, y + 9, n, 24, INK, 700, "middle");
  g += pin(700, 420, "1") + pin(520, 760, "2") + pin(1010, 800, "3");
  const note = (y, n, who, txt) => r(1236, y + 10, 300, 170, "#000", 16, `opacity="0.25" ${blur(14)}`) + r(1230, y, 300, 170, "#ffffff", 16) + c(1270, y + 44, 22, SIGNAL) + t(1270, y + 52, n, 22, INK, 700, "middle") + t(1306, y + 52, who, 22, INK, 700) + t(1254, y + 100, txt[0], 21, "#3d3b36", 500) + t(1254, y + 132, txt[1], 21, "#3d3b36", 500);
  g += note(120, "1", "Owner", ["Bigger photo of", "the terrace?"]) + note(320, "2", "Nexora", ["Swapped for the", "plan, see v3"]) + note(520, "3", "Owner", ["Love this.", "Approved."]);
  return g;
};
const tests = () => {
  let g = r(0, 0, 1600, 1000, rad([[0, "#2c2b28"], [1, "#0e0e0d"]], 0.5, 0.35, 0.8));
  g += shadow(500, 720, 480, 26, 0.6, 18) + r(120, 180, 760, 480, lin([[0, "#3a3a38"], [1, "#1a1a19"]]), 22) + fit(140, 200, 720, 440, web("moor", moor.horizon("noon"), "#2a2a27")) + p("M60 680h880l-40 40H100z", lin([[0, "#9a9a96"], [1, "#3a3a38"]])) + r(60, 676, 880, 6, "#c4c4c0", 3);
  g += shadow(1090, 690, 160, 14, 0.6, 10) + r(940, 260, 300, 420, "#0d0d0c", 30) + fit(956, 276, 268, 388, phone("moor", moor.pool("noon"), [["Ocean suite", "$320"], ["Garden room", "$210"]], "#0d0d0c"), 20);
  g += shadow(1385, 690, 100, 12, 0.6, 10) + r(1290, 380, 190, 300, "#0d0d0c", 26) + fit(1302, 392, 166, 276, phone("moor", moor.room("noon"), [["2 nights", "$640"]], "#0d0d0c"), 16);
  const ok = (x, y, label) => c(x, y, 22, "#5fb36a") + s(`M${x - 10} ${y}l7 8 13-15`, "#ffffff", 5) + t(x + 40, y + 9, label, 26, PAPER, 500);
  g += ok(160, 800, "Large screen") + ok(520, 800, "iPhone SE") + ok(860, 800, "Android") + ok(1180, 800, "Keyboard only");
  g += ok(160, 870, "Slow 3G") + ok(520, 870, "Screen reader") + c(860, 870, 22, "#e8b44f") + t(900, 879, "Booking button: fixed", 26, PAPER, 500);
  return g;
};
const launch = () => {
  let g = backdrop(SIGNAL) + chrome(140, 90, 1320, 640, "embertable.com");
  g += fit(140, 154, 1320, 576, ember.window()) + t(200, 560, "A table is waiting.", 70, "#ffffff", 700) + r(200, 600, 280, 66, PAPER, 33) + t(340, 642, "Reserve a table", 24, INK, 600, "middle");
  g += r(150, 790, 1320, 170, "#000", 18, `opacity="0.35" ${blur(18)}`) + r(140, 770, 1320, 170, "#161614", 18);
  [["Build passed", "#5fb36a"], ["Domain connected: embertable.com", "#5fb36a"], ["Live", "#5fb36a"]].forEach(([l, col], i) => (g += c(190, 815 + i * 44, 10, col) + t(220, 823 + i * 44, l, 24, "#d8d5cd", 500, "start", MONO)));
  g += shadow(1290, 700, 110, 12, 0.4, 8) + r(1180, 640, 220, 60, "#ffffff", 30) + c(1220, 670, 10, "#1f9d55") + glow(1220, 670, 26, "#1f9d55", 0.5) + t(1244, 679, "Live now", 24, INK, 600);
  return g;
};
const call = () => {
  let g = r(0, 0, 1600, 1000, lin([[0, "#22211f"], [1, "#121211"]]));
  g += fit(80, 80, 1040, 700, web("route", route.map(), "#2a2a27"), 18);
  const face = (x, y, ini, name, col) => r(x, y, 360, 240, rad([[0, "#3a3936"], [1, "#22211f"]]), 18) + glow(x + 180, y + 110, 120, col, 0.25) + c(x + 180, y + 110, 56, col) + t(x + 180, y + 128, ini, 44, INK, 700, "middle") + t(x + 24, y + 216, name, 22, PAPER, 600);
  g += face(1160, 80, "SM", "Sam, Longshore", "#f2c46b") + face(1160, 340, "NX", "Nexora", SIGNAL) + r(1160, 600, 360, 180, "#2a2a27", 18) + t(1184, 650, "Notes", 24, PAPER, 700) + t(1184, 696, "Seats change daily", 21, "#c4c1b9", 500) + t(1184, 734, "Pay on booking", 21, "#c4c1b9", 500);
  g += r(560, 840, 480, 90, "#2a2a27", 45) + [0, 1, 2].map((i) => c(680 + i * 120, 885, 30, i === 2 ? "#e0675a" : "#3a3a36")).join("");
  return g;
};
const search = () => {
  let g = backdrop("#e9e5dd") + chrome(120, 70, 1360, 860, "search: hotel by the water");
  g += r(180, 170, 760, 64, "#ffffff", 32, 'stroke="#d0cbc1" stroke-width="2"') + t(220, 212, "hotel by the water near me", 24, INK, 500);
  const res = (y, url, title, d, top) => (top ? fit(1080, y - 50, 300, 190, moor.bay("noon"), 14) + r(160, y - 50, 900, 190, "#fff5ef", 16) : "") + t(190, y, url, 20, "#6a675f", 500) + t(190, y + 44, title, 32, top ? "#1f4fa8" : "#3d5a9a", 600) + t(190, y + 88, d, 22, "#3d3b36", 500);
  g += res(320, "moorings.com", "Moorings | Rooms by the water, book direct", "Sea view rooms, dinner on the terrace. Check dates in three taps.", true);
  g += res(560, "example-travel.com", "Hotels by the water: 40 options", "Compare prices from many sites.", false) + res(760, "another-listing.com", "Best seaside stays this year", "A list of places to stay.", false);
  return g;
};
const checkout = () =>
  backdrop("#efe4d2") +
  phoneFrame(560, 70, 480, 980, r(560, 70, 480, 980, "#fbfaf7") + t(600, 120, "9:41", 22, INK, 600) + t(600, 200, "Your basket", 40, INK, 700) +
    [["Speckled vase", "$64", "#f6efe3"], ["Teal mug, set of 2", "$38", "#4a7a76"], ["Clay bowl", "$46", "#c46a42"]].map(([n, pr, col], i) => r(588, 240 + i * 130, 424, 110, "#efece6", 18) + c(648, 295 + i * 130, 36, rad([[0, col], [1, "#000"]], 0.35, 0.3, 0.9)) + t(704, 288 + i * 130, n, 24, INK, 600) + t(704, 322 + i * 130, pr, 22, "#6a675f", 500)).join("") +
    t(600, 690, "Total", 28, "#6a675f", 600) + t(1000, 690, "$148", 36, INK, 700, "end") + r(588, 730, 424, 84, INK, 42) + t(800, 782, "Pay now", 28, PAPER, 700, "middle") + t(800, 860, "Free shipping over $100", 22, "#6a675f", 500, "middle")) +
  r(1126, 312, 300, 120, "#000", 20, `opacity="0.25" ${blur(14)}`) + r(1120, 300, 300, 120, "#ffffff", 20) + c(1170, 360, 22, "#5fb36a") + s("M1160 360l7 8 13-15", "#ffffff", 5) + t(1210, 352, "Order #1042", 22, INK, 700) + t(1210, 384, "Paid, packing today", 20, "#6a675f", 500);
const notify = () => {
  let inner = fit(560, 70, 480, 980, bikes()) + r(560, 70, 480, 980, "#000", 0, 'opacity="0.3"') + t(800, 260, "6:12", 110, "#ffffff", 600, "middle") + t(800, 310, "Monday 14 April", 24, "#ffffff", 500, "middle");
  const n = (y, a, b) => r(584, y, 432, 120, "#f4f2ee", 24, 'opacity="0.92"') + r(608, y + 26, 44, 44, SIGNAL, 12) + t(670, y + 50, a, 22, INK, 700) + t(670, y + 84, b, 21, "#3d3b36", 500);
  inner += n(420, "Pace", "Your class starts in 45 min") + n(560, "Pace", "Spin, Studio 2. Seat 14 saved") + n(700, "Pace", "You ran 12 km this week");
  return backdrop("#c8492a") + phoneFrame(560, 70, 480, 980, inner);
};
const devices = () => {
  let g = backdrop(PAPER);
  g += shadow(600, 790, 520, 26, 0.5, 18) + r(140, 160, 900, 580, lin([[0, "#2a2a28"], [1, "#0e0e0d"]]), 26) + fit(164, 184, 852, 532, web("haven", haven.hill(), INK), 8) + p("M80 740h1020l-50 50H130z", lin([[0, "#b8b8b4"], [1, "#5a5a56"]])) + r(80, 736, 1020, 6, "#d8d8d4", 3);
  g += `<g transform="translate(1000 120) scale(0.52)">${phone("haven", haven.room(), [["3 beds", "$1.2M"], ["Tour Sat", "10 am"]], "none")}</g>`;
  return g;
};

/* ---------- the list of pictures ---------- */
// concept scenes
L("moor-dawn", () => moor.horizon("dawn"), "The sea at dawn with a sailing boat");
L("moor-dusk", () => moor.pier("dusk"), "A wooden pier running out to the sea at dusk");
L("moor-noon", () => moor.bay("noon"), "A white hotel on a green headland above the sea");
L("moor-night", () => moor.bay("night"), "The hotel on the headland at night, windows lit");
L("moor-room", () => moor.room("dawn"), "A hotel bedroom with a big window over the sea");
L("moor-pool", () => moor.pool("noon"), "An infinity pool meeting the sea, with loungers");
L("moor-pier", () => moor.pier("dawn"), "A wooden pier at sunrise");
L("ember-table", ember.table, "A candle-lit table with wine and a plate");
L("ember-plates", ember.plates, "Plates of food on a wooden table, seen from above");
L("ember-window", ember.window, "A restaurant window glowing at night under string lights");
L("haven-hill", haven.hill, "A modern house on a green hill, its windows lit");
L("haven-room", haven.room, "A living room with a sofa and a window onto the hills");
L("haven-plan", haven.plan, "A floor plan with living room, kitchen, bedroom and dining room");
L("pace-track", pace.track, "A running track under stadium lights, with a stopwatch");
L("pace-weights", pace.weights, "Kettlebells on a rack in a dark gym");
L("pace-bikes", bikes, "Spin bikes in a dark studio under warm lights");
L("kiln-shelf", kiln.shelf, "Handmade vases and pots on wooden shelves");
L("kiln-wheel", kiln.wheel, "A clay bowl being thrown on a potter's wheel");
L("kiln-box", kiln.box, "A handmade mug packed in a shipping box");
L("route-map", route.map, "A map of a coastline with a tour route and stops");
L("route-cliff", route.cliff, "A lighthouse on a cliff with a tour boat below");
// small tiles
for (const [k, f] of Object.entries(TILE)) L(`tile-${k}`, f, k, 600, 600);
// screens
L("web-ember", () => web("ember", ember.table(), "#e3d8cf"), "The Ember Table sample website in a browser");
L("web-haven", () => web("haven", haven.room(), "#dfe4d8"), "The Haven sample website in a browser");
L("web-pace", () => web("pace", pace.weights(), "#c8492a"), "The Pace sample website in a browser");
L("web-kiln", () => web("kiln", kiln.wheel(), "#efe4d2"), "The Kiln and Co sample shop in a browser");
L("web-route", () => web("route", route.cliff(), "#cfe0e6"), "The Longshore sample website in a browser");
L("phone-moor", () => phone("moor", moor.room("noon"), [["Ocean suite", "$320"], ["Garden room", "$210"]], "#2f5d73"), "The Moorings booking app on a phone");
L("phone-ember", () => phone("ember", ember.plates(), [["Tonight, 8 pm", "2 guests"], ["Friday, 7 pm", "4 guests"]], "#3a1f1b"), "The Ember Table reservations app on a phone");
L("phone-haven", () => phone("haven", haven.hill(), [["3 beds, 2 baths", "$1.2M"], ["Tour Saturday", "10 am"]], "#8fa58a"), "The Haven listings app on a phone");
L("phone-pace", () => phone("pace", pace.track(), [["Spin, Studio 2", "6:00"], ["Yoga, Studio 1", "7:30"]], "#1b1b19"), "The Pace class app on a phone");
L("phone-route", () => phone("route", route.map(), [["Coast and caves", "8 seats"], ["Sunset sail", "3 seats"]], "#2b6f77"), "The Longshore tours app on a phone");
L("board-route", () => board("Longshore", [["42", "Seats sold today"], ["8", "Seats left Saturday"], ["$3,460", "Taken this week"]], [["Mon", 18], ["Tue", 22], ["Wed", 15], ["Thu", 27], ["Fri", 31], ["Sat", 42], ["Sun", 24]], [["Coast and caves", "Sat 9:00, 12 of 20"], ["Sunset sail", "Sat 18:30, 17 of 20"], ["Island hop", "Sun 10:00, 6 of 16"], ["Private charter", "Mon 11:00, confirmed"]]), "A tour bookings dashboard");
L("board-kiln", () => board("Kiln &amp; Co", [["23", "Orders this week"], ["12", "Vases in stock"], ["$1,912", "Sales this week"]], [["Mon", 2], ["Tue", 4], ["Wed", 3], ["Thu", 5], ["Fri", 3], ["Sat", 6], ["Sun", 0]], [["#1042 Clay bowl", "Paid, packing today"], ["#1041 Teal mug x2", "Shipped"], ["#1040 Speckled vase", "Shipped"], ["#1039 Bowl set", "Delivered"]]), "An online shop orders dashboard");
L("code-book", () => code("BookButton.tsx", [
  [["k", "export function "], ["f", "BookButton"], ["p", "({ room }) {"]],
  [["k", "  const "], ["p", "[busy, setBusy] = "], ["f", "useState"], ["p", "("], ["n", "false"], ["p", ");"]],
  [["c", "  // one tap, and the room is held while we confirm"]],
  [["k", "  async function "], ["f", "book"], ["p", "() {"]],
  [["p", "    "], ["f", "setBusy"], ["p", "("], ["n", "true"], ["p", ");"]],
  [["k", "    await "], ["f", "hold"], ["p", "(room.id, dates);"]],
  [["p", "    router."], ["f", "push"], ["p", "("], ["s", "\"/checkout\""], ["p", ");"]],
  [["p", "  }"]],
  [["k", "  return "], ["p", "("]],
  [["p", "    <button onClick={book} disabled={busy}>"]],
  [["p", "      {busy ? "], ["s", "\"Holding your room\""], ["p", " : "], ["s", "\"Book now\""], ["p", "}"]],
  [["p", "    </button>"]],
  [["p", "  );"]],
  [["p", "}"]],
]), "Code for a booking button");
L("code-seats", () => code("seats.ts", [
  [["c", "// how many seats are still free on each tour"]],
  [["k", "export async function "], ["f", "freeSeats"], ["p", "(tourId: "], ["n", "string"], ["p", ") {"]],
  [["k", "  const "], ["p", "tour = "], ["k", "await "], ["p", "db.tour."], ["f", "find"], ["p", "(tourId);"]],
  [["k", "  const "], ["p", "taken = "], ["k", "await "], ["p", "db.booking."], ["f", "count"], ["p", "({ tourId });"]],
  [["k", "  return "], ["p", "tour.seats - taken;"]],
  [["p", "}"]],
  [["p", ""]],
  [["k", "test"], ["p", "("], ["s", "\"Saturday shows eight seats left\""], ["p", ", "], ["k", "async "], ["p", "() => {"]],
  [["k", "  expect"], ["p", "("], ["k", "await "], ["f", "freeSeats"], ["p", "("], ["s", "\"sat-coast\""], ["p", ")).toBe("], ["n", "8"], ["p", ");"]],
  [["p", "});"]],
], "#d6e5ea"), "Code that counts free seats, with a test");
L("wire", () => wire("Book button here"), "A wireframe of a home page with notes");
L("sketch", sketch, "Pencil sketches of a website and sticky notes");
L("design-moor", () => design("moor"), "A design system: type, colours, buttons and two phone screens");
L("design-kiln", () => design("kiln"), "A design system for a shop: type, colours and buttons");
L("review", review, "A website design with client comments pinned to it");
L("tests", tests, "One website checked on a laptop, a tablet and a phone");
L("launch", launch, "A website going live, with the build and domain checks passed");
L("call", call, "A video call with a client, looking at a tour map together");
L("checkout", checkout, "A shop checkout on a phone, and the paid order");
L("notify", notify, "Class reminders arriving on a phone lock screen");
L("devices", devices, "The same real estate website on a laptop and a phone");
// tall pictures for the wall at the top of the work page: phones and tablets, never cropped
const tablet = (b, scene, ground, thumbs) => {
  const B = BR[b];
  const x = 110, y = 110, w = 680, h = 980;
  const k = id("tb");
  let inner = r(x, y, w, h, "#fbfaf7") + fit(x, y, w, 560, scene) + r(x, y, w, 560, lin([[0, "#000", 0.35], [0.4, "#000", 0], [1, "#000", 0.2]]));
  inner += t(x + 40, y + 70, B.name, 30, "#ffffff", 700) + t(x + 40, y + 650, B.head, 40, INK, 700);
  inner += thumbs.map((sc, i) => fit(x + 40 + i * 310, y + 700, 290, 170, sc, 16)).join("");
  inner += r(x + 40, y + 900, 260, 60, SIGNAL, 30) + t(x + 170, y + 940, B.act, 22, INK, 700, "middle");
  return backdrop(ground, 900, 1200) + r(x - 14, y + 30, w + 28, h, "#000", 44, `opacity="0.5" ${blur(28)}`) + r(x - 26, y - 26, w + 52, h + 52, lin([[0, "#5a5a58"], [0.5, "#1c1c1b"], [1, "#4a4a48"]], 0, 0, 1, 0), 48) + r(x - 22, y - 22, w + 44, h + 44, "#0b0b0b", 44) + `<clipPath id="${k}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="22"/></clipPath><g clip-path="url(#${k})">${inner}</g>`;
};
const P = (b, scene, rows, ground) => backdrop(ground, 900, 1200) + `<g transform="translate(-350 110)">${phone(b, scene, rows, "none")}</g>`;
const WALL = [
  () => tablet("moor", moor.bay("dusk"), "#2d3651", [moor.pool("noon"), moor.room("noon")]),
  () => P("ember", ember.window(), [["Tonight, 9 pm", "2 guests"], ["Sunday, 1 pm", "6 guests"]], "#7a1f2b"),
  () => tablet("haven", haven.hill(), "#dfe4d8", [haven.room(), haven.plan()]),
  () => P("pace", bikes(), [["Spin, Studio 2", "6:00"], ["Ride, Studio 3", "18:15"]], SIGNAL),
  () => tablet("kiln", kiln.shelf(), "#3e6b68", [kiln.wheel(), kiln.box()]),
  () => P("route", route.cliff(), [["Lighthouse walk", "12 seats"], ["Cave kayak", "4 seats"]], "#cfe0e6"),
  () => tablet("route", route.map(), "#2b6f77", [route.cliff(), moor.horizon("noon")]),
  () => P("haven", haven.plan(), [["Floor plan", "142 m²"], ["Garden", "South"]], "#dfe4d8"),
  () => tablet("pace", pace.track(), "#1b1b19", [pace.weights(), bikes()]),
  () => P("moor", moor.pier("noon"), [["Pier view room", "$280"], ["Late check-out", "Free"]], "#cfe0e6"),
  () => tablet("ember", ember.table(), "#3a1f1b", [ember.plates(), ember.window()]),
  () => P("kiln", kiln.wheel(), [["Throwing class", "Sat"], ["Gift card", "$50"]], "#efe4d2"),
];
WALL.forEach((f, i) => L(`wall-${i + 1}`, f, "A sample website or app screen", 900, 1200));
console.log("done");
