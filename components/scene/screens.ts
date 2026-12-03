import * as THREE from "three";

/** The screens of one sample hospital product, drawn at four stages of a build. */
const INK = "#1a1c1d";
const BLUE = "#695af2";
const SOFT = "#f9f9fb";
const LINE = "#9aa0b5";

type Ctx = CanvasRenderingContext2D;

function box(c: Ctx, x: number, y: number, w: number, h: number, r: number, fill?: string, stroke?: string) {
  c.beginPath();
  c.roundRect(x, y, w, h, r);
  if (fill) {
    c.fillStyle = fill;
    c.fill();
  }
  if (stroke) {
    c.strokeStyle = stroke;
    c.lineWidth = 3;
    c.stroke();
  }
}
function text(c: Ctx, s: string, x: number, y: number, size: number, color = INK, weight = 600, font = "sans-serif") {
  c.fillStyle = color;
  c.font = `${weight} ${size}px ${font}`;
  c.fillText(s, x, y);
}
let photo: HTMLImageElement | null = null;
/** one photograph per department card, keyed by the card's colour number */
let extra: Record<number, HTMLImageElement | null> = {};

/** the real photograph, cover-fitted into a circle */
function plate(c: Ctx, x: number, y: number, r: number, img = photo) {
  if (!img) return false;
  const side = img.naturalHeight;
  c.save();
  c.beginPath();
  c.arc(x, y, r, 0, Math.PI * 2);
  c.clip();
  c.drawImage(img, (img.naturalWidth - side) * 0.5, 0, side, side, x - r, y - r, r * 2, r * 2);
  c.restore();
  return true;
}

/** a plate of food seen from above, drawn with light and shade (used only if the photograph fails) */
function dish(c: Ctx, x: number, y: number, r: number, hue: number) {
  if (plate(c, x, y, r, extra[hue] ?? photo)) return;
  c.save();
  c.shadowColor = "rgba(0,0,0,.28)";
  c.shadowBlur = r * 0.35;
  c.shadowOffsetY = r * 0.14;
  c.fillStyle = "#fff";
  c.beginPath();
  c.arc(x, y, r, 0, Math.PI * 2);
  c.fill();
  c.restore();
  for (let i = 0; i < 26; i++) {
    const a = i * 2.4;
    const d = Math.sqrt(i / 26) * r * 0.68;
    c.fillStyle = `hsl(${hue + (i % 5) * 17} 70% ${38 + (i % 4) * 9}%)`;
    c.beginPath();
    c.ellipse(x + Math.cos(a) * d, y + Math.sin(a) * d, r * 0.17, r * 0.12, a, 0, Math.PI * 2);
    c.fill();
  }
}

