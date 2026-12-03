"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText);

/**
 * Scroll choreography for the flat sections. Only transforms and clip-paths move, so it stays smooth.
 * Everything is readable without it, and none of it runs with reduced motion.
 */
export default function Motion() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const cleanups: (() => void)[] = [];
    let ctx: gsap.Context | null = null;
    let gone = false;
    // a pinned section changes the page height after mount: measure again
    const relayout = () => ScrollTrigger.refresh();
    window.addEventListener("nexora:layout", relayout);
    cleanups.push(() => window.removeEventListener("nexora:layout", relayout));

    document.fonts.ready.then(() => {
      if (gone) return;
      ctx = gsap.context(() => {
        const all = (s: string) => gsap.utils.toArray<HTMLElement>(s);

        // headings arrive word by word out of a mask
        all(".giant").forEach((el) => {
          const split = SplitText.create(el, { type: "words", mask: "words", wordsClass: "word" });
          gsap.from(split.words, {
            yPercent: 115,
            rotate: 3,
            duration: 0.85,
            stagger: 0.03,
            ease: "expo.out",
            scrollTrigger: { trigger: el, start: "top 98%", once: true },
          });
        });

        all("[data-rise]:not(.giant):not(.card-item)").forEach((el) => {
          gsap.from(el, {
            y: 44,
            duration: 0.85,
            ease: "expo.out",
            clearProps: "transform",
            scrollTrigger: { trigger: el, start: "top 98%", once: true },
          });
        });

        // service cards snap up straight, one just after the other
        gsap.from(".service", {
          y: 90,
          scale: 0.94,
          duration: 0.85,
          stagger: 0.08,
          ease: "expo.out",
          clearProps: "transform",
          scrollTrigger: { trigger: ".services", start: "top 96%", once: true },
        });

        // each section's pieces play in as you reach them, and rewind when you scroll back above
        const enter = (targets: string, from: gsap.TweenVars, trigger?: string) => {
          const els = all(targets);
          if (!els.length) return;
          const to = (group: Element, items: HTMLElement[]) =>
            gsap.from(items, {
              opacity: 0,
              duration: 0.9,
              ease: "expo.out",
              stagger: 0.08,
              ...from,
              scrollTrigger: { trigger: group, start: "top 92%", toggleActions: "play none none reverse" },
            });
          const shared = trigger ? document.querySelector(trigger) : null;
          if (shared) to(shared, els);
          else els.forEach((el) => to(el, [el]));
        };

        enter(".about__intro > *", { y: 50 }, ".about__intro");
        enter(".service li", { x: -30, stagger: 0.05 }, ".services");
        enter(".ride__box", { y: 90, scale: 0.9 }, ".journey");
        enter(".poster", { y: 90, scale: 0.9 });
        enter(".poster__words > *", { y: 60, stagger: 0.15 }, ".poster");
        enter(".poster img", { scale: 1.3, duration: 1.6 }, ".poster");
        enter(".work__head p", { y: 40 });
        enter(".hd__guide li, .hd__guide > button", { y: 30 }, ".hd__guide");
        enter(".hd__phone", { x: -90, rotate: -4 }, ".hd");
        enter(".hd__win", { x: 90, scale: 0.96 }, ".hd");
        enter(".hd__foot > *", { y: 30 }, ".hd__foot");
        enter(".compare__box", { y: 90, scale: 0.9, duration: 1.1 });
        enter(".compare__note", { y: 24 });
        enter(".handover__pin > h2", { y: 50 });
        enter(".handover__rail li", { y: 120, rotate: 5 }, ".handover__window");
        enter(".brief__head p", { y: 40 });
        enter(".brief__form > *", { y: 50 });
        enter(".chip", { scale: 0.7, stagger: 0.03, ease: "back.out(1.8)" }, ".brief__form");
        enter(".faq details", { x: 60 });
        enter(".foot__lead > *", { y: 40 }, ".foot");
        enter(".foot__cols > *", { y: 40 }, ".foot__cols");

        // dark chapters grow from a rounded card to the full width
        all(".journey, .contact").forEach((el) => {
          gsap.fromTo(
            el,
            { clipPath: "inset(0% 6% 0% 6% round 56px)" },
            {
              clipPath: "inset(0% 0% 0% 0% round 0px)",
              ease: "none",
              scrollTrigger: { trigger: el, start: "top bottom", end: "top 55%", scrub: true },
            },
          );
        });
        // the lines are drawn by the scroll itself: no easing or lag, and done while still on screen
        all("[data-draw]").forEach((path) => {
          gsap.fromTo(
            path,
            { strokeDasharray: 1000, strokeDashoffset: 920 },
            {
              strokeDashoffset: 0,
              ease: "none",
              scrollTrigger: { trigger: path.closest("svg"), start: "top bottom", end: "center 55%", scrub: true },
            },
          );
        });

        // mouse only: buttons lean toward the pointer,
        if (!window.matchMedia("(pointer: fine)").matches) return;
        all(".pill, .hero3d__cta").forEach((el) => {
          const x = gsap.quickTo(el, "x", { duration: 0.4, ease: "power3" });
          const y = gsap.quickTo(el, "y", { duration: 0.4, ease: "power3" });
          const move = (e: PointerEvent) => {
            const r = el.getBoundingClientRect();
            x((e.clientX - r.left - r.width / 2) * 0.25);
            y((e.clientY - r.top - r.height / 2) * 0.35);
          };
          const out = () => {
            x(0);
            y(0);
          };
          el.addEventListener("pointermove", move);
          el.addEventListener("pointerleave", out);
          cleanups.push(() => {
            el.removeEventListener("pointermove", move);
            el.removeEventListener("pointerleave", out);
          });
        });

      });
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    });

    return () => {
      gone = true;
      cleanups.forEach((f) => f());
      ctx?.revert();
    };
  }, []);

  return null;
}
