"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";

/** Each project opens from a small window to the whole screen, then makes room for its story. */
export default function Cases({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);

    // the wall at the top drifts, each column the other way
    const wall = document.querySelectorAll(".wp-wall > div");
    const drift = [...wall].map((col, i) => gsap.fromTo(col, { yPercent: i % 2 ? -22 : 0 }, { yPercent: i % 2 ? 0 : -22, ease: "none", scrollTrigger: { trigger: ".wp-top", start: "top top", end: "bottom top", scrub: 0.5 } }));

    const mm = gsap.matchMedia();
    mm.add("(min-height: 620px)", () => {
      el.classList.add("on");
      el.querySelectorAll<HTMLElement>(".cs").forEach((cs) => {
        const upright = window.innerWidth < 900;
        const rest = upright ? "inset(0% 0% 50% 0% round 0px)" : "inset(0% 40% 0% 0% round 0px)";
        gsap
          .timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: cs, start: "top 80%", end: "bottom bottom", scrub: 0.7 } })
          .fromTo(cs.querySelector(".cs-frame"), { clipPath: "inset(24% 30% 24% 30% round 28px)" }, { clipPath: "inset(0% 0% 0% 0% round 0px)", duration: 3, ease: "power2.inOut" })
          .fromTo(cs.querySelector(".cs-photo"), { scale: 1.35 }, { scale: 1, duration: 3 }, 0)
          .fromTo(cs.querySelector(".cs-head"), { y: 120, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1, ease: "power3.out" }, 1.8)
          .to(cs.querySelector(".cs-frame"), { clipPath: rest, duration: 1.6, ease: "power3.inOut" }, 4)
          .to(cs.querySelector(".cs-head"), upright ? { y: "-50svh", duration: 1.6, ease: "power3.inOut" } : { scale: 0.7, duration: 1.6, ease: "power3.inOut" }, 4)
          .to(cs.querySelector(".cs-act"), upright ? { y: "-50svh", duration: 1.6, ease: "power3.inOut" } : { duration: 1.6 }, 4)
          .fromTo(cs.querySelectorAll(".cs-info > *"), { y: 90, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1, stagger: 0.25, ease: "power3.out" }, 4.6)
          .to({}, { duration: 1.2 });
      });
      // a button that has not appeared yet is still reachable by keyboard: bring its screen into view
      const focus = (e: FocusEvent) => {
        const cs = (e.target as HTMLElement).closest<HTMLElement>(".cs");
        const info = (e.target as HTMLElement).closest<HTMLElement>(".cs-info > *");
        if (cs && info && Number(getComputedStyle(info).opacity) < 0.9) window.scrollTo(0, cs.offsetTop + el.offsetTop + cs.offsetHeight - window.innerHeight);
      };
      el.addEventListener("focusin", focus);
      return () => {
        el.removeEventListener("focusin", focus);
        el.classList.remove("on");
      };
    });
    return () => {
      mm.revert();
      drift.forEach((t) => t.kill());
    };
  }, []);

  return <div ref={root} className="cases">{children}</div>;
}
