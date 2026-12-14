"use client";
import "./homeDesktop.css";
import HeroVideoCarousel from "@/components/sections/HeroVideoCarousel";
import IndustriesGrid from "@/components/sections/IndustriesGrid";
import AboutPreview from "@/components/sections/AboutPreview";
import ProcessTimeline from "@/components/sections/ProcessTimeline";
import ProductGallery from "@/components/sections/ProductGallery";
import CTABanner from "@/components/sections/CTABanner";
import FeaturesGrid from "@/components/sections/FeaturesGrid";
import ProofStrip from "@/components/sections/ProofStrip";
import HomeCapabilitiesBand from "@/components/sections/HomeCapabilitiesBand";
import FinalCTA from "@/components/sections/FinalCTA";

export default function HomePage() {
  return (
    <main className="home-xl-root min-h-screen overflow-x-hidden w-full relative">
      <div id="home" className="scroll-mt-24">
        <HeroVideoCarousel />
      </div>
      <div id="industries" className="scroll-mt-24">
        <IndustriesGrid />
      </div>
      <div id="about" className="scroll-mt-24">
        <AboutPreview />
      </div>
      <div id="process" className="scroll-mt-24">
        <ProcessTimeline />
      </div>
      <div id="products" className="scroll-mt-24">
        <ProductGallery />
      </div>
      <CTABanner />
      <FeaturesGrid />
      <ProofStrip />
      <HomeCapabilitiesBand />
      <div id="contact" className="scroll-mt-24">
        <FinalCTA variant="homeDesktop" />
      </div>
    </main>
  );
}
