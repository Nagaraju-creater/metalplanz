"use client";
<<<<<<< HEAD
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Shield, CircleCheck, Phone } from "lucide-react";
import Link from "next/link";
import { Button, MP_EASE, SectionHeader } from "@/components/ui/MobileSystem";

export default function FinalCTA() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="bg-white">
      {/* Mobile CTA Block with one-time hairline gradient reveal (<1024px) */}
      <div
        id="final-cta"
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
        <div
          className="relative"
          style={{
            borderRadius: 16,
            padding: 1,
            backgroundColor: "rgba(226, 232, 240, 0.9)",
          }}
        >
          {/* One-time subtle gradient hairline reveal */}
          <motion.div
            aria-hidden="true"
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: shouldReduceMotion ? 0.01 : 0.6, ease: MP_EASE }}
            className="absolute inset-0 pointer-events-none"
            style={{
              borderRadius: 16,
              backgroundImage:
                "linear-gradient(135deg, rgba(232,114,10,0.75) 0%, rgba(148,163,184,0.22) 55%, rgba(232,114,10,0.45) 100%)",
            }}
          />

          <div
            className="relative z-10 bg-[#0a0e1a] text-center overflow-hidden"
            style={{ borderRadius: 15, padding: "28px 20px" }}
          >
            <SectionHeader
              eyebrow="Start Your Journey"
              title="Ready to redefine your Industrial Strategy?"
              accentWord="Industrial Strategy?"
              lead="Join global enterprises trusting Metalplanz for critical precision components."
              align="center"
              tone="dark"
            />

            <div className="flex flex-col items-center" style={{ gap: 6, marginBottom: 18 }}>
              <Button variant="primary" href="/contact" fullWidth>
                Get a Custom Quote
              </Button>
              <Button
                variant="ghost"
                tone="dark"
                href="tel:+917448982275"
                external
                showArrow={false}
                icon={
                  <Phone
                    size={16}
                    strokeWidth={1.5}
                    className="text-slate-300"
                    aria-hidden="true"
                  />
                }
              >
                Call +91 74489 82275
              </Button>
            </div>

            <div
              className="flex items-center justify-center gap-6 border-t border-white/10 text-[14px] font-medium text-slate-300"
              style={{ paddingTop: 16 }}
            >
              <span className="inline-flex items-center gap-2">
                <Shield
                  size={16}
                  strokeWidth={1.5}
                  className="text-slate-400"
                  aria-hidden="true"
                />
                Secured Partner
              </span>
              <span className="inline-flex items-center gap-2">
                <CircleCheck
                  size={16}
                  strokeWidth={1.5}
                  className="text-slate-400"
                  aria-hidden="true"
                />
                Verified Quality
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Desktop View (>=1024px pixel-identical) */}
      <div className="hidden lg:block" style={{ paddingTop: 80, paddingBottom: 80 }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", paddingLeft: 24, paddingRight: 24 }}>
=======
import { motion } from "framer-motion";
import { ArrowRight, Shield, CheckCircle2 } from "lucide-react";
import Link from "next/link";

export default function FinalCTA() {
  return (
    <section className="bg-white" style={{ paddingTop: '80px', paddingBottom: '80px' }}>
      
      {/* Explicitly Centered Box using strictly inline CSS */}
      <div style={{ maxWidth: '1280px', margin: '0 auto', paddingLeft: '24px', paddingRight: '24px' }}>
>>>>>>> 55b88f9cefbd3ed98e149e20217300e6b30bd0a3
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative bg-slate-950 overflow-hidden text-center shadow-[0_40px_100px_-20px_rgba(0,0,0,0.3)] shadow-slate-900/40"
<<<<<<< HEAD
          style={{
            padding: "48px 40px",
            borderRadius: 48,
            width: "100%",
            boxSizing: "border-box",
          }}
=======
          style={{ padding: '48px 40px', borderRadius: '48px', width: '100%', boxSizing: 'border-box' }}
>>>>>>> 55b88f9cefbd3ed98e149e20217300e6b30bd0a3
        >
          {/* Animated Glows */}
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-accent opacity-20 blur-[120px] rounded-full animate-pulse" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent-light opacity-10 blur-[100px] rounded-full animate-float" />
<<<<<<< HEAD
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none grid-pattern" />

          <div
            style={{
              maxWidth: 768,
              margin: "0 auto",
              position: "relative",
              zIndex: 10,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <span
              className="section-tag mb-4"
              style={{
                backgroundColor: "rgba(16, 185, 129, 0.1)",
                color: "#10b981",
                borderColor: "rgba(16, 185, 129, 0.4)",
              }}
            >
              Start Your Journey
            </span>
            <h2
              className="section-heading mb-6"
              style={{ color: "white", lineHeight: 1.2, width: "100%" }}
            >
              Ready to redefine your{" "}
              <span className="text-accent">Industrial Strategy?</span>
            </h2>
            <p
              className="body-text mb-8"
              style={{ color: "#94a3b8", fontSize: 18, width: "100%" }}
            >
              Join hundreds of global enterprises who trust Metalplanz for their most
              critical infrastructure components.
            </p>

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "center",
                alignItems: "center",
                gap: 20,
                marginBottom: 40,
                width: "100%",
              }}
            >
              <Link
                href="/contact"
                className="btn-primary hover:scale-105 transition-transform duration-300 shadow-lg hover:shadow-accent/40"
                style={{
                  padding: "16px 40px",
                  fontSize: 16,
                  borderRadius: 16,
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                }}
              >
                Get a Custom Quote
                <ArrowRight size={20} />
              </Link>
              <Link
                href="/solutions"
                className="btn-secondary transition-all duration-300 hover:scale-105 hover:bg-white/10"
                style={{
                  backgroundColor: "rgba(255,255,255,0.05)",
                  color: "white",
                  borderColor: "rgba(255,255,255,0.1)",
                  padding: "16px 40px",
                  fontSize: 16,
                  borderRadius: 16,
                }}
              >
                Explore Solutions
              </Link>
            </div>

            <div
              style={{
                paddingTop: 32,
                borderTop: "1px solid rgba(255,255,255,0.1)",
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "center",
                gap: 40,
                width: "100%",
                opacity: 0.6,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <Shield size={20} color="white" />
                <span
                  style={{
                    color: "white",
                    fontWeight: 700,
                    fontSize: 12,
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                  }}
                >
                  Secured Partner
                </span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <CircleCheck size={20} color="white" />
                <span
                  style={{
                    color: "white",
                    fontWeight: 700,
                    fontSize: 12,
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                  }}
                >
                  Verified Quality
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
      </div>
=======
          
          {/* Subtle Grid Pattern Overlay */}
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none grid-pattern" />

          {/* Inner Content Block strictly centered */}
          <div style={{ maxWidth: '768px', margin: '0 auto', position: 'relative', zIndex: 10, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            
            <span className="section-tag mb-4" style={{ backgroundColor: 'rgba(16, 185, 129, 0.1)', color: '#10b981', borderColor: 'rgba(16, 185, 129, 0.4)' }}>
              Start Your Journey
            </span>
            
            <h2 className="section-heading mb-6" style={{ color: 'white', lineHeight: '1.2', width: '100%' }}>
              Ready to redefine your <span className="text-accent">Industrial Strategy?</span>
            </h2>
            
            <p className="body-text mb-8" style={{ color: '#94a3b8', fontSize: '18px', width: '100%' }}>
              Join hundreds of global enterprises who trust Metalplanz for their most critical infrastructure components.
            </p>
            
            {/* Buttons Row explicitly flex-centered */}
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'center', gap: '20px', marginBottom: '40px', width: '100%' }}>
              <Link href="/contact" className="btn-primary hover:scale-105 transition-transform duration-300 shadow-lg hover:shadow-accent/40" style={{ padding: '16px 40px', fontSize: '16px', borderRadius: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                Get a Custom Quote
                <ArrowRight size={20} />
              </Link>
              <Link href="/solutions" className="btn-secondary transition-all duration-300 hover:scale-105 hover:bg-white/10" style={{ backgroundColor: 'rgba(255,255,255,0.05)', color: 'white', borderColor: 'rgba(255,255,255,0.1)', padding: '16px 40px', fontSize: '16px', borderRadius: '16px' }}>
                Explore Solutions
              </Link>
            </div>
            
            {/* Trust Badges */}
            <div style={{ paddingTop: '32px', borderTop: '1px solid rgba(255,255,255,0.1)', display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '40px', width: '100%', opacity: 0.6 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Shield size={20} color="white" />
                <span style={{ color: 'white', fontWeight: 700, fontSize: '12px', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Secured Partner</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <CheckCircle2 size={20} color="white" />
                <span style={{ color: 'white', fontWeight: 700, fontSize: '12px', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Verified Quality</span>
              </div>
            </div>

          </div>
        </motion.div>
      </div>
>>>>>>> 55b88f9cefbd3ed98e149e20217300e6b30bd0a3
    </section>
  );
}
