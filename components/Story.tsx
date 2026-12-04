import { asset } from "@/lib/asset";

/** x, y: place on the screen (%). d: how far it travels with the scroll, so near things move faster. */
type Thing = { x: number; y: number; d: number; r: number; w?: number } & ({ img: string } | { note: [string, string] });

type Chapter = {
  tone: "purple" | "night" | "lilac";
  lines: [string, string, string];
  button: { label: string; href: string };
  sub: string;
  things: Thing[];
};

/** Three screens, one sentence each. Messages and names are sample data. */
const CHAPTERS: Chapter[] = [
  {
    tone: "purple",
    lines: ["We build", "websites & apps", "for hospitals"],
    button: { label: "Contact us", href: "#contact" },
    sub: "Patients book on their phone. Your team sees it on one screen.",
    things: [
      { x: 3, y: 15, d: 1.3, r: -7, note: ["New appointment", "Cardiology, 10:30"] },
      { x: 81, y: 13, d: 0.8, r: 6, note: ["Lab report ready", "Sent to the patient"] },
      { x: 5, y: 56, d: 0.7, r: -9, w: 11, img: "/work/shots/phone.webp" },
      { x: 82, y: 60, d: 1.5, r: 8, w: 15, img: "/work/care/step-find.webp" },
      { x: 19, y: 84, d: 1.1, r: 4, note: ["Payment received", "$120"] },
    ],
  },
  {
    tone: "night",
    lines: ["Patients", "book in", "three taps"],
    button: { label: "What we build", href: "#services" },
    sub: "Doctor, time, confirm. No phone call and no waiting on hold.",
    things: [
      { x: 4, y: 13, d: 0.9, r: -8, w: 18, img: "/work/care/step-book.webp" },
      { x: 79, y: 18, d: 1.4, r: 7, w: 17, img: "/work/care/consult.webp" },
      { x: 80, y: 66, d: 0.7, r: -5, note: ["Booking confirmed", "Today, 10:30"] },
      { x: 7, y: 68, d: 1.5, r: 6, note: ["Reminder", "Your visit is at 10:30"] },
      { x: 68, y: 83, d: 1.1, r: 9, w: 12, img: "/work/care/step-arrive.webp" },
    ],
  },
  {
    tone: "lilac",
    lines: ["Your team", "sees who", "is next"],
    button: { label: "Try the demo", href: "#work" },
    sub: "Front desk, lab, pharmacy and billing in one place.",
    things: [
      { x: 2, y: 14, d: 0.8, r: -6, w: 24, img: "/work/shots/dashboard.webp" },
      { x: 79, y: 17, d: 1.3, r: 6, note: ["Queue 14", "Room 12 is ready"] },
      { x: 75, y: 64, d: 0.9, r: -7, w: 22, img: "/work/care/step-pay.webp" },
      { x: 6, y: 70, d: 1.5, r: 8, note: ["Emma Wilson", "Has arrived"] },
      { x: 22, y: 86, d: 1.2, r: -4, note: ["Refill packed", "Pharmacy counter"] },
    ],
  },
];

const NAV_BG = { purple: "#695af2", night: "#141414", lilac: "#e7e5fb" } as const;

export default function Story() {
  return (
    <>
      {CHAPTERS.map((c, i) => {
        const Title = i === 0 ? "h1" : "h2";
        return (
          <section
            key={c.tone}
            id={i === 0 ? "top" : undefined}
            className={`chapter chapter--${c.tone}`}
            data-dark={c.tone !== "lilac"}
            data-nav={NAV_BG[c.tone]}
          >
            <div className="chapter__pin">
              <div className="chapter__things" aria-hidden="true">
                {c.things.map((t, n) => (
                  <span key={n} style={{ left: `${t.x}%`, top: `${t.y}%`, ["--d" as string]: t.d, ["--r" as string]: `${t.r}deg`, ["--w" as string]: t.w ? `${t.w}vw` : "auto" }}>
                    {"img" in t ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={asset(t.img)} alt="" className={t.img.includes("shots") ? "is-screen" : ""} />
                    ) : (
                      <span className="chapter__note" data-ui>
                        <b>{t.note[0]}</b>
                        {t.note[1]}
                      </span>
                    )}
                  </span>
                ))}
              </div>
              <div className="chapter__words">
                <Title>
                  <span>{c.lines[0]}</span> <span>{c.lines[1]}</span> <span>{c.lines[2]}</span>
                </Title>
                <p>{c.sub}</p>
                <a className="chapter__button" href={c.button.href}>
                  {c.button.label}
                </a>
              </div>
            </div>
          </section>
        );
      })}
    </>
  );
}
