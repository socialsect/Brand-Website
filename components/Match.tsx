const POINTS = [
  ["People can't find you", "Someone searches for what you do and lands on another business."],
  ["Your website is old", "It looks tired, loads slowly or breaks on a phone, where most people see it."],
  ["Everything is on calls and chat", "Orders and bookings sit in messages, and some get missed."],
  ["You want an app", "Your regular customers should be able to come back in one tap."],
] as const;

export default function Match() {
  return (
    <section className="match" aria-labelledby="match-title">
      <div>
        <p className="kick">Is this you?</p>
        <h2 id="match-title">
          We&rsquo;re a good match <em>if…</em>
        </h2>
        <a className="pill pill--blue" href="#contact">
          Talk to us <span aria-hidden="true">→</span>
        </a>
      </div>
      <ol className="match__stack">
        {POINTS.map(([title, text]) => (
          <li key={title}>
            <h3>{title}</h3>
            <p>{text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
