import { Instrument_Sans } from "next/font/google";
import { pic } from "./pic";
import { SITE } from "@/lib/site";
import Dot, { Stop } from "./Dot";
import End from "./End";
import Smooth from "./Smooth";
import { to } from "./to";
import "./v2.css";
import "./showcase.css";
import "./inner.css";

export const sans = Instrument_Sans({ subsets: ["latin"], axes: ["wdth"], display: "swap", variable: "--v2-sans" });

export const PAGES = [
  { name: "Home", path: "/", img: "/work/team/gurshan.webp" },
  { name: "Services", path: "/services", img: "/work/team/swapnil.webp" },
  { name: "Work", path: "/samples", img: "/work/team/jinny.webp" },
  { name: "Process", path: "/process", img: "/work/team/fatima.webp" },
  { name: "Contact", path: "/contact", img: "/work/team/yagyanshi.webp" },
];

/** The whole site's menu, on the browser's own popover so it needs no script. */
export function Menu({ here }: { here?: string }) {
  return (
    <>
      <button type="button" className="mn-open" popoverTarget="mn">
        <i aria-hidden="true" />Menu
      </button>
      <div id="mn" popover="auto" className="mn" data-lenis-prevent="">
        <button type="button" className="mn-close" popoverTarget="mn" popoverTargetAction="hide">Close</button>
        <nav aria-label="Main">
          {PAGES.map((p, i) => (
            <a key={p.path} href={to(p.path)} aria-current={here === p.path ? "page" : undefined} style={{ ["--n" as string]: i }}>
              <span>{p.name}</span>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={pic(p.img)} alt="" loading="lazy" />
            </a>
          ))}
        </nav>
        <p>
          <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
          <a href={to("/privacy")}>Privacy</a>
          <a href={to("/terms")}>Terms</a>
        </p>
      </div>
    </>
  );
}

/** A page title whose letters rise one by one, ending on the travelling full stop. */
export function Title({ lines }: { lines: string[] }) {
  let n = 0;
  return (
    <h1 className="pg-title" aria-label={`${lines.join(" ")}.`}>
      {lines.map((line, l) => (
        <span key={line} className="mask" aria-hidden="true">
          <span>
            {line.split(" ").map((word, w) => (
              <span key={w} className="pg-word">
                {[...word].map((c, i) => <span key={i} className="ch" style={{ ["--n" as string]: n++ }}>{c}</span>)}
                {l === lines.length - 1 && w === line.split(" ").length - 1 && <span className="ch" style={{ ["--n" as string]: n }}><Stop /></span>}
              </span>
            ))}
          </span>
        </span>
      ))}
    </h1>
  );
}

/** Every inner page: brand, menu, the page itself, the closing invitation and the travelling dot. */
export function Shell({ here, children, ask }: { here?: string; children: React.ReactNode; ask?: string }) {
  return (
    <div className={`v2 pg ${sans.variable}`}>
      <a className="mn-home" href={to("/")}>{SITE.name}</a>
      <Menu here={here} />
      <main>{children}</main>
      <End ask={ask} />
      <Dot />
      <Smooth />
    </div>
  );
}
