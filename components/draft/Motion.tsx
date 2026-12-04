"use client";

import { useEffect } from "react";

/** Everything that should arrive as it is scrolled to. */
const ITEMS = ".kl-head, .kl article, .gt-head, .gt ol > li, .fx-faqgrid .fx-q, .fx-places article, .fx-compare .fx-center, .fx-banner > :not(.fx-streaks), .ft-top > *, .pg [data-up]";
const SVG = "http://www.w3.org/2000/svg";

export default function Motion() {
  useEffect(() => {
    const root = document.querySelector(".fx");
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const items = [...root.querySelectorAll<HTMLElement>(ITEMS)];
    items.forEach((el) => {
      const place = el.parentElement ? [...el.parentElement.children].indexOf(el) : 0;
      el.style.setProperty("--rv", `${(place % 4) * 0.11}s`);
      el.classList.add("rv");
    });

    // a hand-drawn line under the coloured words of each heading
    const lines = [...root.querySelectorAll<HTMLElement>("main h2 em, .pt h1 em, .ft-line em")].map((em) => {
      const svg = document.createElementNS(SVG, "svg");
      svg.setAttribute("class", "ink");
      svg.setAttribute("viewBox", "0 0 200 14");
      svg.setAttribute("preserveAspectRatio", "none");
      svg.setAttribute("aria-hidden", "true");
      const path = document.createElementNS(SVG, "path");
      path.setAttribute("d", "M3 10C45 3 92 2 128 6S178 11 197 4");
      path.setAttribute("pathLength", "1");
      svg.appendChild(path);
      em.classList.add("inked");
      em.appendChild(svg);
      return em;
    });

    const io = new IntersectionObserver((list) => list.forEach((e) => {
      if (!e.isIntersecting) return;
      (e.target as HTMLElement).dataset.rv = "";
      io.unobserve(e.target);
    }), { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    [...items, ...lines].forEach((el) => io.observe(el));

    return () => {
      io.disconnect();
      items.forEach((el) => el.classList.remove("rv"));
      lines.forEach((em) => {
        em.classList.remove("inked");
        em.querySelector("svg.ink")?.remove();
      });
    };
  }, []);
  return null;
}
