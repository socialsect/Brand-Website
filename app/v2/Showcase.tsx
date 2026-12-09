"use client";

import { Stop } from "./Dot";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Fragment, useEffect, useRef } from "react";
import { asset } from "@/lib/asset";
import { to } from "./to";
import { pic } from "./pic";

const photo = (name: string) => asset(`/work/art/${name}.svg`);

/* a string is words; { img } is a photograph that opens up between them */
const SAY = ["Your", "customers", "judge", "you", "on", "a", "screen", { img: "moor-night" }, "before", "they", "ever", "walk", "in.", "So", "we", "make", "that", "screen", { img: "ember-window" }, "the", "best", "thing", "they", "see", "all", "day."];

/* sample projects: every one is a concept until real work replaces it */
const WORK = [
  { id: "moor", name: "Moorings", kind: "Hotel website", img: "moor-pool", head: "Wake up by the water.", act: "Check dates", note: "Rooms, rates and booking in three taps." },
  { id: "pace", name: "Pace", kind: "Fitness app", img: "pace-weights", head: "Your next class is at 6.", act: "Reserve", note: "Classes, memberships and reminders in one app." },
  { id: "kiln", name: "Kiln & Co", kind: "Online store", img: "kiln-shelf", head: "Made by hand. Shipped by us.", act: "Shop new", note: "A store the owner can restock from a phone." },
  { id: "haven", name: "Haven", kind: "Real estate website", img: "haven-room", head: "Come home to the view.", act: "Book a tour", note: "Listings that sell the feeling, then the facts." },
];

const SERVICES = [
  { id: "websites", title: "Websites", line: "The first impression, done properly.", items: ["Design made for your brand", "Pages your team can edit", "Set up to be found on Google"], img: "/work/real/whisper2.webp", alt: "The Whisper feedback web app, from our studio" },
  { id: "stores", title: "Online stores", line: "Buying in a few easy taps.", items: ["Clear product pages", "Secure checkout", "Orders and stock in one place"], img: "checkout", alt: "A shop checkout on a phone, and the paid order" },
  { id: "apps", title: "Mobile apps", line: "A place on your customer's home screen.", items: ["iPhone and Android", "Sign-in and accounts", "Notifications that help"], img: "phone-route", alt: "A sample tour booking app on a phone" },
  { id: "dashboards", title: "Dashboards", line: "Run the day from one screen.", items: ["Bookings and customers", "Roles for your staff", "Reports you can read at a glance"], img: "/work/real/dash2.webp", alt: "A client dashboard from our studio, open on the welcome screen" },
];

const still = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** The sentence lights up word by word as it is read, and its photographs open between the words. */
export function Say() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || still()) return;
    gsap.registerPlugin(ScrollTrigger);
    el.classList.add("on");
    const ctx = gsap.context(() => {
      const bits = gsap.utils.toArray<HTMLElement>(".sy-line > *");
      const tl = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: el, start: "top 60%", end: "bottom bottom", scrub: 0.8 } });
      bits.forEach((bit, i) => {
        if (bit.classList.contains("sy-pic")) tl.fromTo(bit, { clipPath: "inset(0% 50% 0% 50% round 99px)" }, { clipPath: "inset(0% 0% 0% 0% round 99px)", duration: 2.4, ease: "power2.out" }, i * 0.5);
        else tl.fromTo(bit, { opacity: 0.14 }, { opacity: 1, duration: 1.4 }, i * 0.5);
      });
      tl.to({}, { duration: 2 });
    }, el);
    return () => {
      ctx.revert();
      el.classList.remove("on");
    };
  }, []);

  return (
    <section ref={root} className="sy" aria-label="Why it matters">
      <div className="sy-pin">
        <p className="sy-line">
          {SAY.map((s, i) => (
            <Fragment key={i}>
              {typeof s === "string" ? <span>{s === "day." ? <>day<Stop /></> : s}</span> : <span className="sy-pic" aria-hidden="true" style={{ backgroundImage: `url(${photo(s.img)})` }} />}{" "}
            </Fragment>
          ))}
        </p>
      </div>
    </section>
  );
}

