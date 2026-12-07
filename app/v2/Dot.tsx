"use client";

import gsap from "gsap";
import { useEffect, useRef } from "react";

/** The place in a heading where the travelling dot lands, as its full stop. */
export function Stop({ tone }: { tone?: "ink" }) {
  return (
    <>
      <span className="fs" data-tone={tone} aria-hidden="true" />
      <span className="fs-read">.</span>
    </>
  );
}

const TAIL = 14;

/** One orange full stop that follows the reader and flies from heading to heading. */
export default function Dot() {
  const root = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = root.current;
    if (!svg || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const page = svg.closest<HTMLElement>(".v2")!;
    const stops = [...page.querySelectorAll<HTMLElement>(".fs, .dive .dot")];
    const dot = svg.querySelector<SVGEllipseElement>(".fs-dot")!;
    const ring = svg.querySelector<SVGCircleElement>(".fs-ring")!;
    const tail = [...svg.querySelectorAll<SVGLineElement>("line")];
    page.classList.add("dotted");

    // opening: the dot drops onto the black, swells into the whole screen, then draws itself into the first full stop
    const open = page.querySelector<HTMLElement>(".open");
    const intro = { y: -60, r: 22, home: 0, on: false };
    let opening: gsap.core.Timeline | null = null;
    if (open && window.scrollY < 10 && getComputedStyle(open).visibility === "visible") {
      open.style.animation = "none";
      intro.on = true;
      intro.y = -60;
      const full = () => Math.hypot(window.innerWidth, window.innerHeight);
      opening = gsap
        .timeline({ onComplete: () => { intro.on = false; } })
        .to(intro, { y: () => window.innerHeight * 0.64, duration: 0.85, ease: "bounce.out" }, 0.1)
        .to(intro, { r: full, duration: 0.55, ease: "power3.in" }, 1.05)
        .set(open, { display: "none" })
        .to(intro, { home: 1, duration: 0.95, ease: "expo.inOut" }, 1.7);
    } else if (open) open.style.display = "none";

    const past: { x: number; y: number }[] = [];
    const gap = { x: 0, y: 0 };
    let last: { x: number; y: number; r: number } | null = null;
    let host: HTMLElement | null = null;
    let landed = true;

    // on screen for real: not faded out, not slid out of its mask, not covered by the next layer
    const seen = (s: HTMLElement, b: DOMRect) => {
      if (!s.checkVisibility({ opacityProperty: true, visibilityProperty: true })) return false;
      const x = b.left + b.width / 2;
      const y = b.top + b.height / 2;
      const mask = s.closest(".mask, .rise")?.getBoundingClientRect();
      if (mask && (y < mask.top || y > mask.bottom)) return false;
      const home = s.closest(".face, section, footer");
      return !!home && home.contains(document.elementFromPoint(x, y));
    };

    const tick = (_: number, delta: number) => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      // the heading nearest the reading line wins
      let next: HTMLElement | null = null;
      let spot: DOMRect | null = null;
      let best = Infinity;
      if (intro.on) {
        // scrolling early skips the show
        if (window.scrollY > 40) opening?.progress(1);
        else {
          const first = stops[0].getBoundingClientRect();
          const k = intro.home;
          const x = w / 2 + (first.left + first.width / 2 - w / 2) * k;
          const y = intro.y + (first.top + first.height / 2 - intro.y) * k;
          const r = intro.r + (first.width / 2 - intro.r) * k;
          dot.setAttribute("rx", `${r}`);
          dot.setAttribute("ry", `${r}`);
          dot.setAttribute("transform", `translate(${x} ${y})`);
          svg.style.opacity = "1";
          last = { x, y, r };
          return;
        }
      }
      for (const s of stops) {
        const b = s.getBoundingClientRect();
        const y = b.top + b.height / 2;
        const far = Math.abs(y - h * 0.45);
        if (y < h * 0.04 || y > h * 0.94 || far > best || !seen(s, b)) continue;
        [next, spot, best] = [s, b, far];
      }
      // between headings it never parks: it weaves across the page as far as you scroll
      const turn = window.scrollY / h;
      const to = spot
        ? { x: spot.left + spot.width / 2, y: spot.top + spot.height / 2, r: spot.width / 2 }
        : { x: w * (0.5 + 0.46 * Math.sin(turn * 2.4)), y: h * (0.5 + 0.28 * Math.sin(turn * 4.1)), r: w < 761 ? 6 : 10 };

      if (next !== host) {
        const from = last ?? { x: w + 30, y: h * 0.2 };
        gap.x = from.x - to.x;
        gap.y = from.y - to.y;
        host = next;
        landed = false;
      }
      const keep = Math.exp(-delta / 170);
      gap.x *= keep;
      gap.y *= keep;
      const left = Math.hypot(gap.x, gap.y);
      // a high arc on the way over, flat again on arrival
      const x = to.x + gap.x;
      const y = to.y + gap.y - Math.min(110, left * 0.22) * Math.sin(Math.min(1, left / 500) * Math.PI);
      const r = (last?.r ?? to.r) + (to.r - (last?.r ?? to.r)) * (1 - keep);

      const vx = x - (last?.x ?? x);
      const vy = y - (last?.y ?? y);
      const stretch = host && left < 2 ? 0 : Math.min(0.9, Math.hypot(vx, vy) / 60);
      dot.setAttribute("rx", `${r * (1 + stretch)}`);
      dot.setAttribute("ry", `${r * (1 - stretch * 0.35)}`);
      dot.setAttribute("transform", `translate(${x} ${y}) rotate(${stretch ? (Math.atan2(vy, vx) * 180) / Math.PI : 0})`);
      svg.dataset.tone = host?.dataset.tone ?? "";
      svg.style.opacity = "1";

      past.unshift({ x, y });
      past.length = Math.min(past.length, TAIL + 1);
      tail.forEach((line, i) => {
        const a = past[i];
        const b = past[i + 1];
        const on = a && b && !(host && left < 2) && Math.hypot(a.x - b.x, a.y - b.y) > 1.5;
        line.style.display = on ? "" : "none";
        if (!on) return;
        line.setAttribute("x1", `${a.x}`);
        line.setAttribute("y1", `${a.y}`);
        line.setAttribute("x2", `${b.x}`);
        line.setAttribute("y2", `${b.y}`);
        line.setAttribute("stroke-width", `${r * 1.7 * (1 - i / TAIL)}`);
      });

      if (host && !landed && left < 6) {
        landed = true;
        gsap.fromTo(ring, { attr: { cx: x, cy: y, r }, opacity: 1 }, { attr: { r: r * 7 }, opacity: 0, duration: 0.9, ease: "expo.out", overwrite: true });
      }
      last = { x, y, r };
    };

    gsap.ticker.add(tick);
    return () => {
      gsap.ticker.remove(tick);
      opening?.kill();
      page.classList.remove("dotted");
      svg.style.opacity = "0";
    };
  }, []);

  return (
    <svg ref={root} className="fs-fly" aria-hidden="true">
      {Array.from({ length: TAIL }, (_, i) => (
        <line key={i} style={{ display: "none", opacity: 0.55 * (1 - i / TAIL) }} />
      ))}
      <circle className="fs-ring" r="0" opacity="0" />
      <ellipse className="fs-dot" />
    </svg>
  );
}
