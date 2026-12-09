import { pic } from "../pic";
import { to } from "../to";
import { Shell, Title } from "../ui";
import { Stop } from "../Dot";
import Rail from "./Rail";
import { AppDemo, Chooser, DeskDemo, SiteDemo, StoreDemo } from "./Demos";

const PARTS = [
  { id: "websites", name: "Websites", line: "People find you, like what they see and get in touch.", get: ["Design made for your brand", "Pages your team can edit", "Fast on every phone", "Set up to be found on Google"], hint: "Switch the screen and watch it rearrange.", demo: <SiteDemo />, need: "website" },
  { id: "stores", name: "Online stores", line: "Customers buy while you are doing something else.", get: ["Clear product pages", "Secure checkout", "Orders and stock in one place", "Sale prices you can set yourself"], hint: "Add something to the cart.", demo: <StoreDemo />, need: "store" },
  { id: "apps", name: "Mobile apps", line: "Your regulars keep you on their home screen.", get: ["iPhone and Android", "Sign-in and accounts", "Bookings and payments", "Notifications that help"], hint: "Pick a class and reserve it.", demo: <AppDemo />, need: "app" },
  { id: "dashboards", name: "Dashboards", line: "Your team runs the day from one screen.", get: ["Bookings and customers", "Roles for your staff", "Reminders sent for you", "Reports you can read at a glance"], hint: "Check a guest in.", demo: <DeskDemo />, need: "dashboard" },
];

export default function Services() {
  return (
    <Shell here="/services">
      <section className="pg-hero sv-top" aria-label="Services">
        <Title lines={["What we", "make"]} />
        <div className="pg-sub">
          <p>Four kinds of work, designed and built by one team. Each one below is a small working sample, so try it.</p>
          <nav aria-label="Jump to a service">
            {PARTS.map((p) => <a key={p.id} href={`#${p.id}`}>{p.name}</a>)}
          </nav>
        </div>
        <div className="pg-strip" aria-hidden="true">
          {["/work/real/dash.webp", "code-seats", "/work/real/whisper.webp", "design-kiln"].map((n) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={n} src={pic(n)} alt="" />
          ))}
        </div>
      </section>

      <Rail>
        {PARTS.map((p) => (
          <section key={p.id} id={p.id} className={`sv-panel sv-${p.id}`} aria-labelledby={`${p.id}-h`}>
            <div className="sv-words">
              <h2 id={`${p.id}-h`}>{p.name}<Stop /></h2>
              <p>{p.line}</p>
              <ul>{p.get.map((g) => <li key={g}>{g}</li>)}</ul>
              <a className="pg-btn" href={to(`/contact?need=${p.need}`)}>Ask about this</a>
            </div>
            <div className="sv-stage">
              <p className="sv-hint">{p.hint}</p>
              <div className="sv-float">{p.demo}</div>
              <small>Sample screen. Names and prices are made up.</small>
            </div>
          </section>
        ))}
      </Rail>

      <section className="sv-choose" aria-labelledby="choose-h">
        <h2 id="choose-h">Not sure which you need<Stop /></h2>
        <Chooser />
      </section>
    </Shell>
  );
}
