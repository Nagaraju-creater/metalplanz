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
    <section id="industries" className="bg-slate-50 scroll-mt-24 px-mobile" style={{ paddingTop: 'clamp(64px, 10vh, 120px)', paddingBottom: 'clamp(64px, 10vh, 120px)' }}>
      
      {/* Explicitly Centered Header Container with Original Styles */}
      <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', marginBottom: 'clamp(40px, 8vh, 64px)' }}>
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

      {/* Grid Container */}
      <div style={{ maxWidth: '1280px', margin: '0 auto', paddingLeft: '24px', paddingRight: '24px' }}>
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', 
          gap: '24px',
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
                  width: '100%', 
                  boxSizing: 'border-box',
                  padding: '32px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'flex-start',
                  textAlign: 'left',
                  backgroundColor: 'white',
                  borderRadius: '20px',
                  border: isHovered ? `1px solid ${item.color}` : '1px solid #f1f5f9',
                  boxShadow: isHovered 
                    ? `0 20px 25px -5px rgba(0,0,0,0.1), 0 0 0 1px ${item.color}33` 
                    : '0 4px 6px -1px rgba(0, 0, 0, 0.05)',
                  transform: isHovered ? 'translateY(-6px)' : 'translateY(0)',
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                  cursor: 'pointer'
                }}
                onClick={() => window.location.href = item.link}
              >
                <div 
                  style={{ 
                    width: '48px', 
                    height: '48px', 
                    marginBottom: '20px',
                    borderRadius: '12px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor: isHovered ? item.color : '#f8fafc',
                    color: isHovered ? 'white' : item.color,
                    border: isHovered ? 'none' : `1px solid ${item.color}22`,
                    transition: 'all 0.3s ease',
                    boxShadow: isHovered ? `0 8px 16px -4px ${item.color}66` : 'none'
                  }}
                >
                  <item.icon size={24} />
                </div>
                
                <h3 
                  className="sub-heading" 
                  style={{ 
                    fontSize: '20px', 
                    marginBottom: '12px',
                    color: isHovered ? item.color : '#0f172a',
                    transition: 'color 0.3s ease',
                    fontWeight: 700,
                    lineHeight: 1.2
                  }}
                >
                  {item.title}
                </h3>
                
                <p style={{ fontSize: '14px', color: '#64748b', lineHeight: 1.6, margin: 0 }}>
                  {item.description}
                </p>
                
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
