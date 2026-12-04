"use client";

import { useEffect, useRef, useState } from "react";
import { asset } from "@/lib/asset";

type Kind = "visit" | "lab" | "med";
type View = "all" | Kind | "bill";
type Item = { kind: Kind; title: string; price: number; photo: string };
type Order = Item & { id: number; who: string; time: string; step: number; paid: boolean; doctor: string };

const SERVICES: Record<Kind, { tab: string; name: string; ask: string; flow: string[]; items: [string, number, string][] }> = {
  visit: {
    tab: "Doctor",
    name: "Appointments",
    ask: "Book a doctor",
    flow: ["Requested", "Confirmed", "Seen"],
    items: [["Heart check", 120, "stetho"], ["General visit", 60, "doctor"], ["Dental visit", 80, "dental"]],
  },
  lab: {
    tab: "Lab test",
    name: "Lab",
    ask: "Book a test",
    flow: ["Requested", "Sample taken", "Report sent"],
    items: [["Blood test", 35, "lab"], ["Chest X-ray", 90, "xray"], ["BP check", 15, "bp"]],
  },
  med: {
    tab: "Medicine",
    name: "Pharmacy",
    ask: "Order medicines",
    flow: ["Requested", "Packed", "Collected"],
    items: [["Monthly refill", 48, "pills"], ["Pain relief", 9, "tablet"]],
  },
};
const KINDS = Object.keys(SERVICES) as Kind[];
const ACTION: Record<Kind, string[]> = {
  visit: ["Confirm", "Mark seen"],
  lab: ["Take sample", "Send report"],
  med: ["Pack", "Hand over"],
};
const DOCTORS = ["Not assigned", "Dr. Carter", "Dr. Bennett", "Dr. Hayes"];
const NAMES = ["Emma Wilson", "James Miller", "Olivia Brown", "Noah Davis", "Sophia Clark", "Liam Moore"];
const VIEWS: [View, string][] = [["all", "Today"], ["visit", "Appointments"], ["lab", "Lab"], ["med", "Pharmacy"], ["bill", "Billing"]];

const img = (f: string) => asset(`/work/care/${f}.webp`);
const money = (v: number) => `$${v.toLocaleString("en-US")}`;
const item = (kind: Kind, i: number): Item => {
  const [title, price, photo] = SERVICES[kind].items[i];
  return { kind, title, price, photo };
};
const stateOf = (o: Order) => (o.step === 0 ? "wait" : o.step === 1 ? "busy" : "done");

/** a day already in progress, so the dashboard reads like a working one */
const SEED: Order[] = [
  { ...item("visit", 1), id: 1, who: "Ava Thompson", time: "09:10", step: 2, paid: true, doctor: "Dr. Bennett" },
  { ...item("lab", 0), id: 2, who: "Lucas Reed", time: "09:35", step: 1, paid: false, doctor: "Dr. Hayes" },
  { ...item("med", 0), id: 3, who: "Mia Foster", time: "10:05", step: 0, paid: false, doctor: DOCTORS[0] },
];

/**
 * One hospital, one screen: the visitor sends a request from the patient's phone and runs it through the
 * dashboard (assign, progress, bill). Everything is sample data held in the page.
 */
