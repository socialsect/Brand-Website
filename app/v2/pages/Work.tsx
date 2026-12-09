import { asset } from "@/lib/asset";
import { to } from "../to";
import { Shell, Title } from "../ui";
import Cases from "./Cases";

/* studio concepts, every one labelled as such until real projects replace them */
const CASES = [
  { id: "moor", nav: ["Rooms", "Dining", "Visit"], name: "Moorings", kind: "Hotel website", img: "moor-room", phone: "tile-key", head: "Wake up by the water.", act: "Check dates", problem: "Guests booked through other sites and the hotel paid for it.", idea: "Let the view do the selling, and keep rooms, rates and booking on one short path.", parts: ["Website", "Booking", "Rate calendar"] },
  { id: "pace", nav: ["Classes", "Plans", "Coaches"], name: "Pace", kind: "Fitness app", img: "pace-bikes", phone: "tile-bike", head: "Your next class is at 6.", act: "Reserve", problem: "Members called the desk to find out if a class had space.", idea: "Open the app and the next class is already there, with one button to take it.", parts: ["iPhone and Android", "Memberships", "Reminders"] },
  { id: "kiln", nav: ["Shop", "Studio", "Cart"], name: "Kiln & Co", kind: "Online store", img: "kiln-wheel", phone: "tile-vase", head: "Made by hand. Shipped by us.", act: "Shop new", problem: "A small pottery sold only at weekend markets.", idea: "A shop as calm as the studio, that the maker can restock from a phone.", parts: ["Store", "Checkout", "Stock"] },
  { id: "haven", nav: ["Buy", "Rent", "Tours"], name: "Haven", kind: "Real estate website", img: "haven-plan", phone: "tile-sofa", head: "Come home to the view.", act: "Book a tour", problem: "Every listing looked the same, so buyers skimmed past.", idea: "Lead with the feeling of the house, then give the facts in plain rows.", parts: ["Website", "Listings", "Tour requests"] },
  { id: "ember", nav: ["Menu", "Wine", "Visit"], name: "Ember Table", kind: "Restaurant website", img: "ember-plates", phone: "tile-bread", head: "A table is waiting.", act: "Reserve a table", problem: "The phone rang all through dinner service.", idea: "Menu, hours and a booking form that fills the table plan by itself.", parts: ["Website", "Reservations", "Menu editor"] },
  { id: "route", nav: ["Tours", "Dates", "Seats"], name: "Longshore", kind: "Tour booking dashboard", img: "route-cliff", phone: "route-map", head: "Eight seats left on Saturday.", act: "View tours", problem: "Seats were counted in a notebook and a group chat.", idea: "One screen that shows each tour, who is coming and what is still free.", parts: ["Booking site", "Dashboard", "Payments"] },
];

export default function Work() {
  return (
    <Shell here="/samples">
      <section className="pg-hero wp-top" aria-label="Work">
        <div className="wp-wall" aria-hidden="true">
          {[[1, 2, 3], [4, 5, 6], [7, 8, 9], [10, 11, 12]].map((col, i) => (
            <div key={i}>
              {col.map((n) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img key={n} src={asset(`/work/art/wall-${n}.svg`)} alt="" />
              ))}
            </div>
          ))}
        </div>
        <Title lines={["Our", "work"]} />
        <div className="pg-sub">
          <p>Six studio concepts, one for each kind of business we like to build for. They are not client projects; they show the standard yours would be held to.</p>
        </div>
      </section>

      <Cases>
        {CASES.map((c) => (
          <section key={c.id} id={c.id} className="cs" aria-labelledby={`${c.id}-h`}>
            <div className="cs-pin">
              <div className="cs-frame">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className="cs-photo" src={asset(`/work/art/${c.img}.svg`)} alt="" loading="lazy" />
                <div className="cs-nav" aria-hidden="true">
                  <b>{c.name}</b>
                  {c.nav.map((n) => <span key={n}>{n}</span>)}
                </div>
                <div className="cs-phone" aria-hidden="true">
                  <b>{c.name}</b>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={asset(`/work/art/${c.phone}.svg`)} alt="" loading="lazy" />
                  <strong>{c.head}</strong>
                  <em>{c.act}</em>
                </div>
                <p className="cs-head">{c.head}</p>
                <span className="cs-act" aria-hidden="true">{c.act}</span>
              </div>
              <div className="cs-info">
                <div>
                  <h2 id={`${c.id}-h`}>{c.name}</h2>
                  <p className="cs-kind">{c.kind} · Concept</p>
                </div>
                <dl>
                  <div><dt>The problem</dt><dd>{c.problem}</dd></div>
                  <div><dt>The idea</dt><dd>{c.idea}</dd></div>
                </dl>
                <div className="cs-foot">
                  <ul>{c.parts.map((p) => <li key={p}>{p}</li>)}</ul>
                  <a className="pg-btn" href={to("/contact")}>Start one like this</a>
                </div>
              </div>
            </div>
          </section>
        ))}
      </Cases>
    </Shell>
  );
}
