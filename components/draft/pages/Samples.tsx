"use client";

import { useState } from "react";
import { asset } from "@/lib/asset";
import { KINDS } from "../../Studio";

/** Pick a kind of business, then use its sample app: tick what you want and the total adds up. */
export default function Samples() {
  const [at, setAt] = useState(1);
  const [picked, setPicked] = useState<string[]>([]);
  const k = KINDS[at];
  const photo = asset(`/work/${k.photo}.webp`);
  const total = k.rows.filter(([w]) => picked.includes(w)).reduce((sum, [, price]) => sum + Number(price.replace(/\D/g, "")), 0);
  const choose = (i: number) => { setAt(i); setPicked([]); };
  const toggle = (w: string) => setPicked(picked.includes(w) ? picked.filter((x) => x !== w) : [...picked, w]);

  return (
    <div className="pg sp">
      <section className="sp-stage" style={{ ["--tone" as string]: k.tone }}>
        <div className="fx-wrap">
          <div className="sp-head" data-up>
            <h2>Choose your kind of business.</h2>
            <p>The website and the app below change with it.</p>
          </div>
          <div className="sp-pick" role="group" aria-label="Kind of business">
            {KINDS.map((x, i) => (
              <button key={x.id} type="button" aria-pressed={i === at} onClick={() => choose(i)}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={asset(`/work/${x.photo}.webp`)} alt="" />
                <span>{x.label}</span>
              </button>
            ))}
          </div>

          <div className="sp-show">
            <div className="sp-web" key={k.id} data-ui>
              <p className="sv-bar"><i /><i /><i /><span>{k.name.toLowerCase().replace(/[^a-z]/g, "")}.com</span></p>
              <p className="sv-menu"><b>{k.name}</b><span>Home</span><span>About</span><span>Contact</span></p>
              <div className="sp-hero">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={photo} alt="" />
                <b>{k.line}</b>
                <u>{k.action}</u>
              </div>
              <p className="sp-rows">{k.rows.map(([w, price]) => <span key={w}>{w}<b>{price}</b></span>)}</p>
            </div>

            <div className="sp-phone">
              <s aria-hidden="true" />
              <b>{k.app}</b>
              <span>Tap to add</span>
              {k.rows.map(([w, price]) => (
                <button key={w} type="button" className="sp-item" aria-pressed={picked.includes(w)} onClick={() => toggle(w)}>
                  <i aria-hidden="true">{picked.includes(w) ? "✓" : "+"}</i>{w}<em>{price}</em>
                </button>
              ))}
              <p className="sp-total" role="status">Total<b>${total}</b></p>
              <a className="sv-go" href={asset("/contact")}>I want this</a>
            </div>
          </div>
          <p className="sp-note">Sample screens. Names and prices are made up.</p>
        </div>
      </section>

      <section className="sp-flow">
        <div className="fx-wrap">
          <h2 data-up>What happens after a tap</h2>
          <ol>
            {[["Customer taps", "M20 6v22l6-6 5 11 5-2-5-11h9z"], ["Your desk is told", "M24 8a11 11 0 0 1 11 11v9l4 6H9l4-6v-9A11 11 0 0 1 24 8zM20 39a4 4 0 0 0 8 0"], ["A reminder goes out", "M8 12h32v24H8zM8 14l16 12 16-12"], ["They arrive on time", "M24 6a18 18 0 1 1-.1 0M24 14v11l8 5"]].map(([t, d]) => (
              <li key={t} data-up>
                <svg viewBox="0 0 48 48" aria-hidden="true"><path d={d} pathLength="1" /></svg>
                <b>{t}</b>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </div>
  );
}
