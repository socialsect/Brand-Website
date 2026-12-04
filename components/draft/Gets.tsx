import { url } from "./Pages";

/** What a client receives, in the order they receive it. Our own promises, not reviews. */
const GETS = [
  {
    when: "Before we build",
    title: "A clear plan",
    items: ["A plan with dates", "Privacy rules agreed first"],
    icon: ["M14 8h20v32H14z", "M20 17h8", "M20 24h8", "M20 31h5"],
  },
  {
    when: "While we build",
    title: "You see everything",
    items: ["Every screen with your photos and words", "A link to try it on your phone"],
    icon: ["M15 6h18v36H15z", "M21 11h6", "M19 25l4 4 7-8"],
  },
  {
    when: "When we hand over",
    title: "It is all yours",
    items: ["Web address and app accounts in your name", "The code, and we show your team how"],
    icon: ["M18 21a9 9 0 1 1 .1 0", "M18 21v21", "M18 32h7", "M18 40h9"],
  },
  {
    when: "After launch",
    title: "Help if you want it",
    items: ["Updates and fixes only if you ask", "Notes so another team can take over"],
    icon: ["M24 40S8 31 8 19a8 8 0 0 1 16-3 8 8 0 0 1 16 3c0 12-16 21-16 21z"],
  },
];

export default function Gets() {
  return (
    <div className="fx-wrap gt">
      <div className="gt-head">
        <h2>What you get, <em>step by step.</em></h2>
        <p>Four moments in your project, and what lands in your hands at each one.</p>
      </div>
      <ol>
        {GETS.map((g) => (
          <li key={g.when}>
            <svg viewBox="0 0 48 48" aria-hidden="true">
              {g.icon.map((d) => <path key={d} d={d} pathLength="1" />)}
            </svg>
            <small>{g.when}</small>
            <h3>{g.title}</h3>
            <ul>{g.items.map((x) => <li key={x}>{x}</li>)}</ul>
          </li>
        ))}
      </ol>
      <a className="fx-link" href={url("contact")}>Ask us anything</a>
    </div>
  );
}
