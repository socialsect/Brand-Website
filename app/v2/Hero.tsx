"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { useEffect, useRef } from "react";
import { SITE } from "@/lib/site";
import { Stop } from "./Dot";
import { to } from "./to";
import Trio from "./Trio";

const KEYS = [14, 14, 13, 12, 8];
const LINES = ["We build", "websites", "and apps."];

/** Each letter on its own, so it can rise in turn and answer the pointer. */
const Letters = ({ text, from }: { text: string; from: number }) =>
  [...text].map((c, i) =>
    c === " " ? " " : (
      <span key={i} className="ch" data-dot={c === "." || undefined} style={{ ["--n" as string]: from + i }}>{c === "." ? <Stop /> : c}</span>
    ),
  );

/*
 * One continuous shot. The page you land on is the screen of a device: scrolling pulls the camera
 * back to show it, and the next section, in the reversed colours, rises from below.
 */
export default function Hero() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);

    const lenis = new Lenis({ lerp: 0.09 });
    const tick = (time: number) => lenis.raf(time * 1000);
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    el.classList.add("is-3d");

    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const letters = [...el.querySelectorAll<HTMLElement>(".ch")];
    const tilt = el.querySelector<HTMLElement>(".tilt")!;
    const lean = { x: gsap.quickTo(tilt, "rotationY", { duration: 1.1, ease: "power3" }), y: gsap.quickTo(tilt, "rotationX", { duration: 1.1, ease: "power3" }) };
    let frame = 0;
    const move = (e: PointerEvent) => {
      const pulled = Math.min(1, window.scrollY / (window.innerHeight * 1.2));
      lean.x((e.clientX / window.innerWidth - 0.5) * 14 * pulled);
      lean.y((0.5 - e.clientY / window.innerHeight) * 8 * pulled);
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const reach = window.innerWidth * 0.16;
        const boxes = letters.map((l) => l.getBoundingClientRect());
        letters.forEach((l, i) => {
          const b = boxes[i];
          const near = Math.max(0, 1 - Math.hypot(e.clientX - b.left - b.width / 2, (e.clientY - b.top - b.height / 2) * 0.8) / reach);
          l.style.setProperty("--near", near.toFixed(2));
        });
      });
    };
    if (fine) window.addEventListener("pointermove", move, { passive: true });

    const ctx = gsap.context(() => {
      const wide = window.matchMedia("(orientation: landscape)").matches;
      gsap.set(".rig", { transformOrigin: "50% 50% 0" });
      const shot = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: el, start: "top top", end: "bottom bottom", scrub: 0.6, invalidateOnRefresh: true },
      });
      shot
        // the camera pulls back: what was the whole page turns out to be one screen
        .to(".rig", { scale: wide ? 0.6 : 0.68, z: 0, rotationX: wide ? -9 : -4, y: () => window.innerHeight * (wide ? -0.07 : -0.03), duration: 4, ease: "power2.inOut" }, 0)
        // a laptop screen stays square to its lid; only the phone shape rounds off (px, so GSAP cannot mix units)
        .to(".screen", { borderRadius: wide ? 0 : () => window.innerWidth * 0.09, duration: 2 }, 0)
        .to(".cue", { opacity: 0, duration: 0.4 }, 0)
        // it turns a little, so the depth can be seen
        .to(".rig", { rotationY: wide ? -24 : -18, rotationX: wide ? -13 : -6, scale: wide ? 0.46 : 0.55, duration: 2.6, ease: "sine.inOut" }, 3.6)
        .fromTo(".glare", { xPercent: -120 }, { xPercent: 120, duration: 5, ease: "sine.inOut" }, 1.4)
        .to(".floor", { opacity: 1, duration: 2 }, 2)
        // and keeps drifting away while the next page rises over it
        .to(".rig", { scale: 0.26, y: () => window.innerHeight * -0.28, rotationY: wide ? -34 : -26, duration: 3.4, ease: "power1.in" }, 6.2)
        .fromTo(".next", { yPercent: 118 }, { yPercent: 0, duration: 3.4, ease: "power2.out" }, 6.4);
      // one story on the risen page: laptop, then phone, then the front desk
      const mid = wide ? { xPercent: 41, yPercent: 0, scale: 1.3 } : { xPercent: 0, yPercent: 42, scale: 1 };
      shot
        .fromTo(".t-laptop", { ...mid, y: "24svh", rotationX: 30, rotationY: -28 }, { ...mid, y: 0, rotationX: 0, rotationY: 0, duration: 2.4, ease: "power3.out" }, 8)
        .fromTo(".s1 > span", { yPercent: 110 }, { yPercent: 0, duration: 0.8, ease: "power3.out" }, 8.6)
        .to(".t-laptop", { xPercent: 0, yPercent: 0, scale: 1, duration: 1.4, ease: "power2.inOut" }, 11)
        .to(".s1 > span", { yPercent: -110, duration: 0.5 }, 11)
        .fromTo(".s2 > span", { yPercent: 110 }, { yPercent: 0, duration: 0.8, ease: "power3.out" }, 11.4)
        .fromTo(".t-phone", { autoAlpha: 0, y: "60svh", rotationY: -75, rotationZ: 12 }, { autoAlpha: 1, y: 0, rotationY: 0, rotationZ: 0, duration: 1.6, ease: "power3.out" }, 11.2)
        .to(".t-book .t-ask", { scale: 0.9, duration: 0.2 }, 13.1)
        .fromTo(".t-book .t-done", { clipPath: "circle(0% at 50% 50%)" }, { clipPath: "circle(75% at 50% 50%)", duration: 0.5 }, 13.3)
        .fromTo(".t-done path", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.5 }, 13.6)
        .to(".s2 > span", { yPercent: -110, duration: 0.5 }, 14.1)
        .fromTo(".s3 > span", { yPercent: 110 }, { yPercent: 0, duration: 0.8, ease: "power3.out" }, 14.5)
        .fromTo(".t-desk", { autoAlpha: 0, x: "30vw", rotationY: 55 }, { autoAlpha: 1, x: 0, rotationY: 0, duration: 1.6, ease: "power3.out" }, 14.1)
        .fromTo(".t-send", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.1 }, 15.4)
        .fromTo(".t-send path", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.1, ease: "power1.inOut" }, 15.4)
        .fromTo(".t-fresh", { autoAlpha: 0, xPercent: -35, scale: 1.15 }, { autoAlpha: 1, xPercent: 0, scale: 1, duration: 0.8, ease: "back.out(1.6)" }, 16.3)
        .fromTo(".same", { yPercent: 110 }, { yPercent: 0, duration: 0.8, ease: "power3.out" }, 16.8)
        .to({}, { duration: 1 });
    }, el);

    return () => {
      ctx.revert();
      window.removeEventListener("pointermove", move);
      cancelAnimationFrame(frame);
      gsap.ticker.remove(tick);
      lenis.destroy();
      el.classList.remove("is-3d");
    };
  }, []);

  return (
    <div ref={root} className="film">
      <div className="stage">
        <div className="floor" aria-hidden="true" />
        <div className="tilt">
        <div className="rig">
          <div className="shell" aria-hidden="true"><i className="cam" /></div>

          <section className="screen" aria-label="Introduction">
            <header className="bar">
              <b>{SITE.name}</b>
              <nav aria-label="Pages">
                <a href={to("/services")}>Services</a>
                <a href={to("/samples")}>Work</a>
                <a href={to("/process")}>Process</a>
                <a href={to("/contact")}>Start a project</a>
              </nav>
            </header>
            <h1 aria-label="We build websites and apps.">
              {LINES.map((line, i) => (
                <span key={line} className="mask" aria-hidden="true">
                  <span><Letters text={line} from={i * 8} /></span>
                </span>
              ))}
            </h1>
            <div className="foot">
              <p>One team designs and builds them, so your business looks as good online as it does in person.</p>
              <span className="cue" aria-hidden="true"><i />Scroll</span>
            </div>
            <span className="glare" aria-hidden="true" />
          </section>

          <div className="deck" aria-hidden="true">
            <div className="keys">
              {KEYS.map((n, row) => (
                <p key={row}>{Array.from({ length: n }, (_, i) => <i key={i} data-wide={(row === 4 && i === 3) || undefined} />)}</p>
              ))}
            </div>
            <span className="pad" /><span className="spill" /><span className="lip" />
          </div>
        </div>
        </div>
        <span className="open" aria-hidden="true"><b>{SITE.name}</b></span>

        <Trio />
      </div>
    </div>
  );
}
