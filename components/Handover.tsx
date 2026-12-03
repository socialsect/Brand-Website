"use client";

import { useEffect, useRef } from "react";

const ITEMS = [
  ["A plan with dates", "What gets built, what does not, and when you see each part."],
  ["Designs you approve", "Every screen, before any code is written."],
  ["A preview link", "Try the real thing on your own phone while we build it."],
  ["The code", "The repository is yours at handover."],
  ["The accounts", "Hosting, domain and store listings in your name."],
  ["A walkthrough", "We show you how to run it and change it."],
] as const;

/** Scrolling down moves these sideways. Without script, or with reduced motion, they are a plain grid. */
export default function Handover() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rail = el.querySelector<HTMLElement>(".handover__rail")!;
    let frame = 0;
    let travel = 0;
    const paint = () => {
      frame = 0;
      const r = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, -r.top / (r.height - window.innerHeight)));
      rail.style.transform = `translateX(${-p * travel}px)`;
    };
    const queue = () => {
      frame ||= requestAnimationFrame(paint);
    };
    const size = () => {
      travel = Math.max(0, rail.scrollWidth - rail.parentElement!.clientWidth);
      el.style.height = `${window.innerHeight + travel}px`;
      queue();
    };
    el.classList.add("handover--live");
    size();
    window.dispatchEvent(new Event("nexora:layout"));
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", size);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", size);
    };
  }, []);

  // keyboard focus brings an off-screen card into view
  const reveal = (e: React.FocusEvent<HTMLElement>) => e.target.scrollIntoView({ block: "nearest", inline: "center" });

  return (
    <section ref={root} className="handover" aria-labelledby="handover-title">
      <div className="handover__pin">
        <h2 id="handover-title" className="giant">
          What you <em>walk away with.</em>
        </h2>
        <div className="handover__window">
          <ul className="handover__rail" onFocus={reveal}>
            {ITEMS.map(([t, d]) => (
              <li key={t}>
                <h3>{t}</h3>
                <p>{d}</p>
              </li>
            ))}
            <li className="handover__try">
              <h3>Try it now</h3>
              <p>Be the patient, then watch your front desk receive the booking.</p>
              <a className="pill pill--white" href="#work">
                Try the demo
              </a>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
