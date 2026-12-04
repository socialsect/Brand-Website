"use client";

import { useEffect, useRef, useState } from "react";
import { asset } from "@/lib/asset";
import { FAQ, SITE } from "@/lib/site";
import { KINDS } from "../Studio";
import { Count, Mini } from "./Art";
import Builder from "./Builder";
import Cursor from "./Cursor";
import Gets from "./Gets";
import Motion from "./Motion";
import ContactPage from "./pages/Contact";
import ProcessPage from "./pages/Process";
import SamplesPage from "./pages/Samples";
import ServicesPage from "./pages/Services";
import { NAV, PageTop, url, type PageId } from "./Pages";
import Screens from "./Screens";
import Skills from "./Skills";
import Sample from "./Sample";

const img = (n: string) => asset(`/work/care/${n}.webp`);
const NUMBERS = [
  ["4–8", "weeks", "A focused website", "An app takes longer. You get a dated plan."],
  ["4", "steps", "Talk to launch", "Talk, design, build, launch. You see each one."],
  ["1", "link", "To try it early", "A preview on your phone while we build."],
  ["100", "%", "Yours at the end", "The code, the accounts and a walkthrough."],
] as const;
const TABS = [
  { tab: "Website", photo: "consult", head: "Get found by people", bold: "who need you.", text: "A website that shows what you do, where you are and how to book, and reads well on any phone.", tags: ["Online booking", "Doctor pages", "Location and timings", "Editable pages"], note: ["Book a visit", "Two taps"] },
  { tab: "Mobile app", photo: "tablet", head: "Bring them back", bold: "in one tap.", text: "An app for iPhone and Android where regular customers book, reorder and see their reports.", tags: ["Reminders", "Reports", "Reorders", "Payments"], note: ["Reminder sent", "Tomorrow, 10:00"] },
  { tab: "Dashboard", photo: "doctor", head: "Your team sees", bold: "everything in one place.", text: "Bookings and orders land on one screen instead of sitting in calls and chats.", tags: ["Today’s list", "Order status", "Staff sign-in", "Bills"], note: ["New booking", "Just now"] },
] as const;
const STEPS = [
  ["Talk", "How customers find you, what to build and what to leave out."],
  ["Design", "Every screen drawn with your colours, photos and words."],
  ["Build", "A preview link on your phone. You try it as we go."],
  ["Launch", "Accounts in your name, code handed over, team walkthrough."],
] as const;
const COMPARE = [
  ["Booking a visit", "Online, any time of day", "Only by phone, during open hours"],
  ["Timings and prices", "Written clearly on your site", "Asked again on every call"],
  ["Reminders", "Sent to the phone for you", "Someone has to remember to call"],
  ["Payments", "Paid online or at the desk", "At the desk only"],
  ["Your team’s day", "One screen with every booking", "Notebooks, calls and chats"],
] as const;
const DOES = {
  pharmacy: ["Order medicines", "Refill reminders", "Pay online"],
  hospital: ["Book a doctor", "Visit reminders", "Staff dashboard"],
  lab: ["Book a test", "Reports on phone", "Home collection"],
  dental: ["Book a chair", "Treatment plans", "Follow-up reminders"],
} as const;
const PLACES = [
  ["consult", "Hospitals and clinics", "Booking, doctor pages and reminders."],
  ["tablet", "Pharmacies", "Orders, refills and payments."],
  ["lab", "Labs", "Test booking and reports on the phone."],
] as const;

const PINNED = "(min-width: 1001px) and (min-height: 520px) and (prefers-reduced-motion: no-preference)";

const Arrow = () => <i className="fx-arrow" aria-hidden="true">↗</i>;

