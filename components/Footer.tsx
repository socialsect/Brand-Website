import { NAV, SITE } from "@/lib/site";

const BUILD = ["Hospital websites", "Patient apps", "Staff dashboards"];

export default function Footer() {
  return (
    <footer className="foot" data-dark="true">
      <div className="foot__inner">
        <div className="foot__lead">
          <h2>
            Let&rsquo;s build your <em>Website & online.</em>
          </h2>
          <a className="pill pill--blue" href="#contact">
            Start your project
          </a>
        </div>

        <div className="foot__cols">
          <div className="foot__brand">
            <a href="#top" aria-label={`${SITE.name}, back to top`}>
              {SITE.name}
            </a>
            <p>{SITE.tagline}</p>
          </div>
          <nav aria-label="Footer">
            <h3>Explore</h3>
            <ul>
              {NAV.map((n) => (
                <li key={n.href}>
                  <a href={n.href}>{n.label}</a>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <h3>What we build</h3>
            <ul>
              {BUILD.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3>General enquiries</h3>
            <a className="foot__mail" href={`mailto:${SITE.email}`}>
              {SITE.email}
            </a>
          </div>
        </div>

        <div className="foot__base">
          <small>© 2026 {SITE.name}. Photographs are public domain (CC0), via Openverse, Wikimedia Commons and rawpixel.</small>
          <a href="#top">Back to top</a>
        </div>
      </div>
    </footer>
  );
}
