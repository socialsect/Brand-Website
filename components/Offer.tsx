import { asset } from "@/lib/asset";

const Pic = ({ src, alt = "" }: { src: string; alt?: string }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img src={asset(src)} alt={alt} loading="lazy" decoding="async" />
);

/** Three things we build, each beside the thing itself. The panels stack as you read down. */
export default function Offer() {
  return (
    <section id="services" className="block" aria-labelledby="offer-title">
      <h2 id="offer-title">What we build</h2>
      <ul className="stack">
        <li className="stack__web">
          <div>
            <h3>Hospital website</h3>
            <p>Patients find the right doctor and book a visit without calling.</p>
          </div>
          <div className="site" data-ui role="img" aria-label="A sample hospital website home page">
            <div className="site__bar">
              <b>Your Hospital</b>
              <span>Doctors</span>
              <span>Departments</span>
              <u>Book a visit</u>
            </div>
            <div className="site__hero">
              <strong>Care without the waiting.</strong>
              <Pic src="/work/care/consult.webp" />
            </div>
            <div className="site__row">
              <span>Cardiology</span>
              <span>Dental</span>
              <span>Lab tests</span>
            </div>
          </div>
        </li>
        <li className="stack__app">
          <div>
            <h3>Patient app</h3>
            <p>Appointments, reports and bills on the phone, with a reminder before each visit.</p>
          </div>
          <div className="stack__phone">
            <Pic src="/work/shots/phone.webp" alt="The patient app booking screen" />
          </div>
        </li>
        <li className="stack__desk">
          <div>
            <h3>Staff dashboard</h3>
            <p>Front desk, lab, pharmacy and billing in one place. Your team sees who is next.</p>
          </div>
          <div className="stack__screen">
            <Pic src="/work/shots/dashboard.webp" alt="The staff dashboard with today's patients" />
          </div>
        </li>
      </ul>
    </section>
  );
}
