import { Hero } from "./components/Hero";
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
      <Features />
      {/* Retained for pitch decks and slides; hidden from website demo */}
      {/* <SourceToOpinion /> */}
      {/* <DeterministicCore /> */}
      <Pricing />
      <Contact />
      <Footer />
    </>
  );
}