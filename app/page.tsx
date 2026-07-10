import { Hero } from "./components/Hero";
import { Features } from "./components/Features";
import { CtaCallout } from "./components/CtaCallout";
import { Footer } from "./components/Footer";

export default function Home() {
  return (
    <>
      <Hero />
      <Features />
      <CtaCallout />
      <Footer />
    </>
  );
}