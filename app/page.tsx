import Header from "@/components/Header";
import SmoothScroll from "@/components/SmoothScroll";
import Motion from "@/components/Motion";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Marquee from "@/components/Marquee";
import Work from "@/components/Work";
import Statement from "@/components/Statement";
import Compare from "@/components/Compare";
import Handover from "@/components/Handover";
import Journey from "@/components/Journey";
import Brief from "@/components/Brief";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";
import ContactDock from "@/components/ContactDock";

export default function Home() {
  return (
    <>
      <a className="skip" href="#about">
        Skip to content
      </a>
      <div className="loader" aria-hidden="true">
        <span>Nexora</span>
        <b />
      </div>
      <SmoothScroll />
      <Header />
      <main>
        <Hero />
        <About />
        <Marquee />
        <Work />
        <Compare />
        <Handover />
        <Statement />
        <Journey />
        <Brief />
        <Faq />
      </main>
      <Footer />
      <Motion />
      <ContactDock />
    </>
  );
}
