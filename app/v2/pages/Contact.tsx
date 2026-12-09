import { asset } from "@/lib/asset";
import { SITE } from "@/lib/site";
import { Stop } from "../Dot";
import { Faq } from "../More";
import { Shell, Title } from "../ui";
import Letter from "./Letter";

const NEXT = [
  ["We read it", "A person reads your note, not a bot."],
  ["We ask a few things", "About your customers, your timing and what you already have."],
  ["You get a plan", "What we would build, what it costs and when it would be ready."],
];

const TEAM = [
  ["rayansh", "Rayansh", "Founder"],
  ["akshara", "Akshara Sengar", "Project management"],
  ["jaspal", "Jaspal", "Project coordination"],
  ["navya", "Navya", "Brand experience"],
  ["faraz", "Faraz", "WordPress development"],
];

export default function Contact() {
  return (
    <Shell here="/contact">
      <section className="pg-hero ct-top" aria-label="Contact">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="ct-photo" src={asset("/work/team/founder.webp")} alt="Rayansh, our founder, at his desk" />
        <Title lines={["Say", "hello"]} />
        <div className="pg-sub">
          <p>Fill in the blanks below and your first message writes itself. Or write to us at <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.</p>
        </div>
      </section>

      <Letter />

      <section className="ct-next" aria-labelledby="next-h">
        <h2 id="next-h">What happens next<Stop /></h2>
        <ol>
          {NEXT.map(([t, b]) => (
            <li key={t}>
              <h3>{t}</h3>
              <p>{b}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="ct-team" aria-labelledby="team-h">
        <h2 id="team-h">Who you&rsquo;ll work with<Stop /></h2>
        <ul>
          {TEAM.map(([img, name, role]) => (
            <li key={img}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={asset(`/work/team/${img}.webp`)} alt={name} loading="lazy" />
              <h3>{name}</h3>
              <p>{role}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="ct-map" aria-labelledby="map-h">
        <div>
          <h2 id="map-h">From anywhere<Stop /></h2>
          <p>We work over video calls and a private preview link, so you can watch your site take shape from anywhere.</p>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={asset("/work/team/map.webp")} alt="A world map with a route between two pins" loading="lazy" />
      </section>

      <Faq />
    </Shell>
  );
}
