"use client";

import { Stop } from "./Dot";
import gsap from "gsap";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef, useState } from "react";
import { asset } from "@/lib/asset";
import { SITE } from "@/lib/site";

/* each drawing is plain strokes on a 120 grid; the one marked .hot is the point of it */
const GETS = [
  { title: "Made for phones first", body: "Most people will meet you on a phone, so we design that screen first.", art: <><rect x="36" y="10" width="48" height="100" rx="10" /><path d="M52 20h16" /><path d="M46 40h28M46 52h28M46 64h18" /><rect className="hot" x="46" y="82" width="28" height="14" rx="7" /></> },
  { title: "Quick to load", body: "Pictures and code are trimmed, so visitors are not left waiting.", art: <><path d="M14 84a46 46 0 0 1 92 0" /><path d="M24 84h8M88 84h8M60 46v8M33 57l6 6M87 57l-6 6" /><path className="hot" d="M60 84l24-24" /><circle cx="60" cy="84" r="6" /></> },
  { title: "Easy for everyone", body: "Readable type, strong contrast and keyboard support are part of the design.", art: <><path d="M10 60c14-24 31-36 50-36s36 12 50 36c-14 24-31 36-50 36S24 84 10 60z" /><circle cx="60" cy="60" r="18" /><circle className="hot" cx="60" cy="60" r="6" /></> },
  { title: "Yours to keep", body: "At handover you get the code, the accounts and a walkthrough.", art: <><circle cx="40" cy="60" r="24" /><circle cx="40" cy="60" r="8" /><path className="hot" d="M64 60h46M96 60v18M110 60v14" /></> },
  { title: "Help after launch", body: "Stay with us for updates and new features, or take it to your own team.", art: <><path d="M98 52a40 40 0 0 0-72-10M22 68a40 40 0 0 0 72 10" /><path d="M24 22l2 22 22-3M96 98l-2-22-22 3" /><path className="hot" d="M46 61l10 10 19-21" /></> },
];

const FAQ = [
  ["What do you build?", "Websites, online stores, mobile apps and the dashboards your team uses to run them."],
  ["How long does a project take?", "A focused website usually takes four to eight weeks. An app takes longer, depending on what it needs to do. You get a dated plan after our first conversation."],
  ["What does it cost?", "Every project is quoted from its scope. Send us the short plan below and we reply with a quote and a timeline."],
  ["How is customer data handled?", "Privacy rules differ by state and industry, so we agree which ones apply to you before we design anything."],
  ["Who owns the code?", "You do. At handover you get the repository, the accounts and a walkthrough."],
  ["Do you work with us after launch?", "If you want us to. We can stay on for updates, or hand everything to your team with clear notes."],
];

const SHOTS = [
  { build: "A website", img: "plan-web", alt: "A laptop showing an online store on a wooden desk" },
  { build: "A mobile app", img: "plan-app", alt: "Hands using a map app on a phone outdoors" },
  { build: "Both", img: "plan-both", alt: "A person holding a phone in front of a laptop, with coffee" },
];

const ASK = [
  { key: "build", legend: "I need", options: ["A website", "A mobile app", "Both"] },
  { key: "size", legend: "About this big", options: ["A single page", "Five to ten screens", "A full product"] },
  { key: "when", legend: "I would like it", options: ["Within a month", "In one to three months", "When it is right"] },
] as const;

function useDrawn(extra?: () => void) {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger, DrawSVGPlugin);
    const ctx = gsap.context(() => {
      // every drawing inks itself in as it is scrolled into view, and undraws on the way back
      gsap.utils.toArray<SVGSVGElement>("svg[data-ink]").forEach((svg) => {
        gsap.fromTo(svg.querySelectorAll("path, rect, circle"), { drawSVG: "0%" }, { drawSVG: "100%", ease: "none", stagger: 0.12, scrollTrigger: { trigger: svg, start: "top 92%", end: "top 50%", scrub: 0.5 } });
      });
      gsap.utils.toArray<HTMLElement>("[data-up]").forEach((n) => {
        gsap.fromTo(n, { y: 60, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.9, ease: "expo.out", scrollTrigger: { trigger: n, start: "top 90%" } });
      });
      extra?.();
    }, el);
    return () => ctx.revert();
  }, [extra]);
  return root;
}

