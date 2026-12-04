import { asset } from "@/lib/asset";

/** One patient, four moments, all in view at once. Names are sample data. */
const STEPS = [
  ["step-find", "A woman looking something up on her phone", "Emma finds your hospital", "Your website shows the right doctor and the next free time."],
  ["step-book", "Hands tapping on a phone", "She books in three taps", "Doctor, time, confirm. No waiting on hold."],
  ["step-arrive", "The reception desk of a hospital clinic", "She arrives checked in", "She has a queue number. Your doctor sees who is next."],
  ["step-pay", "Paying by card on a handheld terminal", "She gets her report and pays", "Results and the bill arrive on her phone."],
] as const;

export default function Visit() {
  return (
    <section className="block block--night" data-dark="true" aria-labelledby="visit-title">
      <h2 id="visit-title">
        One patient, <em>four steps.</em>
      </h2>
      <ol className="visit">
        {STEPS.map(([photo, alt, title, text]) => (
          <li key={photo}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={asset(`/work/care/${photo}.webp`)} alt={alt} loading="lazy" decoding="async" />
            <h3>{title}</h3>
            <p>{text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
