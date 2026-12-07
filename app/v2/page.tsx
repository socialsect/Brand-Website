import type { Metadata } from "next";
import { Instrument_Sans } from "next/font/google";
import Dot from "./Dot";
import Draw from "./Draw";
import Dive from "./Dive";
import End from "./End";
import Hero from "./Hero";
import Morph from "./Morph";
import { Faq, Gets, Plan } from "./More";
import { Say, Stack, Work } from "./Showcase";
import "./v2.css";
import "./showcase.css";

const sans = Instrument_Sans({ subsets: ["latin"], axes: ["wdth"], display: "swap", variable: "--v2-sans" });

/** Homepage concept for review. Not linked from the site and not indexed. */
export const metadata: Metadata = { title: "Home concept", robots: { index: false, follow: false } };

export default function Page() {
  return (
    <div className={`v2 ${sans.variable}`}>
      <main>
        <Hero />
        <Morph />
        <Say />
        <Work />
        <Draw />
        <Dive />
        <Stack />
        <Gets />
        <Faq />
        <Plan />
      </main>
      <End />
      <Dot />
    </div>
  );
}
