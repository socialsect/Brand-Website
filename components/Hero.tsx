import Wall from "./Wall";

/** Only things the FAQ already promises: no invented numbers. */
const FACTS = [
  ["4–8 weeks", "A focused website, usually"],
  ["A dated plan", "After our first conversation"],
  ["A preview link", "Try it while we build"],
  ["100% yours", "The code and the accounts"],
] as const;

export default function Hero() {
  return (
    <section id="top" className="lead" aria-labelledby="lead-title">
      <div className="lead__words">
        <p className="kick">Websites and apps for growing businesses</p>
        <h1 id="lead-title">
          You run your business.
          <span>
            <em>We build your website</em> and your app.
          </span>
        </h1>
        <p>We are not a template shop. Every screen is designed for your business and the people who use it.</p>
        <div className="lead__go">
          <a className="pill pill--blue" href="#contact">
            Start your project <span aria-hidden="true">→</span>
          </a>
          <a className="pill pill--line" href="#sample">
            See yours first <span aria-hidden="true">↓</span>
          </a>
        </div>
      </div>
      <Wall />
      <dl className="lead__facts">
        {FACTS.map(([big, small]) => (
          <div key={big}>
            <dt>{big}</dt>
            <dd>{small}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
