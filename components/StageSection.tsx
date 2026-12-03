"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ACTS, RAIL, SITE } from "@/lib/site";
import { stageStore as store } from "@/lib/stageStore";

gsap.registerPlugin(ScrollTrigger);

const PaperStage = dynamic(() => import("./scene/PaperStage"), { ssr: false });

function hasWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

/**
 * Hero + the four acts. In "live" mode a single sticky WebGL canvas sits behind the whole section
 * and the scroll scrubs the set. Without WebGL (or with reduced motion) the same content renders as
 * flat colour chapters: nothing about the message depends on the 3D.
 */
export default function StageSection() {
  const root = useRef<HTMLElement>(null);
  const [live, setLive] = useState(false);
  const [lowPower, setLowPower] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !hasWebGL()) return;
    const nav = navigator as Navigator & { deviceMemory?: number };
    const weak =
      window.matchMedia("(pointer: coarse)").matches ||
      window.innerWidth < 800 ||
      (nav.deviceMemory ?? 8) <= 4 ||
      (navigator.hardwareConcurrency ?? 8) <= 4;
    setLowPower(weak);
    setLive(true);
  }, []);

  useEffect(() => {
    if (!live || !root.current) return;
    const el = root.current;
    const acts = gsap.utils.toArray<HTMLElement>(el.querySelectorAll("[data-act]"));

    const onMove = (e: PointerEvent) => {
      store.px = (e.clientX / window.innerWidth) * 2 - 1;
      store.py = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    const copies = gsap.utils.toArray<HTMLElement>(el.querySelectorAll(".act__copy"));
    const bridge = el.querySelector<HTMLElement>(".bridge");
    const sm = (a: number, b: number, v: number) => {
      const t = Math.min(1, Math.max(0, (v - a) / (b - a)));
      return t * t * (3 - 2 * t);
    };
    // Each act's words appear once its backdrop has landed, and leave before the next one sweeps in.
    const paintCopy = () => {
      copies.forEach((c, i) => {
        const inn = sm(0.6, 0.95, store.fly[i + 1]);
        const out =
          i === copies.length - 1 ? 1 - sm(0, 0.3, store.close) : 1 - sm(0.02, 0.28, store.fly[i + 2] ?? 0);
        const o = inn * out;
        c.style.opacity = o.toFixed(3);
        c.style.transform = `translateY(${((1 - o) * 22).toFixed(1)}px)`;
      });
      if (bridge) {
        const o = 1 - sm(0, 0.3, store.fly[1]);
        const kids = bridge.children;
        for (let k = 0; k < kids.length; k++) {
          const el = kids[k] as HTMLElement;
          el.style.opacity = o.toFixed(3);
        }
      }
    };
    paintCopy();

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: el,
        start: "top bottom",
        end: "bottom top",
        onToggle: (self) => {
          store.active = self.isActive;
        },
      });
      ScrollTrigger.create({
        trigger: el,
        start: "top top",
        end: "bottom bottom",
        onUpdate: (self) => {
          store.p = self.progress;
        },
      });
      acts.forEach((a, i) => {
        ScrollTrigger.create({
          trigger: a,
          start: "top 100%",
          end: "top 55%",
          onUpdate: (self) => {
            store.fly[i + 1] = self.progress;
            paintCopy();
          },
          onLeaveBack: () => {
            store.fly[i + 1] = 0;
            paintCopy();
          },
        });
        ScrollTrigger.create({
          trigger: a,
          start: "top 80%",
          end: "bottom 40%",
          onUpdate: (self) => {
            store.act[i] = self.progress;
          },
        });
      });
      const tail = el.querySelector<HTMLElement>(".curtain-call");
      if (tail) {
        ScrollTrigger.create({
          trigger: tail,
          start: "top bottom",
          end: "bottom bottom",
          onUpdate: (self) => {
            store.close = self.progress;
            paintCopy();
          },
        });
      }
    }, el);

    return () => {
      window.removeEventListener("pointermove", onMove);
      ctx.revert();
    };
  }, [live]);

  return (
    <section ref={root} id="top" className={`stage${live ? " stage--live" : ""}`} aria-labelledby="hero-title">
      <div className="stage__canvas" aria-hidden="true">
        {live && <PaperStage lowPower={lowPower} />}
      </div>

      <div className="hero" data-ink="light">
        <div className="hero__body">
          <h1 id="hero-title" className="hero__title">
            Websites and apps, cut&nbsp;to&nbsp;fit.
          </h1>
          <p className="hero__lead">
            {SITE.name} is a development studio. We design and build custom websites and mobile apps, from the first
            sketch to the day you go live.
          </p>
          <a className="btn btn--paper hero__cta" href="#brief">
            Start a project
          </a>
        </div>
        <nav className="swatches" aria-label="Page sections">
          {RAIL.map((r) => (
            <a key={r.href} href={r.href} className={`swatch swatch--${r.ground}`}>
              {r.label}
            </a>
          ))}
        </nav>
      </div>

      <div id="process" className="stage__acts">
        <div className="bridge" data-ink="light">
          <h2 className="bridge__title">Four acts, start to launch.</h2>
          <p className="bridge__lead">
            Every Kerf build plays out the same way. Scroll to watch one assemble, from a pencil outline to the lights
            coming up.
          </p>
        </div>
        {ACTS.map((a) => (
          <article key={a.id} className={`act act--${a.id}`} data-act data-ink={a.ink}>
            <div className="act__copy">
              <h3 className="act__title">{a.title}</h3>
              <p className="act__body">{a.body}</p>
            </div>
          </article>
        ))}
        <div className="curtain-call" aria-hidden="true" />
      </div>
    </section>
  );
}
