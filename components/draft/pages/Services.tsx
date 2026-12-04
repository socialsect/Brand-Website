"use client";

import { useState } from "react";
import { asset } from "@/lib/asset";

const photo = (n: string) => asset(`/work/care/${n}.webp`);

/** The same sample website at two sizes. */
function WebDemo() {
  const [small, setSmall] = useState(false);
  return (
    <div className="sv-demo">
      <div className="pg-switch" role="group" aria-label="Screen size">
        <button type="button" aria-pressed={!small} onClick={() => setSmall(false)}>Computer</button>
        <button type="button" aria-pressed={small} onClick={() => setSmall(true)}>Phone</button>
      </div>
      <div className="sv-site" data-small={small || undefined} data-ui>
        <p className="sv-bar"><i /><i /><i /><span>brightsmiledental.com</span></p>
        <div className="sv-page">
          <p className="sv-menu"><b>Bright Smile Dental</b><span>Treatments</span><span>Timings</span><span>Contact</span></p>
          <div className="sv-hero">
            <div>
              <b>A calmer visit to the dentist.</b>
              <span>Open Monday to Saturday</span>
              <u>Book a visit</u>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={photo("dental")} alt="" />
          </div>
          <div className="sv-trio"><span>Check-up<b>$40</b></span><span>Cleaning<b>$70</b></span><span>Filling<b>$95</b></span></div>
        </div>
      </div>
    </div>
  );
}

const TIMES = ["9:30", "10:15", "11:00", "2:30", "3:15", "4:00"];

/** A booking you can actually make. */
function AppDemo() {
  const [time, setTime] = useState("");
  const [done, setDone] = useState(false);
  return (
    <div className="sv-demo">
      <p className="pg-hint">Try it: pick a time, then confirm.</p>
      <div className="sv-phone">
        <s aria-hidden="true" />
        {done ? (
          <div className="sv-ok" role="status">
            <svg viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="40" r="34" pathLength="1" /><path d="M25 41l11 11 20-23" pathLength="1" /></svg>
            <b>Booked for {time}</b>
            <span>We will remind you tomorrow.</span>
            <button type="button" onClick={() => { setDone(false); setTime(""); }}>Book another</button>
          </div>
        ) : (
          <>
            <b>Book a visit</b>
            <span>General visit, $60</span>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={photo("doctor")} alt="" />
            <div className="sv-times" role="group" aria-label="Choose a time">
              {TIMES.map((t) => <button key={t} type="button" aria-pressed={t === time} onClick={() => setTime(t)}>{t}</button>)}
            </div>
            <button type="button" className="sv-go" disabled={!time} onClick={() => setDone(true)}>{time ? `Confirm ${time}` : "Choose a time"}</button>
          </>
        )}
      </div>
    </div>
  );
}

const PEOPLE = [["Asha R.", "Heart check"], ["Imran K.", "General visit"], ["Maria J.", "Eye check"], ["David L.", "Blood test"], ["Nila S.", "General visit"]];

/** The front desk's list, which moves when you call the next person. */
function DeskDemo() {
  const [now, setNow] = useState(0);
  const end = now >= PEOPLE.length;
  return (
    <div className="sv-demo">
      <p className="pg-hint">Try it: call the next person.</p>
      <div className="sv-desk">
        <div className="sv-counts">
          <span>Seen<b>{now}</b></span>
          <span>In room<b>{end ? 0 : 1}</b></span>
          <span>Waiting<b>{Math.max(0, PEOPLE.length - now - 1)}</b></span>
        </div>
        <p className="sv-meter" aria-hidden="true"><i style={{ width: `${(now / PEOPLE.length) * 100}%` }} /></p>
        <ul>
          {PEOPLE.map(([who, what], i) => {
            const state = i < now ? "Done" : i === now ? "In room" : "Waiting";
            return <li key={who} data-state={state}><b>{who}</b><span>{what}</span><em>{state}</em></li>;
          })}
        </ul>
        <button type="button" className="sv-go" onClick={() => setNow(end ? 0 : now + 1)}>{end ? "Start the day again" : "Call the next person"}</button>
      </div>
    </div>
  );
}

const PARTS = [
  { id: "website", name: "Website", title: "People find you, and book.", text: "One place that says what you do, when you are open and what it costs.", get: ["Pages for your services and prices", "Online booking form", "Works on every screen size", "You can change the words yourself"], demo: <WebDemo /> },
  { id: "app", name: "Mobile app", title: "Regulars come back in two taps.", text: "An app on their phone for booking again, reminders and reports.", get: ["iPhone and Android", "Reminders before each visit", "Reports and past visits", "Payment inside the app"], demo: <AppDemo /> },
  { id: "desk", name: "Staff dashboard", title: "The front desk sees the whole day.", text: "One screen instead of notebooks, phone calls and chat messages.", get: ["Today’s bookings in order", "Who is waiting and who is done", "Bills and payments", "A sign-in for each staff member"], demo: <DeskDemo /> },
];

export default function Services() {
  return (
    <div className="pg sv">
      <nav className="sv-index" aria-label="Services on this page">
        {PARTS.map((p) => <a key={p.id} href={`#${p.id}`}>{p.name}</a>)}
      </nav>
      {PARTS.map((p, i) => (
        <section key={p.id} id={p.id} className="sv-part">
          <div className="fx-wrap">
            <div className="sv-words" data-up>
              <p className="pg-kicker">{p.name}</p>
              <h2>{p.title}</h2>
              <p>{p.text}</p>
              <ul>
                {p.get.map((g, n) => (
                  <li key={g} style={{ ["--d" as string]: `${n * 0.15}s` }}>
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 13l4 4L19 7" pathLength="1" /></svg>
                    {g}
                  </li>
                ))}
              </ul>
            </div>
            <div data-up data-side={i % 2 ? "left" : "right"}>{p.demo}</div>
          </div>
        </section>
      ))}
    </div>
  );
}
