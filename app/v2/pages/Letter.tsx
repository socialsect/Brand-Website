"use client";

import { useEffect, useState } from "react";
import { SITE } from "@/lib/site";

const NEEDS = { website: "a website", store: "an online store", app: "a mobile app", dashboard: "a dashboard", unsure: "some advice" };
const WHEN = ["within a month", "in one to three months", "whenever it is right"];

/** The enquiry is a letter with blanks in it, so the visitor writes a message, not a form. */
export default function Letter() {
  const [v, set] = useState({ name: "", business: "", need: "website", when: WHEN[1], email: "", more: "" });
  const [state, setState] = useState<"" | "sending" | "sent" | "copied" | "failed" | "opened">("");
  const put = (key: keyof typeof v) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => set((x) => ({ ...x, [key]: e.target.value }));

  // arriving from "Ask about this" fills the need in
  useEffect(() => {
    const need = new URLSearchParams(window.location.search).get("need");
    if (!need || !Object.hasOwn(NEEDS, need)) return;
    const frame = requestAnimationFrame(() => set((x) => ({ ...x, need })));
    return () => cancelAnimationFrame(frame);
  }, []);

  const message = `Hi, I'm ${v.name || "..."} from ${v.business || "..."}.\nI need ${NEEDS[v.need as keyof typeof NEEDS]}, ${v.when}.\nYou can reach me at ${v.email || "..."}.${v.more ? `\n\n${v.more}` : ""}`;

  const send = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!SITE.formEndpoint) {
      window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(`New project: ${v.business}`)}&body=${encodeURIComponent(message)}`;
      setState("opened");
      return;
    }
    setState("sending");
    try {
      const reply = await fetch(SITE.formEndpoint, { method: "POST", headers: { Accept: "application/json", "Content-Type": "application/json" }, body: JSON.stringify({ ...v, message }) });
      setState(reply.ok ? "sent" : "failed");
    } catch {
      setState("failed");
    }
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(`To: ${SITE.email}\n\n${message}`);
      setState("copied");
    } catch {
      setState("failed");
    }
  };

  // each blank is as wide as what is in it
  const size = (text: string, hint: string) => ({ ["--ch" as string]: Math.max((text || hint).length, 4) });

  return (
    <section className="lt" aria-label="Your message">
      <form onSubmit={send}>
        <p className="lt-text">
          Hi, I&rsquo;m{" "}
          <input aria-label="Your name" required autoComplete="name" placeholder="your name" value={v.name} onChange={put("name")} style={size(v.name, "your name")} />{" "}
          from{" "}
          <input aria-label="Your business" required autoComplete="organization" placeholder="your business" value={v.business} onChange={put("business")} style={size(v.business, "your business")} />.
          I need{" "}
          <select aria-label="What you need" value={v.need} onChange={put("need")}>
            {Object.entries(NEEDS).map(([id, label]) => <option key={id} value={id}>{label}</option>)}
          </select>
          ,{" "}
          <select aria-label="When you need it" value={v.when} onChange={put("when")}>
            {WHEN.map((w) => <option key={w}>{w}</option>)}
          </select>
          . You can reach me at{" "}
          <input aria-label="Your email" type="email" required autoComplete="email" placeholder="your email" value={v.email} onChange={put("email")} style={size(v.email, "your email")} />.
        </p>
        <label className="lt-more">
          Anything else we should know? <span>Optional</span>
          <textarea rows={3} value={v.more} onChange={put("more")} />
        </label>
        <div className="lt-acts">
          <button type="submit" className="pg-btn" disabled={state === "sending"}>{state === "sending" ? "Sending" : "Send my message"}</button>
          <button type="button" className="lt-copy" onClick={copy}>Copy it instead</button>
        </div>
        <p className="lt-state" role="status">
          {state === "sent" && "Sent. We will write back to you."}
          {state === "opened" && "Your email app should now be open with the message. If nothing happened, use “Copy it instead”."}
          {state === "copied" && `Copied. Paste it into an email to ${SITE.email}.`}
          {state === "failed" && `That did not go through. Please write to us at ${SITE.email}.`}
          {state === "" && !SITE.formEndpoint && "Sending opens your email app with the message ready."}
        </p>
      </form>
    </section>
  );
}
