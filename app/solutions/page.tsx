import type { Metadata } from "next";
<<<<<<< HEAD
import SolutionsClient, { type CapabilityItem } from "./SolutionsClient";
=======
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
>>>>>>> 55b88f9cefbd3ed98e149e20217300e6b30bd0a3

export const metadata: Metadata = {
  title: "Solutions",
  description:
<<<<<<< HEAD
    "Metalplanz provides end-to-end engineering solutions for construction, heavy engineering, automotive, aerospace, energy & power, defense, and hardware.",
};

const capabilities: readonly CapabilityItem[] = [
  {
    id: "investment-casting",
    aliasId: "investment",
    icon: "🌐",
    title: "Investment Casting",
    desc: "Precision casting for complex geometries with exceptional surface finish.",
  },
  {
    id: "sand-casting",
    aliasId: "sand",
    icon: "🏜️",
    title: "Sand Casting",
    desc: "Robust and cost-effective casting for large-scale industrial components.",
  },
  {
    id: "forgings",
    aliasId: "forging",
    icon: "⚒️",
    title: "Forgings",
    desc: "High-strength forged parts for critical structural applications.",
  },
  {
    id: "precision-machined",
    aliasId: "machining",
    icon: "🎯",
    title: "Precision Machined",
    desc: "Tight-tolerance CNC machining for high-accuracy engineering parts.",
  },
  {
    id: "aluminum-die",
    aliasId: "hpdc",
    icon: "🌬️",
    title: "Aluminum Die Castings",
    desc: "Lightweight and durable die-cast solutions for automotive and electronics.",
  },
  {
    id: "hardware",
    aliasId: "pipes",
    icon: "🔩",
    title: "Hardware Components",
    desc: "Mass-produced high-quality metal hardware for global markets.",
=======
    "Metalplanz provides end-to-end engineering solutions for construction, energy, shipbuilding, aerospace, and more.",
};

const solutions = [
  {
    icon: "🏗️",
    title: "Construction & Civil",
    subtitle: "Structural Excellence",
    desc: "Comprehensive structural steel solutions for commercial buildings, bridges, and civil infrastructure projects of any scale.",
    benefits: ["Custom structural designs", "Project management support", "On-site delivery coordination", "Post-erection inspection"],
    color: "from-blue-600/10 to-transparent",
    border: "border-blue-500/20",
  },
  {
    icon: "⚡",
    title: "Energy & Power",
    subtitle: "Powering the Future",
    desc: "Specialized components for power generation infrastructure including wind towers, solar mounting systems, and thermal plant equipment.",
    benefits: ["Wind turbine components", "Solar racking systems", "Boiler & pressure vessels", "Grid infrastructure parts"],
    color: "from-yellow-500/10 to-transparent",
    border: "border-yellow-500/20",
  },
  {
    icon: "🚢",
    title: "Marine & Shipbuilding",
    subtitle: "Built for the Deep",
    desc: "Marine-grade steel fabrications and precision components for ship construction, offshore platforms, and port infrastructure.",
    benefits: ["Marine-grade materials", "Corrosion-resistant coatings", "DNV/Bureau Veritas certified", "Offshore standard compliance"],
    color: "from-cyan-600/10 to-transparent",
    border: "border-cyan-500/20",
  },
  {
    icon: "✈️",
    title: "Aerospace & Defense",
    subtitle: "Mission-Critical Precision",
    desc: "High-precision components for aerospace structures and defense equipment where tolerances are measured in microns.",
    benefits: ["Aerospace-grade alloys", "AS9100 quality standards", "Traceability documentation", "Ultra-precision machining"],
    color: "from-indigo-600/10 to-transparent",
    border: "border-indigo-500/20",
  },
  {
    icon: "🏭",
    title: "Heavy Manufacturing",
    subtitle: "Industrial Scale",
    desc: "Production-scale metal components and assemblies for automotive, heavy machinery, and process equipment manufacturers.",
    benefits: ["High-volume production", "JIT delivery", "Supply chain integration", "Lean manufacturing"],
    color: "from-[#e8720a]/10 to-transparent",
    border: "border-[#e8720a]/20",
  },
  {
    icon: "⛏️",
    title: "Mining & Resources",
    subtitle: "Engineered for Extremes",
    desc: "Hardwearing steel structures and wear-resistant components for mining equipment, conveyors, and mineral processing plants.",
    benefits: ["AR400/450 wear plates", "Crusher components", "Conveyor structures", "Custom wear solutions"],
    color: "from-emerald-600/10 to-transparent",
    border: "border-emerald-500/20",
>>>>>>> 55b88f9cefbd3ed98e149e20217300e6b30bd0a3
  },
];

export default function SolutionsPage() {
<<<<<<< HEAD
  return <SolutionsClient capabilities={capabilities} />;
=======
  return (
    <main style={{ minHeight: '100vh', paddingTop: '80px', backgroundColor: '#ffffff' }}>
      <div style={{ height: '20px' }} /> {/* Navbar Spacer */}
      
      {/* Hero */}
      <section style={{ position: 'relative', padding: '60px 24px 100px', backgroundColor: '#ffffff', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(#e8720a10 1px, transparent 1px)', backgroundSize: '32px 32px', opacity: 0.5 }} />
        <div style={{ position: 'absolute', bottom: 0, left: '33%', width: '600px', height: '400px', backgroundColor: 'rgba(232, 114, 10, 0.05)', borderRadius: '50%', filter: 'blur(100px)' }} />
        
        <div style={{ maxWidth: '1280px', margin: '0 auto', position: 'relative', zIndex: 10 }}>
          <div style={{ maxWidth: '896px' }}>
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
            }}>Industry Solutions</div>
            <h1 style={{ 
              fontSize: 'clamp(40px, 8vw, 64px)',
              lineHeight: 1.1,
              fontWeight: 800,
              color: '#0f172a',
              marginBottom: '32px',
              letterSpacing: '-0.02em'
            }}>
              Engineered for{" "}
              <span style={{ 
                background: 'linear-gradient(135deg, #0f172a 0%, #e8720a 50%, #ff8c2a 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text'
              }}>Every Industry</span>
            </h1>
            <p style={{ 
              fontSize: '20px',
              lineHeight: 1.6,
              color: '#64748b',
              maxWidth: '768px'
            }}>
              Purpose-built metal engineering solutions tailored to the specific demands of your sector. We understand your industry and deliver accordingly.
            </p>
          </div>
        </div>
      </section>


      {/* Core Capabilities - Linked from Navbar */}
      <section id="capabilities" style={{ padding: '120px 24px', backgroundColor: '#f8fafc', position: 'relative', overflow: 'hidden', scrollMarginTop: '96px' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(#000000 1px, transparent 1px)', backgroundSize: '24px 24px', opacity: 0.05 }} />
        <div style={{ maxWidth: '1280px', margin: '0 auto', position: 'relative', zIndex: 10 }}>
          <div style={{ textAlign: 'center', marginBottom: '64px' }}>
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
              marginRight: 'auto',
              marginLeft: 'auto',
              paddingRight: 'calc(20px - 0.15em)'
            }}>What We Serve</div>
            <h2 style={{ 
              fontSize: 'clamp(34px, 5vw, 48px)',
              lineHeight: 1.15,
              fontWeight: 800,
              color: '#0f172a',
              marginTop: '16px',
              letterSpacing: '-0.02em'
            }}>
              Core Manufacturing <span style={{ color: '#e8720a' }}>Capabilities</span>
            </h2>
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '32px' }}>
            {[
              { id: "investment-casting", title: "Investment Casting", desc: "Precision casting for complex geometries with exceptional surface finish.", icon: "🌐" },
              { id: "sand-casting", title: "Sand Casting", desc: "Robust and cost-effective casting for large-scale industrial components.", icon: "🏜️" },
              { id: "forgings", title: "Forgings", desc: "High-strength forged parts for critical structural applications.", icon: "⚒️" },
              { id: "precision-machined", title: "Precision Machined", desc: "Tight-tolerance CNC machining for high-accuracy engineering parts.", icon: "🎯" },
              { id: "aluminum-die", title: "Aluminum Die Castings", desc: "Lightweight and durable die-cast solutions for automotive and electronics.", icon: "🌬️" },
              { id: "hardware", title: "Hardware Components", desc: "Mass-produced high-quality metal hardware for global markets.", icon: "🔩" },
            ].map((cap) => (
              <div key={cap.id} id={cap.id} style={{ 
                backgroundColor: '#ffffff', 
                borderRadius: '24px', 
                padding: '40px', 
                border: '1px solid #e2e8f0', 
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)',
                transition: 'all 0.3s ease',
                scrollMarginTop: '96px'
              }}>
                <span style={{ fontSize: '48px', marginBottom: '24px', display: 'block' }}>{cap.icon}</span>
                <h3 style={{ fontSize: '22px', fontWeight: 700, color: '#0f172a', marginBottom: '16px' }}>{cap.title}</h3>
                <p style={{ fontSize: '15px', color: '#64748b', lineHeight: 1.6 }}>{cap.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Solutions Grid */}
      <section style={{ padding: '120px 24px', backgroundColor: '#ffffff' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '32px' }}>
            {solutions.map((s) => (
              <div
                key={s.title}
                style={{
                  borderRadius: '24px',
                  backgroundColor: '#ffffff',
                  border: '1px solid #e2e8f0',
                  padding: '40px',
                  display: 'flex',
                  flexDirection: 'column',
                  transition: 'all 0.3s ease',
                  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)'
                }}
              >
                <span style={{ fontSize: '48px', marginBottom: '24px', display: 'block' }}>{s.icon}</span>
                <p style={{ fontFamily: 'monospace', fontSize: '11px', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: '8px' }}>{s.subtitle}</p>
                <h3 style={{ fontSize: '26px', fontWeight: 800, color: '#0f172a', marginBottom: '16px' }}>{s.title}</h3>
                <p style={{ fontSize: '15px', color: '#64748b', lineHeight: 1.6, marginBottom: '24px' }}>{s.desc}</p>
                <div style={{ flex: 1, marginBottom: '32px' }}>
                  {s.benefits.map((b) => (
                    <div key={b} style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '14px', color: '#64748b', marginBottom: '10px' }}>
                      <Check size={14} style={{ color: '#e8720a', flexShrink: 0 }} />
                      {b}
                    </div>
                  ))}
                </div>
                <Link href="/contact" style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '8px', 
                  fontSize: '14px', 
                  fontWeight: 700, 
                  color: '#e8720a', 
                  textDecoration: 'none',
                  transition: 'gap 0.3s ease'
                }}>
                  Learn More <ArrowRight size={16} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Value Prop */}
      <section style={{ padding: '120px 24px', backgroundColor: '#f8fafc', borderTop: '1px solid #e2e8f0' }}>
        <div style={{ maxWidth: '1024px', margin: '0 auto', textAlign: 'center' }}>
          <div style={{ 
            backgroundColor: '#ffffff',
            borderRadius: '40px',
            padding: '64px 48px',
            border: '1.5px solid rgba(232, 114, 10, 0.15)',
            position: 'relative',
            overflow: 'hidden',
            boxShadow: '0 20px 40px -10px rgba(0, 0, 0, 0.1)'
          }}>
            <div style={{ position: 'absolute', top: 0, right: 0, width: '256px', height: '256px', backgroundColor: 'rgba(232, 114, 10, 0.05)', borderRadius: '50%', filter: 'blur(60px)' }} />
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
              marginRight: 'auto',
              marginLeft: 'auto',
              paddingRight: 'calc(20px - 0.15em)'
            }}>Your Trusted Partner</div>
            <h2 style={{ 
              fontSize: 'clamp(34px, 5vw, 48px)',
              lineHeight: 1.15,
              fontWeight: 800,
              color: '#0f172a',
              marginBottom: '24px'
            }}>
              One Partner. <span style={{ color: '#e8720a' }}>Every Solution.</span>
            </h2>
            <p style={{ fontSize: '18px', color: '#64748b', lineHeight: 1.6, marginBottom: '40px', maxWidth: '672px', marginLeft: 'auto', marginRight: 'auto' }}>
              Stop managing multiple suppliers. Metalplanz handles your complete metal engineering scope—from material sourcing through fabrication to finished delivery.
            </p>
            <Link 
              href="/contact" 
              className="btn-primary"
              style={{ padding: '16px 48px', fontSize: '16px', borderRadius: '12px', display: 'inline-flex', alignItems: 'center', gap: '12px' }}
            >
              Discuss Your Project <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
>>>>>>> 55b88f9cefbd3ed98e149e20217300e6b30bd0a3
}
