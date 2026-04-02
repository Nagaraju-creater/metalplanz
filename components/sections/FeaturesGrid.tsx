"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { ShieldCheck, Cpu, Zap, Globe2, Headphones, Recycle } from "lucide-react";

const features = [
  {
    icon: ShieldCheck,
    title: "Quality Assurance",
    description: "ISO certified processes and 100% inspection protocols for every single component.",
    color: "#3b82f6", // blue
  },
  {
    icon: Cpu,
    title: "Advanced Tech",
    description: "State-of-the-art CNC machining and AI-driven predictive maintenance in our foundry.",
    color: "#8b5cf6", // violet
  },
  {
    icon: Zap,
    title: "Expert Engineering",
    description: "In-house design team with over 200 years of combined metallurgical expertise.",
    color: "#e8720a", // accent orange
  },
  {
    icon: Globe2,
    title: "Global Logistics",
    description: "Strategic partnerships with global carriers ensuring sub-14 day international shipping.",
    color: "#10b981", // emerald
  },
  {
    icon: Recycle,
    title: "Sustainability",
    description: "Commitment to 30% recycled material usage and carbon-neutral foundry initiatives.",
    color: "#14b8a6", // teal
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    description: "Dedicated account managers providing technical assistance around the clock.",
    color: "#ec4899", // pink
  },
];

export default function FeaturesGrid() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section className="bg-slate-50" style={{ paddingTop: '120px', paddingBottom: '120px' }}>
      
      {/* Explicitly Centered Header Container with Inline Styles */}
      <div style={{ maxWidth: '1280px', margin: '0 auto', paddingLeft: '24px', paddingRight: '24px', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', marginBottom: '64px' }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%' }}
        >
          <span className="section-tag" style={{ marginBottom: '16px' }}>Why Partner With Us</span>
          <h2 className="section-heading text-slate-900" style={{ marginBottom: '24px', width: '100%' }}>
            The Metalplanz Advantage
          </h2>
          {/* Explicitly Center the Paragraph Block itself */}
          <p className="body-text" style={{ maxWidth: '672px', margin: '0 auto', textAlign: 'center', width: '100%' }}>
            We deliver more than just components; we provide the engineering excellence and reliability your enterprise demands.
          </p>
        </motion.div>
      </div>

      {/* Explicitly Centered Grid Container with Inline Styles */}
      <div style={{ maxWidth: '1280px', margin: '0 auto', paddingLeft: '24px', paddingRight: '24px' }}>
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', 
          gap: '32px',
          width: '100%'
        }}>
          {features.map((feature, i) => {
            const isHovered = hoveredIndex === i;
            
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                onMouseEnter={() => setHoveredIndex(i)}
                onMouseLeave={() => setHoveredIndex(null)}
                style={{ 
                  padding: '40px', 
                  width: '100%', 
                  boxSizing: 'border-box',
                  backgroundColor: 'white',
                  borderRadius: '12px',
                  border: isHovered ? `1px solid ${feature.color}` : '1px solid #e2e8f0',
                  boxShadow: isHovered 
                    ? `0 20px 25px -5px rgba(0,0,0,0.1), 0 0 0 1px ${feature.color}33` 
                    : '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                  transform: isHovered ? 'translateY(-8px)' : 'translateY(0)',
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                  cursor: 'default'
                }}
              >
                <div 
                  style={{ 
                    width: '56px', 
                    height: '56px', 
                    marginBottom: '32px',
                    borderRadius: '16px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor: isHovered ? feature.color : '#f1f5f9',
                    color: isHovered ? 'white' : feature.color,
                    border: isHovered ? 'none' : `2px solid ${feature.color}33`,
                    transition: 'all 0.4s ease'
                  }}
                >
                  <feature.icon size={28} />
                </div>
                <h3 
                  className="sub-heading" 
                  style={{ 
                    fontSize: '20px', 
                    marginBottom: '16px',
                    color: isHovered ? feature.color : '#0f172a',
                    transition: 'color 0.3s ease'
                  }}
                >
                  {feature.title}
                </h3>
                <p className="text-slate-500 leading-relaxed" style={{ fontSize: '16px' }}>
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
