import { asset } from "@/lib/asset";

const STEPS = [
  {
    title: "We talk",
    text: "You tell us how customers find you today and what takes up your team’s time.",
    you: "Tell us about a normal day",
    view: (
      <div className="pr-chat">
        <p>How do patients book today?</p>
        <p data-you>Mostly by phone.</p>
        <p>Then online booking comes first.</p>
      </div>
    ),
  },
  {
    title: "We design",
    text: "Every screen is drawn with your colours, your photos and your words.",
    you: "Look, comment and approve",
    view: (
      <div className="pr-frames">
        {["Home", "Booking", "Prices"].map((x) => <p key={x}><i /><s /><s /><span>{x}</span></p>)}
      </div>
    ),
  },
  {
    title: "We build",
    text: "You get a private link and try the real thing on your own phone while we work.",
    you: "Try it and tell us what to change",
    view: (
      <div className="pr-link">
        <p>preview link<b>cityhospital.preview</b></p>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={asset("/work/care/step-book.webp")} alt="" />
      </div>
    ),
  },
  {
    title: "We launch",
    text: "Your web address is connected, the app goes to the stores and your team learns to use it.",
    you: "Open the doors",
    view: (
      <div className="pr-live">
        {["Web address connected", "Website online", "App sent to stores", "Team shown how"].map((x) => <p key={x}><i>✓</i>{x}</p>)}
      </div>
    ),
  },
];

const WEEKS = [["Talk", 1, 1], ["Design", 2, 2], ["Build", 3, 4], ["Launch", 7, 1]] as const;

export default function Process() {
  return (
    <div className="pg pr">
      <section className="pr-road">
        <div className="fx-wrap">
          <ol>
            {STEPS.map((s, i) => (
              <li key={s.title}>
                <b className="pr-num" aria-hidden="true">{i + 1}</b>
                <div className="pr-words" data-up>
                  <h2>{s.title}</h2>
                  <p>{s.text}</p>
                  <p className="pr-you"><span>Your part</span>{s.you}</p>
                </div>
                <div className="pr-view" data-up data-ui aria-hidden="true">{s.view}</div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="pr-weeks">
        <div className="fx-wrap">
          <h2 data-up>An example eight week plan</h2>
          <p data-up>For a focused website. Your own plan has your own dates.</p>
          <div className="pr-gantt" data-up>
            <p className="pr-scale" aria-hidden="true">{Array.from({ length: 8 }, (_, i) => <span key={i}>Week {i + 1}</span>)}</p>
            {WEEKS.map(([name, from, long], i) => (
              <p key={name} className="pr-row">
                <span style={{ gridColumn: `${from} / span ${long}`, ["--d" as string]: `${0.2 + i * 0.25}s` }}>{name}<em>{long === 1 ? `week ${from}` : `weeks ${from} to ${from + long - 1}`}</em></span>
              </p>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
