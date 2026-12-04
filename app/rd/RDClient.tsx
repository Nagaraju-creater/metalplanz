"use client";
<<<<<<< HEAD
import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Sparkles,
  CheckCircle2,
  Settings,
  Cpu,
  Zap,
  MousePointer2,
} from "lucide-react";
import FinalCTA from "@/components/sections/FinalCTA";

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

=======
import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Settings, Zap, Cpu, MousePointer2, Sparkles, CheckCircle2 } from "lucide-react";
import FinalCTA from "@/components/sections/FinalCTA";

>>>>>>> 55b88f9cefbd3ed98e149e20217300e6b30bd0a3
const simulations = [
  {
    id: "stress",
    title: "Stress Analysis (FEA)",
    image: "/rd/stress_analysis.png",
    desc: "Predicting mechanical stress distribution under operational loads to ensure safety margins and structural integrity.",
<<<<<<< HEAD
    points: [
      "Von Mises Stress Distribution",
      "Factor of Safety Analysis",
      "Load Optimization",
    ],
=======
    points: ["Von Mises Stress Distribution", "Factor of Safety Analysis", "Load Optimization"]
>>>>>>> 55b88f9cefbd3ed98e149e20217300e6b30bd0a3
  },
  {
    id: "porosity",
    title: "Gas Porosity Analysis",
    image: "/rd/porosity_analysis.png",
    desc: "Simulating gas entrapment during high-pressure die casting to minimize internal defects and air pockets.",
<<<<<<< HEAD
    points: [
      "Entrapped Air Prediction",
      "Venting Optimization",
      "Filling Pattern Analysis",
    ],
=======
    points: ["Entrapped Air Prediction", "Venting Optimization", "Filling Pattern Analysis"]
>>>>>>> 55b88f9cefbd3ed98e149e20217300e6b30bd0a3
  },
  {
    id: "shrinkage",
    title: "Shrinkage & Solidification",
    image: "/rd/shrinkage_analysis.png",
    desc: "Tracking the metal solidification process to prevent dimensional shrinkage and thermal hot spots.",
<<<<<<< HEAD
    points: [
      "Cooling Rate Control",
      "Hot Spot Identification",
      "Riser Design Validation",
    ],
=======
    points: ["Cooling Rate Control", "Hot Spot Identification", "Riser Design Validation"]
>>>>>>> 55b88f9cefbd3ed98e149e20217300e6b30bd0a3
  },
  {
    id: "deformation",
    title: "Deformation Analysis",
    image: "/rd/deformation_analysis.png",
    desc: "Analyzing post-casting thermal displacement to ensure precise tolerance adherence in complex geometries.",
<<<<<<< HEAD
    points: [
      "Thermal Warp Prediction",
      "Tolerance Stack-up",
      "Fixture Compensation",
    ],
  },
];

const coreServices = [
  {
    icon: Settings,
    title: "In-house Tool Design",
    desc: "Developing custom, high-precision molds and fixtures tailored to specific component requirements.",
  },
  {
    icon: Cpu,
    title: "NX 3D Modeling",
    desc: "Advanced component design and surfacing using Siemens NX for seamless engineering-to-market flow.",
  },
  {
    icon: Zap,
    title: "Rapid Prototypability",
    desc: "Validating designs without die manufacturing cost using high-fidelity rapid prototyping solutions.",
  },
  {
    icon: MousePointer2,
    title: "Detailed Drafting",
    desc: "Precision 2D engineering drawings with full GD&T compliance for standardized production.",
  },
];

export default function RDClient() {
  const [selected, setSelected] = useState(0);
  const shouldReduceMotion = useReducedMotion();
  const current = simulations[selected];

  // Prefetch secondary simulation images into the browser cache so switching never flashes
  useEffect(() => {
    const links: HTMLLinkElement[] = [];
    simulations.slice(1).forEach((sim) => {
      const link = document.createElement("link");
      link.rel = "prefetch";
      link.as = "image";
      link.href = sim.image;
      document.head.appendChild(link);
      links.push(link);
    });
    return () => {
      links.forEach((link) => link.remove());
    };
  }, []);

  return (
    <main style={{ minHeight: "100vh", backgroundColor: "#ffffff" }}>
      {/* Hero */}
      <section
        style={{
          position: "relative",
          padding: "120px 24px 160px",
          backgroundColor: "#0f172a",
          overflow: "hidden",
        }}
      >
        <div style={{ position: "absolute", inset: 0, zIndex: 1 }}>
          <Image
            src="/hero/industrial-2.png"
            alt="Mechanical R&D"
            fill
            priority
            sizes="100vw"
            style={{ objectFit: "cover", opacity: 0.3 }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: "linear-gradient(to right, #0f172a 40%, transparent 100%)",
            }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(to bottom, #0f172a 0%, transparent 20%, transparent 80%, #0f172a 100%)",
            }}
          />
        </div>

        <div style={{ maxWidth: 1280, margin: "0 auto", position: "relative", zIndex: 10 }}>
          <div style={{ maxWidth: 800 }}>
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.6 }}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                padding: "8px 24px",
                backgroundColor: "rgba(232, 114, 10, 0.15)",
                border: "1px solid rgba(232, 114, 10, 0.4)",
                borderRadius: 100,
                fontSize: 11,
                fontWeight: 700,
                color: "#e8720a",
                textTransform: "uppercase",
                letterSpacing: "0.2em",
                marginBottom: 32,