export default function Work() {
  const [tab, setTab] = useState<Kind>("visit");
  const [orders, setOrders] = useState<Order[]>(SEED);
  const [view, setView] = useState<View>("all");
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState<number | null>(null);
  const [mine, setMine] = useState<number | null>(null);
  const [note, setNote] = useState("");
  const [over, setOver] = useState(false);
  const [playing, setPlaying] = useState(false);
  const win = useRef<HTMLDivElement>(null);
  const next = useRef(SEED.length);
  const drag = useRef<{ x: number; y: number; ghost: HTMLElement | null } | null>(null);
  const ghosts = useRef(new Set<HTMLElement>());
  const timers = useRef<number[]>([]);

  const discard = (g: HTMLElement | null) => {
    g?.remove();
    if (g) ghosts.current.delete(g);
  };
  const stop = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    setPlaying(false);
  };
  useEffect(
    () => () => {
      timers.current.forEach(clearTimeout);
      ghosts.current.forEach((g) => g.remove());
    },
    [],
  );

  const add = (it: Item) => {
    const id = ++next.current;
    const who = NAMES[(id - SEED.length - 1) % NAMES.length];
    setOrders((o) => [{ ...it, id, who, time: "Now", step: 0, paid: false, doctor: DOCTORS[0] }, ...o].slice(0, 12));
    setMine(id);
    setView("all");
    setQuery("");
    setNote(`New ${SERVICES[it.kind].name.toLowerCase()} request from ${who}`);
    return id;
  };
  const patch = (id: number, change: Partial<Order>) => setOrders((o) => o.map((r) => (r.id === id ? { ...r, ...change } : r)));
  const advance = (r: Order) => {
    patch(r.id, { step: Math.min(2, r.step + 1) });
    setNote(`${r.who}: ${SERVICES[r.kind].flow[Math.min(2, r.step + 1)].toLowerCase()}`);
  };
  const pay = (r: Order) => {
    patch(r.id, { paid: true });
    setNote(`${money(r.price)} received from ${r.who}`);
  };
  const reset = () => {
    stop();
    setOrders(SEED);
    next.current = SEED.length;
    setView("all");
    setQuery("");
    setOpen(null);
    setMine(null);
    setNote("");
  };

  /* ---------- sending from the phone: tap flies across, or drag it yourself ---------- */
  const makeGhost = (it: Item) => {
    const g = document.createElement("div");
    g.className = "hd__ghost";
    g.setAttribute("aria-hidden", "true");
    const pic = document.createElement("img");
    pic.src = img(it.photo);
    pic.alt = "";
    g.append(pic, it.title);
    document.body.append(g);
    ghosts.current.add(g);
    return g;
  };
  const at = (x: number, y: number, s = 1) => `translate(${x}px, ${y}px) translate(-50%, -50%) scale(${s})`;
  const inside = (x: number, y: number) => {
    const r = win.current!.getBoundingClientRect();
    return x >= r.left && x <= r.right && y >= r.top && y <= r.bottom;
  };
  const fly = (it: Item, from: Element, then?: (id: number) => void) => {
    const done = () => {
      const id = add(it);
      then?.(id);
    };
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return done();
    const a = from.getBoundingClientRect();
    const b = win.current!.getBoundingClientRect();
    const x0 = a.left + a.width / 2;
    const y0 = a.top + a.height / 2;
    const x1 = b.left + b.width / 2;
    const y1 = b.top + Math.min(190, b.height / 2);
    const g = makeGhost(it);
    const flight = g.animate(
      [{ transform: at(x0, y0, 0.8) }, { transform: at((x0 + x1) / 2, Math.min(y0, y1) - 60, 1.12), offset: 0.5 }, { transform: at(x1, y1) }],
      { duration: 700, easing: "cubic-bezier(0.45, 0, 0.2, 1)", fill: "forwards" },
    );
    flight.onfinish = () => {
      discard(g);
      done();
    };
  };
  const down = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { x: e.clientX, y: e.clientY, ghost: null };
  };
  const move = (it: Item) => (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d) return;
    if (!d.ghost && Math.hypot(e.clientX - d.x, e.clientY - d.y) < 8) return;
    d.ghost ??= makeGhost(it);
    d.ghost.style.transform = `${at(e.clientX, e.clientY, 1.06)} rotate(-3deg)`;
    setOver(inside(e.clientX, e.clientY));
  };
  const up = (it: Item) => (e: React.PointerEvent<HTMLButtonElement>) => {
    const d = drag.current;
    drag.current = null;
    setOver(false);
    if (!d) return;
    if (!d.ghost) return fly(it, e.currentTarget);
    discard(d.ghost);
    if (inside(e.clientX, e.clientY)) add(it);
  };
  const cancel = () => {
    discard(drag.current?.ghost ?? null);
    drag.current = null;
    setOver(false);
  };

  /** a panel takes the wheel only while it can still scroll that way; otherwise the page scrolls as usual */
  const keepWheel = (e: React.WheelEvent<HTMLElement>) => {
    const el = e.currentTarget;
    if (e.deltaY < 0 ? el.scrollTop > 0 : el.scrollTop + el.clientHeight < el.scrollHeight - 1) e.stopPropagation();
  };

  /** plays one patient from booking to payment, so a visitor can simply watch */
  const play = () => {
    reset();
    setPlaying(true);
    setTab("visit");
    const later = (ms: number, f: () => void) => timers.current.push(window.setTimeout(f, ms));
    later(300, () => {
      const from = document.querySelector(".hd__item");
      if (!from) return;
      fly(item("visit", 0), from, (id) => {
        const who = NAMES[0];
        later(1100, () => setOpen(id));
        later(2300, () => {
          patch(id, { doctor: "Dr. Carter" });
          setNote("Dr. Carter assigned");
        });
        later(3500, () => {
          patch(id, { step: 1 });
          setNote(`${who}: confirmed. The patient's phone updates too.`);
        });
        later(5200, () => {
          patch(id, { step: 2 });
          setNote(`${who}: seen by the doctor`);
        });
        later(6700, () => {
          patch(id, { paid: true });
          setNote(`${money(120)} received. Done.`);
          setPlaying(false);
        });
      });
    });
  };

  const shown = orders.filter(
    (r) =>
      (view === "all" || (view === "bill" ? r.step === 2 || r.paid : r.kind === view)) &&
      `${r.who} ${r.title}`.toLowerCase().includes(query.trim().toLowerCase()),
  );
  const count = (v: View) => (v === "all" ? orders.length : v === "bill" ? orders.filter((r) => !r.paid && r.step === 2).length : orders.filter((r) => r.kind === v && r.step < 2).length);
  const stats: [string, string | number][] = [
    ["Waiting", orders.filter((r) => r.step === 0).length],
    ["In progress", orders.filter((r) => r.step === 1).length],
    ["Completed", orders.filter((r) => r.step === 2).length],
    ["Collected", money(orders.filter((r) => r.paid).reduce((t, r) => t + r.price, 0))],
  ];
  const row = orders.find((r) => r.id === open);
  const sent = orders.find((r) => r.id === mine);
  const stepNow = !sent ? 0 : sent.step === 0 ? 1 : 2;

  return (
    <section id="work" className="work" aria-labelledby="work-title">
      <div className="work__head">
        <p className="kick">See it working</p>
        <h2 id="work-title">
          Try a <em>real one.</em>
        </h2>
        <p>A working demo we made for a hospital. Send a request from the phone and follow it on the dashboard.</p>
      </div>

      {/* the header steps aside while this is under it */}
      <div data-clear>
      <div className="hd__guide">
        <ol>
          {["Send a request from the patient's phone", "Open it on the dashboard", "Move it forward and take payment"].map((s, i) => (
            <li key={s} aria-current={i === stepNow ? "step" : undefined}>
              <b>{i + 1}</b>
              {s}
            </li>
          ))}
        </ol>
        <button type="button" className="pill pill--blue" onClick={play} disabled={playing}>
          {playing ? "Playing…" : "Show me"}
        </button>
        <button type="button" className="pill" onClick={reset}>
          Reset
        </button>
      </div>

      <div className="hd">
        <div className="hd__phone" data-ui>
          <b>Your Hospital · patient app</b>
          <div className="hd__tabs" role="group" aria-label="What the patient needs">
            {KINDS.map((k) => (
              <button key={k} type="button" aria-pressed={k === tab} onClick={() => setTab(k)}>
                {SERVICES[k].tab}
              </button>
            ))}
          </div>
          <strong>{SERVICES[tab].ask}</strong>
          {SERVICES[tab].items.map((_, i) => {
            const it = item(tab, i);
            return (
              <button
                key={it.title}
                type="button"
                className="hd__item"
                onPointerDown={down}
                onPointerMove={move(it)}
                onPointerUp={up(it)}
                onPointerCancel={cancel}
                onClick={(e) => e.detail === 0 && add(it)}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={img(it.photo)} alt="" draggable={false} />
                <span>
                  <b>{it.title}</b>
                  {money(it.price)}
                </span>
                <i aria-hidden="true">Send</i>
              </button>
            );
          })}
          <div className="hd__track" aria-live="polite">
            {sent ? (
              <>
                <b>{sent.title}</b>
                <ol>
                  {SERVICES[sent.kind].flow.map((f, i) => (
                    <li key={f} className={i <= sent.step ? "on" : ""}>
                      {f}
                    </li>
                  ))}
                </ol>
                <span>{sent.paid ? "Paid. Receipt on your phone." : sent.doctor === DOCTORS[0] ? "Waiting for the front desk" : `With ${sent.doctor}`}</span>
              </>
            ) : (
              <span>Your request status shows here</span>
            )}
          </div>
        </div>

        <div ref={win} className={`hd__win${over ? " is-over" : ""}`} data-ui>
          <nav className="hd__nav" aria-label="Dashboard sections">
            <b>Your Hospital</b>
            {VIEWS.map(([v, label]) => (
              <button
                key={v}
                type="button"
                aria-pressed={v === view}
                onClick={() => {
                  setView(v);
                  setOpen(null);
                }}
              >
                {label}
                <span>{count(v)}</span>
              </button>
            ))}
          </nav>

          <div className="hd__main">
            <div className="hd__top">
              <strong>{VIEWS.find(([v]) => v === view)![1]}</strong>
              <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search patient" aria-label="Search patient or request" />
            </div>
            <dl className="hd__stats">
              {stats.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd key={v}>{v}</dd>
                </div>
              ))}
            </dl>
            <div className="hd__body">
              <ul className="hd__list" onWheel={keepWheel}>
                {shown.length === 0 && <li className="hd__none">Nothing here yet.</li>}
                {shown.map((r) => (
                  <li key={r.id} className={r.id === open ? "is-open" : ""}>
                    <button type="button" className="hd__row" onClick={() => setOpen(r.id)} aria-label={`Open ${r.who}, ${r.title}`}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={img(r.photo)} alt="" />
                      <span>
                        <b>{r.who}</b>
                        {r.title}
                      </span>
                      <time>{r.time}</time>
                      <em data-state={stateOf(r)}>{SERVICES[r.kind].flow[r.step]}</em>
                    </button>
                    {r.step < 2 ? (
                      <button type="button" className="hd__act" onClick={() => advance(r)}>
                        {ACTION[r.kind][r.step]}
                      </button>
                    ) : r.paid ? (
                      <span className="hd__paid">Paid</span>
                    ) : (
                      <button type="button" className="hd__act hd__act--pay" onClick={() => pay(r)}>
                        Take {money(r.price)}
                      </button>
                    )}
                  </li>
                ))}
              </ul>

              {row && (
                <aside className="hd__detail" onWheel={keepWheel} aria-label={`Details for ${row.who}`}>
                  <button type="button" className="hd__close" onClick={() => setOpen(null)}>
                    Close
                  </button>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={img(row.photo)} alt="" />
                  <strong>{row.who}</strong>
                  <span>
                    {row.title} · {money(row.price)}
                  </span>
                  <label>
                    Doctor
                    <select value={row.doctor} onChange={(e) => patch(row.id, { doctor: e.target.value })}>
                      {DOCTORS.map((d) => (
                        <option key={d}>{d}</option>
                      ))}
                    </select>
                  </label>
                  <ol>
                    {SERVICES[row.kind].flow.map((f, i) => (
                      <li key={f} className={i <= row.step ? "on" : ""}>
                        {f}
                      </li>
                    ))}
                    <li className={row.paid ? "on" : ""}>Paid</li>
                  </ol>
                  {row.step < 2 ? (
                    <button type="button" className="hd__act" onClick={() => advance(row)}>
                      {ACTION[row.kind][row.step]}
                    </button>
                  ) : row.paid ? null : (
                    <button type="button" className="hd__act hd__act--pay" onClick={() => pay(row)}>
                      Take payment
                    </button>
                  )}
                </aside>
              )}
            </div>
            <p className="hd__note" role="status">
              {note || "Tap or drag something from the phone to begin."}
            </p>
          </div>
        </div>
      </div>

      </div>

      <div className="hd__foot">
        <p>A working demo with sample patients and prices. Yours is designed around how your business runs.</p>
        <a
          className="pill pill--blue"
          href="#contact"
          onClick={() => window.dispatchEvent(new CustomEvent("nexora:prefill", { detail: { kind: "both" } }))}
        >
          Build one for me
        </a>
      </div>
    </section>
  );
}
