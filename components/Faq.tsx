import { FAQ } from "@/lib/site";

export default function Faq() {
  return (
    <section id="questions" className="faq" aria-labelledby="faq-title">
      <h2 id="faq-title" className="giant" data-rise>
        Questions
      </h2>
      <div>
        {FAQ.map((f) => (
          <details key={f.q} name="faq">
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
