"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { asset } from "@/lib/asset";

gsap.registerPlugin(ScrollTrigger);

/** One patient, four moments. Names, times and prices are sample data. */
const STEPS = [
  { title: "Emma finds your hospital.", photo: "step-find", alt: "A woman looking something up on her phone", body: "Your website shows the right doctor and the next free time.", who: "Website", message: "A new visitor is viewing Cardiology" },
  { title: "Books in three taps.", photo: "step-book", alt: "Hands tapping on a phone", body: "Doctor, time, confirm. No phone call and no waiting on hold.", who: "Front desk", message: "New booking: 10:30, Cardiology" },
  { title: "Arrives already checked in.", photo: "step-arrive", alt: "The reception desk of a hospital clinic", body: "The app gives a queue number, and your doctor sees who is next.", who: "Doctor's screen", message: "Emma Wilson has arrived" },
  { title: "Gets the report and pays.", photo: "step-pay", alt: "Paying by card on a handheld terminal", body: "Results and the bill arrive on the phone. Your accounts update by themselves.", who: "Billing", message: "$120 received from Emma Wilson" },
];

/**
 * The dark chapter: one box in which the four moments take turns, over a few frames that turn slowly
 * with the scroll. With reduced motion they are an ordinary list.
 */
export default function Journey() {
  const root = useRef<HTMLElement>(null);
  const [live, setLive] = useState(false);
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setLive(true);
  }, []);

  useEffect(() => {
    if (!live || !root.current) return;
    const el = root.current;
    const st = ScrollTrigger.create({
      trigger: el,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (s) => {
        el.style.setProperty("--p", s.progress.toFixed(4));
        setStep(Math.min(STEPS.length - 1, Math.floor(s.progress * STEPS.length)));
      },
    });
    ScrollTrigger.sort();
    ScrollTrigger.refresh();
    window.dispatchEvent(new Event("nexora:layout"));
    return () => {
      st.kill();
    };
  }, [live]);

  return (
    <section ref={root} className={`journey${live ? " journey--live" : ""}`} data-dark="true" aria-labelledby="ride-title">
      <div className="journey__pin">
        {live && (
          <div className="journey__frames" aria-hidden="true">
            {[0, 1, 2, 3, 4].map((i) => (
              <i key={i} style={{ ["--i" as string]: i }} />
            ))}
          </div>
        )}
        <div className="ride__box">
          <h2 id="ride-title" className="ride__title">
            One patient, <em>four steps.</em>
          </h2>
          <div className="ride__photos">
            {STEPS.map((s, i) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={s.photo} className={i === step ? "on" : ""} src={asset(`/work/care/${s.photo}.webp`)} alt={s.alt} aria-hidden={live && i !== step} decoding="async" />
            ))}
          </div>
          <ol className="ride__steps">
            {STEPS.map((s, i) => (
              <li key={s.title} className={i === step ? "on" : ""}>
                <b>
                  Step {i + 1} of {STEPS.length}
                </b>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
                <div className="ride__desk">
                  <span>{s.who}</span>
                  {s.message}
                </div>
              </li>
            ))}
          </ol>
          {live && (
            <div className="ride__bar" aria-hidden="true">
              <i />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