/** Two columns of projects that travel at different speeds and bend with the speed of the scroll. */
export function Work() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || still()) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".wk-card").forEach((card) => {
        const shot = card.querySelector(".wk-shot");
        gsap.fromTo(shot, { clipPath: "inset(22% 14% 0% 14% round 40px)" }, { clipPath: "inset(0% 0% 0% 0% round 22px)", ease: "none", scrollTrigger: { trigger: card, start: "top bottom", end: "top 35%", scrub: 0.6 } });
        gsap.fromTo(card.querySelector(".wk-photo"), { yPercent: -7, scale: 1.18 }, { yPercent: 7, scale: 1.18, ease: "none", scrollTrigger: { trigger: card, start: "top bottom", end: "bottom top", scrub: true } });
        gsap.fromTo(card.querySelector(".wk-ui"), { y: 90 }, { y: -20, ease: "none", scrollTrigger: { trigger: card, start: "top bottom", end: "center center", scrub: 0.9 } });
      });

      const mm = gsap.matchMedia();
      mm.add("(min-width: 761px)", () => {
        gsap.fromTo(".wk-col:nth-child(2)", { y: 160 }, { y: -80, ease: "none", scrollTrigger: { trigger: ".wk-grid", start: "top bottom", end: "bottom top", scrub: 0.8 } });
      });

      // the faster the scroll, the more the pictures lean; they settle when it stops
      const lean = gsap.quickTo(".wk-shot", "skewY", { duration: 0.5, ease: "power3.out" });
      const rest = gsap.delayedCall(0.12, () => lean(0)).pause();
      ScrollTrigger.create({
        trigger: el,
        start: "top bottom",
        end: "bottom top",
        onUpdate: (self) => {
          lean(gsap.utils.clamp(-3.5, 3.5, self.getVelocity() / -600));
          rest.restart(true);
        },
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="wk" aria-labelledby="wk-h">
      <header>
        <h2 id="wk-h">Work we love to make<Stop /></h2>
        <p>These are studio concepts, shown to give you a feel for what yours could be.</p>
      </header>
      <div className="wk-grid">
        {[0, 1].map((col) => (
          <div key={col} className="wk-col">
            {WORK.filter((_, i) => i % 2 === col).map((w) => (
              <figure key={w.id} className={`wk-card wk-${w.id}`}>
                <a className="wk-shot" href={to(`/samples#${w.id}`)} aria-label={`${w.name}, ${w.kind} concept`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img className="wk-photo" src={photo(w.img)} alt="" loading="lazy" />
                  <div className="wk-ui" aria-hidden="true">
                    <b>{w.name}</b>
                    <strong>{w.head}</strong>
                    <span>{w.act}</span>
                  </div>
                </a>
                <figcaption>
                  <h3>{w.name}</h3>
                  <span>{w.kind} · Concept</span>
                  <p>{w.note}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        ))}
      </div>
      <p className="wk-more"><a href={to("/samples")}>See all the work</a></p>
    </section>
  );
}

/** Each service slides up over the last, which steps back into the stack. */
export function Stack() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || still()) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 761px) and (min-height: 600px)", () => {
        const cards = gsap.utils.toArray<HTMLElement>(".sk-card");
        cards.forEach((card, i) => {
          gsap.fromTo(card.querySelector("img"), { scale: 1.35 }, { scale: 1, ease: "none", scrollTrigger: { trigger: card, start: "top bottom", end: "top 12%", scrub: true } });
          const next = cards[i + 1];
          if (next) gsap.to(card.querySelector(".sk-face"), { scale: 1 - (cards.length - 1 - i) * 0.035, ease: "none", scrollTrigger: { trigger: next, start: "top bottom", end: "top 18%", scrub: true } });
        });
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="sk" aria-labelledby="sk-h">
      <h2 id="sk-h">Four things we do well<Stop /></h2>
      <ol>
        {SERVICES.map((s, i) => (
          <li key={s.title} className="sk-card" style={{ ["--i" as string]: i }}>
            <div className="sk-face">
              <div className="sk-words">
                <h3>{s.title}</h3>
                <p>{s.line}</p>
                <ul>{s.items.map((t) => <li key={t}>{t}</li>)}</ul>
                <a className="sk-go" href={to(`/services#${s.id}`)}>Try {s.title.toLowerCase()}</a>
              </div>
              <div className="sk-pic">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={pic(s.img)} alt={s.alt} loading="lazy" />
              </div>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
