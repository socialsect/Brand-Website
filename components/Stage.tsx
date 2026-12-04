"use client";

import { useEffect, useRef, useState } from "react";
import { asset } from "@/lib/asset";

const Pic = ({ src, alt, eager }: { src: string; alt: string; eager?: boolean }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img src={asset(src)} alt={alt} loading={eager ? "eager" : "lazy"} decoding="async" />
);

/** The views the fixed half moves between. Hospital names, prices and people are sample data. */
const VIEWS = [
  <div key="hello" className="view view--photo">
    <Pic src="/work/care/consult.webp" alt="A doctor talking with an older patient" eager />
  </div>,
  <div key="web" className="view view--web">
    <div className="site" data-ui role="img" aria-label="A sample hospital website home page">
      <div className="site__bar">
        <b>Your Hospital</b>
        <span>Doctors</span>
        <span>Departments</span>
        <u>Book a visit</u>
      </div>
      <div className="site__hero">
        <strong>Care without the waiting.</strong>
        <Pic src="/work/care/doctor.webp" alt="" />
      </div>
      <div className="site__row">
        <span>Cardiology</span>
        <span>Dental</span>
        <span>Lab tests</span>
      </div>
    </div>
  </div>,
  <div key="app" className="view view--app">
    <Pic src="/work/shots/phone.webp" alt="The patient app booking screen" />
  </div>,
  <div key="desk" className="view view--desk">
    <Pic src="/work/shots/dashboard.webp" alt="The staff dashboard with today's patients" />
  </div>,
];

const CHAPTERS = [
  {
    id: "services",
    title: "A website patients can use",
    text: "Someone feels unwell and searches for help. Your website answers three questions straight away.",
    points: ["Which doctor should I see?", "When is the next free time?", "Where do I go and what do I pay?"],
  },
  {
    id: "app",
    title: "An app for your patients",
    text: "They book once and keep everything on their phone.",
    points: ["Book, change or cancel a visit", "Get a reminder before it", "Read lab reports and prescriptions", "Pay the bill"],
  },
  {
    id: "dashboard",
    title: "One screen for your staff",
    text: "Every request from the website and the app arrives in the same place.",
    points: ["Front desk sees who is waiting", "Lab marks the sample and sends the report", "Pharmacy packs the medicines", "Billing takes the payment"],
  },
];

/** Half the screen reads, the other half shows the thing being read about. */
export default function Stage() {
  const root = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(0);

  useEffect(() => {
    const io = new IntersectionObserver(
      (list) => list.forEach((e) => e.isIntersecting && setOn(Number((e.target as HTMLElement).dataset.view))),
      { rootMargin: "-50% 0px -50% 0px" },
    );
    root.current!.querySelectorAll("[data-view]").forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, []);

  return (
    <div ref={root} className="split">
      <div className="split__read">
        <section id="top" className="intro" data-view="0" aria-labelledby="intro-title">
          <h1 id="intro-title">Websites and apps for hospitals</h1>
          <p>Patients find a doctor, book and pay on their phone. Your staff see all of it on one screen.</p>
          <div className="intro__go">
            <a className="pill pill--blue" href="#contact">
              Contact us
            </a>
            <a className="pill" href="#work">
              Try the demo
            </a>
          </div>
          <div className="split__inline">{VIEWS[0]}</div>
        </section>

        {CHAPTERS.map((c, i) => (
          <section key={c.id} id={c.id} className="chap" data-view={i + 1} aria-labelledby={`${c.id}-title`}>
            <h2 id={`${c.id}-title`}>{c.title}</h2>
            <p>{c.text}</p>
            <ul>
              {c.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            <div className="split__inline">{VIEWS[i + 1]}</div>
          </section>
        ))}
      </div>

      <div className="split__stage">
        {VIEWS.map((v, i) => (
          <div key={v.key} className={`split__layer${i === on ? " is-on" : ""}`} aria-hidden={i !== on} inert={i !== on}>
            {v}
          </div>
        ))}
      </div>
    </div>
  );
}
