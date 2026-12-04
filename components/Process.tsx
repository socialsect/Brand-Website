const STAGES = [
  ["Talk", ["How customers find you today", "What to build and what to leave out", "A plan with dates"]],
  ["Design", ["Every screen drawn for you", "Your colours, photos and words", "You approve it"]],
  ["Build", ["A preview link on your phone", "You try it as we go", "We fix what you find"]],
  ["Launch", ["Domain and store accounts in your name", "The code handed to you", "A walkthrough for your team"]],
] as const;

export default function Process() {
  return (
    <section id="process" className="process" aria-labelledby="process-title">
      <p className="kick">No black boxes. No surprises.</p>
      <h2 id="process-title">
        You&rsquo;ll know exactly what&rsquo;s being built, <em>when and why.</em>
      </h2>
      <ol className="line">
        {STAGES.map(([title, rows]) => (
          <li key={title}>
            <h3>{title}</h3>
            <ul>
              {rows.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </section>
  );
}