=======
    points: ["Thermal Warp Prediction", "Tolerance Stack-up", "Fixture Compensation"]
  }
];

const services = [
  {
    icon: <Settings size={28} />,
    title: "In-house Tool Design",
    desc: "Developing custom, high-precision molds and fixtures tailored to specific component requirements."
  },
  {
    icon: <Cpu size={28} />,
    title: "NX 3D Modeling",
    desc: "Advanced component design and surfacing using Siemens NX for seamless engineering-to-market flow."
  },
  {
    icon: <Zap size={28} />,
    title: "Rapid Prototypability",
    desc: "Validating designs without die manufacturing cost using high-fidelity rapid prototyping solutions."
  },
  {
    icon: <MousePointer2 size={28} />,
    title: "Detailed Drafting",
    desc: "Precision 2D engineering drawings with full GD&T compliance for standardized production."
  }
];

export default function RDClient() {
  const [activeSim, setActiveSim] = useState(simulations[0]);

  return (
    <main style={{ minHeight: '100vh', backgroundColor: '#ffffff' }}>
      
      {/* Cinematic Hero */}
      <section style={{ position: 'relative', padding: '120px 24px 160px', backgroundColor: '#0f172a', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, zIndex: 1 }}>
          <Image 
            src="/hero/industrial-2.png" 
            alt="Mechanical R&D" 
            fill 
            style={{ objectFit: 'cover', opacity: 0.3 }}
            priority
          />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, #0f172a 40%, transparent 100%)' }} />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, #0f172a 0%, transparent 20%, transparent 80%, #0f172a 100%)' }} />
        </div>

        <div style={{ maxWidth: '1280px', margin: '0 auto', position: 'relative', zIndex: 10 }}>
          <div style={{ maxWidth: '800px' }}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              style={{ 
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '8px 24px',
                backgroundColor: 'rgba(232, 114, 10, 0.15)',
                border: '1px solid rgba(232, 114, 10, 0.4)',
                borderRadius: '100px',
                fontSize: '11px',
                fontWeight: 700,
                color: '#e8720a',
                textTransform: 'uppercase',
                letterSpacing: '0.2em',
                marginBottom: '32px'
>>>>>>> 55b88f9cefbd3ed98e149e20217300e6b30bd0a3
              }}
            >
              <Sparkles size={14} />
              Engineering Excellence
            </motion.div>
<<<<<<< HEAD

            <motion.h1
              initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.6, delay: shouldReduceMotion ? 0 : 0.2 }}
              style={{
                fontSize: "clamp(44px, 8vw, 72px)",
                lineHeight: 1,
                fontWeight: 900,
                color: "#ffffff",
                marginBottom: 40,
                letterSpacing: "-0.03em",
              }}
            >
              Engineering <br />
              <span
                style={{
                  background: "linear-gradient(135deg, #e8720a 0%, #ff8c2a 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Innovation &amp; R&amp;D
              </span>
            </motion.h1>

            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.6, delay: shouldReduceMotion ? 0 : 0.4 }}
              style={{
                fontSize: 22,
                lineHeight: 1.6,
                color: "rgba(255, 255, 255, 0.7)",
                maxWidth: 640,
              }}
            >
              Transforming complex mechanical challenges into precision-engineered reality
              through advanced simulation and state-of-the-art product development.
=======
            
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              style={{ 
                fontSize: 'clamp(44px, 8vw, 72px)',
                lineHeight: 1,
                fontWeight: 900,
                color: '#ffffff',
                marginBottom: '40px',
                letterSpacing: '-0.03em'
              }}
            >
              Engineering <br /> 
              <span style={{ 
                background: 'linear-gradient(135deg, #e8720a 0%, #ff8c2a 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text'
              }}>Innovation & R&D</span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              style={{ 
                fontSize: '22px',
                lineHeight: 1.6,
                color: 'rgba(255, 255, 255, 0.7)',
                maxWidth: '640px'
              }}
            >
              Transforming complex mechanical challenges into precision-engineered reality through advanced simulation and state-of-the-art product development.
