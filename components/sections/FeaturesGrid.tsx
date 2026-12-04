"use client";
<<<<<<< HEAD
import { useState, useEffect, useRef } from "react";
import { motion, useInView, animate, useReducedMotion } from "framer-motion";
import { ShieldCheck, Cpu, Zap, Earth, Headphones, Recycle } from "lucide-react";
import {
  Card,
  IconTile,
  MP_EASE,
  SectionHeader,
  Stat,
} from "@/components/ui/MobileSystem";

const MOBILE_ADVANTAGE_STATS = [
  { value: 100, prefix: "", suffix: "%", label: "Inspection rate" },
  { value: 200, prefix: "", suffix: "+", label: "Combined engineering years" },
  { value: 14, prefix: "<", suffix: " days", label: "Global freight" },
];

const MOBILE_FEATURE_SUMMARIES: Record<string, string> = {
  "Quality Assurance": "ISO 9001 batch traceability.",
  "Advanced Tech": "5-axis CNC & predictive foundries.",
  "Expert Engineering": "In-house metallurgical DFM review.",
  "Global Logistics": "Export-packed air & sea freight.",
  Sustainability: "Closed-loop scrap alloy recycling.",
  "24/7 Support": "Dedicated engineering desk.",
};

const advantageMetrics = [
  { value: 100, suffix: "%", label: "Inspection" },
  { value: 200, suffix: "+", label: "Yrs Expertise" },
  { value: 14, suffix: "d", label: "Global Ship" },
];

function AdvantageStat({
  value,
  suffix,
  label,
}: {
  value: number;
  suffix: string;
  label: string;
}) {
  const shouldReduceMotion = useReducedMotion();
  const [display, setDisplay] = useState(shouldReduceMotion ? value : 0);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });

  useEffect(() => {
    if (!inView) return;
    if (shouldReduceMotion) {
      setDisplay(value);
      return;
    }
    const controls = animate(0, value, {
      duration: 1.2,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setDisplay(Math.floor(v)),
    });
    return () => controls.stop();
  }, [inView, value, shouldReduceMotion]);

  return (
    <div
      ref={ref}
      className="bg-white rounded-2xl border border-slate-200 text-center"
      style={{ padding: "12px 8px" }}
    >
      <div className="text-xl font-black text-slate-900 leading-none">
        {display}
        {suffix}
      </div>
      <div className="text-[14px] font-semibold text-slate-600 mt-1">{label}</div>
    </div>
  );
}
=======
import React, { useState } from "react";
import { motion } from "framer-motion";
import { ShieldCheck, Cpu, Zap, Globe2, Headphones, Recycle } from "lucide-react";
>>>>>>> 55b88f9cefbd3ed98e149e20217300e6b30bd0a3

const features = [
  {
    icon: ShieldCheck,
    title: "Quality Assurance",
<<<<<<< HEAD
    description:
      "ISO certified processes and 100% inspection protocols for every single component.",
    color: "#3b82f6",
=======
    description: "ISO certified processes and 100% inspection protocols for every single component.",
    color: "#3b82f6", // blue
>>>>>>> 55b88f9cefbd3ed98e149e20217300e6b30bd0a3
  },
  {
    icon: Cpu,
    title: "Advanced Tech",
<<<<<<< HEAD
    description:
      "State-of-the-art CNC machining and AI-driven predictive maintenance in our foundry.",
    color: "#8b5cf6",
=======
    description: "State-of-the-art CNC machining and AI-driven predictive maintenance in our foundry.",
    color: "#8b5cf6", // violet
>>>>>>> 55b88f9cefbd3ed98e149e20217300e6b30bd0a3
  },
  {
    icon: Zap,
    title: "Expert Engineering",
<<<<<<< HEAD
    description:
      "In-house design team with over 200 years of combined metallurgical expertise.",
    color: "#e8720a",
  },
  {
    icon: Earth,
    title: "Global Logistics",
    description:
      "Strategic partnerships with global carriers ensuring sub-14 day international shipping.",
    color: "#10b981",
=======
    description: "In-house design team with over 200 years of combined metallurgical expertise.",
    color: "#e8720a", // accent orange
  },
  {
    icon: Globe2,
    title: "Global Logistics",
    description: "Strategic partnerships with global carriers ensuring sub-14 day international shipping.",
    color: "#10b981", // emerald
>>>>>>> 55b88f9cefbd3ed98e149e20217300e6b30bd0a3
  },
  {
    icon: Recycle,
    title: "Sustainability",
<<<<<<< HEAD
    description:
      "Commitment to 30% recycled material usage and carbon-neutral foundry initiatives.",
    color: "#14b8a6",
=======
    description: "Commitment to 30% recycled material usage and carbon-neutral foundry initiatives.",
    color: "#14b8a6", // teal
>>>>>>> 55b88f9cefbd3ed98e149e20217300e6b30bd0a3
  },
  {
    icon: Headphones,
    title: "24/7 Support",
<<<<<<< HEAD
    description:
      "Dedicated account managers providing technical assistance around the clock.",
    color: "#ec4899",
=======
    description: "Dedicated account managers providing technical assistance around the clock.",
    color: "#ec4899", // pink
>>>>>>> 55b88f9cefbd3ed98e149e20217300e6b30bd0a3
  },
];

