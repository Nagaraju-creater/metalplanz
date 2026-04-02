"use client";
import Link from "next/link";
import { ArrowRight, Check, Package, Zap, Shield, Globe } from "lucide-react";
import { motion } from "framer-motion";

const products = [
  {
    id: 1,
    name: "Structural Steel Beams",
    category: "Structural",
    icon: <Package size={24} />,
    desc: "Hot-rolled and cold-formed structural steel beams engineered for maximum load capacity and durability in construction and industrial settings.",
    specs: ["S275 / S355 Grade", "Lengths: 6m - 18m", "Custom sections available", "CE Marked"],
    badge: "Most Popular",
  },
  {
    id: 2,
    name: "CNC Precision Parts",
    category: "Precision Machining",
    icon: <Zap size={24} />,
    desc: "High-precision CNC machined components manufactured to exact tolerances using our state-of-the-art 5-axis machining centers.",
    specs: ["±0.01mm Tolerance", "Stainless / Alloy Steel", "Complex geometries", "Batch or one-off"],
    badge: "Premium",
  },
  {
    id: 3,
    name: "Custom Metal Fabrications",
    category: "Custom Fabrication",
    icon: <Shield size={24} />,
    desc: "Bespoke metal fabrication services tailored to your unique engineering requirements, from prototypes to large-scale production runs.",
    specs: ["Any design accepted", "Prototyping available", "DFM consultation", "Full documentation"],
    badge: "Bespoke",
  },
  {
    id: 4,
    name: "Surface Treatment",
    category: "Finishing",
    icon: <Globe size={24} />,
    desc: "Comprehensive surface treatment services including hot-dip galvanizing, powder coating, and specialized industrial coatings.",
    specs: ["Hot-dip galvanizing", "Powder coating", "Anodizing", "Thermal spray"],
    badge: null,
  },
  {
    id: 5,
    name: "Pressure Vessels",
    category: "Process Equipment",
    icon: <Shield size={24} />,
    desc: "ASME-compliant pressure vessels and storage tanks for oil & gas, chemical processing, and industrial applications.",
    specs: ["ASME VIII Division 1", "Up to 500 bar", "Various materials", "NDT tested"],
    badge: "Certified",
  },
  {
    id: 6,
    name: "Steel Plates & Sheets",
    category: "Raw Materials",
    icon: <Package size={24} />,
    desc: "Precision-cut steel plates and sheets in a wide range of grades and thicknesses, ready for immediate use or further fabrication.",
    specs: ["2mm - 150mm thick", "Laser cut precision", "Multiple grades", "Bulk available"],
    badge: null,
  },
];

