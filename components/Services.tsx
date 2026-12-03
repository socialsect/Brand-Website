import { SERVICES } from "@/lib/site";
import PaperObject from "./PaperObject";

function Chapter({
  id,
  tone,
  ink,
  data,
  show,
}: {
  id: string;
  tone: "red" | "black";
  ink: "dark" | "light";
  data: (typeof SERVICES)[keyof typeof SERVICES];
  show: "browser" | "phone";
}) {
  return (
    <section id={id} className={`chapter chapter--${tone}`} data-ink={ink} aria-labelledby={`${id}-title`}>
      <div className="chapter__grid">
        <div className="chapter__copy">
          <h2 id={`${id}-title`} className="t-head" data-reveal>
            {data.title}
          </h2>
          <p className="t-lead chapter__lead" data-reveal>
            {data.body}
          </p>
          <ul className="chapter__list" data-reveal>
            {data.list.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
        </div>
        <div className="chapter__art" data-reveal>
          <PaperObject
            show={show}
            gap={show === "browser" ? 26 : 22}
            cards={3}
            label={show === "browser" ? "A website built from layers of cut paper" : "A mobile app built from layers of cut paper"}
          />
        </div>
      </div>
    </section>
  );
}

export default function Services() {
  return (
    <>
      <Chapter id="websites" tone="red" ink="dark" data={SERVICES.websites} show="browser" />
      <Chapter id="apps" tone="black" ink="light" data={SERVICES.apps} show="phone" />
    </>
  );
}
