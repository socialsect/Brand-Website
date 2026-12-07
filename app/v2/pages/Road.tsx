"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";

/** A line that winds down through the steps and is laid as far as you have read. */
export default function Road({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(".pr-line", { clipPath: "inset(0% 0% 100% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", ease: "none", scrollTrigger: { trigger: el, start: "top 65%", end: "bottom 65%", scrub: 0.5 } });
      gsap.utils.toArray<HTMLElement>(".pr-step").forEach((step, i) => {
        const side = i % 2 ? -1 : 1;
        const arrive = { trigger: step, start: "top 90%", end: "top 30%", scrub: 0.7 };
        gsap.fromTo(step.querySelector(".pr-pic"), { rotation: side * 9, x: side * 140, scale: 0.82 }, { rotation: side * -1.5, x: 0, scale: 1, ease: "power2.out", scrollTrigger: arrive });
        gsap.fromTo(step.querySelector("img"), { objectPosition: "50% 15%" }, { objectPosition: "50% 85%", ease: "none", scrollTrigger: { trigger: step, start: "top bottom", end: "bottom top", scrub: true } });
        gsap.fromTo(step.querySelectorAll("dl > div"), { y: 50, autoAlpha: 0.15 }, { y: 0, autoAlpha: 1, stagger: 0.2, ease: "none", scrollTrigger: { trigger: step, start: "top 75%", end: "top 25%", scrub: 0.5 } });
        gsap.fromTo(step.querySelector("figcaption"), { scale: 0, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 0.6, ease: "back.out(2)", scrollTrigger: { trigger: step, start: "top 40%", toggleActions: "play none none reverse" } });
      });
      gsap.utils.toArray<HTMLElement>(".pr-weeks li > span").forEach((bar, i) => {
        gsap.fromTo(bar, { clipPath: "inset(0% 100% 0% 0% round 99px)" }, { clipPath: "inset(0% 0% 0% 0% round 99px)", ease: "none", scrollTrigger: { trigger: ".pr-weeks ol", start: `top ${90 - i * 9}%`, end: `top ${62 - i * 9}%`, scrub: 0.4 } });
      });
    }, el.parentElement!);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={root} className="pr-road">
      <svg className="pr-line" viewBox="0 0 100 1000" preserveAspectRatio="none" aria-hidden="true">
        <path d="M50 0C50 40 86 55 86 110S14 230 14 310S86 430 86 510S14 630 14 710S86 830 86 890S50 960 50 1000" />
      </svg>
      {children}
    </div>
  );
}
