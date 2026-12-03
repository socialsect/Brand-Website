"use client";

import { useRef } from "react";

export type Extra = "3d" | "shop" | "cms" | "auth";

type Props = {
  /** which devices to show */
  show?: "browser" | "phone" | "both";
  /** how many content cards sit in the browser (1..3) */
  cards?: number;
  /** extra stickers floating above the stack */
  extras?: Extra[];
  /** layer separation in px; 0 = fully assembled */
  gap?: number;
  className?: string;
  label?: string;
};

function Sticker({ id, i }: { id: Extra; i: number }) {
  const pos = [
    { left: "-1.2em", top: "-1.6em" },
    { right: "-1.4em", top: "-2.4em" },
    { left: "-2.4em", bottom: "2.6em" },
    { right: "-2em", bottom: "-1.4em" },
  ][i % 4];
  return (
    <span className={`sticker sticker--${id}`} style={{ ...pos, ["--z" as string]: `${5 + i}` }} aria-hidden="true">
      <svg viewBox="0 0 40 40" width="100%" height="100%">
        {id === "3d" && (
          <>
            <polygon points="20,5 34,12 20,19 6,12" fill="#ffffff" />
            <polygon points="6,12 20,19 20,35 6,28" fill="#0a0a0a" />
            <polygon points="34,12 20,19 20,35 34,28" fill="#695af2" />
          </>
        )}
        {id === "shop" && (
          <>
            <rect x="7" y="14" width="26" height="20" fill="#0a0a0a" />
            <path d="M14 14 V11 a6 6 0 0 1 12 0 V14" fill="none" stroke="#0a0a0a" strokeWidth="3" />
            <circle cx="15" cy="21" r="2" fill="#ffffff" />
            <circle cx="25" cy="21" r="2" fill="#ffffff" />
          </>
        )}
        {id === "cms" && (
          <>
            <rect x="6" y="8" width="28" height="5" fill="#0a0a0a" />
            <rect x="6" y="18" width="20" height="5" fill="#0a0a0a" />
            <rect x="6" y="28" width="24" height="5" fill="#ff3b1f" />
          </>
        )}
        {id === "auth" && (
          <>
            <rect x="8" y="18" width="24" height="16" fill="#0a0a0a" />
            <path d="M13 18 V13 a7 7 0 0 1 14 0 V18" fill="none" stroke="#0a0a0a" strokeWidth="3.4" />
            <circle cx="20" cy="26" r="2.6" fill="#ffffff" />
          </>
        )}
      </svg>
    </span>
  );
}

/**
 * A device built from stacked paper layers in real CSS 3D.
 * Layers separate (exploded view) according to `gap`; the whole stack tilts with the pointer.
 */
