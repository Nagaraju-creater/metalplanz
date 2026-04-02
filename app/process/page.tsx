import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Our Process",
  description:
    "Discover Metalplanz's rigorous 6-step engineering process: from consultation and design through manufacturing, quality assurance, and global delivery.",
};

const steps = [
  {
    num: "01",
    phase: "Discover",
    title: "Initial Consultation",
    icon: "💬",
    desc: "We start by deeply understanding your project requirements, timeline, and technical specifications. Our engineers work directly with your team to define the optimal approach.",
    details: [
      "Technical requirements review",
      "Material selection advisory",
      "Feasibility and cost analysis",
      "Timeline and milestone planning",
      "NDA and project agreement",
    ],
    duration: "1–3 Days",
  },
  {
    num: "02",
    phase: "Design",
    title: "Engineering Design",
    icon: "📐",
    desc: "Our CAD/CAM design team develops detailed technical drawings, 3D models, and engineering calculations to validate the design before a single cut is made.",
    details: [
      "3D CAD model development",
      "FEA structural analysis",
      "Tolerance and fit analysis",
      "Design for Manufacture review",
      "Client approval sign-off",
    ],
    duration: "2–7 Days",
  },
  {
    num: "03",
    phase: "Prototype",
    title: "Prototype & Validation",
    icon: "🔬",
    desc: "For critical and complex components, we produce prototype samples for physical testing and client review before committing to full production runs.",
    details: [
      "First Article Inspection (FAI)",
      "Dimensional verification",
      "Material certificate review",
      "Client sample approval",
      "Process freeze documentation",
    ],
    duration: "3–10 Days",
  },
  {
    num: "04",
    phase: "Manufacture",
    title: "Precision Manufacturing",
    icon: "⚙️",
    desc: "Full-scale production using our advanced CNC machining centres, fabrication bays, and specialist equipment — all under continuous quality monitoring.",
    details: [
      "5-axis CNC machining",
      "Robotic welding systems",
      "In-process dimensional checks",
      "Surface treatment application",
      "Sub-assembly and integration",
    ],
    duration: "Varies by Order",
  },
  {
    num: "05",
    phase: "QA",
    title: "Quality Assurance",
    icon: "✅",
    desc: "Every product undergoes rigorous multi-stage quality inspection including dimensional checks, material verification, and NDT testing before release.",
    details: [
      "CMM dimensional inspection",
      "NDT testing (UT, MT, PT)",
      "Hydrostatic pressure testing",
      "Surface finish inspection",
      "Full traceability documentation",
    ],
    duration: "1–5 Days",
  },
  {
    num: "06",
    phase: "Deliver",
    title: "Global Delivery",
    icon: "🚀",
    desc: "Secure, efficient logistics managed by our experienced shipping team, with real-time tracking from our facility to your site anywhere in the world.",
    details: [
      "Custom packaging & protection",
      "Export documentation",
      "Real-time shipment tracking",
      "Duty & customs support",
      "On-site delivery confirmation",
    ],
    duration: "3–21 Days",
  },
];

