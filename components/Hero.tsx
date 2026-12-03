"use client";

import dynamic from "next/dynamic";
import { Fragment, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ACTS } from "@/lib/site";
import { stageAt, type Scroll } from "./scene/StudioScene";

gsap.registerPlugin(ScrollTrigger);

/** sample messages a working website or app sends, two on each side */
const NOTICES = [
  ["New appointment", "Cardiology, 10:30 am"],
  ["Lab report ready", "Sent to the patient"],
  ["Payment received", "Consultation fee"],
  ["Refill request", "Pharmacy counter"],
] as const;

const StudioScene = dynamic(() => import("./scene/StudioScene"), { ssr: false });

const clamp = (v: number) => Math.min(1, Math.max(0, v));

/**
 * Hero + the build story. A plain headline sits above a framed 3D studio. Scrolling opens the frame to the
 * whole screen, then the same laptop and phone go from sketch to design to code to launch.
 * Without WebGL, or with reduced motion, the same words render as an ordinary page.
 */
export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const scroll = useRef<Scroll>({ p: 0 });
  const [live, setLive] = useState(false);
  const [low, setLow] = useState(false);
  const [active, setActive] = useState(true);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const probe = document.createElement("canvas");
    if (!probe.getContext("webgl2")) return;
    setLow(window.innerWidth < 800 || (navigator.hardwareConcurrency ?? 8) <= 4);
    setLive(true);
  }, []);

  useEffect(() => {
    const el = root.current;
    if (!live || !el) return;
    const pin = el.querySelector<HTMLElement>(".hero3d__pin")!;
    const view = el.querySelector<HTMLElement>(".hero3d__view")!;
    const intro = el.querySelector<HTMLElement>(".hero3d__intro")!;
    const steps = Array.from(el.querySelectorAll<HTMLElement>(".hero3d__step"));

    const paint = (p: number) => {
      scroll.current.p = p;
      const o = clamp((p - 0.04) / 0.2);
      const k = 1 - o * o * (3 - 2 * o);
      const m = Math.max(16, Math.min(48, window.innerWidth * 0.025));
      const foot = Math.max(m, 52);
      pin.style.setProperty("--side", `${m}px`);
      pin.style.setProperty("--foot", `${foot}px`);
      pin.querySelector<HTMLElement>(".notices")!.style.opacity = String(clamp(1 - p / 0.06));
      el.querySelector<HTMLElement>(".hero3d__plus")!.style.opacity = String(clamp(1 - p / 0.04));
      const top = intro.offsetTop + intro.offsetHeight + 8;
      pin.style.setProperty("--top", `${top}px`);
      view.style.clipPath = `inset(${(top * k).toFixed(1)}px ${(m * k).toFixed(1)}px ${(foot * k).toFixed(1)}px round ${(24 * k).toFixed(1)}px)`;
      const scene = view.firstElementChild as HTMLElement | null;
      if (scene) scene.style.transform = `translateY(${(((top - foot) / 2) * k).toFixed(1)}px)`;
      intro.style.opacity = String(clamp(1 - (p - 0.03) / 0.08));
      intro.style.visibility = p > 0.12 ? "hidden" : "visible";
      const open = p > 0.17;
      pin.dataset.dark = String(open);
      pin.style.backgroundColor = open ? "#141414" : "#f9f9fb";
      const stage = stageAt(p);
      const done = clamp((p - 0.86) / 0.07);
      const finale = pin.querySelector<HTMLElement>(".finale")!;
      finale.style.opacity = String(done);
      finale.style.transform = `translateY(${(1 - done) * 40}px)`;
      finale.style.visibility = done > 0 ? "visible" : "hidden";
      steps.forEach((s, i) => s.classList.toggle("is-on", i === stage && p > 0.22 && p < 0.79));
    };

    const st = ScrollTrigger.create({
      trigger: el,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => paint(self.progress),
      onRefresh: (self) => paint(self.progress),
    });
    const seen = ScrollTrigger.create({
      trigger: el,
      start: "top bottom",
      end: "bottom top",
      onToggle: (self) => setActive(self.isActive),
    });
    paint(st.progress);
    return () => {
      st.kill();
      seen.kill();
    };
  }, [live]);

  return (
    <section ref={root} id="top" className={`hero3d${live ? " hero3d--live" : ""}`} aria-labelledby="hero-title">
      <div className="hero3d__pin">
        <div className="hero3d__intro">
          <h1 id="hero-title" className="hero3d__title">
            {["We", "build", "websites", "and", "mobile", "apps."].map((w, i) => (
              <Fragment key={w}>
                <span className="hw">
                  <span className={i === 2 || i > 3 ? "hw__in hw__in--blue" : "hw__in"} style={{ animationDelay: `${1.25 + i * 0.09}s` }}>
                    {w}
                  </span>
                </span>{" "}
              </Fragment>
            ))}
          </h1>
          <div className="hero3d__side">
            <p>Custom design and development, from the first sketch to the day you go live.</p>
            <a className="hero3d__cta" href="#brief">
              Start a project
            </a>
          </div>
        </div>

        <div
          className="hero3d__view"
          role="img"
          aria-label="A laptop and a phone showing a sample hospital app as it is sketched, designed, coded and launched"
        >
          {live && <StudioScene scroll={scroll} active={active} low={low} />}
        </div>

        {live && (
          <div className="notices" aria-hidden="true">
            {[NOTICES.slice(0, 2), NOTICES.slice(2)].map((side, s) => (
              <ul key={s}>
                {side.map(([title, text], i) => (
                  <li key={title} style={{ animationDelay: `${2.5 + (s + i * 2) * 0.18}s` }}>
                    <div>
                      <i />
                      <p>
                        <b>{title}</b>
                        <span>{text}</span>
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        )}

        <div className="plus hero3d__plus" aria-hidden="true">
          <i />
          <i />
          <span>Scroll to explore</span>
          <i />
          <i />
        </div>

        {live && (
          <div className="finale">
            <p>Live. On every screen.</p>
            <a className="pill pill--blue" href="#contact">
              Build mine
            </a>
          </div>
        )}

        <ol id="process" className="hero3d__steps">
          {ACTS.map((a) => (
            <li key={a.id} className="hero3d__step">
              <h2>{a.title}</h2>
              <p>{a.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
