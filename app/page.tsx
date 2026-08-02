import { Hero } from "./components/Hero";
import { Features } from "./components/Features";
import { SourceToOpinion } from "./components/SourceToOpinion";
import { DeterministicCore } from "./components/DeterministicCore";
import { Pricing } from "./components/Pricing";
import { CtaCallout } from "./components/CtaCallout";
import { Footer } from "./components/Footer";

export default function Home() {
  return (
    <>
      <Hero />
      <Features />
      <SourceToOpinion />
      <DeterministicCore />
      <Pricing />
      <CtaCallout />
      <Footer />
    </>
  );
}