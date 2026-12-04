import { asset } from "@/lib/asset";

/** The first screen: what we do, said large, with the real product standing up to meet you. */
export default function Intro() {
  return (
    <section id="top" className="intro" data-dark="true" aria-labelledby="intro-title">
      <h1 id="intro-title">
        We build websites and apps for <em>hospitals.</em>
      </h1>
      <p>Patients book a visit on their phone. Your team sees it on one screen.</p>
      <div className="intro__actions">
        <a className="pill pill--white" href="#contact">
          Contact us
        </a>
        <a className="pill pill--ink" href="#work">
          Try the demo
        </a>
      </div>
      <figure className="intro__shot">
        <div className="intro__stage">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="intro__desk" src={asset("/work/shots/dashboard.webp")} alt="Our sample hospital dashboard with today's patients" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="intro__phone" src={asset("/work/shots/phone.webp")} alt="The sample patient app for booking a doctor" />
        </div>
        <figcaption>Screens from the demo below, with sample patients.</figcaption>
      </figure>
    </section>
  );
}