export default function ProcessPage() {
  return (
    <main style={{ minHeight: '100vh', paddingTop: '80px', backgroundColor: '#ffffff' }}>
      <div style={{ height: '20px' }} /> {/* Navbar Spacer */}
      
      {/* Hero */}
      <section style={{ position: 'relative', padding: '60px 24px 100px', backgroundColor: '#ffffff', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(#e8720a10 1px, transparent 1px)', backgroundSize: '32px 32px', opacity: 0.5 }} />
        <div style={{ position: 'absolute', top: 0, left: '25%', width: '500px', height: '500px', backgroundColor: 'rgba(232, 114, 10, 0.05)', borderRadius: '50%', filter: 'blur(100px)' }} />
        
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
            }}>How We Work</div>
            <h1 style={{ 
              fontSize: 'clamp(40px, 8vw, 64px)',
              lineHeight: 1.1,
              fontWeight: 800,
              color: '#0f172a',
              marginBottom: '32px',
              letterSpacing: '-0.02em'
            }}>
              A Process Built for{" "}
              <span style={{ 
                background: 'linear-gradient(135deg, #0f172a 0%, #e8720a 50%, #ff8c2a 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text'
              }}>Perfection</span>
            </h1>
            <p style={{ 
              fontSize: '20px',
              lineHeight: 1.6,
              color: '#64748b',
              maxWidth: '768px'
            }}>
              Our proven 6-step methodology ensures every project is delivered with precision, on schedule, and to specification — every single time.
            </p>
          </div>
        </div>
      </section>


      {/* Process Steps */}
      <section style={{ padding: '80px 24px 120px', backgroundColor: '#ffffff' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
            {steps.map((step, i) => (
              <div
                key={step.num}
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                  gap: '40px',
                  alignItems: 'start',
                  backgroundColor: '#ffffff',
                  borderRadius: '24px',
                  padding: '40px',
                  border: '1px solid #e2e8f0',
                  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)',
                  transition: 'all 0.3s ease'
                }}
              >
                {/* Step number & Phase */}
                <div style={{ display: 'flex', gap: '20px', alignItems: 'flex-start' }}>
                  <div style={{ 
                    width: '64px', 
                    height: '64px', 
                    borderRadius: '16px', 
                    backgroundColor: 'rgba(232, 114, 10, 0.08)', 
                    border: '1.5px solid rgba(232, 114, 10, 0.2)', 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center',
                    flexShrink: 0
                  }}>
                    <span style={{ fontFamily: 'monospace', fontWeight: 700, color: '#e8720a', fontSize: '14px' }}>{step.num}</span>
                  </div>
                  <div>
                    <p style={{ fontFamily: 'monospace', fontSize: '11px', color: '#e8720a', textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: '4px' }}>{step.phase}</p>
                    <p style={{ fontSize: '12px', color: '#64748b' }}>{step.duration}</p>
                  </div>
                </div>

                {/* Content */}
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '20px' }}>
                    <span style={{ fontSize: '32px' }}>{step.icon}</span>
                    <h2 style={{ fontSize: '24px', fontWeight: 800, color: '#0f172a' }}>{step.title}</h2>
                  </div>
                  <p style={{ fontSize: '15px', color: '#64748b', lineHeight: 1.6 }}>{step.desc}</p>
                </div>

                {/* Details */}
                <div style={{ padding: '24px', backgroundColor: '#f8fafc', borderRadius: '16px', border: '1px solid #f1f5f9' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    {step.details.map((detail) => (
                      <div key={detail} style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '13px', color: '#475569' }}>
                        <CheckCircle2 size={14} style={{ color: '#e8720a', flexShrink: 0 }} />
                        {detail}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '120px 24px', backgroundColor: '#f8fafc', borderTop: '1px solid #e2e8f0' }}>
        <div style={{ maxWidth: '896px', margin: '0 auto', textAlign: 'center' }}>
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
            <h2 style={{ 
              fontSize: 'clamp(30px, 5vw, 40px)',
              lineHeight: 1.2,
              fontWeight: 800,
              color: '#0f172a',
              marginBottom: '20px'
            }}>
              Ready to Start <span style={{ color: '#e8720a' }}>Your Project?</span>
            </h2>
            <p style={{ fontSize: '17px', color: '#64748b', lineHeight: 1.6, marginBottom: '32px', maxWidth: '640px', marginLeft: 'auto', marginRight: 'auto' }}>
              Let's begin with a free consultation. Our engineers are ready to review your requirements and provide expert guidance.
            </p>
            <Link 
              href="/contact" 
              className="btn-primary"
              style={{ padding: '16px 40px', fontSize: '16px', borderRadius: '12px', display: 'inline-flex', alignItems: 'center', gap: '10px' }}
            >
              Schedule a Consultation <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
