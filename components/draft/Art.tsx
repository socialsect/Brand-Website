"use client";

import { useEffect, useRef, useState } from "react";

/** Counts up once, when it comes into view. The final number is what the server renders. */
export function Count({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(to);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (now: number) => {
        const p = Math.min(1, (now - start) / 1400);
        setN(Math.round(to * (1 - (1 - p) ** 3)));
        if (p < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    }, { threshold: 0.6 });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [to]);
  return <span ref={ref}>{n}</span>;
}

/** Small drawings on the four number cards. */
export function Mini({ i }: { i: number }) {
  return (
    <svg className="fx-mini" viewBox="0 0 80 36" aria-hidden="true">
      {i === 0 && [8, 12, 16, 21, 27, 34].map((h, n) => <rect key={n} className="grow" style={{ ["--d" as string]: `${n * 0.09}s` }} x={n * 13} y={36 - h} width="8" height={h} rx="3" />)}
      {i === 1 && [10, 30, 50, 70].map((x, n) => <circle key={x} className="pop" style={{ ["--d" as string]: `${n * 0.18}s` }} cx={x} cy="18" r="7" />)}
      {i === 2 && <path className="draw" pathLength="1" d="M2 30L18 22L30 27L46 12L58 17L76 4" />}
      {i === 3 && <circle className="draw" pathLength="1" cx="58" cy="18" r="15" />}
    </svg>
  );
}
