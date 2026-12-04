"use client";

import { useEffect, useRef, useState } from "react";
import { asset } from "@/lib/asset";
import { KINDS } from "../Studio";

const k = KINDS[1];

const CODE = `export default function Hospital() {
  return (
    <Site name="City Hospital">
      <Menu items={["Home", "Services", "Contact"]} />
      <Hero photo="doctor.webp"
        title="See a doctor without the wait." />
      <Button color="#1d5fd1">Book a visit</Button>
      <Prices list={visits} />
      <App screen="Your visit" list={visits}>
        <Button>Book a visit</Button>
      </App>
    </Site>
  );
}`;

/** The code line (counted from 1) that has to be finished before each part appears. */
const AT = { site: 3, menu: 4, hero: 6, button: 7, prices: 8, app: 9, appButton: 11, live: CODE.split("\n").length };

/** What the one team makes, running along the foot of the hero. */
const MAKES = [
  ["Websites", "M3 5h18v14H3zM3 9h18"],
  ["Mobile apps", "M7 3h10v18H7zM11 18h2"],
  ["Online booking", "M4 6h16v14H4zM4 10h16M8 3v5M16 3v5"],
  ["Online payments", "M3 6h18v12H3zM3 10h18"],
  ["Reminders", "M12 3a6 6 0 0 1 6 6v5l2 3H4l2-3V9a6 6 0 0 1 6-6zM10 20h4"],
  ["Staff dashboards", "M4 20V11M10 20V5M16 20v-6M21 20H3"],
];

const paint = (line: string) =>
  line.split(/("[^"]*"?|<\/?[A-Za-z]*|\/?>|\b(?:export|default|function|return)\b)/g).map((part, i) => {
    const kind = part.startsWith('"') ? "str" : /^<|>$/.test(part) ? "tag" : /^(export|default|function|return)$/.test(part) ? "key" : undefined;
    return kind ? <span key={i} className={`bd-${kind}`}>{part}</span> : part;
  });

/** A code editor that types, and the website and app it is building. It plays by itself, on a loop. */
export default function Builder({ children }: { children: React.ReactNode }) {
  const editor = useRef<HTMLPreElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const frame = requestAnimationFrame(() => setProgress(1));
      return () => cancelAnimationFrame(frame);
    }
    // about three seconds of typing, two and a half to look, then again
    let tick = 0;
    const timer = window.setInterval(() => {
      if (document.hidden) return;
      tick = (tick + 1) % 138;
      setProgress(Math.min(1, tick / 75));
    }, 40);
    return () => clearInterval(timer);
  }, []);

  const typed = CODE.slice(0, Math.round(progress * CODE.length));
  const lines = typed.split("\n");
  const done = progress >= 1 ? lines.length : lines.length - 1;
  const has = (part: keyof typeof AT) => done >= AT[part] || undefined;

  // keep the line being typed in view
  useEffect(() => {
    const p = editor.current;
    if (p) p.scrollTop = p.scrollHeight;
  }, [typed]);

  const photo = asset(`/work/${k.photo}.webp`);

  return (
    <section id="top" className="fx-lab fx-deep">
      <div className="bd-pin">
        <div className="fx-wrap bd-grid">
          <div className="fx-in">
            {children}
          </div>

          <div className="bd" data-ui role="img" aria-label="A code editor writing a sample hospital website and app, which appear as the code is typed">
            <div className="bd-code">
              <div className="bd-tabs">
                <i /><i /><i />
                <b>hospital.tsx</b>
                <span>{has("live") ? "✓ Published" : "Typing…"}</span>
              </div>
              <pre ref={editor}>
                {lines.map((line, i) => (
                  <div key={i}>
                    <em>{i + 1}</em>
                    <code>{paint(line)}{i === lines.length - 1 && <u />}</code>
                  </div>
                ))}
              </pre>
            </div>

            <div className="bd-web" data-on={has("site")}>
              <div className="bd-chrome"><i /><i /><i /><span>cityhospital.com</span></div>
              <div className="bd-page">
                <div className="bd-menu" data-on={has("menu")}><b>{k.name}</b><span>Home</span><span>Services</span><span>Contact</span></div>
                <div className="bd-hero" data-on={has("hero")}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={photo} alt="" />
                  <strong>{k.line}</strong>
                  <u data-on={has("button")}>{k.action}</u>
                </div>
                <div className="bd-prices" data-on={has("prices")}>
                  {k.rows.map(([what, price]) => <span key={what}>{what}<b>{price}</b></span>)}
                </div>
              </div>
            </div>

            <p className="bd-box bd-box--a" data-on={has("hero")}><i>✓</i>Design approved</p>
            <p className="bd-box bd-box--b" data-on={has("prices")}><i>↗</i>Website live</p>
            <p className="bd-box bd-box--c" data-on={has("appButton")}><i>●</i>New booking</p>

            <p className="bd-box bd-box--d" data-on={has("button")}><i>$</i>Payment received</p>

            <div className="bd-phone" data-on={has("app")}>
              <div className="bd-screen">
                <s />
                <b>{k.app}</b>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={photo} alt="" />
                {k.rows.map(([what, price]) => <span key={what}>{what}<em>{price}</em></span>)}
                <u data-on={has("appButton")}>{k.action}</u>
              </div>
            </div>
          </div>
        </div>
        <div className="bd-strip">
          {[0, 1].map((n) => (
            <ul key={n} aria-hidden={n === 1 || undefined}>
              {MAKES.map(([label, d]) => (
                <li key={label}><svg viewBox="0 0 24 24" aria-hidden="true"><path d={d} /></svg>{label}</li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
