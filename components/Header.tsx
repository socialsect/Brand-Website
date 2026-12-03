"use client";

import { useEffect, useRef, useState } from "react";
import { NAV, SITE } from "@/lib/site";
import Mark from "./Mark";


/** Logo left, two pills right. It takes light ink over any section marked data-dark. */
export default function Header() {
  const ref = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let last = 0;
    const read = () => {
      const dark = Array.from(document.querySelectorAll<HTMLElement>("[data-dark='true']")).some((n) => {
        const r = n.getBoundingClientRect();
        return r.top <= 40 && r.bottom > 40;
      });
      ref.current?.classList.toggle("is-dark", dark);
      // a full-screen tool needs the top of the screen: step aside instead of covering it
      const busy = Array.from(document.querySelectorAll<HTMLElement>("[data-clear]")).some((n) => {
        const r = n.getBoundingClientRect();
        return r.top < 76 && r.bottom > 12;
      });
      ref.current?.classList.toggle("is-clear", busy);
      // on a phone the bar steps out of the way while reading down, and returns on the way up
      const y = window.scrollY;
      if (Math.abs(y - last) > 8) {
        ref.current?.classList.toggle("is-away", y > last && y > 300);
        last = y;
      }
    };
    read();
    const timer = window.setInterval(read, 120);
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener("keydown", esc);
    };
  }, []);

  return (
    <header ref={ref} className="nav">
      <a className="nav__brand" href="#top" aria-label={`${SITE.name}, back to top`}>
        <Mark />
        <span>{SITE.name}</span>
      </a>
      <div className="nav__actions">
        <a className="pill pill--ink" href="#contact">
          Let&rsquo;s talk
        </a>
        <button type="button" className="pill" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
          {open ? "Close" : "Menu"}
        </button>
      </div>
      <nav id="menu" className="menu" hidden={!open} aria-label="Main">
        {NAV.map((n) => (
          <a key={n.href} href={n.href} onClick={() => setOpen(false)}>
            {n.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
