"use client";

import { Stop } from "./Dot";
import gsap from "gsap";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
import { asset } from "@/lib/asset";

const STEPS = [
  ["First, we plan it.", "We talk about your business and your customers, then map every screen in simple lines."],
  ["Then it looks real.", "Your photos, colors and words go on. You approve the design before we write code."],
  ["We build it right.", "The design becomes a working site that feels good on phones and computers."],
  ["Then you go live.", "We launch it and hand you the code, the accounts and a walkthrough."],
];

const Svg = ({ layer, children }: { layer: string; children: React.ReactNode }) => (
  <svg className={`ly ${layer}`} viewBox="0 0 1000 640">{children}</svg>
);

/** One website, drawn by the scroll: lines, then colour, pulled apart in depth, then pressed into one. */
export default function Draw() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger, DrawSVGPlugin);
    el.classList.add("on");
    const ctx = gsap.context(() => {
      const steps = gsap.utils.toArray<HTMLElement>(".step");
      gsap.set(steps.slice(1), { autoAlpha: 0, y: 60 });
      gsap.set(".paint, .words, .live", { autoAlpha: 0 });
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: el, start: "top top", end: "bottom bottom", scrub: 0.7 },
      });
      const swap = (i: number, at: number) =>
        tl.to(steps[i - 1], { autoAlpha: 0, y: -60, duration: 0.4 }, at)
          .to(steps[i], { autoAlpha: 1, y: 0, duration: 0.5 }, at + 0.35);

      tl.fromTo(".wire [data-draw]", { drawSVG: "0%" }, { drawSVG: "100%", duration: 1.6, stagger: 0.09 }, 0);
      swap(1, 2.6);
      tl.fromTo(".paint", { autoAlpha: 0, z: 600 }, { autoAlpha: 1, z: 0, duration: 1.2, ease: "power2.out" }, 2.8)
        .fromTo(".words", { autoAlpha: 0, z: 900 }, { autoAlpha: 1, z: 0, duration: 1.2, ease: "power2.out" }, 3.3);
      swap(2, 4.8);
      tl.to(".solid", { rotationX: 52, rotationZ: -30, scale: 0.64, duration: 1.4, ease: "power2.inOut" }, 4.8)
        .to(".wire", { z: -150, duration: 1.4, ease: "power2.inOut" }, 4.8)
        .to(".words", { z: 150, duration: 1.4, ease: "power2.inOut" }, 4.8)
        .to(".solid", { rotationZ: -22, duration: 1.2 }, 6.2);
      swap(3, 7.4);
      tl.to(".solid", { rotationX: 0, rotationZ: 0, scale: 1, duration: 1.3, ease: "power3.inOut" }, 7.5)
        .to(".wire, .words", { z: 0, duration: 1.3, ease: "power3.inOut" }, 7.5)
        .fromTo(".live", { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.7, ease: "power3.out" }, 8.7)
        .to({}, { duration: 1.1 });
      tl.fromTo(".meter i", { scaleX: 0 }, { scaleX: 1, duration: tl.duration() }, 0);
    }, el);
    return () => {
      ctx.revert();
      el.classList.remove("on");
    };
  }, []);

  return (
    <section ref={root} className="draw" aria-label="How we work">
      <div className="pin">
        <div className="steps">
          {STEPS.map(([title, body]) => (
            <div key={title} className="step">
              <h2>{title.endsWith(".") ? <>{title.slice(0, -1)}<Stop /></> : title}</h2>
              <p>{body}</p>
            </div>
          ))}
        </div>

        <div className="board" aria-hidden="true">
          <div className="solid">
            <Svg layer="wire">
              <g fill="none" stroke="currentColor" strokeWidth="2.5">
                <rect data-draw x="4" y="4" width="992" height="632" rx="22" />
                <path data-draw d="M4 70H996" />
                <circle data-draw cx="40" cy="37" r="9" /><circle data-draw cx="70" cy="37" r="9" /><circle data-draw cx="100" cy="37" r="9" />
                <path data-draw d="M4 460H996" />
                <path data-draw d="M40 112H190M700 112H760M790 112H850" />
                <path data-draw d="M60 260H560M60 330H500" />
                <rect data-draw x="60" y="370" width="230" height="62" rx="31" />
                <rect data-draw x="24" y="480" width="306" height="136" rx="12" />
                <rect data-draw x="347" y="480" width="306" height="136" rx="12" />
                <rect data-draw x="670" y="480" width="306" height="136" rx="12" />
              </g>
            </Svg>
            <Svg layer="paint">
              <rect x="6" y="72" width="988" height="562" fill="#edeae3" />
              <defs>
                <linearGradient id="dusk" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0" stopColor="#000" stopOpacity="0.7" /><stop offset="0.75" stopColor="#000" stopOpacity="0" />
                </linearGradient>
                {[24, 347, 670].map((x) => (
                  <clipPath key={x} id={`t${x}`}><rect x={x} y="480" width="306" height="136" rx="12" /></clipPath>
                ))}
              </defs>
              <svg x="6" y="72" width="988" height="388" viewBox="0 0 988 388">
                <image href={asset("/work/art/moor-dusk.svg")} width="988" height="388" preserveAspectRatio="xMidYMid slice" />
                <rect width="988" height="388" fill="url(#dusk)" />
              </svg>
              {[[24, "sunbed"], [347, "oysters"], [670, "wine"]].map(([x, img]) => (
                <image key={img} href={asset(`/work/art/tile-${img}.svg`)} x={x} y="480" width="306" height="136" preserveAspectRatio="xMidYMid slice" clipPath={`url(#t${x})`} />
              ))}
            </Svg>
            <Svg layer="words">
              <g fill="#fff">
                <text x="40" y="120" fontSize="27" fontWeight="700">Moorings</text>
                <text x="700" y="119" fontSize="19" fontWeight="600">Rooms</text>
                <text x="790" y="119" fontSize="19" fontWeight="600">Dining</text>
                <text x="56" y="268" fontSize="60" fontWeight="600">Wake up to</text>
                <text x="56" y="332" fontSize="60" fontWeight="600">the ocean.</text>
                <rect x="60" y="370" width="230" height="62" rx="31" />
              </g>
              <text x="175" y="409" textAnchor="middle" fontSize="22" fontWeight="600" fill="#11110f">Book your stay</text>
              <text x="500" y="45" textAnchor="middle" fontSize="20" fill="currentColor">moorings.example</text>
            </Svg>
          </div>
          <p className="live"><i />Live</p>
        </div>
        <div className="meter" aria-hidden="true"><i /></div>
      </div>
    </section>
  );
}