/* the planner assembles itself as it arrives, and plays back if scrolled away */
const arrive = () => {
  const ease = "expo.out";
  gsap
    .timeline({ scrollTrigger: { trigger: ".aside", start: "top 78%", toggleActions: "play none none reverse" } })
    .fromTo("h2 > span > span", { yPercent: 115 }, { yPercent: 0, duration: 1.1, stagger: 0.12, ease }, 0)
    .fromTo(".shots", { clipPath: "inset(100% 0% 0% 0% round 22px)", y: 80 }, { clipPath: "inset(0% 0% 0% 0% round 22px)", y: 0, duration: 1.3, ease }, 0.15)
    .fromTo("legend", { autoAlpha: 0, x: 40 }, { autoAlpha: 1, x: 0, duration: 0.8, stagger: 0.18, ease }, 0.25)
    .fromTo("label", { autoAlpha: 0, y: 36, scale: 0.8 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.7, stagger: 0.06, ease: "back.out(1.7)" }, 0.35)
    .fromTo(".send", { autoAlpha: 0, scale: 0.5 }, { autoAlpha: 1, scale: 1, duration: 0.8, ease: "back.out(2)", clearProps: "transform" }, 0.95)
    .fromTo("form > p", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6 }, 1.25);
};

export function Gets() {
  const root = useDrawn();
  return (
    <section ref={root} className="gets split" aria-labelledby="gets-h">
      <h2 id="gets-h">What every project gets<Stop /></h2>
      <ul>
        {GETS.map(({ title, body, art }) => (
          <li key={title}>
            <svg data-ink viewBox="0 0 120 120" aria-hidden="true">{art}</svg>
            <div data-up>
              <h3>{title}</h3>
              <p>{body}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Faq() {
  const root = useDrawn();
  return (
    <section ref={root} className="faq split" aria-labelledby="faq-h">
      <div className="aside">
        <h2 id="faq-h">Fair questions<Stop /></h2>
        <svg data-ink viewBox="0 0 200 200" aria-hidden="true">
          <path d="M28 38h144a10 10 0 0 1 10 10v82a10 10 0 0 1-10 10H92l-38 32v-32H28a10 10 0 0 1-10-10V48a10 10 0 0 1 10-10z" />
          <path className="hot" d="M80 76c2-26 42-24 40 0-1 14-20 12-20 30" />
          <circle className="hot" cx="100" cy="122" r="3" />
        </svg>
      </div>
      <div>
        {FAQ.map(([q, a]) => (
          <details key={q} name="faq" data-up onToggle={() => ScrollTrigger.refresh()}>
            <summary>
              {q}
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h16" /><path className="up" d="M12 4v16" /></svg>
            </summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

/** Three choices, with a photograph that follows the first; the button writes the email. */
export function Plan() {
  const root = useDrawn(arrive);
  const [pick, setPick] = useState<Record<string, string>>({ build: "A website", size: "Five to ten screens", when: "In one to three months" });
  const body = `I need: ${pick.build}\nSize: ${pick.size}\nTiming: ${pick.when}\n\nAbout my business:\n`;

  return (
    <section ref={root} id="plan" className="plan split" aria-labelledby="plan-h">
      <div className="aside">
        <h2 id="plan-h">
          <span className="rise"><span>Plan yours</span></span>{" "}
          <span className="rise"><span>in a minute<Stop /></span></span>
        </h2>
        <div className="shots">
          {SHOTS.map(({ build, img, alt }) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={img} src={asset(`/work/us/${img}.webp`)} alt={alt} aria-hidden={pick.build !== build} className={pick.build === build ? "is-on" : undefined} />
          ))}
        </div>
      </div>
      <form onSubmit={(e) => e.preventDefault()}>
        {ASK.map(({ key, legend, options }) => (
          <fieldset key={key}>
            <legend>{legend}</legend>
            {options.map((o) => (
              <label key={o}>
                <input type="radio" name={key} checked={pick[key] === o} onChange={() => setPick((p) => ({ ...p, [key]: o }))} />
                <span>{o}</span>
              </label>
            ))}
          </fieldset>
        ))}
        <a className="send" href={`mailto:${SITE.email}?subject=${encodeURIComponent("New project")}&body=${encodeURIComponent(body)}`}>
          Email us this plan
        </a>
        <p>Opens your email app with these answers filled in.</p>
      </form>
    </section>
  );
}
