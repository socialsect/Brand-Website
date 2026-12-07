"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";

const WIDE = "(min-width: 900px) and (min-height: 620px) and (prefers-reduced-motion: no-preference)";

/** Panels that travel sideways as the page is scrolled down. Narrow screens simply stack them. */
export default function Rail({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    gsap.registerPlugin(ScrollTrigger);
    const track = el.querySelector<HTMLElement>(".rl-track")!;
    const panels = [...track.children] as HTMLElement[];
    const mm = gsap.matchMedia();

    mm.add(WIDE, () => {
      el.classList.add("on");
      const far = () => track.scrollWidth - window.innerWidth;
      el.style.height = `${far() + window.innerHeight}px`;
      const move = gsap.to(track, { x: () => -far(), ease: "none", scrollTrigger: { trigger: el, start: "top top", end: "bottom bottom", scrub: 0.6, invalidateOnRefresh: true, onRefreshInit: () => { el.style.height = `${far() + window.innerHeight}px`; } } });
      panels.forEach((panel, i) => {
        if (!i) return;
        const during = { trigger: panel, containerAnimation: move, start: "left right", end: "left left", scrub: true };
        gsap.fromTo(panel.querySelector(".sv-float"), { rotationY: -38, x: 160, scale: 0.86 }, { rotationY: 0, x: 0, scale: 1, ease: "power1.out", scrollTrigger: during });
        gsap.fromTo(panel.querySelector("h2"), { x: 260 }, { x: 0, ease: "none", scrollTrigger: during });
      });
      // a link, or the keyboard, asking for a panel scrolls the page to where that panel is in view
      const show = (panel: HTMLElement) => window.scrollTo(0, el.offsetTop + panel.offsetLeft);
      const find = (id: string) => panels.find((p) => `#${p.id}` === id);
      const asked = () => {
        const panel = find(location.hash);
        if (panel) requestAnimationFrame(() => show(panel));
      };
      const focus = (e: FocusEvent) => {
        const panel = panels.find((p) => p.contains(e.target as Node));
        const box = panel?.getBoundingClientRect();
        if (panel && box && Math.abs(box.left) > window.innerWidth / 2) show(panel);
      };
      const click = (e: MouseEvent) => {
        const link = (e.target as HTMLElement).closest?.('a[href^="#"]');
        const panel = link && find(link.getAttribute("href")!);
        if (!panel) return;
        e.preventDefault();
        history.replaceState(null, "", `#${panel.id}`);
        show(panel);
      };
      track.addEventListener("focusin", focus);
      document.addEventListener("click", click);
      window.addEventListener("hashchange", asked);
      const late = window.setTimeout(asked, 350);
      return () => {
        window.clearTimeout(late);
        track.removeEventListener("focusin", focus);
        document.removeEventListener("click", click);
        window.removeEventListener("hashchange", asked);
        el.classList.remove("on");
        el.style.height = "";
      };
    });
    return () => mm.revert();
  }, []);

  return (
    <div ref={root} className="rl">
      <div className="rl-pin">
        <div className="rl-track">{children}</div>
      </div>
    </div>
  );
}