export default function ProductsPage() {
  return (
    <main style={{ minHeight: '100vh', backgroundColor: '#ffffff', paddingTop: '80px' }}>
      {/* Products Hero */}
      <section style={{ 
        position: 'relative', 
        padding: '60px 24px 80px', 
        backgroundColor: '#ffffff', 
        overflow: 'hidden',
        borderBottom: '1px solid #f1f5f9'
      }}>
        {/* Background Pattern */}
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(#e8720a08 1.5px, transparent 1.5px)', backgroundSize: '32px 32px', opacity: 0.7 }} />
        <div style={{ position: 'absolute', top: '-10%', right: '-5%', width: '600px', height: '600px', backgroundColor: 'rgba(232, 114, 10, 0.03)', borderRadius: '50%', filter: 'blur(120px)' }} />

        <div style={{ maxWidth: '1280px', margin: '0 auto', position: 'relative', zIndex: 10 }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            style={{ maxWidth: '800px' }}
          >
            <div style={{ 
              display: 'inline-flex',
              alignItems: 'center',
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
            }}>Our Products</div>
            <h1 style={{ 
              fontSize: 'clamp(42px, 7vw, 72px)', 
              lineHeight: 1.05, 
              fontWeight: 800, 
              color: '#0f172a', 
              marginBottom: '32px',
              letterSpacing: '-0.03em'
            }}>
              Precision at <span style={{ color: '#e8720a' }}>Every</span> Scale
            </h1>
            <p style={{ 
              fontSize: '20px', 
              lineHeight: 1.6, 
              color: '#64748b', 
              maxWidth: '640px' 
            }}>
              From structural components to micro-precision parts — our comprehensive product range meets the most demanding industrial specifications.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Products Grid */}
      <section style={{ 
        padding: '100px 24px',
        backgroundColor: '#f8fafc'
      }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', 
            gap: '32px' 
          }}>
            {products.map((p, i) => (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                style={{
                  position: 'relative',
                  backgroundColor: '#ffffff',
                  borderRadius: '24px',
                  padding: '40px',
                  border: '1px solid #e2e8f0',
                  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)',
                  display: 'flex',
                  flexDirection: 'column',
                  transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                  cursor: 'pointer'
                }}
              >
                {p.badge && (
                  <div style={{
                    position: 'absolute',
                    top: '24px',
                    right: '24px',
                    padding: '6px 14px',
                    backgroundColor: 'rgba(232, 114, 10, 0.08)',
                    borderRadius: '100px',
                    fontSize: '10px',
                    fontWeight: 700,
                    color: '#e8720a',
                    textTransform: 'uppercase',
                    letterSpacing: '0.1em',
                    fontFamily: 'JetBrains Mono, monospace'
                  }}>
                    {p.badge}
                  </div>
                )}
                
                <div style={{ 
                  width: '56px', 
                  height: '56px', 
                  backgroundColor: '#f8fafc', 
                  borderRadius: '16px', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  color: '#e8720a',
                  marginBottom: '32px',
                  border: '1px solid #f1f5f9'
                }}>
                  {p.icon}
                </div>

                <div style={{ 
                  fontFamily: 'JetBrains Mono, monospace', 
                  fontSize: '11px', 
                  color: '#64748b', 
                  textTransform: 'uppercase', 
                  letterSpacing: '0.15em',
                  marginBottom: '12px'
                }}>{p.category}</div>
                
                <h3 style={{ 
                  fontSize: '24px', 
                  fontWeight: 800, 
                  color: '#0f172a', 
                  marginBottom: '16px' 
                }}>{p.name}</h3>
                
                <p style={{ 
                  fontSize: '15px', 
                  color: '#64748b', 
                  lineHeight: 1.6, 
                  marginBottom: '24px',
                  flex: 1
                }}>{p.desc}</p>
                
                <div style={{ marginBottom: '32px' }}>
                  {p.specs.map((spec) => (
                    <div key={spec} style={{ display: 'flex', alignItems: 'center', gap: '12px', color: '#475569', fontSize: '14px', marginBottom: '8px' }}>
                      <Check size={14} style={{ color: '#e8720a' }} />
                      {spec}
                    </div>
                  ))}
                </div>

                <Link
                  href="/contact"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    fontSize: '14px',
                    fontWeight: 700,
                    color: '#e8720a',
                    textDecoration: 'none',
                    transition: 'gap 0.3s ease'
                  }}
                >
                  Request Quote <ArrowRight size={16} />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Products CTA */}
      <section style={{ padding: '120px 24px', backgroundColor: '#ffffff' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
          <div style={{
            position: 'relative',
            backgroundColor: '#0f172a',
            borderRadius: '40px',
            padding: '80px 48px',
            textAlign: 'center',
            overflow: 'hidden'
          }}>
            <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(rgba(232, 114, 10, 0.15) 1.5px, transparent 1.5px)', backgroundSize: '24px 24px', opacity: 0.3 }} />
            
            <div style={{ position: 'relative', zIndex: 10 }}>
              <div style={{ 
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '8px 20px',
                backgroundColor: 'rgba(232, 114, 10, 0.15)',
                border: '1.5px solid rgba(232, 114, 10, 0.4)',
                borderRadius: '100px',
                fontSize: '11px',
                fontWeight: 700,
                color: '#e8720a',
                textTransform: 'uppercase',
                letterSpacing: '0.15em',
                fontFamily: 'JetBrains Mono, monospace',
                marginBottom: '32px'
              }}>Specialized Engineering</div>
              
              <h2 style={{ 
                fontSize: 'clamp(32px, 5vw, 48px)', 
                fontWeight: 800, 
                color: '#ffffff', 
                marginBottom: '24px',
                letterSpacing: '-0.02em'
              }}>
                Need Something <span style={{ color: '#e8720a' }}>Specific?</span>
              </h2>
              
              <p style={{ 
                fontSize: '18px', 
                color: '#94a3b8', 
                maxWidth: '600px', 
                margin: '0 auto 40px',
                lineHeight: 1.6
              }}>
                Our engineering team can fabricate to your exact drawings and specifications. Send us your CAD files or technical brief.
              </p>
              
              <Link
                href="/contact"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '18px 36px',
                  backgroundColor: '#e8720a',
                  color: '#ffffff',
                  borderRadius: '100px',
                  fontSize: '16px',
                  fontWeight: 700,
                  textDecoration: 'none',
                  transition: 'transform 0.3s ease, box-shadow 0.3s ease'
                }}
              >
                Discuss Your Requirements <ArrowRight size={20} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
