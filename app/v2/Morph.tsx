"use client";

import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Stop } from "./Dot";
import gsap from "gsap";
import { useEffect, useRef } from "react";
import { asset } from "@/lib/asset";

const SITES = [
  { name: "Moorings", kind: "a hotel", img: "moor-dawn", glow: "#e9b48c", line: "Wake up to the ocean.", act: "Book your stay", links: ["Rooms", "Dining", "Spa"], tiles: [["pool", "Infinity pool"], ["dinner", "Dinner outside"], ["drive", "Coast drives"]] },
  { name: "Ember Table", kind: "a restaurant", img: "ember-table", glow: "#7a3a24", line: "Dinner by candlelight.", act: "Reserve a table", links: ["Menu", "Wine", "Visit"], tiles: [["cups", "Our tableware"], ["brunch", "Brunch"], ["events", "Private events"]] },
  { name: "Haven", kind: "a real estate agency", img: "haven-hill", glow: "#8fa58a", line: "Find the home you'll love.", act: "Tour this home", links: ["Buy", "Rent", "Sell"], tiles: [["desk", "Home offices"], ["shore", "By the coast"], ["garden", "With a garden"]] },
];

const ease = (t: number) => (t <= 0 ? 0 : t >= 1 ? 1 : t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
const span = (v: number, a: number, b: number) => ease((v - a) / (b - a));

/** One screen, never replaced: the scroll squeezes a website into a phone, turns it, and opens the next. */
export default function Morph() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    el.classList.add("on");
    const stage = el.querySelector<HTMLElement>(".room")!;
    const win = el.querySelector<HTMLElement>(".win")!;
    const sites = [...el.querySelectorAll<HTMLElement>(".site")];
    const glows = [...el.querySelectorAll<HTMLElement>(".glow")];
    const says = [...el.querySelectorAll<HTMLElement>(".say")];
    const kinds = [...el.querySelectorAll<HTMLElement>(".kind")];
    const last = sites.length - 1;
    const at = { p: 0 };

    const paint = () => {
      const u = Math.min(at.p * sites.length, sites.length - 0.0001);
      let i = Math.floor(u);
      const t = u - i;
      // 0 = full website, 1 = phone
      const small = (i ? 1 - span(t, 0.02, 0.22) : 0) + span(t, 0.46, 0.68);
      let turn = 0;
      if (i < last && t > 0.86) turn = span(t, 0.86, 1) * 180;
      if (turn > 90) { turn -= 180; i += 1; }
      const W = stage.clientWidth;
      const H = stage.clientHeight;
      const tall = Math.min(H, W * 1.9);
      const w = W + (Math.min(tall * 0.485, W * 0.74) - W) * small;
      const h = H + (Math.min(tall, W * 0.74 * 2.06) - H) * small;
      win.style.width = `${w}px`;
      win.style.height = `${h}px`;
      win.style.borderRadius = `${18 + 30 * small}px`;
      win.style.borderWidth = `${2 + 9 * small}px`;
      win.style.transform = `rotateY(${turn}deg) scale(${1 - Math.abs(turn) / 900})`;
      sites.forEach((s, k) => (s.style.visibility = k === i ? "visible" : "hidden"));
      glows.forEach((g, k) => g.classList.toggle("is-on", k === i));
      kinds.forEach((g, k) => g.classList.toggle("is-on", k === i));
      says.forEach((g, k) => g.classList.toggle("is-on", k === (small > 0.5 ? 1 : 0)));
    };
    const ctx = gsap.context(() => {
      gsap.to(at, { p: 1, ease: "none", onUpdate: paint, scrollTrigger: { trigger: el, start: "top top", end: "bottom bottom", scrub: 1.4, onRefresh: paint } });
      // it arrives tipped back and stands up, as the laptop lid did
      gsap.fromTo(".tip", { rotationX: 38, y: "18svh", scale: 0.82 }, { rotationX: 0, y: 0, scale: 1, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "top top", scrub: 0.4 } });
    }, el);
    const watch = new ResizeObserver(paint);
    watch.observe(stage);
    return () => {
      watch.disconnect();
      ctx.revert();
      el.classList.remove("on");
      win.removeAttribute("style");
      sites.forEach((s) => s.removeAttribute("style"));
    };
  }, []);

  return (
    <section ref={root} className="morph" aria-label="One design, every screen">
      <div className="pin">
        {SITES.map((s) => (
          <div key={s.name} className="glow" style={{ backgroundColor: s.glow }} aria-hidden="true" />
        ))}
        <header>
          <h2>
            <span className="say is-on">One website<Stop /></span>
            <span className="say">Now it&rsquo;s in your pocket<Stop /></span>
          </h2>
          <p>
            {SITES.map((s, i) => (
              <span key={s.name} className={i ? "kind" : "kind is-on"}>Studio concept for {s.kind}</span>
            ))}
          </p>
        </header>
        <div className="room">
          <div className="tip">
            <div className="win">
              {SITES.map((s) => (
                <article key={s.name} className="site">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img className="back" src={asset(`/work/art/${s.img}.svg`)} alt="" />
                  <div className="nav">
                    <b>{s.name}</b>
                    <ul>{s.links.map((l) => <li key={l}>{l}</li>)}</ul>
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 8h18M3 16h18" /></svg>
                  </div>
                  <h3>{s.line}</h3>
                  <span className="act">{s.act}</span>
                  <div className="tiles">
                    {s.tiles.map(([img, label]) => (
                      <figure key={label}>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={asset(`/work/art/tile-${img}.svg`)} alt="" />
                        <figcaption>{label}</figcaption>
                      </figure>
                    ))}
                  </div>
                  <svg className="tabs" viewBox="0 0 240 40" aria-hidden="true">
                    <path d="M20 20l10-9 10 9v12H20z" />
                    <path d="M80 14h20v18H80zM80 20h20M85 10v7M95 10v7" />
                    <path d="M150 32c-14-9-12-21-5-21 3 0 5 3 5 4 0-1 2-4 5-4 7 0 9 12-5 21z" />
                    <path d="M205 16a5 5 0 1 0 10 0a5 5 0 1 0-10 0M200 32c2-11 18-11 20 0" />
                  </svg>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
