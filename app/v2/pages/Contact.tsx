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

export default function Contact() {
  return (
    <Shell here="/contact">
      <section className="pg-hero ct-top" aria-label="Contact">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="ct-photo" src={asset("/work/web/talk.webp")} alt="A designer and a developer planning a project at a laptop" />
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

      <Faq />
    </Shell>
  );
}
