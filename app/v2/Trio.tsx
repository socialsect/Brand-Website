import { Stop } from "./Dot";
import { asset } from "@/lib/asset";

const ROOMS = [["tile-spa", "The spa"], ["tile-terrace", "Terrace"], ["tile-boat", "Boat trips"]];
const ARRIVALS = [["Lucas Reed", "Garden room", "3 nights"], ["Mia Foster", "Pool villa", "1 night"], ["Noah Brooks", "Sea view room", "4 nights"]];

/* eslint-disable @next/next/no-img-element */
const Photo = ({ name, alt = "" }: { name: string; alt?: string }) => <img src={asset(`/work/art/${name}.svg`)} alt={alt} />;

/** One booking told on three screens: seen on the laptop, made on the phone, received at the front desk. */
export default function Trio() {
  return (
    <section className="next">
      <h2 className="t-says">
        <span className="mask s1"><span>On a laptop<Stop /></span></span>
        <span className="mask s2"><span>On a phone<Stop /></span></span>
        <span className="mask s3"><span>On the desk at reception<Stop /></span></span>
      </h2>

      <div className="t-fit">
        <div className="t-trio" role="img" aria-label="A sample hotel website on a laptop, a booking being made on a phone, and the same booking arriving on the front desk screen">
          <div className="t-laptop">
            <div className="t-lid">
              <div className="t-ui t-web">
                <Photo name="moor-noon" />
                <div className="t-top"><b>Moorings</b><span>Rooms</span><span>Dining</span><span>Spa</span></div>
                <strong>Wake up to the ocean.</strong>
                <em>Book your stay</em>
                <div className="t-cards">{ROOMS.map(([img, t]) => <p key={img}><Photo name={img} /><span>{t}</span></p>)}</div>
              </div>
            </div>
            <div className="t-base" />
          </div>

          <div className="t-phone">
            <div className="t-ui t-app">
              <div className="t-clock"><b>9:41</b><i /></div>
              <div className="t-shot"><Photo name="tile-suite" /></div>
              <strong>Ocean suite</strong>
              <span>Moorings, Friday to Sunday</span>
              <p className="t-sum"><span>2 nights</span><b>$640</b></p>
              <div className="t-book">
                <em className="t-ask">Book now</em>
                <em className="t-done">
                  <svg viewBox="0 0 24 24"><path pathLength="1" d="M4 12.5l5 5L20 6.5" /></svg>
                  Booked
                </em>
              </div>
            </div>
          </div>

          <div className="t-desk">
            <div className="t-monitor">
              <div className="t-ui t-front">
                <div className="t-top"><b>Front desk</b><span>Arrivals Friday</span></div>
                <p className="t-row t-fresh"><b>Ava Thompson</b><span>Ocean suite, 2 nights</span><i>New</i></p>
                {ARRIVALS.map(([who, room, n]) => <p key={who} className="t-row"><b>{who}</b><span>{room}, {n}</span></p>)}
              </div>
            </div>
            <div className="t-stand" />
          </div>

          <svg className="t-send t-across" viewBox="0 0 100 50"><path pathLength="1" d="M59 40C62 51 82 51 85 41" /></svg>
          <svg className="t-send t-upright" viewBox="0 0 100 133.3"><path pathLength="1" d="M24 120C34 132 64 130 72 113" /></svg>
        </div>
      </div>

      <p className="mask t-foot-line"><span className="same">One booking, every screen, made by the same people<Stop /></span></p>
    </section>
  );
}
