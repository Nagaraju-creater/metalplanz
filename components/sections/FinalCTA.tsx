"use client";
import { motion } from "framer-motion";
import { ArrowRight, Shield, CheckCircle2 } from "lucide-react";
import Link from "next/link";

export default function FinalCTA() {
  return (
    <section className="bg-white" style={{ paddingTop: '80px', paddingBottom: '80px' }}>
      
      {/* Explicitly Centered Box using strictly inline CSS */}
      <div style={{ maxWidth: '1280px', margin: '0 auto', paddingLeft: '24px', paddingRight: '24px' }}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative bg-slate-950 overflow-hidden text-center shadow-[0_40px_100px_-20px_rgba(0,0,0,0.3)] shadow-slate-900/40"
          style={{ padding: '48px 40px', borderRadius: '48px', width: '100%', boxSizing: 'border-box' }}
        >
          {/* Animated Glows */}
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-accent opacity-20 blur-[120px] rounded-full animate-pulse" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent-light opacity-10 blur-[100px] rounded-full animate-float" />
          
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
    </section>
  );
}
