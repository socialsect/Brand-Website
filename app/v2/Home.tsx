import Dot from "./Dot";
import Dive from "./Dive";
import Draw from "./Draw";
import End from "./End";
import Hero from "./Hero";
import Morph from "./Morph";
import { Faq, Gets, Plan } from "./More";
import { Say, Stack, Work } from "./Showcase";
import { Menu, sans } from "./ui";

export default function Home() {
  return (
    <div className={`v2 ${sans.variable}`}>
      <Menu here="/" />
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
      <End ask="#plan" />
      <Dot />
    </div>
  );
}