function desktop(c: Ctx, stage: number, f: string) {
  const W = 1280;
  const H = 800;
  if (stage === 2) {
    box(c, 0, 0, W, H, 0, "#111111");
    box(c, 0, 0, 260, H, 0, "#1a1a1a");
    ["app/", "  page.tsx", "  doctors/", "  visits/", "lib/", "  db.ts", "tests/"].forEach((s, i) =>
      text(c, s, 32, 76 + i * 46, 24, "#aab1c9", 400, "monospace"),
    );
    const code: [string, string][] = [
      ["export default async function Visits() {", "#b8b0ff"],
      ["  const visits = await db.visits.today();", "#e6e9f5"],
      ["  const open = freeSlots(visits);", "#e6e9f5"],
      ["", ""],
      ["  return (", "#b8b0ff"],
      ["    <Screen title=\"Today\">", "#7fe0b0"],
      ["      {open.map((s) => (", "#e6e9f5"],
      ["        <SlotCard key={s.id} {...s} />", "#7fe0b0"],
      ["      ))}", "#e6e9f5"],
      ["    </Screen>", "#7fe0b0"],
      ["  );", "#b8b0ff"],
      ["}", "#b8b0ff"],
    ];
    code.forEach(([s, col], i) => {
      text(c, String(i + 1), 296, 90 + i * 46, 24, "#4b526b", 400, "monospace");
      text(c, s, 346, 90 + i * 46, 26, col, 400, "monospace");
    });
    box(c, 260, 660, W - 260, 140, 0, "#1a1a1a");
    text(c, "Compiled successfully", 296, 718, 26, "#7fe0b0", 400, "monospace");
    text(c, "All tests passed", 296, 762, 26, "#7fe0b0", 400, "monospace");
    return;
  }
  const wire = stage === 0;
  box(c, 0, 0, W, H, 0, "#ffffff");
  const fill = (x: number, y: number, w: number, h: number, r: number, color: string) =>
    box(c, x, y, w, h, r, wire ? undefined : color, wire ? LINE : undefined);
  const word = (s: string, x: number, y: number, size: number, color = INK, weight = 700) => {
    if (wire) box(c, x, y - size * 0.7, s.length * size * 0.5, size * 0.72, 6, undefined, LINE);
    else text(c, s, x, y, size, color, weight, f);
  };
  word("Your Hospital", 56, 76, 34);
  ["Doctors", "Departments", "Reports"].forEach((s, i) => word(s, 720 + i * 150, 72, 22, "#474555", 500));
  word("Care without", 56, 220, 76);
  word("the waiting.", 56, 304, 76);
  word("Pick a doctor and a time in under a minute.", 56, 366, 26, "#474555", 500);
  fill(56, 406, 230, 68, 34, BLUE);
  word("Book a visit", 90, 449, 24, "#fff", 600);
  fill(720, 126, 504, 364, 28, "#ffd9c9");
  if (!wire) dish(c, 972, 308, 150, 20);
  else box(c, 822, 158, 300, 300, 150, undefined, LINE);
  [
    ["Cardiology", 40, 12],
    ["General", 90, 8],
    ["Dental", 4, 15],
  ].forEach(([name, hue, min], i) => {
    const x = 56 + i * 396;
    fill(x, 526, 372, 230, 24, SOFT);
    if (!wire) dish(c, x + 288, 622, 62, hue as number);
    word(name as string, x + 24, 708, 26);
    word(`${min} slots today`, x + 24, 740, 20, "#474555", 500);
  });
  if (stage === 3) {
    box(c, 900, 700, 336, 66, 33, INK);
    text(c, "●  Live on the web", 940, 742, 24, "#fff", 600, f);
  }
}

function mobile(c: Ctx, stage: number, f: string) {
  const W = 390;
  const H = 810;
  const wire = stage === 0;
  const code = stage === 2;
  box(c, 0, 0, W, H, 0, code ? "#111111" : "#ffffff");
  if (code) {
    for (let i = 0; i < 22; i++)
      box(c, 28 + (i % 3) * 22, 80 + i * 31, 90 + ((i * 73) % 190), 10, 5, ["#b8b0ff", "#e6e9f5", "#7fe0b0"][i % 3]);
    return;
  }
  const fill = (x: number, y: number, w: number, h: number, r: number, color: string) =>
    box(c, x, y, w, h, r, wire ? undefined : color, wire ? LINE : undefined);
  const word = (s: string, x: number, y: number, size: number, color = INK, weight = 700) => {
    if (wire) box(c, x, y - size * 0.7, Math.min(s.length * size * 0.5, 320), size * 0.72, 5, undefined, LINE);
    else text(c, s, x, y, size, color, weight, f);
  };
  word("Your visit", 28, 112, 46);
  word("Confirmed for today", 28, 150, 20, "#474555", 500);
  fill(28, 176, 334, 278, 28, "#ffd9c9");
  if (!wire) dish(c, 195, 315, 112, 20);
  word("Cardiology", 28, 502, 30);
  word("10:30 am · Room 12", 28, 534, 19, "#474555", 500);
  ["Queue 14", "Reports", "Directions"].forEach((s, i) => {
    fill(28, 560 + i * 52, 334, 42, 14, SOFT);
    word(s, 46, 588 + i * 52, 19, INK, 500);
  });
  fill(28, 728, 334, 56, 28, BLUE);
  word(stage === 3 ? "Download from the store" : "Check in", stage === 3 ? 78 : 128, 763, 20, "#fff", 600);
}

export function makeScreens(font: string, img: HTMLImageElement | null, cards: Record<number, HTMLImageElement | null> = {}) {
  photo = img;
  extra = cards;
  const make = (w: number, h: number, draw: (c: Ctx, s: number, f: string) => void) =>
    [0, 1, 2, 3].map((stage) => {
      const cv = document.createElement("canvas");
      cv.width = w;
      cv.height = h;
      draw(cv.getContext("2d")!, stage, font);
      const t = new THREE.CanvasTexture(cv);
      t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = 8;
      return t;
    });
  return { desktop: make(1280, 800, desktop), mobile: make(390, 810, mobile) };
}
