"use client";
import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Settings, Zap, Cpu, MousePointer2, Sparkles, CheckCircle2 } from "lucide-react";
import FinalCTA from "@/components/sections/FinalCTA";

const simulations = [
  {
    id: "stress",
    title: "Stress Analysis (FEA)",
    image: "/rd/stress_analysis.png",
    desc: "Predicting mechanical stress distribution under operational loads to ensure safety margins and structural integrity.",
    points: ["Von Mises Stress Distribution", "Factor of Safety Analysis", "Load Optimization"]
  },
  {
    id: "porosity",
    title: "Gas Porosity Analysis",
    image: "/rd/porosity_analysis.png",
    desc: "Simulating gas entrapment during high-pressure die casting to minimize internal defects and air pockets.",
    points: ["Entrapped Air Prediction", "Venting Optimization", "Filling Pattern Analysis"]
  },
  {
    id: "shrinkage",
    title: "Shrinkage & Solidification",
    image: "/rd/shrinkage_analysis.png",
    desc: "Tracking the metal solidification process to prevent dimensional shrinkage and thermal hot spots.",
    points: ["Cooling Rate Control", "Hot Spot Identification", "Riser Design Validation"]
  },
  {
    id: "deformation",
    title: "Deformation Analysis",
    image: "/rd/deformation_analysis.png",
    desc: "Analyzing post-casting thermal displacement to ensure precise tolerance adherence in complex geometries.",
    points: ["Thermal Warp Prediction", "Tolerance Stack-up", "Fixture Compensation"]
  }
];

const services = [
  {
    icon: <Settings size={28} />,
    title: "In-house Tool Design",
    desc: "Developing custom, high-precision molds and fixtures tailored to specific component requirements."
  },
  {
    icon: <Cpu size={28} />,
    title: "NX 3D Modeling",
    desc: "Advanced component design and surfacing using Siemens NX for seamless engineering-to-market flow."
  },
  {
    icon: <Zap size={28} />,
    title: "Rapid Prototypability",
    desc: "Validating designs without die manufacturing cost using high-fidelity rapid prototyping solutions."
  },
  {
    icon: <MousePointer2 size={28} />,
    title: "Detailed Drafting",
    desc: "Precision 2D engineering drawings with full GD&T compliance for standardized production."
  }
];

