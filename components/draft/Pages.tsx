import { asset } from "@/lib/asset";

/*
 * The site is separate documents, not a single-page app: every link below is a plain
 * anchor, so the browser loads a new, ready-made HTML page each time.
 */
export type PageId = "home" | "services" | "samples" | "process" | "contact";

export const url = (id: PageId) => asset(id === "home" ? "/" : `/${id}`);

export const NAV = [["Home", "home"], ["Services", "services"], ["Samples", "samples"], ["Process", "process"], ["Contact", "contact"]] as const;

type Inner = Exclude<PageId, "home">;

/** One moving drawing for each page. */
export function PageArt({ id }: { id: Inner }) {
  return (
    <svg className="pa" viewBox="0 0 320 220" aria-hidden="true" data-ui>
      <circle className="pa-halo" cx="160" cy="110" r="100" />
      <circle className="pa-orbit" cx="160" cy="110" r="100" />
      {id === "services" && (
        <>
          <g className="pa-float">
            <rect className="pa-card" x="48" y="48" width="176" height="124" rx="14" />
            <path className="pa-soft" d="M64 66h40" />
            <rect className="pa-blue" x="64" y="80" width="144" height="44" rx="8" />
            <path className="pa-soft pa-draw" pathLength="1" d="M64 140h144M64 156h96" />
          </g>
          <g className="pa-float pa-late">
            <rect className="pa-dark" x="200" y="70" width="70" height="130" rx="16" />
            <rect className="pa-card" x="207" y="84" width="56" height="106" rx="9" />
            <path className="pa-soft pa-draw" pathLength="1" d="M216 104h38M216 120h38M216 136h24" />
            <rect className="pa-blue" x="216" y="160" width="38" height="16" rx="8" />
          </g>
        </>
      )}
      {id === "samples" && (
        <>
          {[0, 1, 2].map((n) => (
            <g key={n} className="pa-fan" style={{ ["--r" as string]: `${(n - 1) * 13}deg`, ["--x" as string]: `${(n - 1) * 46}px` }}>
              <rect className="pa-card" x="108" y="46" width="104" height="132" rx="14" />
              <rect className={n === 1 ? "pa-blue" : "pa-lav"} x="118" y="56" width="84" height="56" rx="9" />
              <path className="pa-soft" d="M120 130h76M120 146h52" />
              <rect className="pa-dark" x="120" y="156" width="46" height="13" rx="6" />
            </g>
          ))}
        </>
      )}
      {id === "process" && (
        <>
          <path className="pa-road" d="M34 168C90 168 80 112 130 112S180 160 214 122S250 52 290 52" />
          <path className="pa-line pa-draw" pathLength="1" d="M34 168C90 168 80 112 130 112S180 160 214 122S250 52 290 52" />
          {[[34, 168], [130, 112], [214, 122], [290, 52]].map(([x, y], n) => (
            <g key={x} className="pa-pop" style={{ ["--d" as string]: `${0.3 + n * 0.4}s` }}>
              <circle className="pa-card" cx={x} cy={y} r="17" />
              <text x={x} y={y + 5}>{n + 1}</text>
            </g>
          ))}
          <circle className="pa-runner" r="7" />
        </>
      )}
      {id === "contact" && (
        <>
          <path className="pa-trail" d="M40 180C90 200 100 80 168 108S250 90 262 52" />
          <g className="pa-float">
            <rect className="pa-card" x="76" y="82" width="148" height="98" rx="14" />
            <path className="pa-line pa-draw" pathLength="1" d="M84 92l66 48 66-48" />
          </g>
          <g className="pa-float pa-late">
            <path className="pa-card" d="M232 64l66-30-26 66-12-26z" />
            <path className="pa-line" d="M260 74l38-40" />
          </g>
        </>
      )}
    </svg>
  );
}

const TOPS = {
  services: ["Services", "A website, an app,", "or both.", "Pick what your business needs. One team plans, designs and builds it."],
  samples: ["Samples", "See it before", "you ask for it.", "Four sample websites with their apps. Names and figures are made up."],
  process: ["Process", "How we get", "you online.", "Four steps, your part in each one, and an example plan."],
  contact: ["Contact", "Tell us about", "your business.", "Answer three small questions and send. We reply with a quote and a timeline."],
} as const;

export function PageTop({ id }: { id: Inner }) {
  const [name, head, em, text] = TOPS[id];
  return (
    <section id="top" className="pt fx-deep">
      <div className="fx-wrap">
        <div className="pt-words">
          <p className="fx-badge">{name}</p>
          <h1>{head} <em>{em}</em></h1>
          <p>{text}</p>
        </div>
        <PageArt id={id} />
      </div>
    </section>
  );
}
