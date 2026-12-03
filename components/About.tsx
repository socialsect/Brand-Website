import { SERVICES } from "@/lib/site";

/** Big statement, a line that draws itself with the scroll, and the two things we do. */
export default function About() {
  return (
    <section id="about" className="about" aria-labelledby="about-title">
      <svg className="line line--blue" viewBox="0 0 600 700" fill="none" aria-hidden="true">
        <path data-draw pathLength={1000} d="M330 -20 C470 90 470 240 300 250 C90 262 -10 390 70 500 C150 610 420 560 380 440 C350 350 200 420 260 720" />
      </svg>
      <h2 id="about-title" className="giant" data-rise>
        Care that starts <em>before the visit.</em>
      </h2>
      <div className="about__intro" data-rise>
        <p>
          We design and build the website a patient lands on, the app they book with, and the dashboard your team runs the day from.
        </p>
        <a className="pill pill--white" href="#work">
          Try the demo
        </a>
      </div>
      <div className="services">
        {Object.entries(SERVICES).map(([key, s]) => (
          <article key={key} className={`service service--${key}`} data-rise>
            <h3>{s.title}</h3>
            <p>{s.body}</p>
            <ul>
              {s.list.map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
