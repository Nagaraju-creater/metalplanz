"use client";
import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { CheckCircle2 } from "lucide-react";

const portfolioItems = [
  { 
    id: 'cast-1', 
    title: 'Investment Casting', 
    category: 'Casting', 
    image: '/portfolio/casting-investment-auth.jpg',
    desc: 'High-precision investment casting components for aerospace and medical applications. Achieved through advanced lost-wax techniques.',
    features: ['Tight tolerances (±0.1mm)', 'Superior surface finish', 'Complex geometries', 'Material versatility']
  },
  { 
    id: 'cast-2', 
    title: 'Sand Casting', 
    category: 'Casting', 
    image: '/portfolio/casting-sand-auth.jpg',
    desc: 'Robust sand casting solutions for large-scale industrial components. Optimized for durability and cost-effectiveness in heavy machinery.',
    features: ['Large component capacity', 'Rapid prototyping', 'High strength-to-weight', 'Cost-effective production']
  },
  { 
    id: 'cast-3', 
    title: 'Aluminum Die Casting', 
    category: 'Casting', 
    image: '/portfolio/casting-die-auth.jpg',
    desc: 'High-volume aluminum die casting for automotive and electronic housings. Precision-engineered for thermal conductivity and light weight.',
    features: ['High production speed', 'Excellent repeatability', 'Thin-wall capabilities', 'Integral features']
  },
  { 
    id: 'mach-1', 
    title: 'Precision CNC Machining', 
    category: 'Machining', 
    image: '/portfolio/machining-cnc-auth.jpg',
    desc: 'Multi-axis CNC machining for mission-critical parts. Combining 5-axis technology with micron-level precision for diverse industries.',
    features: ['5-axis simultaneous milling', 'Sub-micron accuracy', 'Hard metal expertize', 'Automated inspection']
  },
  { 
    id: 'mach-2', 
    title: 'Machined Components', 
    category: 'Machining', 
    image: '/portfolio/machining-components-auth.jpg',
    desc: 'Custom machined assemblies and individual components. Fully integrated manufacturing from raw stock to finished surface assembly.',
    features: ['Complete assembly supply', 'Surface treatment options', 'Just-in-time delivery', 'DFM engineering support']
  },
  { 
    id: 'forge-1', 
    title: 'Hot Forged Components', 
    category: 'Forging', 
    image: '/portfolio/forging-hot-auth.jpg',
    desc: 'Structural hot forged parts with superior grain flow and mechanical properties. Engineered for high-stress industrial environments.',
    features: ['Refined grain structure', 'Fatigue resistance', 'Material density control', 'Safety-critical pedigree']
  },
  { 
    id: 'hard-1', 
    title: 'Precision Hardware', 
    category: 'Hardware', 
    image: '/portfolio/hardware-components-auth.jpg',
    desc: 'Specialized hardware components for infrastructure and energy sectors. Precision fastening and structural mounting solutions.',
    features: ['Corrosion resistance', 'High tensile strength', 'Global certification', 'Custom threading']
  },
];

const categories = ["All Works", "Casting", "Machining", "Forging", "Hardware"];

export default function ProductGallery() {
  const [activeCategory, setActiveCategory] = useState("All Works");

  const filteredItems = portfolioItems.filter(
    (item) => activeCategory === "All Works" || item.category === activeCategory
  );

  return (
    <section id="works" style={{ backgroundColor: '#ffffff', position: 'relative', overflow: 'hidden', padding: '120px 24px' }}>
      {/* Background Pattern */}
      <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(#e8720a10 1px, transparent 1px)', backgroundSize: '32px 32px', opacity: 0.5 }} />
      
      <div style={{ maxWidth: '1280px', margin: '0 auto', position: 'relative', zIndex: 10 }}>
        {/* Section Header */}
        <div style={{ textAlign: 'center', marginBottom: '80px' }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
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
              marginBottom: '24px',
              paddingRight: 'calc(20px - 0.15em)'
            }}>Our Works</div>
            <h2 style={{ 
              fontSize: 'clamp(34px, 5vw, 48px)',
              lineHeight: 1.15,
              fontWeight: 800,
              color: '#0f172a',
              marginBottom: '24px',
              letterSpacing: '-0.02em'
            }}>
              Manufacturing Excellence
            </h2>
            <p style={{ 
              fontSize: '18px', 
              lineHeight: 1.6, 
              color: '#64748b', 
              maxWidth: '640px', 
              margin: '0 auto' 
            }}>
              Experience our diverse portfolio of precision-engineered components, delivered with uncompromising quality.
            </p>
          </motion.div>
        </div>

        {/* Category Filters */}
        <div style={{ 
          display: 'flex', 
          flexWrap: 'wrap', 
          justifyContent: 'center', 
          gap: '12px', 
          marginBottom: '64px' 
        }}>
          {categories.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                style={{
                  padding: '12px 28px',
                  fontSize: '11px',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '0.1em',
                  borderRadius: '100px',
                  transition: 'all 0.3s ease',
                  border: isActive ? '1.5px solid #e8720a' : '1.5px solid #e2e8f0',
                  cursor: 'pointer',
                  backgroundColor: isActive ? '#ffffff' : '#f8fafc',
                  color: isActive ? '#e8720a' : '#64748b',
                  fontFamily: 'JetBrains Mono, monospace'
                }}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Vertical Product List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, i) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                  gap: '40px',
                  alignItems: 'start',
                  backgroundColor: '#ffffff',
                  borderRadius: '24px',
                  padding: '32px',
                  border: '1px solid #e2e8f0',
                  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)',
                }}
              >
                {/* Product Image */}
                <div style={{ 
                  position: 'relative', 
                  width: '100%', 
                  aspectRatio: '16/10', 
                  borderRadius: '16px', 
                  overflow: 'hidden',
                  backgroundColor: '#f1f5f9' 
                }}>
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    style={{ objectFit: 'cover' }}
                  />
                  <div style={{ position: 'absolute', top: '16px', left: '16px' }}>
                    <div style={{ 
                      padding: '6px 14px', 
                      backgroundColor: 'rgba(15, 23, 42, 0.8)', 
                      backdropFilter: 'blur(8px)',
                      borderRadius: '100px',
                      fontSize: '10px',
                      fontWeight: 700,
                      color: '#ffffff',
                      textTransform: 'uppercase',
                      letterSpacing: '0.1em',
                      fontFamily: 'JetBrains Mono, monospace'
                    }}>{item.category}</div>
                  </div>
                </div>

                {/* Product Info */}
                <div>
                  <h3 style={{ fontSize: '24px', fontWeight: 800, color: '#0f172a', marginBottom: '16px' }}>{item.title}</h3>
                  <p style={{ fontSize: '15px', color: '#64748b', lineHeight: 1.6, marginBottom: '24px' }}>{item.desc}</p>
                  <p style={{ 
                    fontFamily: 'JetBrains Mono, monospace', 
                    fontSize: '11px', 
                    color: '#e8720a', 
                    fontWeight: 700,
                    textTransform: 'uppercase', 
                    letterSpacing: '0.15em' 
                  }}>Verified Quality</p>
                </div>

                {/* Features List */}
                <div style={{ padding: '24px', backgroundColor: '#f8fafc', borderRadius: '16px', border: '1px solid #f1f5f9' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {item.features.map((feature) => (
                      <div key={feature} style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '13px', color: '#475569' }}>
                        <CheckCircle2 size={14} style={{ color: '#e8720a', flexShrink: 0 }} />
                        {feature}
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
