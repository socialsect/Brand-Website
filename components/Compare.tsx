"use client";

import { useEffect, useRef } from "react";
import { asset } from "@/lib/asset";

const PHOTO = asset("/work/care/bp.webp");

/** One sample hospital site, drawn the old way and the new way. Drag to compare. */
export default function Compare() {
  const box = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const set = (v: number) => box.current?.style.setProperty("--cut", `${v}%`);

  // sweep the handle once when it first comes into view, so people see it can move
  useEffect(() => {
    const el = box.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    let touched = false;
    const stop = () => {
      touched = true;
      cancelAnimationFrame(frame);
    };
    el.addEventListener("pointerdown", stop);
    el.addEventListener("keydown", stop);
    const seen = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting || touched) return;
        seen.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const k = Math.min(1, (now - start) / 2200);
          const v = 50 + Math.sin(k * Math.PI * 2) * 32;
          set(v);
          if (input.current) input.current.value = String(v);
          if (k < 1 && !touched) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );
    seen.observe(el);
    return () => {
      seen.disconnect();
      cancelAnimationFrame(frame);
      el.removeEventListener("pointerdown", stop);
      el.removeEventListener("keydown", stop);
    };
  }, []);

  return (
    <section className="compare" aria-labelledby="compare-title">
      <h2 id="compare-title" className="giant" data-rise>
        Drag to see <em>the difference.</em>
      </h2>
      <div ref={box} className="compare__box">
        <div className="compare__new" data-ui>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={PHOTO} alt="A nurse taking a patient's blood pressure" loading="lazy" />
          <div>
            <strong>Care without the waiting.</strong>
            <span>Book a visit</span>
          </div>
        </div>
        <div className="compare__old" data-ui aria-hidden="true">
          <p className="compare__oldbar">Welcome to our hospital website!!!</p>
          <p className="compare__oldlinks">Home | About Us | Departments | Gallery | Contact</p>
          <div className="compare__oldbody">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={PHOTO} alt="" loading="lazy" />
            <p>
              We are a hospital. We treat patients. Please download the doctor timings (PDF, 14 MB) or call during office hours to ask for an appointment. Best viewed on desktop.
            </p>
          </div>
        </div>
        <i className="compare__handle" aria-hidden="true" />
        <input
          ref={input}
          type="range"
          min="0"
          max="100"
          defaultValue="50"
          aria-label="Compare the old design with the new one"
          onChange={(e) => set(Number(e.target.value))}
        />
      </div>
      <p className="compare__note">A made-up hospital, drawn both ways, to show what a redesign changes.</p>
    </section>
  );
}
