"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Target, Shield, Zap, Globe, Sparkles } from "lucide-react";

export default function AboutPage() {
  return (
    <main style={{ minHeight: '100vh', paddingTop: '80px', backgroundColor: '#ffffff' }}>
      <div style={{ height: '20px' }} /> {/* Navbar Spacer */}
      <AboutHero />
      <OurStory />
      <StatsSection />
      <CoreValues />
      <AboutCTA />
    </main>
  );
}

function AboutHero() {
  return (
    <section style={{ position: 'relative', padding: '100px 24px 140px', backgroundColor: '#0f172a', overflow: 'hidden' }}>
      {/* Background Image with Overlay */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 1 }}>
        <Image 
          src="/hero/industrial-3.png" 
          alt="Metal Engineering" 
          fill 
          style={{ objectFit: 'cover', opacity: 0.25 }}
          priority
        />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, #0f172a 30%, transparent 100%)' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, #0f172a 0%, transparent 20%, transparent 80%, #0f172a 100%)' }} />
      </div>

      <div style={{ maxWidth: '1280px', margin: '0 auto', position: 'relative', zIndex: 10 }}>
        <div style={{ maxWidth: '896px' }}>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            style={{ 
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '8px 20px',
              backgroundColor: 'rgba(232, 114, 10, 0.15)',
              border: '1px solid rgba(232, 114, 10, 0.4)',
              borderRadius: '100px',
              fontSize: '11px',
              fontWeight: 700,
              color: '#e8720a',
              textTransform: 'uppercase',
              letterSpacing: '0.2em',
              marginBottom: '32px'
            }}
          >
            <Sparkles size={14} />
            About Metalplanz
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            style={{ 
              fontSize: 'clamp(44px, 8vw, 76px)',
              lineHeight: 1.05,
              fontWeight: 900,
              color: '#ffffff',
              marginBottom: '40px',
              letterSpacing: '-0.03em'
            }}
          >
            Engineered on{" "}
            <br />
            <span style={{ 
              background: 'linear-gradient(135deg, #e8720a 0%, #ff8c2a 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}>Precision & Trust</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            style={{ 
              fontSize: '22px',
              lineHeight: 1.6,
              color: 'rgba(255, 255, 255, 0.7)',
              maxWidth: '680px',
              fontWeight: 400
            }}
          >
            Since 2020, we've transformed from a focused fabrication shop into a global leader in precision metal solutions. Our journey is defined by pushing the limits of what's possible in modern engineering.
          </motion.p>
        </div>
      </div>
    </section>
  );
}