export default function Draft({ page }: { page: PageId }) {
  const [tab, setTab] = useState(0);
  const [open, setOpen] = useState(0);
  const [menu, setMenu] = useState(false);
  const rail = useRef<HTMLDivElement>(null);
  const t = TABS[tab];
  const root = useRef<HTMLDivElement>(null);
  const [at, setAt] = useState(1);
  const caps = useRef<HTMLElement>(null);
  // on a roomy screen the section stays put and scrolling turns website into app into dashboard
  useEffect(() => {
    const el = caps.current;
    if (!el) return;
    const mq = window.matchMedia(PINNED);
    const onScroll = () => {
      if (!mq.matches) return;
      const box = el.getBoundingClientRect();
      const done = Math.min(0.999, Math.max(0, -box.top / (box.height - window.innerHeight)));
      setTab(Math.floor(done * TABS.length));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  // a tab pressed while pinned takes the page to that part, so scroll and tab never disagree
  const pick = (i: number) => {
    const el = caps.current;
    if (!el || !window.matchMedia(PINNED).matches) return setTab(i);
    const box = el.getBoundingClientRect();
    window.scrollTo({ top: window.scrollY + box.top + ((box.height - window.innerHeight) * (i + 0.5)) / TABS.length });
  };
  // marks things as seen, so their drawings and rows play when the visitor reaches them
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver((list) => list.forEach((e) => {
      if (e.isIntersecting) {
        (e.target as HTMLElement).dataset.in = "";
        io.unobserve(e.target);
      }
    }), { threshold: 0.25 });
    el.dataset.js = "";
    el.querySelectorAll("[data-seen]").forEach((x) => io.observe(x));
    return () => io.disconnect();
  }, []);
  // which sample is in front, for the counter under the cards
  useEffect(() => {
    let frame = 0;
    const read = () => {
      const r = rail.current;
      if (!r) return;
      const cards = [...r.children] as HTMLElement[];
      const mid = window.innerWidth / 2;
      const near = cards.map((c) => { const b = c.getBoundingClientRect(); return Math.abs(b.left + b.width / 2 - mid); });
      setAt(near.indexOf(Math.min(...near)) + 1);
    };
    const on = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(read); };
    const r = rail.current;
    window.addEventListener("scroll", on, { passive: true });
    r?.addEventListener("scroll", on, { passive: true });
    return () => { window.removeEventListener("scroll", on); r?.removeEventListener("scroll", on); cancelAnimationFrame(frame); };
  }, []);
  const slide = (dir: number) => rail.current?.scrollBy({ left: dir * 378, behavior: "smooth" });
  const send = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const body = `Business: ${f.get("business")}\nNeed: ${f.get("need")}\nEmail: ${f.get("email")}`;
    window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent("Project enquiry")}&body=${encodeURIComponent(body)}`;
  };

  const to = (id: PageId, anchor: string) => (page === "home" ? anchor : url(id));

  return (
    <div className="fx" ref={root}>
      <header className="fx-nav" data-open={menu || undefined}>
        <a className="fx-brand" href={url("home")}>{SITE.name}</a>
        <nav onClick={() => setMenu(false)}>
          {NAV.map(([l, id]) => <a key={id} href={url(id)} aria-current={id === page ? "page" : undefined}>{l}</a>)}
        </nav>
        <a className="fx-btn" href={to("contact", "#faq")}>Contact us <Arrow /></a>
        <button type="button" className="fx-menu" aria-expanded={menu} onClick={() => setMenu(!menu)}>Menu</button>
      </header>

      <main>
        {page === "home" && (
          <>
        <Builder>
          <p className="fx-badge">You run your business. We handle the online part.</p>
          <h1>We build <em>websites and apps</em> for your business.</h1>
          <p>Websites, apps and dashboards from one team, designed for <b>the people who use them.</b></p>
          <p className="fx-row">
            <a className="fx-btn" href={to("contact", "#faq")}>Start your project <Arrow /></a>
            <a className="fx-link" href={to("samples", "#samples")}>See samples</a>
          </p>
        </Builder>

        <section className="fx-state fx-light">
          <a className="fx-down" href={to("services", "#crafts")} aria-label="Go to services">↓</a>
          <div className="fx-wrap fx-statehead">
            <p className="fx-badge">How we work</p>
            <h2>
              {"We bring planning, design and code into one team,".split(" ").map((w, i) => <span key={i} style={{ ["--i" as string]: i }}>{w} </span>)}
              <b>{"so nothing gets lost between them.".split(" ").map((w, i) => <span key={i} style={{ ["--i" as string]: i + 9 }}>{w} </span>)}</b>
            </h2>
          </div>
          <ul className="fx-wrap fx-nums">
            {NUMBERS.map(([n, u, h, s], i) => (
              <li key={h} data-seen>
                <small>0{i + 1}</small>
                <Mini i={i} />
                <strong>{n === "4–8" ? <><Count to={4} />–<Count to={8} /></> : <Count to={Number(n)} />}<span className="u">{u}</span></strong>
                <b>{h}</b>
                <p>{s}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="fx-caps fx-deep" ref={caps}>
          <div className="fx-hold">
          <div className="fx-wrap fx-center">
            <p className="fx-badge">What we build</p>
            <h2>Everything your business needs online, <em>in one team.</em></h2>
            <div className="fx-tabs" role="group" aria-label="What we build">
              {TABS.map((x, i) => <button key={x.tab} type="button" aria-pressed={i === tab} onClick={() => pick(i)}>{x.tab}</button>)}
            </div>
          </div>
          <div className="fx-wrap fx-cap" key={tab}>
            <Screens tab={tab} />
            <div className="fx-captext">
              <small>0{tab + 1} / 03</small>
              <h3>{t.head} <b>{t.bold}</b></h3>
              <p>{t.text}</p>
              <ul className="fx-tags">{t.tags.map((x) => <li key={x}>{x}</li>)}</ul>
              <a className="fx-link" href={to("contact", "#faq")}>Ask about this</a>
            </div>
          </div>
          </div>
        </section>

        <section id="samples" className="fx-samples fx-light">
          <div className="fx-pin">
          <div className="fx-wrap fx-split">
            <h2>See what we <em>can build for you.</em></h2>
            <div>
              <p>Each card is a website and its app, for one kind of business. Scroll to see all four. Names are made up.</p>
              <p className="fx-row">
                <button type="button" className="fx-round" onClick={() => slide(-1)} aria-label="Previous sample">←</button>
                <button type="button" className="fx-round" onClick={() => slide(1)} aria-label="Next sample">→</button>
              </p>
            </div>
          </div>
          <div className="fx-rail" ref={rail} tabIndex={0} aria-label="Sample designs">
            {KINDS.map((k) => (
              <article key={k.id}>
                <Sample k={k} />
                <h3>{k.label}: {k.name}</h3>
                <p>{k.line}</p>
                <ul>{DOES[k.id].map((d) => <li key={d}>{d}</li>)}</ul>
                <a className="fx-view" href={to("contact", "#faq")}>Ask for this ↗</a>
              </article>
            ))}
            <article className="fx-more">
              <h3>Want yours here?</h3>
              <p>Tell us your business and we will show you how it could look.</p>
              <a className="fx-btn fx-btn--deep" href={to("contact", "#faq")}>Get in touch <Arrow /></a>
            </article>
          </div>
          <p className="fx-wrap fx-count" aria-hidden="true"><span><i style={{ width: `${(at / (KINDS.length + 1)) * 100}%` }} /></span>0{at} / 0{KINDS.length + 1}</p>
          </div>
        </section>

        <section id="crafts" className="fx-crafts fx-tint">
          <Skills />
        </section>

        <section id="steps" className="fx-steps fx-deep">
          <div className="fx-wrap fx-split">
            <h2>Your project, <em>planned step by step.</em></h2>
            <p>You always know what is being built, when and why.</p>
          </div>
          <div className="fx-wrap fx-chart">
            <div className="fx-curve" data-seen aria-hidden="true">
              <svg viewBox="0 0 100 40" preserveAspectRatio="none">
                <path className="fill" d="M0 36C25 34 45 29 62 21S88 8 100 2V40H0Z" />
                <path className="edge" pathLength="1" d="M0 36C25 34 45 29 62 21S88 8 100 2" />
              </svg>
              {[[12, 86], [37, 76], [62, 52], [87, 23]].map(([x, y], i) => <i key={x} style={{ left: `${x}%`, top: `${y}%`, ["--d" as string]: `${0.4 + i * 0.35}s` }} />)}
            </div>
            <ol>
              {STEPS.map(([h, p], i) => (
                <li key={h}>
                  <small>Step {i + 1}</small>
                  <h3>{h}</h3>
                  <p>{p}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="fx-gets fx-light">
          <Gets />
        </section>

        <section id="compare" className="fx-compare fx-tint">
          <div className="fx-wrap fx-center">
            <h2>Your day, <em>before and after.</em></h2>
            <p>What changes once bookings, reminders and payments are online.</p>
          </div>
          <div className="fx-wrap">
            <table data-seen>
              <thead><tr><th scope="col">Everyday job</th><th scope="col">With {SITE.name}</th><th scope="col">Without it</th></tr></thead>
              <tbody>
                {COMPARE.map(([a, b, c], i) => <tr key={a} style={{ ["--d" as string]: `${i * 0.18}s` }}><th scope="row">{a}</th><td>{b}</td><td>{c}</td></tr>)}
              </tbody>
            </table>
          </div>
        </section>

        <section id="faq" className="fx-faq fx-light">
          <div className="fx-wrap fx-faqgrid">
            <div>
              <h2>Questions <em>worth asking.</em></h2>
              {FAQ.map((f, i) => (
                <div className="fx-q" key={f.q}>
                  <button type="button" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
                    <small>0{i + 1}</small>{f.q}<i aria-hidden="true">{open === i ? "×" : "+"}</i>
                  </button>
                  {open === i && <p>{f.a}</p>}
                </div>
              ))}
            </div>
            <form className="fx-form fx-deep" onSubmit={send}>
              <p className="fx-badge">Contact us</p>
              <h3>Tell us what <em>you need.</em></h3>
              <label>Business name<input name="business" required /></label>
              <label>What do you need?<select name="need"><option>A website</option><option>A mobile app</option><option>Both</option></select></label>
              <label>Your email<input name="email" type="email" required autoComplete="email" /></label>
              <button className="fx-btn" type="submit">Send my request <Arrow /></button>
              <small>Opens an email to {SITE.email}.</small>
            </form>
          </div>
        </section>

        <section className="fx-places fx-tint">
          <div className="fx-wrap">
            <h2>Where we <em>can help.</em></h2>
            <div className="fx-posts">
              {PLACES.map(([p, h, s]) => (
                <article key={h}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={img(p)} alt="" />
                  <h3>{h}</h3>
                  <p>{s}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="fx-end fx-light">
          <div className="fx-wrap fx-banner fx-deep">
            <span className="fx-streaks" aria-hidden="true"><i /><i /><i /><i /></span>
            <p className="fx-badge">Start here</p>
            <h2>Make your next step <em>an easy one.</em></h2>
            <p>Tell us about your business. We reply with a quote and a timeline.</p>
            <p className="fx-row">
              <a className="fx-btn" href={to("contact", "#faq")}>Contact us <Arrow /></a>
              <a className="fx-btn fx-btn--line" href={`mailto:${SITE.email}`}>Email us</a>
            </p>
          </div>
        </section>
          </>
        )}
        {page === "services" && (
          <>
            <PageTop id="services" />
            <ServicesPage />
          </>
        )}
        {page === "samples" && (
          <>
            <PageTop id="samples" />
            <SamplesPage />
          </>
        )}
        {page === "process" && (
          <>
            <PageTop id="process" />
            <ProcessPage />
          </>
        )}
        {page === "contact" && (
          <>
            <PageTop id="contact" />
            <ContactPage />
          </>
        )}
      </main>

      <footer className="fx-foot ft">
        <div className="fx-wrap ft-top">
          <div className="ft-about">
            <p className="ft-line">Have a business? <em>Let’s put it online.</em></p>
            <a className="fx-btn" href={`mailto:${SITE.email}`}>{SITE.email} <Arrow /></a>
          </div>
          <nav aria-label="Footer">
            <p>Explore</p>
            {NAV.map(([l, id]) => <a key={id} href={url(id)}>{l}</a>)}
          </nav>
          <div>
            <p>We build</p>
            <span>Websites</span>
            <span>Mobile apps</span>
            <span>Staff dashboards</span>
          </div>
        </div>
        <p className="ft-word" aria-hidden="true" data-ui>{SITE.name}</p>
        <div className="fx-wrap ft-end">
          <span>© 2026 {SITE.name}</span>
          <span>{SITE.tagline}</span>
        </div>
      </footer>
      <Cursor />
      <Motion />
      <a className="fx-top" href="#top" aria-label="Back to top">↑</a>
    </div>
  );
}
