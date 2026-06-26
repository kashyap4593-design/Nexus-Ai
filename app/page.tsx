import Hero from "../components/Hero";
import FeatureShowcase from "../components/FeatureShowcase";
import Pricing from "../components/Pricing";
import SocialProof from "../components/SocialProof";

export default function Home() {
  return (
    <>
      <Hero />
      <main>
        <FeatureShowcase />
        <Pricing />
        <SocialProof />
      </main>
      <footer className="bg-[#0A2E38] text-gray-400 text-center py-8 text-sm">
        © 2026 Nexus AI. Built for FB Round 1.
      </footer>
    </>
  );
}