function OurStory() {
  const milestones = [
    { year: "2020", title: "Founded", desc: "Launched as a precision-focused workshop with a dedicated vision for quality engineering." },
    { year: "2021", title: "Global Reach", desc: "Rapidly expanded operations to support international industrial clients." },
    { year: "2022", title: "Scale & Tech", desc: "Integrated advanced multi-axis CNC systems for complex component delivery." },
    { year: "2024", title: "Future-Ready", desc: "Currently delivering excellence to 40+ countries with state-of-the-art capability." },
  ];

  return (
    <section id="story" style={{ padding: '140px 24px', backgroundColor: '#ffffff', position: 'relative' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '80px', alignItems: 'center' }}>
          <div>
            <div style={{ 
              display: 'inline-flex',
              padding: '8px 20px',
              backgroundColor: 'rgba(15, 23, 42, 0.05)',
              borderRadius: '100px',
              fontSize: '12px',
              fontWeight: 800,
              color: '#0f172a',
              textTransform: 'uppercase',
              letterSpacing: '0.15em',
              marginBottom: '32px'
            }}>Our Journey</div>
            <h2 style={{ 
              fontSize: '48px',
              lineHeight: 1.1,
              fontWeight: 900,
              color: '#0f172a',
              marginBottom: '32px',
              letterSpacing: '-0.02em'
            }}>
              Defining the <span style={{ color: '#e8720a' }}>Gold Standard</span> in Fabrication
            </h2>
            <p style={{ fontSize: '19px', lineHeight: 1.7, color: '#64748b', marginBottom: '32px' }}>
              Metalplanz was founded with a singular belief: that manufacturing excellence shouldn't be a compromise. We rapidly evolved by prioritizing long-term client trust over short-term gains.
            </p>
            <p style={{ fontSize: '19px', lineHeight: 1.7, color: '#64748b' }}>
              Every component we craft reflects our obsession with accuracy. Our facility is more than just a shop—it's a hub of engineering innovation where complex challenges meet elegant solutions.
            </p>
          </div>

          {/* Timeline */}
          <div style={{ position: 'relative' }}>
            <div style={{ position: 'absolute', left: '23px', top: '24px', bottom: '24px', width: '2px', background: 'linear-gradient(to bottom, #e8720a, rgba(232, 114, 10, 0.1))' }} />
            <div style={{ display: 'flex', flexDirection: 'column', gap: '44px' }}>
              {milestones.map((milestone, idx) => (
                <motion.div 
                   key={idx}
                   initial={{ opacity: 0, x: 20 }}
                   whileInView={{ opacity: 1, x: 0 }}
                   viewport={{ once: true }}
                   transition={{ delay: idx * 0.1 }}
                   style={{ display: 'flex', gap: '32px', position: 'relative', paddingLeft: '56px' }}
                >
                  <div style={{ 
                    position: 'absolute', 
                    left: '8px', 
                    top: '4px',
                    width: '32px', 
                    height: '32px', 
                    borderRadius: '50%', 
                    backgroundColor: '#ffffff', 
                    border: '3px solid #e8720a',
                    zIndex: 2,
                    boxShadow: '0 0 0 8px rgba(232, 114, 10, 0.1)'
                  }} />
                  <div>
                    <span style={{ fontSize: '14px', fontWeight: 900, color: '#e8720a', display: 'block', marginBottom: '4px' }}>{milestone.year}</span>
                    <h3 style={{ fontSize: '22px', fontWeight: 800, color: '#0f172a', marginBottom: '8px' }}>{milestone.title}</h3>
                    <p style={{ fontSize: '15px', color: '#64748b', lineHeight: 1.6 }}>{milestone.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function StatsSection() {
  const stats = [
    { label: "Precision", value: "0.01mm", suffix: " Tolerance" },
    { label: "Expertise", value: "4+", suffix: " Years" },
    { label: "Global Reach", value: "40+", suffix: " Countries" },
    { label: "Quality Scale", value: "100%", suffix: " Inspection" },
  ];

  return (
    <section style={{ backgroundColor: '#f8fafc', padding: '100px 24px', borderTop: '1px solid #e2e8f0', borderBottom: '1px solid #e2e8f0' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '40px' }}>
          {stats.map((stat, idx) => (
            <div key={idx} style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '48px', fontWeight: 900, color: '#0f172a', marginBottom: '8px', letterSpacing: '-0.02em' }}>
                {stat.value}
              </div>
              <div style={{ fontSize: '12px', fontWeight: 800, color: '#e8720a', textTransform: 'uppercase', letterSpacing: '0.2em' }}>
                {stat.label}
              </div>
              <div style={{ fontSize: '14px', color: '#64748b', marginTop: '4px' }}>
                {stat.suffix}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CoreValues() {
  const values = [
    { icon: <Target />, title: "Precision First", desc: "We engineering to tolerances that define industry standards. Accuracy is our core promise." },
    { icon: <Shield />, title: "Unyielding Quality", desc: "Zero compromises. Every component that leaves our facility undergoes rigorous verification." },
    { icon: <Zap />, title: "Agile Innovation", desc: "Investment in the latest multi-axis technology keeps us at the leading edge of fabrication." },
    { icon: <Globe />, title: "Global Standard", desc: "Implementing world-class manufacturing protocols to serve industrial clients across 40+ countries." },
  ];

  return (
    <section id="values" style={{ padding: '140px 24px', backgroundColor: '#ffffff' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '80px' }}>
          <h2 style={{ fontSize: '48px', fontWeight: 900, color: '#0f172a', marginBottom: '24px', letterSpacing: '-0.02em' }}>
            The Principles <span style={{ color: '#e8720a' }}>Drive Us</span>
          </h2>
          <div style={{ width: '80px', height: '4px', backgroundColor: '#e8720a', margin: '0 auto' }} />
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '32px' }}>
          {values.map((v, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -10, boxShadow: '0 30px 60px -12px rgba(15, 23, 42, 0.12)' }}
              style={{ 
                backgroundColor: '#ffffff', 
                borderRadius: '32px', 
                padding: '48px', 
                border: '1px solid #e2e8f0',
                transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)'
              }}
            >
              <div style={{ 
                width: '64px', 
                height: '64px', 
                backgroundColor: 'rgba(232, 114, 10, 0.1)', 
                borderRadius: '16px', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center', 
                color: '#e8720a',
                marginBottom: '32px'
              }}>
                {v.icon}
              </div>
              <h3 style={{ fontSize: '24px', fontWeight: 800, color: '#0f172a', marginBottom: '16px' }}>{v.title}</h3>
              <p style={{ fontSize: '15px', color: '#64748b', lineHeight: 1.7 }}>{v.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function AboutCTA() {
  return (
    <section style={{ padding: '100px 24px', backgroundColor: '#ffffff' }}>
      <div style={{ 
        maxWidth: '1280px', 
        margin: '0 auto', 
        backgroundColor: '#0f172a', 
        borderRadius: '48px', 
        padding: '80px 40px',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(circle at top right, rgba(232, 114, 10, 0.2), transparent 50%)' }} />
        
        <div style={{ position: 'relative', zIndex: 10, maxWidth: '800px', margin: '0 auto' }}>
          <h2 style={{ fontSize: 'clamp(32px, 5vw, 56px)', fontWeight: 900, color: '#ffffff', marginBottom: '24px', lineHeight: 1.1, letterSpacing: '-0.02em' }}>
            Ready to Engineer <br /> the <span style={{ color: '#e8720a' }}>Next Breakthrough?</span>
          </h2>
          <p style={{ fontSize: '20px', color: 'rgba(255,255,255,0.6)', marginBottom: '48px' }}>
            Join our global network of industrial partners and experience fabrication at the limits of precision.
          </p>
          <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap', justifyContent: 'center' }}>
            <Link 
              href="/contact" 
              style={{ 
                backgroundColor: '#e8720a', 
                color: '#ffffff', 
                padding: '20px 48px', 
                borderRadius: '100px', 
                fontSize: '16px', 
                fontWeight: 800, 
                textDecoration: 'none',
                display: 'flex',
                alignItems: 'center',
                gap: '12px'
              }}
            >
              Get a Free Quote <ArrowRight size={20} />
            </Link>
            <Link 
              href="/solutions" 
              style={{ 
                backgroundColor: 'transparent', 
                color: '#ffffff', 
                padding: '20px 48px', 
                borderRadius: '100px', 
                fontSize: '16px', 
                fontWeight: 800, 
                textDecoration: 'none',
                border: '1px solid rgba(255,255,255,0.2)'
              }}
            >
              Learn More
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