>>>>>>> 55b88f9cefbd3ed98e149e20217300e6b30bd0a3
            </motion.p>
          </div>
        </div>
      </section>

<<<<<<< HEAD
      {/* Interactive Precision Simulation */}
      <section
        style={{ padding: "140px 24px", backgroundColor: "#ffffff", position: "relative" }}
      >
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 80 }}>
            <span className="section-tag mb-4">Precision Simulation</span>
            <h2 className="section-heading text-slate-900">
              Virtual Verification &amp; Analysis
            </h2>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
              gap: 80,
              alignItems: "center",
            }}
          >
            {/* Tabs */}
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {simulations.map((sim, idx) => {
                const isActive = idx === selected;
                const previewDesc = `${sim.desc.split(" ").slice(0, 8).join(" ")}...`;
                return (
                  <motion.button
                    key={sim.id}
                    type="button"
                    onClick={() => setSelected(idx)}
                    whileHover={shouldReduceMotion ? undefined : { y: -4 }}
                    transition={
                      shouldReduceMotion
                        ? { duration: 0 }
                        : { duration: 0.25, ease: EASE_OUT_EXPO }
                    }
                    className="group"
                    style={{
                      textAlign: "left",
                      padding: "24px 32px",
                      borderRadius: 20,
                      border: "1px solid",
                      borderColor: isActive ? "rgba(232, 114, 10, 0.2)" : "#f1f5f9",
                      backgroundColor: isActive ? "rgba(232, 114, 10, 0.03)" : "#ffffff",
                      transition:
                        "border-color 0.3s cubic-bezier(0.4, 0, 0.2, 1), background-color 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                      position: "relative",
                      overflow: "hidden",
                      cursor: "pointer",
                    }}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="active-bg"
                        transition={
                          shouldReduceMotion
                            ? { duration: 0 }
                            : { type: "spring", stiffness: 380, damping: 32 }
                        }
                        style={{
                          position: "absolute",
                          left: 0,
                          top: 0,
                          width: 4,
                          height: "100%",
                          backgroundColor: "#e8720a",
                        }}
                      />
                    )}
                    <h3
                      style={{
                        fontSize: 18,
                        fontWeight: 800,
                        color: isActive ? "#e8720a" : "#0f172a",
                        marginBottom: 8,
                      }}
                    >
                      {sim.title}
                    </h3>
                    <p
                      style={{
                        fontSize: 14,
                        color: "#64748b",
                        opacity: isActive ? 1 : 0.6,
                        lineHeight: 1.5,
                      }}
                    >
                      {previewDesc}
                    </p>
                  </motion.button>
                );
              })}
            </div>

            {/* Active Simulation Detail */}
            <div style={{ position: "relative" }}>
              {/* Hidden eager preloader using identical next/image dimensions so all simulation images stay decoded */}
              <div
                aria-hidden="true"
                style={{
                  position: "absolute",
                  top: 40,
                  left: 40,
                  right: 40,
                  aspectRatio: "16/10",
                  opacity: 0,
                  pointerEvents: "none",
                  zIndex: -1,
                }}
              >
                {simulations.map((sim, idx) => (
                  <Image
                    key={`preload-${sim.id}`}
                    src={sim.image}
                    alt=""
                    fill
                    priority={idx === 0}
                    loading={idx === 0 ? undefined : "eager"}
                    sizes="(max-width: 768px) 100vw, 600px"
                    style={{ objectFit: "cover" }}
                  />
                ))}
              </div>

              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={current.id}
                  initial={
                    shouldReduceMotion ? { opacity: 0 } : { opacity: 0, x: 20, scale: 0.95 }
                  }
                  animate={
                    shouldReduceMotion ? { opacity: 1 } : { opacity: 1, x: 0, scale: 1 }
                  }
                  exit={
                    shouldReduceMotion ? { opacity: 0 } : { opacity: 0, x: -20, scale: 0.95 }
                  }
                  transition={
                    shouldReduceMotion
                      ? { duration: 0.01 }
                      : { duration: 0.5, ease: EASE_OUT_EXPO }
                  }
                  style={{
                    backgroundColor: "#ffffff",
                    borderRadius: 40,
                    padding: 40,
                    boxShadow: "0 40px 100px -20px rgba(15, 23, 42, 0.1)",
                    border: "1px solid #f1f5f9",
                  }}
                >
                  <div
                    style={{
                      position: "relative",
                      width: "100%",
                      aspectRatio: "16/10",
                      borderRadius: 24,
                      overflow: "hidden",
                      marginBottom: 32,
                      boxShadow: "0 20px 40px -10px rgba(0,0,0,0.1)",
                    }}
                  >
                    <motion.div
                      key={`img-${current.id}`}
                      initial={
                        shouldReduceMotion
                          ? { opacity: 0 }
                          : {
                              opacity: 0,
                              scale: 1.08,
                              clipPath: "inset(0% 0% 100% 0% round 24px)",
                            }
                      }
                      animate={
                        shouldReduceMotion
                          ? { opacity: 1 }
                          : {
                              opacity: 1,
                              scale: 1,
                              clipPath: "inset(0% 0% 0% 0% round 24px)",
                            }
                      }
                      transition={
                        shouldReduceMotion
                          ? { duration: 0.01 }
                          : { duration: 0.7, ease: EASE_OUT_EXPO }
                      }
                      style={{ position: "absolute", inset: 0 }}
                    >
                      <Image
                        key={current.image}
                        src={current.image}
                        alt={current.title}
                        fill
                        priority={selected === 0}
                        loading="eager"
                        sizes="(max-width: 768px) 100vw, 600px"
                        style={{ objectFit: "cover" }}
                      />
                    </motion.div>
                  </div>

                  <motion.h3
                    key={`title-${current.id}`}
                    initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={
                      shouldReduceMotion
                        ? { duration: 0.01 }
                        : { duration: 0.45, delay: 0.08, ease: EASE_OUT_EXPO }
                    }
                    style={{
                      fontSize: 28,
                      fontWeight: 900,
                      color: "#0f172a",
                      marginBottom: 16,
                    }}
                  >
                    {current.title}
                  </motion.h3>

                  <motion.p
                    key={`desc-${current.id}`}
                    initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={
                      shouldReduceMotion
                        ? { duration: 0.01 }
                        : { duration: 0.45, delay: 0.16, ease: EASE_OUT_EXPO }
                    }
                    style={{
                      fontSize: 16,
                      color: "#64748b",
                      lineHeight: 1.6,
                      marginBottom: 32,
                    }}
                  >
                    {current.desc}
                  </motion.p>

                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
                      gap: 16,
                    }}
                  >
                    {current.points.map((pt, idx) => (
                      <motion.div
                        key={pt}
                        initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={
                          shouldReduceMotion
                            ? { duration: 0.01 }
                            : {
                                duration: 0.35,
                                delay: 0.24 + idx * 0.07,
                                ease: EASE_OUT_EXPO,
                              }
                        }
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 8,
                          color: "#0f172a",
                          fontSize: 14,
                          fontWeight: 700,
                        }}
                      >
                        <CheckCircle2
                          size={16}
                          style={{ color: "#10b981", flexShrink: 0 }}
                        />
                        {pt}
                      </motion.div>
=======
      {/* Interactive Simulation Section */}
      <section style={{ padding: '140px 24px', backgroundColor: '#ffffff', position: 'relative' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          
          <div style={{ textAlign: 'center', marginBottom: '80px' }}>
            <span className="section-tag mb-4">Precision Simulation</span>
            <h2 className="section-heading text-slate-900">Virtual Verification & Analysis</h2>
          </div>

          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', 
            gap: '80px',
            alignItems: 'center'
          }}>
            {/* Simulation Menu */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {simulations.map((sim, i) => (
                <button
                  key={sim.id}
                  onClick={() => setActiveSim(sim)}
                  style={{
                    textAlign: 'left',
                    padding: '24px 32px',
                    borderRadius: '20px',
                    border: '1px solid',
                    borderColor: activeSim.id === sim.id ? 'rgba(232, 114, 10, 0.2)' : '#f1f5f9',
                    backgroundColor: activeSim.id === sim.id ? 'rgba(232, 114, 10, 0.03)' : '#ffffff',
                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                    position: 'relative',
                    overflow: 'hidden',
                    cursor: 'pointer'
                  }}
                  className="group"
                >
                  {activeSim.id === sim.id && (
                    <motion.div 
                      layoutId="active-bg" 
                      style={{ position: 'absolute', left: 0, top: 0, width: '4px', height: '100%', backgroundColor: '#e8720a' }}
                    />
                  )}
                  <h3 style={{ 
                    fontSize: '18px', 
                    fontWeight: 800, 
                    color: activeSim.id === sim.id ? '#e8720a' : '#0f172a',
                    marginBottom: '8px'
                  }}>
                    {sim.title}
                  </h3>
                  <p style={{ fontSize: '14px', color: '#64748b', opacity: activeSim.id === sim.id ? 1 : 0.6, lineHeight: 1.5 }}>
                    {sim.desc.split(' ').slice(0, 8).join(' ')}...
                  </p>
                </button>
              ))}
            </div>

            {/* Display Area */}
            <div style={{ position: 'relative' }}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSim.id}
                  initial={{ opacity: 0, x: 20, scale: 0.95 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: -20, scale: 0.95 }}
                  transition={{ duration: 0.5 }}
                  style={{
                    backgroundColor: '#ffffff',
                    borderRadius: '40px',
                    padding: '40px',
                    boxShadow: '0 40px 100px -20px rgba(15, 23, 42, 0.1)',
                    border: '1px solid #f1f5f9'
                  }}
                >
                  <div style={{ 
                    position: 'relative', 
                    width: '100%', 
                    aspectRatio: '16/10', 
                    borderRadius: '24px', 
                    overflow: 'hidden',
                    marginBottom: '32px',
                    boxShadow: '0 20px 40px -10px rgba(0,0,0,0.1)'
                  }}>
                    <Image 
                      src={activeSim.image} 
                      alt={activeSim.title} 
                      fill 
                      style={{ objectFit: 'cover' }}
                    />
                  </div>
                  
                  <h3 style={{ fontSize: '28px', fontWeight: 900, color: '#0f172a', marginBottom: '16px' }}>{activeSim.title}</h3>
                  <p style={{ fontSize: '16px', color: '#64748b', lineHeight: 1.6, marginBottom: '32px' }}>{activeSim.desc}</p>
                  
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '16px' }}>
                    {activeSim.points.map((point, idx) => (
                      <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#0f172a', fontSize: '14px', fontWeight: 700 }}>
                        <CheckCircle2 size={16} style={{ color: '#10b981' }} />
                        {point}
                      </div>
>>>>>>> 55b88f9cefbd3ed98e149e20217300e6b30bd0a3
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

<<<<<<< HEAD
      {/* Core Services */}
      <section
        style={{
          padding: "140px 24px",
          backgroundColor: "#f8fafc",
          borderTop: "1px solid #e2e8f0",
        }}
      >
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 80 }}>
=======
      {/* Engineering Services Section */}
      <section style={{ padding: '140px 24px', backgroundColor: '#f8fafc', borderTop: '1px solid #e2e8f0' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '80px' }}>
>>>>>>> 55b88f9cefbd3ed98e149e20217300e6b30bd0a3
            <span className="section-tag mb-4">Core Services</span>
            <h2 className="section-heading text-slate-900">The Metalplanz Advantage</h2>
          </div>

<<<<<<< HEAD
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: 32,
            }}
          >
            {coreServices.map((s) => (
              <motion.div
                key={s.title}
                whileHover={shouldReduceMotion ? undefined : { y: -12 }}
                transition={{ duration: shouldReduceMotion ? 0 : 0.3 }}
                style={{
                  backgroundColor: "#ffffff",
                  borderRadius: 32,
                  padding: 48,
                  border: "1px solid #e2e8f0",
                  boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.05)",
                  display: "flex",
                  flexDirection: "column",
                  gap: 24,
                }}
              >
                <div
                  style={{
                    width: 64,
                    height: 64,
                    borderRadius: 20,
                    backgroundColor: "rgba(232, 114, 10, 0.08)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#e8720a",
                  }}
                >
                  <s.icon size={28} />
                </div>
                <h3 style={{ fontSize: 22, fontWeight: 800, color: "#0f172a" }}>
                  {s.title}
                </h3>
                <p style={{ fontSize: 15, color: "#64748b", lineHeight: 1.7 }}>{s.desc}</p>
=======
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', 
            gap: '32px'
          }}>
            {services.map((service, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -12 }}
                transition={{ duration: 0.3 }}
                style={{ 
                  backgroundColor: '#ffffff',
                  borderRadius: '32px',
                  padding: '48px',
                  border: '1px solid #e2e8f0',
                  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '24px'
                }}
              >
                <div style={{ 
                  width: '64px', 
                  height: '64px', 
                  borderRadius: '20px', 
                  backgroundColor: 'rgba(232, 114, 10, 0.08)', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center', 
                  color: '#e8720a'
                }}>
                  {service.icon}
                </div>
                <h3 style={{ fontSize: '22px', fontWeight: 800, color: '#0f172a' }}>{service.title}</h3>
                <p style={{ fontSize: '15px', color: '#64748b', lineHeight: 1.7 }}>{service.desc}</p>
>>>>>>> 55b88f9cefbd3ed98e149e20217300e6b30bd0a3
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <FinalCTA />
    </main>
  );
}
