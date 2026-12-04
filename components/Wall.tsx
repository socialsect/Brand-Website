"use client";

import { useEffect, useState } from "react";
import { asset } from "@/lib/asset";
import { KINDS } from "./Studio";

/** Sample medical websites and apps on a turning stage: one in front, one either side, perfectly mirrored. */
export default function Wall() {
  const [on, setOn] = useState(1);
  const [held, setHeld] = useState(false);

  useEffect(() => {
    if (held || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setInterval(() => !document.hidden && setOn((n) => (n + 1) % KINDS.length), 3400);
    return () => clearInterval(t);
  }, [held]);

  return (
    <div className="show" onPointerEnter={() => setHeld(true)} onPointerLeave={() => setHeld(false)}>
      <div className="show__stage">
        {KINDS.map((k, i) => {
          // 0 in front, 1 to the right, -1 to the left, 2 waiting behind
          const d = ((i - on + KINDS.length + 1) % KINDS.length) - 1;
          const photo = asset(`/work/${k.photo}.webp`);
          return (
            <button
              key={k.id}
              type="button"
              className="show__item"
              data-at={d}
              style={{ ["--tone" as string]: k.tone }}
              onClick={() => setOn(i)}
              aria-label={`Show the sample website and app for ${k.name}`}
              aria-current={d === 0}
              tabIndex={d === 2 ? -1 : 0}
            >
              <span className="show__site" data-ui>
                <span className="show__bar">
                  <b>{k.name}</b>
                  <span>Home</span>
                  <span>About</span>
                  <span>Contact</span>
                </span>
                <span className="show__hero">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={photo} alt="" />
                  <strong>{k.line}</strong>
                  <u>{k.action}</u>
                </span>
              </span>
              <span className="show__phone" data-ui>
                <b>{k.name}</b>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={photo} alt="" />
                {k.rows.map(([what, price]) => (
                  <span key={what}>
                    <i>{what}</i>
                    <em>{price}</em>
                  </span>
                ))}
                <u>{k.action}</u>
              </span>
            </button>
          );
        })}
      </div>
      <p className="show__name" aria-live="off">
        {KINDS.map((k, i) => (
          <button key={k.id} type="button" aria-pressed={i === on} onClick={() => setOn(i)}>
            {k.label}
          </button>
        ))}
      </p>
    </div>
  );
}
