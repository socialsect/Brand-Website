"use client";

import { useEffect, useRef, useState } from "react";
import { SITE } from "@/lib/site";
import { asset } from "@/lib/asset";

const TYPES = [
  {
    id: "restaurant",
    label: "Restaurant",
    sample: "Saffron Table",
    accent: "#ffb21f",
    on: "#1a1204",
    photos: ["person-sitting-gourmet-meal-long.webp", "elegant-dining-table-setup.webp"],
    line: "Dinner worth booking.",
    action: "Book a table",
    menu: ["Menu", "Reserve", "Visit"],
    items: [["Chef's tasting", "7 courses"], ["Weekend brunch", "10 to 2"], ["Private room", "12 seats"]],
    site: ["Menu your staff can edit", "Table booking", "Photos that sell the food", "Found on search and maps"],
    app: ["Order ahead", "Loyalty rewards", "Table ready alerts", "Pay from the table"],
  },
  {
    id: "shop",
    label: "Shop",
    sample: "Indigo Rack",
    accent: "#2f5bff",
    on: "#ffffff",
    photos: ["women-clothes-on-hangers.webp", "coat-hangers-rail-clothing-store.webp"],
    line: "New season, on the rail.",
    action: "Shop now",
    menu: ["New in", "Women", "Men"],
    items: [["Denim apron", "In stock"], ["Linen shirt", "4 colours"], ["Wool coat", "Just in"]],
    site: ["Online store with payments", "Stock you can manage", "Fast product pages", "Delivery and returns"],
    app: ["One-tap reorder", "Back-in-stock alerts", "Saved wishlist", "Order tracking"],
  },
  {
    id: "clinic",
    label: "Clinic",
    sample: "Bright Smile",
    accent: "#17c3b2",
    on: "#03201d",
    photos: ["dentist-surgery-chair.webp", "dental-clinic.webp"],
    line: "Care without the waiting.",
    action: "Book a visit",
    menu: ["Treatments", "Doctors", "Visit"],
    items: [["Check-up", "30 min"], ["Cleaning", "45 min"], ["Whitening", "60 min"]],
    site: ["Treatments explained simply", "Online appointments", "Doctor profiles", "Directions and hours"],
    app: ["Appointment reminders", "Visit history", "Secure sign-in", "Message the front desk"],
  },
  {
    id: "gym",
    label: "Gym",
    sample: "Iron House",
    accent: "#d6ff3a",
    on: "#101400",
    photos: ["free-man-lifting-weights-gym.webp", "free-gym-dumbbell-rack-photo.webp"],
    line: "Lift something today.",
    action: "Join the gym",
    menu: ["Classes", "Trainers", "Plans"],
    items: [["Strength", "Mon 6 am"], ["Mobility", "Wed 7 pm"], ["Open floor", "All day"]],
    site: ["Class timetable", "Membership sign-up", "Trainer pages", "Free trial form"],
    app: ["Class booking", "Workout log", "Check-in code", "Streaks and reminders"],
  },
] as const;

type Biz = (typeof TYPES)[number];

const STEPS = [
  ["Sketch", "First we map the screens {name} needs. Nothing extra."],
  ["Design", "Then colour, type and photographs make it look like {name}."],
  ["Code", "Then we write it: quick on any phone, easy to update."],
  ["Live", "Then {name} goes live on the web and on phones."],
] as const;

const img = (f: string) => asset(`/new/${f}`);

