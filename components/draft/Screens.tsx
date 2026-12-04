import { asset } from "@/lib/asset";

const img = (n: string) => asset(`/work/care/${n}.webp`);
const DOCTORS = [["doctor", "Heart"], ["consult", "General"], ["clinic", "Eye care"]] as const;
const SLOTS = ["9:30", "10:15", "11:00", "2:30"];
const BOOKINGS = [
  ["09:30", "Asha R.", "Heart check", "Done"],
  ["10:15", "Imran K.", "General visit", "In room"],
  ["11:00", "Maria J.", "Eye check", "Waiting"],
  ["11:45", "David L.", "Blood test", "Waiting"],
  ["12:30", "Nila S.", "General visit", "Booked"],
] as const;

/** Plain img tags: the site is exported without an image server. */
const Pic = ({ n, className }: { n: string; className?: string }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img src={img(n)} alt="" className={className} />
);

function Web() {
  return (
    <div className="sc sc-web">
      <div className="sc-chrome"><i /><i /><i /><span>cityhospital.com</span></div>
      <div className="sc-nav"><b><s />City Hospital</b><span>Home</span><span>Doctors</span><span>Departments</span><span>Contact</span><u>Book a visit</u></div>
      <div className="sc-hero">
        <div>
          <strong>See a doctor without the wait.</strong>
          <p>Pick a doctor, choose a time, done.</p>
          <u>Book a visit</u>
        </div>
        <Pic n="consult" />
      </div>
      <div className="sc-docs">
        {DOCTORS.map(([n, d]) => (
          <span key={n}><Pic n={n} /><b>{d}</b><em>Open today</em></span>
        ))}
      </div>
    </div>
  );
}

function Phones() {
  return (
    <div className="sc sc-phones">
      <div className="sc-phone">
        <div>
          <s className="sc-notch" />
          <small>Hello</small>
          <b>Find your doctor</b>
          <span className="sc-search">Search doctors</span>
          {DOCTORS.map(([n, d]) => (
            <span className="sc-line" key={n}><Pic n={n} /><span><b>{d}</b><em>Today</em></span><i>›</i></span>
          ))}
          <span className="sc-tabs"><i /><i /><i /><i /></span>
        </div>
      </div>
      <div className="sc-phone sc-phone--b">
        <div>
          <s className="sc-notch" />
          <small>Book a visit</small>
          <b>Choose a time</b>
          <Pic n="doctor" className="sc-face" />
          <span className="sc-slots">{SLOTS.map((t, i) => <i key={t} data-pick={i === 1 || undefined}>{t}</i>)}</span>
          <span className="sc-sum">General visit<em>$60</em></span>
          <u>Confirm booking</u>
        </div>
      </div>
    </div>
  );
}

function Dash() {
  return (
    <div className="sc sc-dash">
      <aside>
        <b><s />City Hospital</b>
        {["Today", "Bookings", "Doctors", "Reports", "Billing"].map((x, i) => <span key={x} data-on={i === 0 || undefined}>{x}</span>)}
      </aside>
      <div className="sc-main">
        <div className="sc-top"><b>Today</b><span>Search patient</span></div>
        <div className="sc-stats">
          {[["Bookings", "18"], ["Waiting", "3"], ["Collected", "$940"]].map(([l, v]) => <span key={l}>{l}<b>{v}</b></span>)}
        </div>
        <div className="sc-chart">
          {[34, 52, 41, 68, 57, 80, 92, 74, 63, 48].map((h, i) => <i key={i} style={{ height: `${h}%`, animationDelay: `${i * 0.06}s` }} />)}
        </div>
        <ul>
          {BOOKINGS.map(([t, who, what, state], i) => (
            <li key={t} style={{ animationDelay: `${0.2 + i * 0.1}s` }}><span>{t}</span><b>{who}</b><span>{what}</span><em data-state={state}>{state}</em></li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/** The thing being talked about, drawn as a working screen. All names and figures are made up. */
export default function Screens({ tab }: { tab: number }) {
  const View = [Web, Phones, Dash][tab];
  return (
    <figure className="sc-wrap">
      <div className="sc-stage" data-ui role="img" aria-label={["A sample hospital website", "A sample booking app", "A sample staff dashboard"][tab]}>
        <View />
      </div>
      <figcaption>Sample screen. Names and figures are made up.</figcaption>
    </figure>
  );
}
