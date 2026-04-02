"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { Factory, Construction, Car, Plane, Zap, Shield, Briefcase, Settings } from "lucide-react";
import Link from "next/link";

const industries = [
  {
    icon: Construction,
    title: "Construction",
    description: "High-strength structural components for modern architecture and infrastructure.",
    link: "/industries#construction",
    color: "#3b82f6", // blue
  },
  {
    icon: Factory,
    title: "Heavy Engineering",
    description: "Robust precision parts for industrial machinery and large-scale manufacturing.",
    link: "/industries#heavy",
    color: "#8b5cf6", // violet
  },
  {
    icon: Car,
    title: "Automotive",
    description: "Certified casting and forged components for high-performance vehicles.",
    link: "/industries#automotive",
    color: "#ef4444", // red
  },
  {
    icon: Plane,
    title: "Aerospace",
    description: "Ultra-lightweight and durable components meeting aerospace standards.",
    link: "/industries#aerospace",
    color: "#06b6d4", // cyan
  },
  {
    icon: Zap,
    title: "Energy & Power",
    description: "Critical parts for renewable energy systems and traditional power plants.",
    link: "/industries#energy",
    color: "#e8720a", // accent orange
  },
  {
    icon: Shield,
    title: "Defense",
    description: "Rugged and reliable metal components for military and defense equipment.",
    link: "/industries#aerospace", // Points to same section as aerospace in industries page
    color: "#1d4ed8", // dark blue
  },
  {
    icon: Settings,
    title: "General Engineering",
    description: "Custom solutions for versatile engineering needs across various sectors.",
    link: "/industries#heavy", // Points to heavy manufacturing
    color: "#6366f1", // indigo
  },
  {
    icon: Briefcase,
    title: "Hardware",
    description: "Mass-produced precision hardware for commercial and residential use.",
    link: "/industries#heavy", // Or I could add a more specific ID
    color: "#10b981", // emerald
  },
];

export default function IndustriesGrid() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section id="industries" className="bg-slate-50 scroll-mt-24" style={{ paddingTop: '100px', paddingBottom: '100px' }}>
      
      {/* Explicitly Centered Header Container with Inline Styles */}
      <div style={{ maxWidth: '1280px', margin: '0 auto', paddingLeft: '24px', paddingRight: '24px', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', marginBottom: '64px' }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%' }}
        >
          <span className="section-tag" style={{ marginBottom: '16px' }}>Industries Served</span>
          <h2 className="section-heading text-slate-900" style={{ marginBottom: '24px', width: '100%' }}>
            Providing Excellence Across Sectors
          </h2>
        </motion.div>
      </div>

      {/* Explicitly Centered Grid Container with Inline Styles */}
      <div style={{ maxWidth: '1280px', margin: '0 auto', paddingLeft: '24px', paddingRight: '24px' }}>
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', 
          gap: '32px',
          width: '100%'
        }}>
          {industries.map((item, i) => {
            const isHovered = hoveredIndex === i;
            
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                onMouseEnter={() => setHoveredIndex(i)}
                onMouseLeave={() => setHoveredIndex(null)}
                className="card-base group"
                style={{ 
                  padding: '40px', 
                  width: '100%', 
                  boxSizing: 'border-box',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  textAlign: 'center',
                  backgroundColor: 'white',
                  borderRadius: '24px',
                  border: isHovered ? `1px solid ${item.color}` : '1px solid #e2e8f0',
                  boxShadow: isHovered 
                    ? `0 20px 25px -5px rgba(0,0,0,0.1), 0 0 0 1px ${item.color}33` 
                    : '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                  transform: isHovered ? 'translateY(-10px)' : 'translateY(0)',
                  transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                  cursor: 'default'
                }}
              >
                <div 
                  style={{ 
                    width: '64px', 
                    height: '64px', 
                    marginBottom: '32px',
                    borderRadius: '20px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor: isHovered ? item.color : '#f8fafc',
                    color: isHovered ? 'white' : item.color,
                    border: isHovered ? 'none' : `2px solid ${item.color}11`,
                    transition: 'all 0.4s ease',
                    boxShadow: isHovered ? `0 10px 20px -5px ${item.color}66` : 'none'
                  }}
                >
                  <item.icon size={32} />
                </div>
                
                <h3 
                  className="sub-heading" 
                  style={{ 
                    fontSize: '22px', 
                    marginBottom: '16px',
                    color: isHovered ? item.color : '#0f172a',
                    transition: 'color 0.3s ease',
                    fontWeight: 700
                  }}
                >
                  {item.title}
                </h3>
                
                <p className="text-slate-500 leading-relaxed mb-8" style={{ fontSize: '15px' }}>
                  {item.description}
                </p>
                
                <Link
                  href={item.link}
                  style={{
                    marginTop: 'auto',
                    padding: '10px 24px',
                    borderRadius: '100px',
                    fontSize: '13px',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                    backgroundColor: isHovered ? item.color : `${item.color}11`,
                    color: isHovered ? 'white' : item.color,
                    transition: 'all 0.3s ease',
                    textDecoration: 'none'
                  }}
                >
                  Learn More
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