export default function PaperObject({ show = "both", cards = 3, extras = [], gap = 22, className = "", label }: Props) {
  const stage = useRef<HTMLDivElement>(null);

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = stage.current;
    if (!el || e.pointerType === "touch") return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty("--ry", `${(x * 16).toFixed(2)}deg`);
    el.style.setProperty("--rx", `${(-y * 12).toFixed(2)}deg`);
  };
  const onLeave = () => {
    stage.current?.style.setProperty("--ry", "0deg");
    stage.current?.style.setProperty("--rx", "0deg");
  };

  const showB = show === "browser" || show === "both";
  const showP = show === "phone" || show === "both";

  return (
    <div
      data-ui
      className={`paper3d ${className}`}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      role="img"
      aria-label={label ?? "A website and an app, drawn as layers of cut paper"}
    >
      <div ref={stage} className="paper3d__stage" style={{ ["--gap" as string]: `${gap}px` }}>
        {showB && (
          <div className={`pdev pdev--browser${showP ? "" : " pdev--solo"}`}>
            <svg aria-hidden="true" focusable="false" className="pl" style={{ ["--i" as string]: 0, background: "#fff", inset: 0, borderRadius: "1.1em" }} />
            <svg aria-hidden="true" focusable="false" className="pl" style={{ ["--i" as string]: 1, background: "#0a0a0a", left: 0, right: 0, top: 0, height: "3em", borderRadius: "1.1em 1.1em 0.4em 0.4em" }} />
            <svg aria-hidden="true" focusable="false" className="pl dot" style={{ ["--i" as string]: 2, left: "1.3em", top: "1.05em", background: "#ff3b1f" }} />
            <svg aria-hidden="true" focusable="false" className="pl dot" style={{ ["--i" as string]: 2, left: "2.5em", top: "1.05em", background: "#fff" }} />
            <svg aria-hidden="true" focusable="false" className="pl dot" style={{ ["--i" as string]: 2, left: "3.7em", top: "1.05em", background: "#695af2" }} />
            <svg aria-hidden="true" focusable="false" className="pl" style={{ ["--i" as string]: 3, background: "#695af2", left: "2.2em", right: "2.2em", top: "4.2em", height: "9em", borderRadius: "0.9em" }} />
            <svg aria-hidden="true" focusable="false" className="pl" style={{ ["--i" as string]: 4, background: "#0a0a0a", left: "3.4em", width: "13em", top: "15em", height: "0.8em", borderRadius: "0.4em" }} />
            <svg aria-hidden="true" focusable="false" className="pl" style={{ ["--i" as string]: 4, background: "#0a0a0a", left: "3.4em", width: "9em", top: "16.6em", height: "0.8em", borderRadius: "0.4em" }} />
            {Array.from({ length: Math.max(1, Math.min(3, cards)) }, (_, k) => (
              <svg
                aria-hidden="true"
                focusable="false"
                key={k}
                className="pl"
                style={{
                  ["--i" as string]: 5,
                  background: ["#ff3b1f", "#050a5c", "#0a0a0a"][k],
                  left: `${2.2 + k * 8.6}em`,
                  width: "8em",
                  top: "18.4em",
                  height: "3.6em",
                  borderRadius: "0.7em",
                }}
              />
            ))}
            <svg aria-hidden="true" focusable="false" className="pl" style={{ ["--i" as string]: 6, background: "#ff3b1f", right: "3em", width: "6.6em", top: "11.4em", height: "2.1em", borderRadius: "1.05em" }} />
          </div>
        )}
        {showP && (
          <div className={`pdev pdev--phone${showB ? "" : " pdev--solo"}`}>
            <svg aria-hidden="true" focusable="false" className="pl" style={{ ["--i" as string]: 0, background: "#fff", inset: 0, borderRadius: "2.2em" }} />
            <svg aria-hidden="true" focusable="false" className="pl" style={{ ["--i" as string]: 1, background: "#050a5c", inset: "0.7em", borderRadius: "1.6em" }} />
            <svg aria-hidden="true" focusable="false" className="pl" style={{ ["--i" as string]: 2, background: "#ff3b1f", left: "1.6em", right: "1.6em", top: "2.4em", height: "5.8em", borderRadius: "1em" }} />
            <svg aria-hidden="true" focusable="false" className="pl" style={{ ["--i" as string]: 3, background: "#fff", left: "1.6em", right: "1.6em", top: "9.4em", height: "2.4em", borderRadius: "0.8em" }} />
            <svg aria-hidden="true" focusable="false" className="pl" style={{ ["--i" as string]: 3, background: "#fff", left: "1.6em", right: "1.6em", top: "12.8em", height: "2.4em", borderRadius: "0.8em" }} />
            <svg aria-hidden="true" focusable="false" className="pl" style={{ ["--i" as string]: 4, background: "#695af2", left: "1.6em", width: "5.4em", top: "16.2em", height: "2.4em", borderRadius: "0.8em" }} />
          </div>
        )}
        {extras.map((x, i) => (
          <Sticker key={x} id={x} i={i} />
        ))}
      </div>
    </div>
  );
}
