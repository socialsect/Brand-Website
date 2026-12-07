import { asset } from "@/lib/asset";
import { Stop } from "../Dot";
import { Shell, Title } from "../ui";
import Road from "./Road";

const STEPS = [
  { title: "We talk", when: "Week 1", we: "Ask how customers find you today and what eats up your team’s day.", you: "Tell us about a normal week.", get: "A short written plan and a quote.", img: "talk", note: "“Most of our bookings still come by phone.”" },
  { title: "We design", when: "Weeks 2 and 3", we: "Draw every screen with your colors, your photos and your words.", you: "Look, comment and approve.", get: "A design you can click through.", img: "wireframe", note: "Home, rooms, booking: approved" },
  { title: "We build", when: "Weeks 4 to 6", we: "Turn the design into a working site or app, a piece at a time.", you: "Try it on your own phone.", get: "A private link that updates as we go.", img: "code", note: "Preview link updated today" },
  { title: "We test", when: "Week 7", we: "Check it on small phones, large screens, slow networks and keyboards.", you: "Send us anything that feels wrong.", get: "A list of what was checked and fixed.", img: "testing", note: "Booking tried on iPhone and Android" },
  { title: "We launch", when: "Week 8", we: "Connect your web address, go live and show your team around.", you: "Tell your customers.", get: "The code, the accounts and a walkthrough.", img: "launch", note: "Your site is live" },
];

const PLAN = [
  { name: "Talk", from: 1, long: 1 },
  { name: "Design", from: 2, long: 2 },
  { name: "Build", from: 4, long: 3 },
  { name: "Test", from: 7, long: 1 },
  { name: "Launch", from: 8, long: 1 },
];

export default function Process() {
  return (
    <Shell here="/process">
      <section className="pg-hero pr-top" aria-label="How we work">
        <Title lines={["How we", "work"]} />
        <div className="pg-sub">
          <p>Five steps from the first conversation to launch day. At each one you know what we are doing, what we need from you and what you get.</p>
        </div>
      </section>

      <Road>
        {STEPS.map((s) => (
          <section key={s.title} className="pr-step">
            <div className="pr-words">
              <p className="pr-when">{s.when}</p>
              <h2>{s.title}<Stop /></h2>
              <dl>
                <div><dt>We</dt><dd>{s.we}</dd></div>
                <div><dt>You</dt><dd>{s.you}</dd></div>
                <div><dt>You get</dt><dd>{s.get}</dd></div>
              </dl>
            </div>
            <figure className="pr-pic">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={asset(`/work/web/${s.img}.webp`)} alt="" loading="lazy" />
              <figcaption aria-hidden="true">{s.note}</figcaption>
            </figure>
          </section>
        ))}
      </Road>

      <section className="pr-weeks" aria-labelledby="weeks-h">
        <h2 id="weeks-h">Eight weeks, as an example<Stop /></h2>
        <p>This is a focused website. An app takes longer. Your plan carries your own dates.</p>
        <ol>
          {PLAN.map((p) => (
            <li key={p.name}>
              <span style={{ ["--from" as string]: p.from - 1, ["--long" as string]: p.long }}>{p.name}</span>
              <em style={{ ["--from" as string]: p.from - 1, ["--long" as string]: p.long }}>{p.long === 1 ? `Week ${p.from}` : `Weeks ${p.from} to ${p.from + p.long - 1}`}</em>
            </li>
          ))}
        </ol>
      </section>
    </Shell>
  );
}
