"use client";
import HeroSlider from "@/components/sections/HeroSlider";
import IndustriesGrid from "@/components/sections/IndustriesGrid";
import AboutPreview from "@/components/sections/AboutPreview";
import ProcessTimeline from "@/components/sections/ProcessTimeline";
import ProductGallery from "@/components/sections/ProductGallery";
import CTABanner from "@/components/sections/CTABanner";
import FeaturesGrid from "@/components/sections/FeaturesGrid";
import FinalCTA from "@/components/sections/FinalCTA";

export default function HomePage() {
  return (
    <main className="min-h-screen overflow-x-hidden w-full relative">
      <div id="home" className="scroll-mt-24"><HeroSlider /></div>
      <div id="industries" className="scroll-mt-24"><IndustriesGrid /></div>
      <div id="about" className="scroll-mt-24"><AboutPreview /></div>
      <div id="process" className="scroll-mt-24"><ProcessTimeline /></div>
      <div id="products" className="scroll-mt-24"><ProductGallery /></div>
      <CTABanner />
      <FeaturesGrid />
      <div id="contact" className="scroll-mt-24"><FinalCTA /></div>
    </main>
  );
}
