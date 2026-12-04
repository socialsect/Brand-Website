"use client";

import { useEffect, useState } from "react";
import { asset } from "@/lib/asset";

/** Sample designs. The names, prices and times are made up to show the idea. */
export const KINDS = [
  { id: "pharmacy", label: "Pharmacy", name: "City Pharmacy", photo: "care/pills", tone: "#0f6b5c", line: "Your medicines, ready when you are.", action: "Order now", app: "Your order", rows: [["Monthly refill", "$48"], ["Pain relief", "$9"], ["Vitamins", "$14"]] },
  { id: "hospital", label: "Hospital", name: "City Hospital", photo: "care/consult", tone: "#1d5fd1", line: "See a doctor without the wait.", action: "Book a visit", app: "Your visit", rows: [["Heart check", "$120"], ["General visit", "$60"], ["Eye check", "$45"]] },
  { id: "lab", label: "Lab", name: "Clear Path Lab", photo: "care/lab", tone: "#7a2f6b", line: "Test today, report on your phone.", action: "Book a test", app: "Your tests", rows: [["Blood test", "$35"], ["Sugar test", "$12"], ["Full body", "$90"]] },
  { id: "dental", label: "Dental clinic", name: "Bright Smile Dental", photo: "care/dental", tone: "#155e75", line: "A calmer visit to the dentist.", action: "Book a visit", app: "Your visit", rows: [["Dental check", "$40"], ["Cleaning", "$70"], ["Filling", "$95"]] },
] as const;

/** The first screen is the proof: type a business name and see its website and app. */
export default function Studio() {
  const [i, setI] = useState(0);
  const [typed, setTyped] = useState("");
  const [touched, setTouched] = useState(false);
  const k = KINDS[i];
  const name = typed.trim() || k.name;

  // shows the four kinds in turn until the visitor takes over
  useEffect(() => {
    if (touched || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setInterval(() => !document.hidden && setI((n) => (n + 1) % KINDS.length), 3200);
    return () => clearInterval(t);
  }, [touched]);

  // the scroll story below builds the same name
  useEffect(() => {
    window.dispatchEvent(new CustomEvent("nexora:name", { detail: typed.trim() }));
  }, [typed]);

  const photo = asset(`/work/${k.photo}.webp`);
  const ask = () =>
    window.dispatchEvent(new CustomEvent("nexora:prefill", { detail: { kind: "both", note: `${name} (${k.label.toLowerCase()}) needs a website and an app.` } }));

  return (
    <section id="sample" className="studio" aria-labelledby="studio-title">
      <p className="kick">Try it now</p>
      <h2 id="studio-title">
        See how yours <em>could look.</em>
      </h2>
      <p>Type your clinic or pharmacy name and pick what you do.</p>

      <div className="studio__controls">
        <input
          value={typed}
          maxLength={22}
          onChange={(e) => {
            setTyped(e.target.value);
            setTouched(true);
          }}
          onFocus={() => setTouched(true)}
          placeholder="Your clinic or pharmacy"
          aria-label="Your clinic or pharmacy"
        />
        <div role="group" aria-label="Kind of practice">
          {KINDS.map((x, n) => (
            <button
              key={x.id}
              type="button"
              aria-pressed={n === i}
              onClick={() => {
                setI(n);
                setTouched(true);
              }}
            >
              {x.label}
            </button>
          ))}
        </div>
      </div>

      <div className="studio__field">
        <div className="studio__devices" style={{ ["--tone" as string]: k.tone }} data-ui role="img" aria-label={`Sample website and app for ${name}`}>
          <div className="mock-web">
            <div className="mock-web__chrome">
              <i />
              <i />
              <i />
              <span>{name.toLowerCase().replace(/[^a-z0-9]+/g, "") || "yourname"}.com</span>
            </div>
            <div key={k.id} className="mock-web__page">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={photo} alt="" />
              <div className="mock-web__bar">
                <b>{name}</b>
                <span>Home</span>
                <span>About</span>
                <span>Contact</span>
              </div>
              <div className="mock-web__hero">
                <strong>{k.line}</strong>
                <u>{k.action}</u>
              </div>
            </div>
          </div>
          <div className="mock-app">
            <div key={k.id} className="mock-app__page">
              <b>{name}</b>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={photo} alt="" />
              <strong>{k.app}</strong>
              {k.rows.map(([what, price]) => (
                <span key={what}>
                  {what}
                  <em>{price}</em>
                </span>
              ))}
              <u>{k.action}</u>
            </div>
          </div>
        </div>
      </div>

      <div className="studio__after">
        <p>This is a quick sample. Yours is designed from the start for your business.</p>
        <a className="pill pill--blue" href="#contact" onClick={ask}>
          Build this for me
        </a>
      </div>
    </section>
  );
}
