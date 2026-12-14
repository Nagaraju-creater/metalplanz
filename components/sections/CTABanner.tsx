"use client";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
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
            className="block md:uppercase max-md:normal-case max-md:!tracking-normal max-md:!text-[13px] font-semibold text-slate-400 text-center"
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
            className="text-white font-semibold text-center max-md:text-[26px] max-md:!leading-[1.15] md:text-[24px]"
            style={{
              lineHeight: 1.2,
              letterSpacing: "-0.02em",
              margin: 0,
              marginBottom: 10,
            }}
          >
            Download our capabilities & material datasheet
          </h2>
          <p
            className="text-slate-300 font-normal text-center mx-auto max-md:!leading-[1.5]"
            style={{
              fontSize: 16,
              lineHeight: 1.55,
              maxWidth: "38ch",
              marginBottom: 20,
            }}
          >
            Review alloy grades, casting tolerances, and CNC capacity across 8 industrial sectors.
          </p>
          <div className="flex flex-col items-center max-md:gap-3 md:gap-[6px]">
            <Button variant="primary" href="/contact?topic=datasheet" fullWidth>
              Request Datasheet
            </Button>
            <Button
              variant="ghost"
              tone="dark"
              href="/product-gallery"
              className="max-md:w-full max-md:border max-md:border-white/25 max-md:bg-white/[0.04] max-md:text-white"
            >
              Product Gallery
            </Button>
          </div>
        </Card>
      </div>

      {/* Tablet/Small-Desktop View (1024px..1279px pixel-identical) */}
      <div className="hidden lg:block xl:hidden" style={{ paddingTop: 0, paddingBottom: 96 }}>
      <div
        style={{
          width: "90%",
          maxWidth: 1024,
          margin: "0 auto",
          display: "flex",
          justifyContent: "center",
        }}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative bg-slate-900 border border-slate-800 shadow-[0_24px_48px_-12px_rgba(0,0,0,0.5)]"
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
                Our Process
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
      </div>

      {/* Desktop Architectural Supply Chain Strip (>=1280px) */}
      <div className="hidden xl:block">
        <div className="hx-mid-cta-wrap">
          <div className="hx-wrap">
            <div className="hx-mid-cta-bar">
              <div>
                <p className="hx-eyebrow" style={{ marginBottom: 6 }}>
                  Technical Supply Chain
                </p>
                <h2
                  className="text-slate-900 font-bold"
                  style={{
                    fontSize: 26,
                    lineHeight: 1.2,
                    letterSpacing: "-0.02em",
                    marginBottom: 6,
                  }}
                >
                  Ready to optimize your{" "}
                  <span className="text-accent">supply chain?</span>
                </h2>
                <p
                  className="text-slate-600"
                  style={{ fontSize: 15, lineHeight: 1.5, margin: 0 }}
                >
                  Partner with Metalplanz for uncompromising quality and precise industrial
                  components.
                </p>
              </div>

              <div className="flex items-center shrink-0" style={{ gap: 12 }}>
                <Link
                  href="/contact"
                  className="group inline-flex items-center min-h-12 rounded-xl bg-[#e8720a] text-white font-semibold text-[15px] hover:bg-[#d46506] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  style={{ padding: "12px 22px", gap: 8, textDecoration: "none" }}
                >
                  <span>Contact Sales</span>
                  <ArrowRight
                    size={16}
                    className="group-hover:translate-x-0.5 transition-transform"
                    aria-hidden="true"
                  />
                </Link>
                <Link
                  href="/process"
                  className="inline-flex items-center min-h-12 rounded-xl border border-slate-200 bg-white text-slate-900 font-semibold text-[15px] hover:border-slate-300 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  style={{ padding: "12px 20px", textDecoration: "none" }}
                >
                  Our Process
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
