"use client";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Settings, Zap, Cpu, MousePointer2 } from "lucide-react";
import FinalCTA from "@/components/sections/FinalCTA";

export default function RDClient() {
  const capabilities = [
    "Weight Reduction Analysis",
    "Coating Strength Analysis",
    "Gas Porosity Analysis",
    "Shrinkage Prediction",
    "Deformation Analysis",
  ];

  const services = [
    "In-house tool design and development",
    "3D modeling using Siemens NX",
    "2D drafting and detailed engineering drawings",
    "Rapid prototyping for product development, enabling validation and testing without the need for die manufacturing",
  ];

  const simulations = [
    {
      title: "Stress Analysis",
      image: "/rd/stress_analysis.png",
      desc: "FEA simulation ensuring structural integrity under load."
    },
    {
      title: "Porosity Analysis",
      image: "/rd/porosity_analysis.png",
      desc: "Predicting internal air pockets to optimize casting quality."
    },
    {
      title: "Shrinkage Prediction",
      image: "/rd/shrinkage_analysis.png",
      desc: "Simulating material cooling to prevent dimensional errors."
    },
    {
      title: "Deformation Analysis",
      image: "/rd/deformation_analysis.png",
      desc: "Analyzing displacement to ensure precise tolerance adherence."
    }
  ];

  return (
    <main style={{ minHeight: '100vh', backgroundColor: '#ffffff', paddingTop: '80px' }}>
      <div style={{ height: '20px' }} /> {/* Navbar Spacer */}
      
      {/* Hero Section */}
      <section style={{ position: 'relative', padding: '60px 24px 100px', backgroundColor: '#ffffff', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(#e8720a10 1px, transparent 1px)', backgroundSize: '32px 32px', opacity: 0.5 }} />
        <div style={{ position: 'absolute', top: 0, left: '25%', width: '500px', height: '500px', backgroundColor: 'rgba(232, 114, 10, 0.05)', borderRadius: '50%', filter: 'blur(100px)' }} />
        
        <div style={{ maxWidth: '1280px', margin: '0 auto', position: 'relative', zIndex: 10 }}>
          <div style={{ maxWidth: '896px' }}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div style={{ 
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                padding: '8px 20px',
                backgroundColor: 'rgba(232, 114, 10, 0.08)',
                border: '1.5px solid rgba(232, 114, 10, 0.35)',
                borderRadius: '100px',
                fontSize: '11px',
                fontWeight: 700,
                color: '#e8720a',
                textTransform: 'uppercase',
                letterSpacing: '0.15em',
                fontFamily: 'JetBrains Mono, monospace',
                marginBottom: '32px',
                paddingRight: 'calc(20px - 0.15em)'
              }}>Innovation & Precision</div>
              
              <h1 style={{ 
                fontSize: 'clamp(40px, 8vw, 64px)',
                lineHeight: 1.1,
                fontWeight: 800,
                color: '#0f172a',
                marginBottom: '32px',
                letterSpacing: '-0.02em'
              }}>
                ENGINEERING / <span style={{ 
                  background: 'linear-gradient(135deg, #0f172a 0%, #e8720a 50%, #ff8c2a 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text'
                }}>R&D</span>
              </h1>
              
              <p style={{ 
                fontSize: '20px',
                lineHeight: 1.6,
                color: '#64748b',
                maxWidth: '768px'
              }}>
                Pushing the boundaries of what's possible in metal engineering through advanced simulation and state-of-the-art product development.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Simulation Section */}
      <section style={{ padding: '100px 24px', backgroundColor: '#f8fafc', borderTop: '1px solid #e2e8f0', borderBottom: '1px solid #e2e8f0' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', 
            gap: '64px',
            alignItems: 'start'
          }}>
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 style={{ 
                fontSize: 'clamp(32px, 5vw, 42px)',
                lineHeight: 1.2,
                fontWeight: 800,
                color: '#0f172a',
                marginBottom: '24px',
                letterSpacing: '-0.02em'
              }}>
                Feasibility Analysis Through Advanced Simulation
              </h2>
              <p style={{ 
                fontSize: '18px',
                lineHeight: 1.6,
                color: '#64748b',
                marginBottom: '40px'
              }}>
                We conduct detailed feasibility studies using industry-leading simulation software to ensure optimal product performance and manufacturability. Our analysis capabilities include:
              </p>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {capabilities.map((item, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    style={{ 
                      display: 'flex',
                      alignItems: 'center',
                      gap: '16px',
                      backgroundColor: '#ffffff',
                      padding: '16px 24px',
                      borderRadius: '16px',
                      border: '1px solid #e2e8f0',
                      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)',
                      transition: 'all 0.3s ease'
                    }}
                  >
                    <span style={{ 
                      width: '32px',
                      height: '32px',
                      borderRadius: '50%',
                      backgroundColor: 'rgba(232, 114, 10, 0.1)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#e8720a',
                      fontWeight: 800,
                      fontSize: '14px',
                      flexShrink: 0
                    }}>
                      {i + 1}
                    </span>
                    <span style={{ fontWeight: 700, color: '#1e293b' }}>{item}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(2, 1fr)', 
              gap: '16px'
            }}>
              {simulations.map((sim, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 + 0.3 }}
                  style={{ 
                    position: 'relative',
                    borderRadius: '24px',
                    overflow: 'hidden',
                    boxShadow: '0 10px 30px -10px rgba(0,0,0,0.1)',
                    border: '1px solid #e2e8f0',
                    aspectRatio: '1/1'
                  }}
                >
                  <Image 
                    src={sim.image} 
                    alt={sim.title} 
                    fill 
                    sizes="(max-width: 768px) 50vw, 300px"
                    style={{ objectFit: 'cover' }}
                  />
                  <div style={{ 
                    position: 'absolute', 
                    inset: 0, 
                    background: 'linear-gradient(to top, rgba(15, 23, 42, 0.95), transparent)', 
                    display: 'flex', 
                    flexDirection: 'column', 
                    justifyContent: 'end', 
                    padding: '20px',
                    opacity: 1
                  }}>
                    <p style={{ color: '#ffffff', fontWeight: 800, fontSize: '14px', marginBottom: '4px' }}>{sim.title}</p>
                    <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '11px', lineHeight: 1.4 }}>{sim.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Engineering Services Section */}
      <section style={{ padding: '100px 24px', backgroundColor: '#ffffff' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '64px' }}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 style={{ 
                fontSize: 'clamp(32px, 5vw, 42px)',
                fontWeight: 800,
                color: '#0f172a',
                marginBottom: '20px'
              }}>
                Engineering & Product Development Services
              </h2>
              <p style={{ 
                fontSize: '18px',
                color: '#64748b',
                maxWidth: '768px',
                margin: '0 auto',
                lineHeight: 1.6
              }}>
                Comprehensive end-to-end engineering support from initial concept to rapid prototyping and production validation.
              </p>
            </motion.div>
          </div>

          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', 
            gap: '24px' 
          }}>
            {services.map((service, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                style={{ 
                  backgroundColor: '#ffffff',
                  borderRadius: '24px',
                  padding: '40px',
                  border: '1px solid #e2e8f0',
                  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)',
                  transition: 'all 0.3s ease',
                  display: 'flex',
                  flexDirection: 'column'
                }}
              >
                <div style={{ 
                  width: '48px', 
                  height: '48px', 
                  borderRadius: '12px', 
                  backgroundColor: 'rgba(232, 114, 10, 0.1)', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center', 
                  color: '#e8720a', 
                  marginBottom: '24px' 
                }}>
                  {i === 0 && <Settings size={22} />}
                  {i === 1 && <Cpu size={22} />}
                  {i === 2 && <Zap size={22} />}
                  {i === 3 && <MousePointer2 size={22} />}
                </div>
                <p style={{ 
                  color: '#1e293b', 
                  fontWeight: 800, 
                  lineHeight: 1.6,
                  fontSize: '16px'
                }}>
                  {service}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <FinalCTA />
    </main>
  );
}
