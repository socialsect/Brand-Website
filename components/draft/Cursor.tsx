"use client";

import { useEffect, useRef } from "react";

/** A soft ring that follows the pointer and opens over anything clickable. Mouse users only. */
export default function Cursor() {
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ring.current;
    if (!el || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let x = 0, y = 0, rx = 0, ry = 0, frame = 0;
    const draw = () => {
      rx += (x - rx) * 0.2;
      ry += (y - ry) * 0.2;
      el.style.transform = `translate(${rx}px, ${ry}px)`;
      frame = Math.abs(x - rx) + Math.abs(y - ry) > 0.2 ? requestAnimationFrame(draw) : 0;
    };
    const move = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      if (!("on" in el.dataset)) {
        rx = x;
        ry = y;
        el.dataset.on = "";
      }
      const target = e.target as Element;
      el.dataset.mode = target.closest("input, textarea, select") ? "off" : target.closest("a, button, label") ? "link" : "";
      if (!frame) frame = requestAnimationFrame(draw);
    };
    const leave = () => delete el.dataset.on;
    const down = () => (el.dataset.down = "");
    const up = () => delete el.dataset.down;

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
      document.documentElement.removeEventListener("pointerleave", leave);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="cur" ref={ring} aria-hidden="true">
      <i />
    </div>
  );
}
