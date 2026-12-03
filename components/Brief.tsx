"use client";

import { useEffect, useMemo, useState } from "react";
import { BRIEF, SITE } from "@/lib/site";

type Extra = "3d" | "shop" | "cms" | "auth";
type Kind = "website" | "app" | "both";
type Size = "small" | "medium" | "large";
type Timing = "month" | "quarter" | "flex";

function Choice<T extends string>({
  name,
  legend,
  options,
  value,
  onChange,
}: {
  name: string;
  legend: string;
  options: readonly { id: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <fieldset className="field">
      <legend className="field__legend">{legend}</legend>
      <div className="chips">
        {options.map((o) => (
          <label key={o.id} className="chip">
            <input type="radio" name={name} value={o.id} checked={value === o.id} onChange={() => onChange(o.id)} />
            <span>{o.label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

/**
 * The project brief. The finished brief opens as an email to the studio.
 */
export default function Brief() {
  const [kind, setKind] = useState<Kind>("both");
  const [size, setSize] = useState<Size>("medium");
  const [extras, setExtras] = useState<Extra[]>(["3d"]);
  const [timing, setTiming] = useState<Timing>("quarter");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [note, setNote] = useState("");
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const onPrefill = (e: Event) => {
      const k = (e as CustomEvent<{ kind: Kind }>).detail?.kind;
      if (k) setKind(k);
    };
    window.addEventListener("nexora:prefill", onPrefill);
    return () => window.removeEventListener("nexora:prefill", onPrefill);
  }, []);

  const toggle = (x: Extra) => setExtras((cur) => (cur.includes(x) ? cur.filter((e) => e !== x) : [...cur, x]));

  const summary = useMemo(() => {
    const k = BRIEF.kinds.find((x) => x.id === kind)?.label ?? "";
    const s = BRIEF.sizes.find((x) => x.id === size)?.label ?? "";
    const t = BRIEF.timing.find((x) => x.id === timing)?.label ?? "";
    const ex = extras.map((e) => BRIEF.extras.find((x) => x.id === e)?.label).filter(Boolean);
    return { k, s, t, ex };
  }, [kind, size, timing, extras]);

  const [copied, setCopied] = useState("");

  const compose = () => {
    const subject = `Project brief: ${summary.k.toLowerCase()}, ${summary.s.toLowerCase()}`;
    const body = [
      `Hi Nexora,`,
      ``,
      `I would like to talk about a project.`,
      ``,
      `What: ${summary.k}`,
      `Size: ${summary.s}`,
      `Extras: ${summary.ex.length ? summary.ex.join(", ") : "none yet"}`,
      `Timing: ${summary.t}`,
      note ? `\nNotes:\n${note}` : ``,
      ``,
      `${name}`,
      `${email}`,
    ].join("\n");
    return { subject, body };
  };

  // for people with no email app: take the brief anywhere
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(compose().body);
      setCopied(`Copied. Paste it into a message to ${SITE.email}.`);
    } catch {
      setCopied(`Copying is blocked here. Please write to ${SITE.email}.`);
    }
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const { subject, body } = compose();
    window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <section id="contact" className="contact" data-dark="true" aria-labelledby="brief-title">
      <span id="brief" />
      <div className="blobs" data-ui aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
        <i />
        <i />
      </div>
      <div className="brief">
        <div className="brief__head">
          <h2 id="brief-title" className="giant" data-rise>
            Let&rsquo;s <em>work together.</em>
          </h2>
          <p data-rise>Tell us what you need. Your brief opens as an email to us, ready to send.</p>
        </div>

        <form className="brief__form" onSubmit={onSubmit}>
          <Choice name="kind" legend="What are we building?" options={BRIEF.kinds as never} value={kind} onChange={(v) => setKind(v as Kind)} />
          <Choice name="size" legend="How big is it?" options={BRIEF.sizes as never} value={size} onChange={(v) => setSize(v as Size)} />

          <fieldset className="field">
            <legend className="field__legend">Anything extra?</legend>
            <div className="chips">
              {BRIEF.extras.map((o) => (
                <label key={o.id} className="chip">
                  <input type="checkbox" checked={extras.includes(o.id as Extra)} onChange={() => toggle(o.id as Extra)} />
                  <span>{o.label}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <Choice name="timing" legend="When do you need it?" options={BRIEF.timing as never} value={timing} onChange={(v) => setTiming(v as Timing)} />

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
            <span>Anything we should know? (optional)</span>
            <textarea rows={3} value={note} onChange={(e) => setNote(e.target.value)} />
          </label>

          <div className="brief__send">
            <button type="submit" className="pill pill--blue">
              Send the brief
            </button>
            <button type="button" className="pill" onClick={copy}>
              Copy the brief
            </button>
            <p className="brief__status" role="status" aria-live="polite">
              {copied ? `${copied} ` : ""}
              {sent ? `Your email app should open. If it does not, write to ${SITE.email}.` : `Opens an email to ${SITE.email}.`}
            </p>
          </div>
        </form>
      </div>
    </section>
  );
}