export default function RDClient() {
  const [activeSim, setActiveSim] = useState(simulations[0]);

  return (
    <main style={{ minHeight: '100vh', backgroundColor: '#ffffff' }}>
      
      {/* Cinematic Hero */}
      <section style={{ position: 'relative', padding: '120px 24px 160px', backgroundColor: '#0f172a', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, zIndex: 1 }}>
          <Image 
            src="/hero/industrial-2.png" 
            alt="Mechanical R&D" 
            fill 
            style={{ objectFit: 'cover', opacity: 0.3 }}
            priority
          />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, #0f172a 40%, transparent 100%)' }} />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, #0f172a 0%, transparent 20%, transparent 80%, #0f172a 100%)' }} />
        </div>

        <div style={{ maxWidth: '1280px', margin: '0 auto', position: 'relative', zIndex: 10 }}>
          <div style={{ maxWidth: '800px' }}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              style={{ 
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '8px 24px',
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
              Engineering Excellence
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              style={{ 
                fontSize: 'clamp(44px, 8vw, 72px)',
                lineHeight: 1,
                fontWeight: 900,
                color: '#ffffff',
                marginBottom: '40px',
                letterSpacing: '-0.03em'
              }}
            >
              Engineering <br /> 
              <span style={{ 
                background: 'linear-gradient(135deg, #e8720a 0%, #ff8c2a 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text'
              }}>Innovation & R&D</span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              style={{ 
                fontSize: '22px',
                lineHeight: 1.6,
                color: 'rgba(255, 255, 255, 0.7)',
                maxWidth: '640px'
              }}
            >
              Transforming complex mechanical challenges into precision-engineered reality through advanced simulation and state-of-the-art product development.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Interactive Simulation Section */}
      <section style={{ padding: '140px 24px', backgroundColor: '#ffffff', position: 'relative' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          
          <div style={{ textAlign: 'center', marginBottom: '80px' }}>
            <span className="section-tag mb-4">Precision Simulation</span>
            <h2 className="section-heading text-slate-900">Virtual Verification & Analysis</h2>
          </div>

          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', 
            gap: '80px',
            alignItems: 'center'
          }}>
            {/* Simulation Menu */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {simulations.map((sim, i) => (
                <button
                  key={sim.id}
                  onClick={() => setActiveSim(sim)}
                  style={{
                    textAlign: 'left',
                    padding: '24px 32px',
                    borderRadius: '20px',
                    border: '1px solid',
                    borderColor: activeSim.id === sim.id ? 'rgba(232, 114, 10, 0.2)' : '#f1f5f9',
                    backgroundColor: activeSim.id === sim.id ? 'rgba(232, 114, 10, 0.03)' : '#ffffff',
                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                    position: 'relative',
                    overflow: 'hidden',
                    cursor: 'pointer'
                  }}
                  className="group"
                >
                  {activeSim.id === sim.id && (
                    <motion.div 
                      layoutId="active-bg" 
                      style={{ position: 'absolute', left: 0, top: 0, width: '4px', height: '100%', backgroundColor: '#e8720a' }}
                    />
                  )}
                  <h3 style={{ 
                    fontSize: '18px', 
                    fontWeight: 800, 
                    color: activeSim.id === sim.id ? '#e8720a' : '#0f172a',
                    marginBottom: '8px'
                  }}>
                    {sim.title}
                  </h3>
                  <p style={{ fontSize: '14px', color: '#64748b', opacity: activeSim.id === sim.id ? 1 : 0.6, lineHeight: 1.5 }}>
                    {sim.desc.split(' ').slice(0, 8).join(' ')}...
                  </p>
                </button>
              ))}
            </div>

            {/* Display Area */}
            <div style={{ position: 'relative' }}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSim.id}
                  initial={{ opacity: 0, x: 20, scale: 0.95 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: -20, scale: 0.95 }}
                  transition={{ duration: 0.5 }}
                  style={{
                    backgroundColor: '#ffffff',
                    borderRadius: '40px',
                    padding: '40px',
                    boxShadow: '0 40px 100px -20px rgba(15, 23, 42, 0.1)',
                    border: '1px solid #f1f5f9'
                  }}
                >
                  <div style={{ 
                    position: 'relative', 
                    width: '100%', 
                    aspectRatio: '16/10', 
                    borderRadius: '24px', 
                    overflow: 'hidden',
                    marginBottom: '32px',
                    boxShadow: '0 20px 40px -10px rgba(0,0,0,0.1)'
                  }}>
                    <Image 
                      src={activeSim.image} 
                      alt={activeSim.title} 
                      fill 
                      style={{ objectFit: 'cover' }}
                    />
                  </div>
                  
                  <h3 style={{ fontSize: '28px', fontWeight: 900, color: '#0f172a', marginBottom: '16px' }}>{activeSim.title}</h3>
                  <p style={{ fontSize: '16px', color: '#64748b', lineHeight: 1.6, marginBottom: '32px' }}>{activeSim.desc}</p>
                  
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '16px' }}>
                    {activeSim.points.map((point, idx) => (
                      <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#0f172a', fontSize: '14px', fontWeight: 700 }}>
                        <CheckCircle2 size={16} style={{ color: '#10b981' }} />
                        {point}
                      </div>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* Engineering Services Section */}
      <section style={{ padding: '140px 24px', backgroundColor: '#f8fafc', borderTop: '1px solid #e2e8f0' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '80px' }}>
            <span className="section-tag mb-4">Core Services</span>
            <h2 className="section-heading text-slate-900">The Metalplanz Advantage</h2>
          </div>

          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', 
            gap: '32px'
          }}>
            {services.map((service, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -12 }}
                transition={{ duration: 0.3 }}
                style={{ 
                  backgroundColor: '#ffffff',
                  borderRadius: '32px',
                  padding: '48px',
                  border: '1px solid #e2e8f0',
                  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '24px'
                }}
              >
                <div style={{ 
                  width: '64px', 
                  height: '64px', 
                  borderRadius: '20px', 
                  backgroundColor: 'rgba(232, 114, 10, 0.08)', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center', 
                  color: '#e8720a'
                }}>
                  {service.icon}
                </div>
                <h3 style={{ fontSize: '22px', fontWeight: 800, color: '#0f172a' }}>{service.title}</h3>
                <p style={{ fontSize: '15px', color: '#64748b', lineHeight: 1.7 }}>{service.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <FinalCTA />
    </main>
  );
}
