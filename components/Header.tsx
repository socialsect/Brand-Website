"use client";

import { useEffect, useState } from "react";
import { NAV, SITE } from "@/lib/site";
import Mark from "./Mark";

/** A plain bar: name, the sections, one action. */
export default function Header() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const [mark, setMark] = useState<{ x: number; w: number } | null>(null);
  const point = (e: React.SyntheticEvent<HTMLElement>) => setMark({ x: e.currentTarget.offsetLeft, w: e.currentTarget.offsetWidth });

  useEffect(() => {
    const read = () => setSolid(window.scrollY > 12);
    read();
    window.addEventListener("scroll", read, { passive: true });
    return () => window.removeEventListener("scroll", read);
  }, []);
  const links = NAV.filter((n) => n.href !== "#contact");

  useEffect(() => {
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, []);

  return (
    <header className={`top${solid || open ? " is-solid" : ""}`}>
      <a className="top__brand" href="#top" aria-label={`${SITE.name}, back to top`}>
        <Mark />
        <span>{SITE.name}</span>
      </a>
      <nav id="menu" className={`top__links${open ? " is-open" : ""}`} aria-label="Main" onMouseLeave={() => setMark(null)}>
        <i aria-hidden="true" style={mark ? { opacity: 1, translate: `${mark.x}px 0`, width: mark.w } : undefined} />
        {links.map((n) => (
          <a key={n.href} href={n.href} onMouseEnter={point} onFocus={point} onClick={() => setOpen(false)}>
            {n.label}
          </a>
        ))}
      </nav>
      <a className="pill pill--blue" href="#contact">
        Contact us
      </a>
      <button type="button" className="pill top__menu" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
        {open ? "Close" : "Menu"}
      </button>
    </header>
  );
}
