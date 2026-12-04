"use client";

import { useState } from "react";
import { SITE } from "@/lib/site";

const NEEDS = [
  ["A website", "M6 10h36v28H6zM6 18h36"],
  ["A mobile app", "M15 6h18v36H15zM21 36h6"],
  ["A staff dashboard", "M8 40V22M20 40V10M32 40V28M42 40H4"],
  ["Not sure yet", "M18 18a6 6 0 1 1 9 5c-3 2-3 3-3 6M24 37v1"],
];
const KIND = ["Hospital or clinic", "Pharmacy", "Lab", "Dental clinic", "Something else"];

/** Three short questions, one at a time, with the request building up beside them. */
export default function Contact() {
  const [step, setStep] = useState(0);
  const [need, setNeed] = useState("");
  const [kind, setKind] = useState("");
  const [name, setName] = useState("");
  const [note, setNote] = useState("");

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    const body = `Business: ${name}\nKind: ${kind}\nNeed: ${need}\n\n${note}`;
    window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent("Project enquiry")}&body=${encodeURIComponent(body)}`;
  };

  return (
    <div className="pg ct">
      <section>
        <div className="fx-wrap ct-grid">
          <div className="ct-card" data-up>
            <ol className="ct-steps">
              {["What you need", "Your business", "Your message"].map((x, i) => (
                <li key={x} data-done={i < step || undefined} aria-current={i === step ? "step" : undefined}><i>{i < step ? "✓" : i + 1}</i>{x}</li>
              ))}
            </ol>

            {step === 0 && (
              <fieldset>
                <legend>What do you need?</legend>
                <div className="ct-needs">
                  {NEEDS.map(([label, d]) => (
                    <button key={label} type="button" aria-pressed={need === label} onClick={() => { setNeed(label); setStep(1); }}>
                      <svg viewBox="0 0 48 48" aria-hidden="true"><path d={d} pathLength="1" /></svg>
                      {label}
                    </button>
                  ))}
                </div>
              </fieldset>
            )}

            {step === 1 && (
              <fieldset>
                <legend>What kind of business?</legend>
                <div className="ct-kinds">
                  {KIND.map((x) => <button key={x} type="button" aria-pressed={kind === x} onClick={() => { setKind(x); setStep(2); }}>{x}</button>)}
                </div>
                <button type="button" className="ct-back" onClick={() => setStep(0)}>← Back</button>
              </fieldset>
            )}

            {step === 2 && (
              <form onSubmit={send}>
                <label>Business name<input value={name} onChange={(e) => setName(e.target.value)} required autoComplete="organization" /></label>
                <label>Anything we should know? (optional)<textarea value={note} onChange={(e) => setNote(e.target.value)} rows={4} /></label>
                <div className="ct-actions">
                  <button type="button" className="ct-back" onClick={() => setStep(1)}>← Back</button>
                  <button type="submit" className="sv-go">Send my request</button>
                </div>
                <small>This opens your email app, addressed to {SITE.email}.</small>
              </form>
            )}
          </div>

          <aside className="ct-side" data-up>
            <h2>Your request</h2>
            <dl>
              <div data-set={need ? "" : undefined}><dt>Need</dt><dd>{need || "Not chosen yet"}</dd></div>
              <div data-set={kind ? "" : undefined}><dt>Business</dt><dd>{kind || "Not chosen yet"}</dd></div>
              <div data-set={name ? "" : undefined}><dt>Name</dt><dd>{name || "Not written yet"}</dd></div>
            </dl>
            <p>After you send it, we reply with a quote and a timeline.</p>
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
          </aside>
        </div>
      </section>
    </div>
  );
}
