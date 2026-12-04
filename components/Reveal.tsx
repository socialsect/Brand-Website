"use client";

import { useEffect, useRef, useState } from "react";
import { asset } from "@/lib/asset";
import { KINDS } from "./Studio";

type Kind = (typeof KINDS)[number];

/** One sample website with its app. Drawn twice: once finished, once as the sketch on top of it. */
function Scene({ k, sketch }: { k: Kind; sketch?: boolean }) {
  const photo = asset(`/work/${k.photo}.webp`);
  return (
    <div className={`scene${sketch ? " scene--sketch" : ""}`} aria-hidden="true">
      <div className="scene__web">
        <div className="scene__bar">
          <b>{k.name}</b>
          <span>Home</span>
          <span>About</span>
          <span>Contact</span>
          <u>{k.action}</u>
        </div>
        <div className="scene__hero">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={photo} alt="" />
          <strong>{k.line}</strong>
        </div>
        <div className="scene__cards">
          {k.rows.map(([what, price]) => (
            <span key={what}>
              <b>{what}</b>
              <em>{price}</em>
            </span>
          ))}
        </div>
      </div>
      <div className="scene__phone">
        <b>{k.name}</b>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={photo} alt="" />
        {k.rows.map(([what, price]) => (
          <span key={what}>
            <i>{what}</i>
            <em>{price}</em>
          </span>
        ))}
        <u>{k.action}</u>
      </div>
    </div>
  );
}

/** A line sweeps across and turns the sketch into the real thing; each return brings another business. */
export default function Reveal() {
  const box = useRef<HTMLDivElement>(null);
  const range = useRef<HTMLInputElement>(null);
  const held = useRef(false);
  const [i, setI] = useState(1);

  const cut = (v: number) => box.current?.style.setProperty("--cut", `${v}%`);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
    let frame = 0;
    let start = performance.now();
    let turn = 0;
    // 7s a business: hold the sketch, sweep it in, hold the result, sweep it away
    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      if (held.current) return;
      const t = (now - start) / 1000;
      const n = Math.floor(t / 7);
      if (n !== turn) {
        turn = n;
        setI((x) => (x + 1) % KINDS.length);
      }
      const s = t % 7;
      const v = s < 0.8 ? 4 : s < 3 ? 4 + 92 * ease((s - 0.8) / 2.2) : s < 5.6 ? 96 : 96 - 92 * ease((s - 5.6) / 1.4);
      cut(v);
      if (range.current) range.current.value = String(v);
    };
    const run = () => {
      start = performance.now();
      turn = 0;
      frame = requestAnimationFrame(tick);
    };
    run();
    return () => cancelAnimationFrame(frame);
  }, []);

  const k = KINDS[i];

  return (
    <div className="reveal">
      <div ref={box} className="reveal__box" style={{ ["--tone" as string]: k.tone }} data-ui>
        <Scene k={k} />
        <Scene k={k} sketch />
        <div className="reveal__line" aria-hidden="true">
          <span>‹ ›</span>
        </div>
        <input
          ref={range}
          type="range"
          min={0}
          max={100}
          defaultValue={50}
          aria-label="Drag to turn the sketch into the finished website"
          onInput={(e) => {
            held.current = true;
            cut(Number(e.currentTarget.value));
          }}
        />
      </div>
      <p className="reveal__tags" aria-hidden="true">
        <span>Finished website and app</span>
        <span>Drag the line</span>
        <span>Our first sketch</span>
      </p>
    </div>
  );
}
