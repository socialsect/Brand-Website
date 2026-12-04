"use client";

import { useEffect, useState } from "react";
import { BRIEF, SITE } from "@/lib/site";

/** A short enquiry form. It opens as an email to the studio. */
export default function Brief() {
  const [kind, setKind] = useState<string>("both");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [note, setNote] = useState("");
  const [status, setStatus] = useState("");

  useEffect(() => {
    const onPrefill = (e: Event) => {
      const d = (e as CustomEvent<{ kind?: string; note?: string }>).detail;
      if (d?.kind) setKind(d.kind);
      if (d?.note) setNote((now) => now || d.note!);
    };
    window.addEventListener("nexora:prefill", onPrefill);
    return () => window.removeEventListener("nexora:prefill", onPrefill);
  }, []);

  const label = BRIEF.kinds.find((x) => x.id === kind)?.label ?? "";
  const body = () => [`Hi Nexora,`, ``, `We need: ${label}`, ``, note, ``, name, email].join("\n");

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(`Enquiry: ${label}`)}&body=${encodeURIComponent(body())}`;
    setStatus(`Your email app should open. If it does not, write to ${SITE.email}.`);
  };

  // for people with no email app: take the message anywhere
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(body());
      setStatus(`Copied. Paste it into a message to ${SITE.email}.`);
    } catch {
      setStatus(`Copying is blocked here. Please write to ${SITE.email}.`);
    }
  };

  return (
    <section id="contact" className="contact" data-dark="true" aria-labelledby="brief-title">
      <span id="brief" />
      <div className="brief">
        <div className="brief__head">
          <p className="kick">Start here</p>
          <h2 id="brief-title">
            Tell us what <em>you need.</em>
          </h2>
          <p>Tell us about your business. Your message opens as an email, ready to send.</p>
        </div>

        <form className="brief__form" onSubmit={onSubmit}>
          <fieldset className="field">
            <legend className="field__legend">What do you need?</legend>
            <div className="chips">
              {BRIEF.kinds.map((o) => (
                <label key={o.id} className="chip">
                  <input type="radio" name="kind" value={o.id} checked={kind === o.id} onChange={() => setKind(o.id)} />
                  <span>{o.label}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <div className="field field--row">
            <label className="input">
              <span>Your name</span>
              <input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" required />
            </label>
            <label className="input">
              <span>Your email</span>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" required />
            </label>
          </div>
          <label className="input">
            <span>Your message</span>
            <textarea rows={4} value={note} onChange={(e) => setNote(e.target.value)} />
          </label>
          <div className="brief__send">
            <button type="submit" className="pill pill--blue">
              Send message
            </button>
            <button type="button" className="pill" onClick={copy}>
              Copy message
            </button>
            <p className="brief__status" role="status" aria-live="polite">
              {status || `Opens an email to ${SITE.email}.`}
            </p>
          </div>
        </form>
      </div>
    </section>
  );
}
