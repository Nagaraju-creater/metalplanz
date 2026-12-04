"use client";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
<<<<<<< HEAD
import { Button, Card } from "@/components/ui/MobileSystem";

export default function CTABanner() {
  return (
    <section className="bg-white relative z-20">
      {/* Mobile Compact Supply Chain CTA (<1024px) */}
      <div
        id="cta-banner"
        data-cta-section="true"
        className="lg:hidden"
        style={{
          maxWidth: 640,
          margin: "0 auto",
          paddingTop: 12,
          paddingBottom: 56,
          paddingLeft: 20,
          paddingRight: 20,
        }}
      >
        <Card tone="dark" style={{ padding: "24px 20px" }}>
          <span
            className="block uppercase font-semibold text-slate-400 text-center"
            style={{
              fontSize: 12,
              letterSpacing: "0.08em",
              lineHeight: 1.2,
              marginBottom: 8,
            }}
          >
            Technical Documentation
          </span>
          <h2
            className="text-white font-semibold text-center"
            style={{
              fontSize: 24,
              lineHeight: 1.2,
              letterSpacing: "-0.02em",
              margin: 0,
              marginBottom: 10,
            }}
          >
            Download our capabilities & material datasheet
          </h2>
          <p
            className="text-slate-300 font-normal text-center mx-auto"
            style={{
              fontSize: 16,
              lineHeight: 1.55,
              maxWidth: "38ch",
              marginBottom: 20,
            }}
          >
            Review alloy grades, casting tolerances, and CNC capacity across 8 industrial sectors.
          </p>
          <div className="flex flex-col items-center" style={{ gap: 6 }}>
            <Button variant="primary" href="/contact?topic=datasheet" fullWidth>
              Request Datasheet
            </Button>
            <Button variant="ghost" tone="dark" href="/product-gallery">
              Product Gallery
            </Button>
          </div>
        </Card>
      </div>

      {/* Desktop View (>=1024px pixel-identical) */}
      <div className="hidden lg:block" style={{ paddingTop: 0, paddingBottom: 96 }}>
      <div
        style={{
          width: "90%",
          maxWidth: 1024,
          margin: "0 auto",
          display: "flex",
          justifyContent: "center",
        }}
      >
=======

export default function CTABanner() {
  return (
    <section className="bg-white relative z-20" style={{ paddingTop: '0px', paddingBottom: '96px' }}>
      {/* Explicitly Center the Box using Inline Styles (Bypasses any broken Tailwind class) */}
      <div style={{ width: '90%', maxWidth: '1024px', margin: '0 auto', display: 'flex', justifyContent: 'center' }}>
>>>>>>> 55b88f9cefbd3ed98e149e20217300e6b30bd0a3
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative bg-slate-900 border border-slate-800 shadow-[0_24px_48px_-12px_rgba(0,0,0,0.5)]"
<<<<<<< HEAD
          style={{
            width: "100%",
            borderRadius: 32,
            overflow: "hidden",
            padding: "32px 48px",
          }}
        >
          <div className="absolute top-0 right-0 w-1/2 h-full bg-accent/10 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none" />

          <div
            className="relative z-10 flex flex-col lg:flex-row items-center justify-between"
            style={{ gap: 40 }}
          >
            <div className="flex-1 text-center lg:text-left">
              <h2
                className="font-bold text-white mb-4 tracking-tight leading-tight"
                style={{ fontSize: 30 }}
              >
                Ready to optimize your{" "}
                <span className="text-accent underline decoration-accent/30 underline-offset-4">
                  supply chain?
                </span>
              </h2>
              <p
                className="text-slate-400 leading-relaxed"
                style={{ fontSize: 16, maxWidth: 600 }}
              >
                Partner with Metalplanz for uncompromising quality and precise industrial
                components.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-end gap-5">
              <Link
                href="/contact"
                className="btn-primary flex flex-row items-center justify-center gap-2"
                style={{ padding: "16px 32px" }}
              >
                Contact Sales
                <ArrowRight size={18} />
              </Link>
              <Link
                href="/process"
                className="btn-secondary transition-all duration-300"
                style={{
                  padding: "16px 32px",
                  backgroundColor: "rgba(255,255,255,0.05)",
                  color: "white",
                  borderColor: "rgba(255,255,255,0.1)",
                }}
              >
=======
          style={{ width: '100%', borderRadius: '32px', overflow: 'hidden', padding: '32px 48px' }}
        >
          {/* Subtle Glows */}
          <div className="absolute top-0 right-0 w-1/2 h-full bg-accent/10 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none" />
          
          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between" style={{ gap: '40px' }}>
            {/* Text Content */}
            <div className="flex-1 text-center lg:text-left">
              <h2 className="font-bold text-white mb-4 tracking-tight leading-tight" style={{ fontSize: '30px' }}>
                Ready to optimize your <span className="text-accent underline decoration-accent/30 underline-offset-4">supply chain?</span>
              </h2>
              <p className="text-slate-400 leading-relaxed" style={{ fontSize: '16px', maxWidth: '600px' }}>
                Partner with Metalplanz for uncompromising quality and precise industrial components.
              </p>
            </div>
            
            {/* Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-end gap-5">
              <Link href="/contact" className="btn-primary flex flex-row items-center justify-center gap-2" style={{ padding: '16px 32px' }}>
                Contact Sales <ArrowRight size={18} />
              </Link>
              <Link href="/process" className="btn-secondary transition-all duration-300" style={{ padding: '16px 32px', backgroundColor: 'rgba(255,255,255,0.05)', color: 'white', borderColor: 'rgba(255,255,255,0.1)' }}>
>>>>>>> 55b88f9cefbd3ed98e149e20217300e6b30bd0a3
                Our Process
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
<<<<<<< HEAD
      </div>
=======
>>>>>>> 55b88f9cefbd3ed98e149e20217300e6b30bd0a3
    </section>
  );
}
