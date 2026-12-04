"use client";
<<<<<<< HEAD
import { useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { INDUSTRIES } from "@/data/industries";
import { INDUSTRY_ICONS } from "@/components/industryIcons";
import {
  Card,
  IconTile,
  MP_EASE,
  SectionHeader,
} from "@/components/ui/MobileSystem";

export default function IndustriesGrid() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="industries" className="bg-slate-50 scroll-mt-24">
      {/* Mobile-only Compact 2-Column Sector Grid (<1024px) */}
      <div
        className="lg:hidden"
        style={{
          maxWidth: "640px",
          margin: "0 auto",
          paddingTop: "56px",
          paddingBottom: "56px",
          paddingLeft: "20px",
          paddingRight: "20px",
        }}
      >
        <SectionHeader
          eyebrow="Industries Served"
          title="Providing Excellence Across Sectors"
        />

        <div
          className="grid grid-cols-2 auto-rows-fr"
          style={{ gap: "12px", width: "100%" }}
        >
          {INDUSTRIES.map((item, idx) => {
            const Icon = INDUSTRY_ICONS[item.icon];
            return (
              <motion.div
                key={`mob-${item.slug}`}
                initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10% 0px" }}
                transition={{
                  duration: shouldReduceMotion ? 0.18 : 0.28,
                  delay: shouldReduceMotion ? 0 : Math.min(idx * 0.04, 0.24),
                  ease: MP_EASE,
                }}
                className="h-full"
              >
                <Link
                  href={`/solutions#${item.slug}`}
                  aria-label={`View ${item.title} solutions`}
                  className="group block h-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  style={{ borderRadius: 16, textDecoration: "none" }}
                >
                  <Card
                    interactive
                    className="h-full flex flex-col justify-between"
                    style={{ padding: 14 }}
                  >
                    <div
                      className="flex items-center justify-between"
                      style={{ marginBottom: 12 }}
                    >
                      <IconTile icon={Icon} size="sm" />
                      <ArrowRight
                        size={15}
                        strokeWidth={1.5}
                        aria-hidden="true"
                        className="text-slate-400 shrink-0 transition-transform duration-200 group-active:translate-x-0.5 [@media(hover:hover)]:group-hover:translate-x-0.5 [@media(hover:hover)]:group-hover:text-slate-700"
                      />
                    </div>
                    <div>
                      <h3
                        className="text-slate-900 font-semibold"
                        style={{
                          fontSize: 15,
                          lineHeight: 1.3,
                          margin: 0,
                          marginBottom: 4,
                        }}
                      >
                        {item.title}
                      </h3>
                      <p
                        className="text-slate-500 font-normal"
                        style={{ fontSize: 14, lineHeight: 1.4, margin: 0 }}
                      >
                        {item.mobileShortDescription}
                      </p>
                    </div>
                  </Card>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Desktop View (>=1024px pixel-identical) */}
      <div
        className="hidden lg:block px-mobile"
        style={{
          paddingTop: "clamp(64px, 10vh, 120px)",
          paddingBottom: "clamp(64px, 10vh, 120px)",
        }}
      >
      <div
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          marginBottom: "clamp(40px, 8vh, 64px)",
        }}
      >
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.6 }}
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            width: "100%",
          }}
        >
          <span className="section-tag" style={{ marginBottom: "16px" }}>
            Industries Served
          </span>
          <h2
            className="section-heading text-slate-900"
            style={{ marginBottom: "24px", width: "100%" }}
          >
=======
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
>>>>>>> 55b88f9cefbd3ed98e149e20217300e6b30bd0a3
            Providing Excellence Across Sectors
          </h2>
        </motion.div>
      </div>

<<<<<<< HEAD
      <div
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          paddingLeft: "24px",
          paddingRight: "24px",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "24px",
            width: "100%",
          }}
        >
          {INDUSTRIES.map((item, i) => {
            const isHighlighted = activeIndex === i;
            const Icon = INDUSTRY_ICONS[item.icon];
            return (
              <motion.div
                key={item.slug}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: shouldReduceMotion ? 0 : 0.5,
                  delay: shouldReduceMotion ? 0 : 0.1 * i,
                }}
                style={{ width: "100%", display: "flex" }}
              >
                <Link
                  href={`/solutions#${item.slug}`}
                  aria-label={`View ${item.title} solutions`}
                  onMouseEnter={() => setActiveIndex(i)}
                  onMouseLeave={() => setActiveIndex(null)}
                  onFocus={() => setActiveIndex(i)}
                  onBlur={() => setActiveIndex(null)}
                  className="group focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  style={{
                    width: "100%",
                    boxSizing: "border-box",
                    padding: "32px",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "flex-start",
                    textAlign: "left",
                    textDecoration: "none",
                    backgroundColor: "white",
                    borderRadius: "20px",
                    border: isHighlighted
                      ? `1px solid ${item.accentHex}`
                      : "1px solid #f1f5f9",
                    boxShadow: isHighlighted
                      ? `0 12px 24px -6px rgba(15, 23, 42, 0.08), 0 0 0 1px ${item.accentHex}33`
                      : "0 4px 6px -1px rgba(0, 0, 0, 0.05)",
                    transform:
                      isHighlighted && !shouldReduceMotion
                        ? "translateY(-2px)"
                        : "translateY(0)",
                    transition: shouldReduceMotion
                      ? "border-color 0.15s ease, box-shadow 0.15s ease"
                      : "transform 0.25s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.25s ease, box-shadow 0.25s ease",
                    cursor: "pointer",
                  }}
                >
                  <div
                    style={{
                      width: "100%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      marginBottom: "20px",
                    }}
                  >
                    <div
                      style={{
                        width: "48px",
                        height: "48px",
                        borderRadius: "12px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        backgroundColor: isHighlighted ? item.accentHex : "#f8fafc",
                        color: isHighlighted ? "white" : item.accentHex,
                        border: isHighlighted
                          ? "none"
                          : `1px solid ${item.accentHex}22`,
                        transition: "all 0.25s ease",
                        boxShadow: isHighlighted
                          ? `0 8px 16px -4px ${item.accentHex}66`
                          : "none",
                      }}
                    >
                      <Icon size={24} aria-hidden="true" />
                    </div>

                    <ArrowRight
                      size={18}
                      aria-hidden="true"
                      style={{
                        color: item.accentHex,
                        opacity: isHighlighted ? 1 : 0,
                        transform:
                          isHighlighted || shouldReduceMotion
                            ? "translateX(0)"
                            : "translateX(-6px)",
                        transition: shouldReduceMotion
                          ? "opacity 0.15s ease"
                          : "opacity 0.2s ease, transform 0.25s cubic-bezier(0.16, 1, 0.3, 1)",
                      }}
                    />
                  </div>

                  <h3
                    className="sub-heading"
                    style={{
                      fontSize: "20px",
                      marginBottom: "12px",
                      color: isHighlighted ? item.accentHex : "#0f172a",
                      transition: "color 0.25s ease",
                      fontWeight: 700,
                      lineHeight: 1.2,
                    }}
                  >
                    {item.title}
                  </h3>
                  <p
                    style={{
                      fontSize: "14px",
                      color: "#64748b",
                      lineHeight: 1.6,
                      margin: 0,
                    }}
                  >
                    {item.shortDescription}
                  </p>
                </Link>
=======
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
                
>>>>>>> 55b88f9cefbd3ed98e149e20217300e6b30bd0a3
              </motion.div>
            );
          })}
        </div>
      </div>
<<<<<<< HEAD
      </div>
=======
>>>>>>> 55b88f9cefbd3ed98e149e20217300e6b30bd0a3
    </section>
  );
}
