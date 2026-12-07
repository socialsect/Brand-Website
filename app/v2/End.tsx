"use client";

import { Stop } from "./Dot";
import gsap from "gsap";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
import { SITE } from "@/lib/site";
import { to } from "./to";

export default function End({ ask }: { ask?: string }) {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger, DrawSVGPlugin);
    const wrap = el.parentElement!;
    // very short screens cannot hold the whole close in one view, so they just scroll to it
    const flood = window.matchMedia("(min-height: 600px)").matches;
    if (flood) wrap.classList.add("on");
    const ctx = gsap.context(() => {
      const rise = { yPercent: 115 };
      const up = { yPercent: 0, duration: 1.2, stagger: 0.12, ease: "expo.out" };
      if (!flood) {
        gsap.fromTo(".close h2 span > span", rise, { ...up, scrollTrigger: { trigger: el, start: "top 55%" } });
        gsap.fromTo(".swoosh path", { drawSVG: "0%" }, { drawSVG: "100%", ease: "none", scrollTrigger: { trigger: el, start: "top 45%", end: "bottom bottom", scrub: 0.6 } });
        return;
      }
      // the travelling full stop swells until it is the whole screen, and the invitation is inside it
      const at = "at calc(100% - max(12px, 1.6vw)) 78%";
      gsap
        .timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: wrap, start: "top top", end: "bottom bottom", scrub: 0.8 } })
        .fromTo(el, { clipPath: `circle(0% ${at})` }, { clipPath: `circle(165% ${at})`, duration: 6, ease: "power2.in" })
        .fromTo(".close h2", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.2 }, 4.6)
        .fromTo(".close h2 span > span", rise, { yPercent: 0, duration: 2, stagger: 0.3, ease: "power3.out" }, 4.6)
        .fromTo(".close .ask, .close nav", { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 1.6 }, 5.6)
        .fromTo(".seal", { scale: 0 }, { scale: 1, duration: 1.8, ease: "back.out(1.6)" }, 6)
        .fromTo(".swoosh path", { drawSVG: "0%" }, { drawSVG: "100%", duration: 2 }, 6.4)
        .to({}, { duration: 1 });
    }, wrap);
    // keyboard users who tab into the close see it open
    const reveal = () => {
      if (flood) window.scrollTo(0, document.documentElement.scrollHeight);
    };
    el.addEventListener("focusin", reveal);
    const button = el.querySelector<HTMLElement>(".seal")!;
    const x = gsap.quickTo(button, "x", { duration: 0.6, ease: "power3" });
    const y = gsap.quickTo(button, "y", { duration: 0.6, ease: "power3" });
    // the button leans toward a nearby mouse
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const b = button.getBoundingClientRect();
      const dx = e.clientX - (b.left + b.width / 2 - Number(gsap.getProperty(button, "x")));
      const dy = e.clientY - (b.top + b.height / 2 - Number(gsap.getProperty(button, "y")));
      const near = Math.hypot(dx, dy) < b.width * 1.2 ? 0.3 : 0;
      x(dx * near);
      y(dy * near);
    };
    el.addEventListener("pointermove", move);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("focusin", reveal);
      wrap.classList.remove("on");
      ctx.revert();
    };
  }, []);

  return (
    <div className="fin">
      <footer ref={root} className="close">
        <h2>
          <span><span>Let&rsquo;s build</span></span>
          <span><span>yours<Stop tone="ink" /></span></span>
        </h2>
        <p className="ask">Tell us about your business. We reply with a plan and a quote.</p>
        <svg className="swoosh" viewBox="0 0 1000 120" preserveAspectRatio="none" aria-hidden="true">
          <path d="M10 70C180 20 330 110 500 70S820 10 990 55" fill="none" stroke="currentColor" strokeWidth="7" strokeLinecap="round" />
        </svg>
        <a className="seal" href={ask ?? to("/contact")} aria-label="Start a project">
          <svg viewBox="0 0 200 200" aria-hidden="true">
            <path id="round" d="M100 100m-76 0a76 76 0 1 1 152 0a76 76 0 1 1-152 0" fill="none" />
            <text><textPath href="#round" textLength="470">Websites and apps. Tell us your idea.</textPath></text>
          </svg>
          <span>Start a project</span>
        </a>
        <nav aria-label="More">
          <b>{SITE.name}</b>
          <a href={to("/services")}>Services</a>
          <a href={to("/samples")}>Work</a>
          <a href={to("/process")}>Process</a>
          <a href={to("/contact")}>Contact</a>
          <a href={to("/privacy")}>Privacy</a>
          <a href={to("/terms")}>Terms</a>
          <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
        </nav>
      </footer>
    </div>
  );
}
