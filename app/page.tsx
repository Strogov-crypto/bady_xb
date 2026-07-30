import Navbar from "../components/layout/Navbar";
import Hero from "../components/home/Hero";
import Features from "../components/home/Features";
import LatestPurchasesTicker from "../components/home/LatestPurchasesTicker";
import HowToPlay from "../components/home/HowToPlay";
import CTA from "../components/home/CTA";
import Gallery from "../components/home/Gallery";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <Hero />
      <Features />
      <LatestPurchasesTicker />
      <HowToPlay />
      <CTA />
      <Gallery />
    </>
  );
}