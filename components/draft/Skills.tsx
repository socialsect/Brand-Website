import { asset } from "@/lib/asset";

const photo = (n: string) => asset(`/work/care/${n}.webp`);

/** Six things we make, each in everyday words with a small screen showing it. */
const ITEMS = [
  {
    title: "A website",
    text: "People find you online and book a visit.",
    view: (
      <div className="kl-win">
        <p className="kl-bar"><i /><i /><i /><span>cityhospital.com</span></p>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={photo("consult")} alt="" />
        <p className="kl-row"><b>See a doctor today</b><u>Book</u></p>
      </div>
    ),
  },
  {
    title: "A mobile app",
    text: "Your customers get reminders on their phone.",
    view: (
      <div className="kl-phone">
        <s />
        {[["Visit tomorrow", "10:15 with Dr. Rao"], ["Report is ready", "Tap to open"], ["Medicine refill", "Due on Friday"]].map(([a, b]) => (
          <p key={a} className="kl-note"><i /><span><b>{a}</b>{b}</span></p>
        ))}
      </div>
    ),
  },
  {
    title: "Online orders and payment",
    text: "Customers order and pay without calling you.",
    view: (
      <div className="kl-win kl-pad">
        <b>Your order</b>
        <p className="kl-row"><span>Vitamin D tablets</span><span>$12</span></p>
        <p className="kl-row"><span>Blood pressure monitor</span><span>$38</span></p>
        <p className="kl-row kl-total"><b>Total</b><b>$50</b></p>
        <p className="kl-done">✓ Paid. Ready to collect.</p>
      </div>
    ),
  },
  {
    title: "A screen for your staff",
    text: "Your team sees today’s bookings in one place.",
    view: (
      <div className="kl-win kl-pad">
        <b>Today’s bookings</b>
        {[["09:30", "Asha R.", "Done"], ["10:15", "Imran K.", "In room"], ["11:00", "Maria J.", "Waiting"], ["11:45", "David L.", "Waiting"]].map(([t, who, state]) => (
          <p key={t} className="kl-row"><span>{t}</span><b>{who}</b><em data-state={state}>{state}</em></p>
        ))}
      </div>
    ),
  },
  {
    title: "Design you approve first",
    text: "You see every screen and say yes before we build.",
    view: (
      <div className="kl-chat">
        <p>Your home page design is ready.</p>
        <p data-you>Please make the button bigger.</p>
        <p>Done. Have a look.</p>
        <p data-you className="kl-done">✓ Approved</p>
      </div>
    ),
  },
  {
    title: "Launch and care",
    text: "We put it online and keep it working.",
    view: (
      <div className="kl-win kl-pad">
        <b>Going live</b>
        {["Your web address connected", "Website online", "App sent to the stores", "Updates and fixes"].map((x) => (
          <p key={x} className="kl-check"><i>✓</i>{x}</p>
        ))}
      </div>
    ),
  },
];

export default function Skills() {
  return (
    <div className="fx-wrap kl">
      <div className="kl-head">
        <h2>What we make <em>for you.</em></h2>
        <p>Six things, from one team. Take only what you need.</p>
      </div>
      {ITEMS.map((x) => (
        <article key={x.title} data-seen>
          <h3>{x.title}</h3>
          <p>{x.text}</p>
          <div className="kl-view" data-ui aria-hidden="true">{x.view}</div>
        </article>
      ))}
    </div>
  );
}
