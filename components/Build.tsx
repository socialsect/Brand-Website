"use client";

import { useEffect, useRef, useState } from "react";
import { asset } from "@/lib/asset";

const STEPS = [
  ["We sketch it", "We talk about your business and draw where everything goes."],
  ["We design it", "Your colours, your photos, your words. You approve it."],
  ["We build your website", "It goes live on your own address, ready for phones and computers."],
  ["We make your app", "The same business, one tap away on your customer's phone."],
  ["Customers start ordering", "Orders, bookings and payments reach your team straight away."],
] as const;

const ROWS = [["Monthly refill", "$48"], ["Pain relief", "$9"], ["Vitamins", "$14"]];
const NEWS = [["New order", "Monthly refill, $48"], ["Payment received", "$48"], ["New customer", "Joined from the app"]];

/** Scroll, and one sample business goes from a pencil sketch to taking orders. */
export default function Build() {
  const ref = useRef<HTMLElement>(null);
  const [step, setStep] = useState(0);
  const [typed, setTyped] = useState("");
  const name = typed || "City Pharmacy";

  useEffect(() => {
    const take = (e: Event) => setTyped((e as CustomEvent<string>).detail);
    window.addEventListener("nexora:name", take);
    return () => window.removeEventListener("nexora:name", take);
  }, []);

  useEffect(() => {
    const read = () => {
      const el = ref.current!;
      const r = el.getBoundingClientRect();
      const p = Math.min(0.999, Math.max(0, -r.top / (r.height - window.innerHeight)));
      el.style.setProperty("--p", String(p));
      setStep(Math.floor(p * STEPS.length));
    };
    read();
    window.addEventListener("scroll", read, { passive: true });
    window.addEventListener("resize", read);
    return () => {
      window.removeEventListener("scroll", read);
      window.removeEventListener("resize", read);
    };
  }, []);

  const photo = asset("/work/care/pills.webp");

  return (
    <section ref={ref} id="services" className="build" data-step={step} aria-labelledby="build-title">
      <div className="build__pin">
        <div className="build__read">
          <h2 id="build-title">{typed ? `How we build ${typed}` : "What we do"}</h2>
          <ol>
            {STEPS.map(([title, text], i) => (
              <li key={title} className={i === step ? "is-on" : i < step ? "is-done" : ""}>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
          <div className="build__bar" aria-hidden="true" />
        </div>

        <div className="build__stage" data-ui role="img" aria-label={`A sample of ${name} going from sketch to website to app`}>
          <div className="build__devices">
            <div className="mock-web">
              <div className="mock-web__chrome">
                <i />
                <i />
                <i />
                <span>{name.toLowerCase().replace(/[^a-z0-9]+/g, "") || "yourname"}.com</span>
              </div>
              <div className="mock-web__page">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={photo} alt="" loading="lazy" />
                <div className="mock-web__bar">
                  <b>{name}</b>
                  <span>Home</span>
                  <span>Shop</span>
                  <span>Contact</span>
                </div>
                <div className="mock-web__hero">
                  <strong>Your medicines, ready when you are.</strong>
                  <u>Order now</u>
                </div>
              </div>
            </div>
            <div className="mock-app">
              <div className="mock-app__page">
                <b>{name}</b>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={photo} alt="" loading="lazy" />
                <strong>Your order</strong>
                {ROWS.map(([what, price]) => (
                  <span key={what}>
                    {what}
                    <em>{price}</em>
                  </span>
                ))}
                <u>Order now</u>
              </div>
            </div>
            <div className="build__swatches" aria-hidden="true">
              <i />
              <i />
              <i />
              <b>Aa</b>
            </div>
            <ul className="build__news">
              {NEWS.map(([title, text]) => (
                <li key={title}>
                  <b>{title}</b>
                  {text}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
