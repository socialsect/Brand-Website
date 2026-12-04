import { FAQ } from "@/lib/site";

/** Every answer in view: nothing to open. */
export default function Faq() {
  return (
    <section id="questions" className="answers" aria-labelledby="faq-title">
      <div className="answers__head">
        <p className="kick">Before you ask</p>
        <h2 id="faq-title">
          Straight answers, <em>nothing hidden.</em>
        </h2>
      </div>
      <div>
        {FAQ.map((f) => (
          <p key={f.q}>
            <strong>{f.q}</strong> {f.a}
          </p>
        ))}
      </div>
    </section>
  );
}
