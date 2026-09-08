import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Features } from "./components/Features";
import { SourceToOpinion } from "./components/SourceToOpinion";
import { DeterministicCore } from "./components/DeterministicCore";
import { Pricing } from "./components/Pricing";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Features />
      <SourceToOpinion />
      <DeterministicCore />
      <Pricing />
      <Contact />
      <Footer />
    </>
  );
}