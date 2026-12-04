import { NAV, SITE } from "@/lib/site";

/** The page closes on the name, as wide as the screen. */
export default function Footer() {
  return (
    <footer className="end">
      <div className="end__call">
        <h2>
          Your next customer is <em>already searching.</em>
        </h2>
        <a className="pill pill--blue" href="#contact">
          Start your project <span aria-hidden="true">→</span>
        </a>
      </div>
      <div className="end__top">
        <nav aria-label="Footer">
          {NAV.map((n) => (
            <a key={n.href} href={n.href}>
              {n.label}
            </a>
          ))}
        </nav>
        <p>
          {SITE.tagline}
          <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
        </p>
      </div>
      <div>
        <p className="end__name">{SITE.name}</p>
        <small>© 2026 {SITE.name}. Sample designs use public domain (CC0) photographs.</small>
      </div>
    </footer>
  );
}
