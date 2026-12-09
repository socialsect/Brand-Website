"use client";

import { Stop } from "./Dot";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
import { asset } from "@/lib/asset";

/* the people behind every project, from the team page of our studio */
const CREW = ["harshul", "roshan", "vimlesh", "krish", "sushant"];

const LAYERS = [
  { id: "web", word: "Websites", img: "design-moor", alt: "A design system with type, colours, buttons and two phone screens", line: "Look like the obvious choice before anyone calls.", items: ["Business and brand websites", "Online stores and payments", "Booking and contact forms", "Pages your team can update"] },
  { id: "app", word: "Apps", img: "notify", alt: "Class reminders arriving on a phone lock screen", line: "Be one tap away on your customer's home screen.", items: ["iPhone and Android apps", "Customer accounts and sign-in", "Dashboards for your team", "Updates after launch"] },
];

/** The camera flies into the full stop after a word, and the dot becomes the next room. */
export default function Dive() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    el.classList.add("on");
    const ctx = gsap.context(() => {
      const faces = gsap.utils.toArray<HTMLElement>(".face");
      const spots = [{ x: 0, y: 0, r: 0 }, { x: 0, y: 0, r: 0 }];
      // where each dot sits, measured with every face at rest
      const measure = () => {
        const base = el.querySelector(".pin")!.getBoundingClientRect();
        faces.slice(0, 2).forEach((face, i) => {
          const word = face.querySelector<HTMLElement>(".word")!;
          const dot = face.querySelector<HTMLElement>(".dot")!;
          const s = Number(gsap.getProperty(face.querySelector(".title"), "scale")) || 1;
          gsap.set(face.querySelector(".title"), { scale: 1 });
          const d = dot.getBoundingClientRect();
          const w = word.parentElement!.getBoundingClientRect();
          spots[i] = { x: d.left + d.width / 2 - base.left, y: d.top + d.height / 2 - base.top, r: d.width / 2 };
          gsap.set(face.querySelector(".title"), { scale: s, transformOrigin: `${d.left + d.width / 2 - w.left}px ${d.top + d.height / 2 - w.top}px` });
        });
      };
      const dive = [{ t: 0 }, { t: 0 }];
      const paint = () => {
        const far = Math.hypot(el.clientWidth, window.innerHeight);
        dive.forEach(({ t }, i) => {
          const { x, y, r } = spots[i];
          // grows by a constant ratio, so the speed feels even all the way in
          const size = t <= 0 ? 0 : r * Math.pow(far / r, t);
          faces[i + 1].style.clipPath = t >= 0.999 ? "none" : `circle(${size}px at ${x}px ${y}px)`;
          gsap.set(faces[i].querySelector(".title"), { scale: Math.pow(6, t) });
        });
      };
      measure();
      paint();
      document.fonts.ready.then(() => { measure(); paint(); });
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        onUpdate: paint,
        scrollTrigger: { trigger: el, start: "top top", end: "bottom bottom", scrub: 0.7, onRefresh: () => { measure(); paint(); } },
      });
      const arrive = (i: number, at: number) =>
        tl.fromTo(faces[i].querySelectorAll("li"), { yPercent: 130 }, { yPercent: 0, duration: 0.9, stagger: 0.12, ease: "power3.out" }, at);
      const ink = (i: number, sel: string, at: number) => tl.fromTo(faces[i].querySelector(sel), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.6 }, at);
      ink(0, ".thread path", 0);
      ink(1, ".thread path", 3.4);
      ink(2, ".route path", 7);
      arrive(0, 0);
      tl.to(dive[0], { t: 1, duration: 2 }, 2);
      arrive(1, 3.6);
      tl.to(dive[1], { t: 1, duration: 2 }, 5.8);
      tl.fromTo(faces[2].querySelector(".title"), { scale: 0.5 }, { scale: 1, duration: 1.4, ease: "power3.out" }, 6.8)
        .to({}, { duration: 0.8 });
    }, el);
    return () => {
      ctx.revert();
      el.classList.remove("on");
      el.querySelectorAll<HTMLElement>(".face").forEach((f) => (f.style.clipPath = ""));
    };
  }, []);

  return (
    <section ref={root} className="dive" aria-label="What we build">
      <div className="pin">
        {LAYERS.map(({ id, word, img, alt, line, items }) => (
          <div key={id} className={`face ${id}`}>
            <svg className="thread" viewBox="0 0 1000 600" preserveAspectRatio="none" aria-hidden="true">
              <path pathLength="1" d={id === "web" ? "M-20 576C200 540 340 598 560 572S860 596 935 520 955 90 1020 40" : "M-20 44C180 4 340 70 560 38S880 8 1020 72"} />
            </svg>
            <h2 className="title"><span className="word">{word}</span><span className="dot" /></h2>
            <p className="pitch">{line}</p>
            <ul>{items.map((t) => <li key={t}><span>{t}</span></li>)}</ul>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={asset(`/work/art/${img}.svg`)} alt={alt} />
          </div>
        ))}
        <div className="face both">
          <p className="title">One team, from first sketch to launch<Stop /></p>
          <svg className="route" viewBox="0 0 600 70" aria-hidden="true">
            <path pathLength="1" d="M30 24C100 -4 140 52 210 24S320 -4 390 24 500 52 570 24" />
            {["Plan", "Design", "Build", "Launch"].map((t, i) => (
              <g key={t}><circle cx={30 + i * 180} cy="24" r="7" /><text x={30 + i * 180} y="60" textAnchor="middle">{t}</text></g>
            ))}
          </svg>
          <div className="crew">
            {CREW.map((n) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={n} src={asset(`/work/team/${n}.webp`)} alt="" loading="lazy" />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