export default function FeaturesGrid() {
<<<<<<< HEAD
  const [hovered, setHovered] = useState<number | null>(null);
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="bg-slate-50">
      {/* Mobile-only Compact 2-Col Advantage Grid + Hairline Stat Strip (<1024px) */}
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
          eyebrow="Why Partner With Us"
          title="The Metalplanz Advantage"
          lead="Engineering excellence and reliability tailored to your enterprise."
        />

        {/* Hairline-Divided Metric Strip */}
        <div
          className="grid grid-cols-3 border border-slate-200 bg-white divide-x divide-slate-200"
          style={{ borderRadius: 16, marginBottom: 20 }}
        >
          {MOBILE_ADVANTAGE_STATS.map((m) => (
            <Stat
              key={`mob-stat-${m.label}`}
              value={m.value}
              prefix={m.prefix}
              suffix={m.suffix}
              label={m.label}
            />
          ))}
        </div>

        <div className="grid grid-cols-2 auto-rows-fr" style={{ gap: 12 }}>
          {features.map((feature, idx) => (
            <motion.div
              key={`mob-${feature.title}`}
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{
                duration: shouldReduceMotion ? 0.18 : 0.28,
                delay: shouldReduceMotion ? 0 : Math.min(idx * 0.04, 0.2),
                ease: MP_EASE,
              }}
              className="h-full"
            >
              <Card
                className="h-full flex flex-col justify-between"
                style={{ padding: 14 }}
              >
                <div style={{ marginBottom: 12 }}>
                  <IconTile icon={feature.icon} />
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
                    {feature.title}
                  </h3>
                  <p
                    className="text-slate-500 font-normal"
                    style={{ fontSize: 14, lineHeight: 1.4, margin: 0 }}
                  >
                    {MOBILE_FEATURE_SUMMARIES[feature.title] || feature.description}
                  </p>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Desktop View (>=1024px pixel-identical) */}
      <div
        className="hidden lg:block"
        style={{ paddingTop: "120px", paddingBottom: "120px" }}
      >
      <div
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          paddingLeft: "24px",
          paddingRight: "24px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          marginBottom: "64px",
        }}
      >
=======
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section className="bg-slate-50" style={{ paddingTop: '120px', paddingBottom: '120px' }}>
      
      {/* Explicitly Centered Header Container with Inline Styles */}
      <div style={{ maxWidth: '1280px', margin: '0 auto', paddingLeft: '24px', paddingRight: '24px', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', marginBottom: '64px' }}>
>>>>>>> 55b88f9cefbd3ed98e149e20217300e6b30bd0a3
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
<<<<<<< HEAD
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            width: "100%",
          }}
        >
          <span className="section-tag" style={{ marginBottom: "16px" }}>
            Why Partner With Us
          </span>
          <h2
            className="section-heading text-slate-900"
            style={{ marginBottom: "24px", width: "100%" }}
          >
            The Metalplanz Advantage
          </h2>
          <p
            className="body-text"
            style={{
              maxWidth: "672px",
              margin: "0 auto",
              textAlign: "center",
              width: "100%",
            }}
          >
            We deliver more than just components; we provide the engineering excellence
            and reliability your enterprise demands.
=======
          style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%' }}
        >
          <span className="section-tag" style={{ marginBottom: '16px' }}>Why Partner With Us</span>
          <h2 className="section-heading text-slate-900" style={{ marginBottom: '24px', width: '100%' }}>
            The Metalplanz Advantage
          </h2>
          {/* Explicitly Center the Paragraph Block itself */}
          <p className="body-text" style={{ maxWidth: '672px', margin: '0 auto', textAlign: 'center', width: '100%' }}>
            We deliver more than just components; we provide the engineering excellence and reliability your enterprise demands.
>>>>>>> 55b88f9cefbd3ed98e149e20217300e6b30bd0a3
          </p>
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
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: "32px",
            width: "100%",
          }}
        >
          {features.map((feature, i) => {
            const isHovered = hovered === i;
=======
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
            
>>>>>>> 55b88f9cefbd3ed98e149e20217300e6b30bd0a3
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
<<<<<<< HEAD
                transition={{ duration: 0.5, delay: 0.1 * i }}
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
                style={{
                  padding: "40px",
                  width: "100%",
                  boxSizing: "border-box",
                  backgroundColor: "white",
                  borderRadius: "12px",
                  border: isHovered ? `1px solid ${feature.color}` : "1px solid #e2e8f0",
                  boxShadow: isHovered
                    ? `0 20px 25px -5px rgba(0,0,0,0.1), 0 0 0 1px ${feature.color}33`
                    : "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
                  transform: isHovered ? "translateY(-8px)" : "translateY(0)",
                  transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                  cursor: "default",
                }}
              >
                <div
                  style={{
                    width: "56px",
                    height: "56px",
                    marginBottom: "32px",
                    borderRadius: "16px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    backgroundColor: isHovered ? feature.color : "#f1f5f9",
                    color: isHovered ? "white" : feature.color,
                    border: isHovered ? "none" : `2px solid ${feature.color}33`,
                    transition: "all 0.4s ease",
=======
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
>>>>>>> 55b88f9cefbd3ed98e149e20217300e6b30bd0a3
                  }}
                >
                  <feature.icon size={28} />
                </div>
<<<<<<< HEAD
                <h3
                  className="sub-heading"
                  style={{
                    fontSize: "20px",
                    marginBottom: "16px",
                    color: isHovered ? feature.color : "#0f172a",
                    transition: "color 0.3s ease",
=======
                <h3 
                  className="sub-heading" 
                  style={{ 
                    fontSize: '20px', 
                    marginBottom: '16px',
                    color: isHovered ? feature.color : '#0f172a',
                    transition: 'color 0.3s ease'
>>>>>>> 55b88f9cefbd3ed98e149e20217300e6b30bd0a3
                  }}
                >
                  {feature.title}
                </h3>
<<<<<<< HEAD
                <p className="text-slate-500 leading-relaxed" style={{ fontSize: "16px" }}>
=======
                <p className="text-slate-500 leading-relaxed" style={{ fontSize: '16px' }}>
>>>>>>> 55b88f9cefbd3ed98e149e20217300e6b30bd0a3
                  {feature.description}
                </p>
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
