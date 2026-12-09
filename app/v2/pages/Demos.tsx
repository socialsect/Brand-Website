"use client";

import { useState } from "react";
import { asset } from "@/lib/asset";
import { to } from "../to";

const photo = (n: string) => asset(`/work/art/${n}.svg`);

const Img = ({ n }: { n: string }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img src={photo(n)} alt="" loading="lazy" />
);

/** One sample website at two widths; it rearranges itself, as a real one does. */
export function SiteDemo() {
  const [small, setSmall] = useState(false);
  return (
    <div className="dm">
      <div className="dm-switch" role="group" aria-label="Screen size">
        <button type="button" aria-pressed={!small} onClick={() => setSmall(false)}>Computer</button>
        <button type="button" aria-pressed={small} onClick={() => setSmall(true)}>Phone</button>
      </div>
      <div className="dm-site" data-small={small || undefined}>
        <div className="dm-page">
          <p className="dm-nav"><b>Moorings</b><span>Rooms</span><span>Dining</span><span>Visit</span></p>
          <div className="dm-hero">
            <Img n="moor-pier" />
            <strong>Wake up by the water.</strong>
            <em>Check dates</em>
          </div>
          <div className="dm-trio">
            <p><Img n="tile-lap" /><span>The pool</span></p>
            <p><Img n="tile-table" /><span>Dinner</span></p>
            <p><Img n="tile-cove" /><span>The coast</span></p>
          </div>
        </div>
      </div>
    </div>
  );
}

const GOODS = [
  { name: "Tall vase", price: 48 },
  { name: "Serving bowl", price: 36 },
  { name: "Two mugs", price: 28 },
];

export function StoreDemo() {
  const [cart, setCart] = useState<number[]>([0, 0, 0]);
  const count = cart.reduce((a, b) => a + b, 0);
  const total = cart.reduce((sum, n, i) => sum + n * GOODS[i].price, 0);
  return (
    <div className="dm dm-card">
      <p className="dm-bar"><b>Kiln &amp; Co</b><span key={count} className="dm-count">Cart {count}</span></p>
      <div className="dm-shot"><Img n="kiln-box" /></div>
      <ul className="dm-list">
        {GOODS.map((g, i) => (
          <li key={g.name}>
            <span>{g.name}<small>${g.price}</small></span>
            <button type="button" onClick={() => setCart((c) => c.map((n, j) => (j === i ? n + 1 : n)))} aria-label={`Add ${g.name} to the cart`}>Add</button>
          </li>
        ))}
      </ul>
      <p className="dm-total" role="status">
        <span>Total</span><b>${total}</b>
        {count > 0 && <button type="button" onClick={() => setCart([0, 0, 0])}>Empty cart</button>}
      </p>
    </div>
  );
}

const CLASSES = ["6:00 am", "12:30 pm", "6:00 pm"];

export function AppDemo() {
  const [time, setTime] = useState(CLASSES[2]);
  const [done, setDone] = useState(false);
  return (
    <div className="dm dm-phone">
      {done ? (
        <div className="dm-ok" role="status">
          <svg viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="40" r="34" pathLength="1" /><path d="M25 41l11 11 20-23" pathLength="1" /></svg>
          <b>You&rsquo;re in</b>
          <span>Strength class, {time}. We will remind you an hour before.</span>
          <button type="button" onClick={() => setDone(false)}>Book another</button>
        </div>
      ) : (
        <>
          <p className="dm-bar"><b>Pace</b><span>Today</span></p>
          <div className="dm-shot"><Img n="pace-track" /></div>
          <strong>Strength class</strong>
          <div className="dm-times" role="group" aria-label="Class time">
            {CLASSES.map((t) => <button key={t} type="button" aria-pressed={t === time} onClick={() => setTime(t)}>{t}</button>)}
          </div>
          <button type="button" className="dm-go" onClick={() => setDone(true)}>Reserve {time}</button>
        </>
      )}
    </div>
  );
}

const GUESTS = [
  ["Olivia Carter", "Sea room, 2 nights"],
  ["Marcus Lee", "Garden room, 1 night"],
  ["Priya Shah", "Suite, 3 nights"],
  ["Daniel Ruiz", "Sea room, 1 night"],
];

export function DeskDemo() {
  const [here, setHere] = useState<number[]>([]);
  const share = here.length / GUESTS.length;
  return (
    <div className="dm dm-card dm-desk">
      <p className="dm-bar"><b>Front desk</b><span>Arrivals today</span></p>
      <div className="dm-sum" role="status">
        <b>{here.length} of {GUESTS.length}</b><span>checked in</span>
        <i aria-hidden="true"><i style={{ transform: `scaleX(${share})` }} /></i>
      </div>
      <ul className="dm-list">
        {GUESTS.map(([who, what], i) => {
          const done = here.includes(i);
          return (
            <li key={who} data-done={done || undefined}>
              <span>{who}<small>{what}</small></span>
              <button type="button" aria-pressed={done} onClick={() => setHere((h) => (done ? h.filter((x) => x !== i) : [...h, i]))}>{done ? "Checked in" : "Check in"}</button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

const GOALS = [
  { goal: "find me and get in touch", pick: "A website", why: "It is the first thing people look for, and the page your ads and search results lead to.", need: "website", img: "web-route" },
  { goal: "buy without calling me", pick: "An online store", why: "Products, checkout and stock in one place, open all night.", need: "store", img: "web-kiln" },
  { goal: "come back again and again", pick: "A mobile app", why: "Worth it once you have regulars who book or order often.", need: "app", img: "phone-haven" },
  { goal: "stop calling my staff to ask", pick: "A dashboard", why: "One screen your team shares, in place of notebooks and group chats.", need: "dashboard", img: "board-route" },
];

/** Finish one sentence and the page names the thing to build. */
export function Chooser() {
  const [at, setAt] = useState(0);
  const g = GOALS[at];
  return (
    <div className="ch-grid">
      <div>
        <p className="ch-lead">I want people to</p>
        <div className="ch-goals" role="group" aria-label="What do you want people to do?">
          {GOALS.map((x, i) => <button key={x.goal} type="button" aria-pressed={i === at} onClick={() => setAt(i)}>{x.goal}</button>)}
        </div>
      </div>
      <div className="ch-answer" role="status" key={g.pick}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={asset(`/work/art/${g.img}.svg`)} alt="" />
        <h3>{g.pick}</h3>
        <p>{g.why}</p>
        <a className="pg-btn" href={to(`/contact?need=${g.need}`)}>Start with this</a>
      </div>
    </div>
  );
}