/** A website and an app made of real, separate parts, so they can assemble and come apart. */
function Devices({ biz, name }: { biz: Biz; name: string }) {
  return (
    <div className="rig" role="img" aria-label={`A website and a phone app for ${name}`}>
      <div className="stack" data-ui>
        <div className="web">
          <div className="part web__bar" style={{ ["--z" as string]: 4 }}>
            <b>{name}</b>
            {biz.menu.map((m) => (
              <span key={m}>{m}</span>
            ))}
          </div>
          <div className="part web__hero" style={{ ["--z" as string]: 2 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={img(biz.photos[0])} alt="" />
          </div>
          <div className="part web__title" style={{ ["--z" as string]: 5 }}>
            {biz.line}
          </div>
          <div className="part web__btn" style={{ ["--z" as string]: 7 }}>
            {biz.action}
          </div>
          <div className="web__cards">
            {biz.items.map(([t, s], i) => (
              <div key={t} className="part web__card" style={{ ["--z" as string]: 3 + i * 0.4 }}>
                <b>{t}</b>
                <span>{s}</span>
              </div>
            ))}
          </div>
          <pre className="code">{`const business = "${name}";

export default function Home() {
  return (
    <Page title={business}>
      <Hero action="${biz.action}" />
      <List items={services} />
    </Page>
  );
}`}</pre>
        </div>
        <div className="app">
          <div className="part app__photo" style={{ ["--z" as string]: 6 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={img(biz.photos[1])} alt="" />
          </div>
          <div className="part app__name" style={{ ["--z" as string]: 8 }}>
            {name}
          </div>
          {biz.items.map(([t, s], i) => (
            <div key={t} className="part app__row" style={{ ["--z" as string]: 7 + i * 0.5 }}>
              <b>{t}</b>
              <span>{s}</span>
            </div>
          ))}
          <div className="part app__btn" style={{ ["--z" as string]: 10 }}>
            {biz.action}
          </div>
          <pre className="code">{`<App name="${name}">
  <Booking />
  <Alerts />
  <Payments />
</App>`}</pre>
        </div>
      </div>
      <p className="livetag">{name} is live</p>
    </div>
  );
}

export default function BuildLive() {
  const [type, setType] = useState(0);
  const [typed, setTyped] = useState("");
  const [step, setStep] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const story = useRef<HTMLElement>(null);
  const biz = TYPES[type];
  const name = typed.trim() || biz.sample;

  useEffect(() => {
    let frame = 0;
    const paint = () => {
      frame = 0;
      const el = story.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, -r.top / (r.height - window.innerHeight)));
      // the layers come apart while sketching and designing, then close up to ship
      el.style.setProperty("--e", Math.sin(Math.min(1, p / 0.5) * Math.PI).toFixed(3));
      el.style.setProperty("--p", p.toFixed(3));
      setStep(Math.min(3, Math.floor(p * 4)));
    };
    const queue = () => {
      frame ||= requestAnimationFrame(paint);
    };
    paint();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    const seen = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("in")),
      { threshold: 0.25 },
    );
    root.current?.querySelectorAll(".gives, .talk").forEach((n) => seen.observe(n));
    root.current?.classList.add("ready");
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
      seen.disconnect();
    };
  }, []);

  const tilt = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType === "touch") return;
    e.currentTarget.style.setProperty("--mx", (e.clientX / window.innerWidth - 0.5).toFixed(3));
    e.currentTarget.style.setProperty("--my", (e.clientY / window.innerHeight - 0.5).toFixed(3));
  };

  const mail = `mailto:${SITE.email}?subject=${encodeURIComponent(`${name}: website and app`)}&body=${encodeURIComponent(
    `Hi Nexora,\n\nI run a ${biz.label.toLowerCase()} called ${name}. I would like to talk about a website and an app.\n`,
  )}`;

  return (
    <div ref={root} className="nx" style={{ ["--accent" as string]: biz.accent, ["--on" as string]: biz.on }}>
      <header className="nx__head">
        <a href="#start">Nexora</a>
        <a className="nx__btn" href="#talk">
          Talk to us
        </a>
      </header>

      <main>
        <section id="start" className="stage" onPointerMove={tilt}>
          <div className="stage__bg" aria-hidden="true">
            {TYPES.map((t, i) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={t.id} src={img(t.photos[0])} alt="" className={i === type ? "on" : ""} />
            ))}
          </div>
          <div className="stage__copy">
            <h1>We make apps and websites. Try yours.</h1>
            <label className="namer">
              <span>Type your business name</span>
              <input value={typed} onChange={(e) => setTyped(e.target.value)} placeholder={biz.sample} maxLength={22} autoComplete="organization" />
            </label>
            <div className="kinds" role="group" aria-label="Kind of business">
              {TYPES.map((t, i) => (
                <button key={t.id} type="button" aria-pressed={i === type} onClick={() => setType(i)}>
                  {t.label}
                </button>
              ))}
            </div>
          </div>
          {/* the key restarts the assembly each time the kind of business changes */}
          <div className="stage__rig build" key={biz.id}>
            <Devices biz={biz} name={name} />
          </div>
        </section>

        <section ref={story} className="story" data-step={step} aria-label={`How we build ${name}`}>
          <div className="story__pin">
            <p className="story__word" aria-hidden="true">
              {STEPS[step][0]}
            </p>
            <div className="story__rig">
              <Devices biz={biz} name={name} />
            </div>
            <ol className="story__steps">
              {STEPS.map(([title, text], i) => (
                <li key={title} className={i === step ? "on" : ""}>
                  <h2>{title}</h2>
                  <p>{text.replace("{name}", name)}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {(
          [
            ["A website that brings people in", biz.site, biz.photos[0]],
            ["An app that brings them back", biz.app, biz.photos[1]],
          ] as const
        ).map(([title, list, photo]) => (
          <section key={title} className="gives">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={img(photo)} alt="" loading="lazy" />
            <div className="gives__text">
              <h2 className="rise">{title}</h2>
              <ul>
                {list.map((l, i) => (
                  <li key={l} className="rise" style={{ transitionDelay: `${i * 90}ms` }}>
                    {l}
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ))}

        <section id="talk" className="talk">
          <h2 className="rise">Want {name} for real?</h2>
          <p>
            What you just played with is a demo with sample content. We design and build the real one around your
            business.
          </p>
          <a className="nx__btn nx__btn--big" href={mail}>
            Email us about {name}
          </a>
          <a
            className="nx__share"
            href={`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(`${name}: I tried a ${biz.label.toLowerCase()} app and website demo on Nexora and would like to talk.`)}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            {SITE.whatsapp ? "Message us on WhatsApp" : "Share on WhatsApp"}
          </a>
          <p className="talk__small">
            Opens your email app, addressed to {SITE.email}. <a href="/">See the other sample</a>. Photographs are public
            domain (CC0), via rawpixel.
          </p>
        </section>
      </main>
    </div>
  );
}
