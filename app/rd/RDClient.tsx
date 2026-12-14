"use client";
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
import { Button, Chip, IconTile, MP_EASE } from "@/components/ui/MobileSystem";

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

const simulations = [
  {
    id: "stress",
    shortLabel: "Stress (FEA)",
    title: "Stress Analysis (FEA)",
    image: "/rd/stress_analysis.png",
    desc: "Predicting mechanical stress distribution under operational loads to ensure safety margins and structural integrity.",
    points: [
      "Von Mises Stress Distribution",
      "Factor of Safety Analysis",
      "Load Optimization",
    ],
  },
  {
    id: "porosity",
    shortLabel: "Gas Porosity",
    title: "Gas Porosity Analysis",
    image: "/rd/porosity_analysis.png",
    desc: "Simulating gas entrapment during high-pressure die casting to minimize internal defects and air pockets.",
    points: [
      "Entrapped Air Prediction",
      "Venting Optimization",
      "Filling Pattern Analysis",
    ],
  },
  {
    id: "shrinkage",
    shortLabel: "Solidification",
    title: "Shrinkage & Solidification",
    image: "/rd/shrinkage_analysis.png",
    desc: "Tracking the metal solidification process to prevent dimensional shrinkage and thermal hot spots.",
    points: [
      "Cooling Rate Control",
      "Hot Spot Identification",
      "Riser Design Validation",
    ],
  },
  {
    id: "deformation",
    shortLabel: "Deformation",
    title: "Deformation Analysis",
    image: "/rd/deformation_analysis.png",
    desc: "Analyzing post-casting thermal displacement to ensure precise tolerance adherence in complex geometries.",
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
    <div className="rd-shell">
      {/* Hero */}
      <section className="rd-hero-section">
        <div style={{ position: "absolute", inset: 0, zIndex: 1 }}>
          <Image
            src="/hero/industrial-2.png"
            alt="Mechanical R&D"
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-35 md:opacity-30"
          />
          <div
            aria-hidden="true"
            className="md:hidden absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(10, 14, 26, 0.74) 0%, rgba(10, 14, 26, 0.84) 55%, rgba(10, 14, 26, 0.96) 100%)",
            }}
          />
          <div
            aria-hidden="true"
            className="hidden md:block absolute inset-0"
            style={{
              background: "linear-gradient(to right, #0f172a 40%, transparent 100%)",
            }}
          />
          <div
            aria-hidden="true"
            className="hidden md:block absolute inset-0"
            style={{
              background:
                "linear-gradient(to bottom, #0f172a 0%, transparent 20%, transparent 80%, #0f172a 100%)",
            }}
          />
        </div>

        <div style={{ maxWidth: 1280, margin: "0 auto", position: "relative", zIndex: 10 }}>
          <div style={{ maxWidth: 800 }}>
            <p className="md:hidden rd-hero-eyebrow">Engineering excellence</p>

            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.6 }}
              className="hidden md:inline-flex"
              style={{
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
              }}
            >
              <Sparkles size={14} />
              Engineering Excellence
            </motion.div>

            <motion.h1
              initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.6,
                delay: shouldReduceMotion ? 0 : 0.2,
              }}
              className="rd-hero-h1 max-md:!opacity-100 max-md:!transform-none"
            >
              Engineering <br />
              <span className="rd-hero-accent">
                Innovation &amp; R&amp;D
              </span>
            </motion.h1>

            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.6,
                delay: shouldReduceMotion ? 0 : 0.4,
              }}
              className="rd-hero-p max-md:!opacity-100 max-md:!transform-none"
            >
              Transforming complex mechanical challenges into precision-engineered reality
              through advanced simulation and state-of-the-art product development.
            </motion.p>

            <div className="md:hidden">
              <div className="rd-mob-ctas">
                <Button variant="primary" href="/contact" fullWidth>
                  Request R&amp;D Consultation
                </Button>
                <Button
                  variant="ghost"
                  tone="dark"
                  href="#simulations"
                  fullWidth
                  showArrow={false}
                  className="border border-white/15"
                >
                  Explore Simulations
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Precision Simulation */}
      <section id="simulations" className="rd-sim-section">
        <div style={{ maxWidth: 1280, margin: "0 auto", position: "relative" }}>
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
            {simulations.map((sim) => (
              <Image
                key={`preload-${sim.id}`}
                src={sim.image}
                alt=""
                fill
                loading="lazy"
                sizes="(max-width: 768px) 100vw, 600px"
                style={{ objectFit: "cover" }}
              />
            ))}
          </div>

          {/* Mobile (<768px) Horizontal Simulation Tabs + Single Technical Showcase Card */}
          <div className="md:hidden">
            <p className="rd-mob-eyebrow">Precision simulation</p>
            <h2 className="rd-mob-h2">
              Virtual Verification{" "}
              <span className="text-slate-500">&amp; Analysis</span>
            </h2>

            <div
              role="tablist"
              aria-label="Simulation capabilities"
              className="rd-mob-tablist no-scrollbar"
            >
              {simulations.map((sim, idx) => (
                <Chip
                  key={`mob-tab-${sim.id}`}
                  role="tab"
                  ariaSelected={idx === selected}
                  active={idx === selected}
                  layoutId="mob-rd-sim-tab"
                  onClick={() => setSelected(idx)}
                >
                  {sim.shortLabel}
                </Chip>
              ))}
            </div>

            <div className="rd-mob-sim-card">
              <div
                className="relative w-full bg-[#0a0e1a] border-b border-slate-200 overflow-hidden"
                style={{ aspectRatio: "16/10" }}
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={`mob-img-${current.id}`}
                    initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 1.02 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{
                      duration: shouldReduceMotion ? 0.01 : 0.25,
                      ease: MP_EASE,
                    }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={current.image}
                      alt={current.title}
                      fill
                      loading="lazy"
                      sizes="(max-width: 767px) 100vw, 600px"
                      style={{ objectFit: "cover" }}
                    />
                  </motion.div>
                </AnimatePresence>

                <span
                  className="absolute top-3 left-3 z-10 font-mono text-[12px] font-medium text-slate-200 bg-[#0a0e1a]/80 backdrop-blur-md border border-white/15"
                  style={{ borderRadius: 999, padding: "4px 10px" }}
                >
                  {String(selected + 1).padStart(2, "0")} / 0{simulations.length}
                </span>
              </div>

              <div className="rd-mob-sim-body">
                <h3
                  className="text-slate-900 font-bold"
                  style={{
                    fontSize: 20,
                    lineHeight: 1.25,
                    letterSpacing: "-0.02em",
                    marginBottom: 8,
                  }}
                >
                  {current.title}
                </h3>
                <p
                  className="text-slate-600"
                  style={{ fontSize: 15, lineHeight: 1.55, marginBottom: 16 }}
                >
                  {current.desc}
                </p>

                <div
                  className="bg-slate-50 border border-slate-200/80 flex flex-col"
                  style={{ borderRadius: 12, padding: "12px 14px", gap: 8 }}
                >
                  {current.points.map((pt) => (
                    <div
                      key={`mob-pt-${current.id}-${pt}`}
                      className="flex items-center gap-2.5 text-slate-800 font-medium"
                      style={{ fontSize: 14.5, lineHeight: 1.4 }}
                    >
                      <CheckCircle2
                        size={16}
                        strokeWidth={2}
                        className="text-slate-600 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{pt}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Desktop (>=768px pixel-identical) */}
          <div className="hidden md:block">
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
                          loading="lazy"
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
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Services */}
      <section className="rd-services-section">
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          {/* Mobile (<768px) Grouped Advantage Rows */}
          <div className="md:hidden">
            <p className="rd-mob-eyebrow">Core services</p>
            <h2 className="rd-mob-h2" style={{ marginBottom: 20 }}>
              The Metalplanz{" "}
              <span className="text-slate-500">Advantage</span>
            </h2>

            <div className="rd-mob-adv-card">
              {coreServices.map((s, idx) => (
                <div
                  key={`mob-${s.title}`}
                  className="rd-mob-adv-row"
                  style={{
                    borderBottom:
                      idx < coreServices.length - 1 ? "1px solid #e2e8f0" : undefined,
                  }}
                >
                  <IconTile icon={s.icon} size="md" mobileTone="neutral" />
                  <div style={{ minWidth: 0, flex: 1 }}>
                    <div
                      className="flex items-center justify-between gap-2"
                      style={{ marginBottom: 4 }}
                    >
                      <h3
                        className="text-slate-900 font-semibold"
                        style={{
                          fontSize: 16,
                          lineHeight: 1.25,
                          letterSpacing: "-0.015em",
                          margin: 0,
                        }}
                      >
                        {s.title}
                      </h3>
                      <span className="font-mono text-[12px] font-medium text-slate-500 shrink-0">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <p
                      className="text-slate-600"
                      style={{ fontSize: 15, lineHeight: 1.45, margin: 0 }}
                    >
                      {s.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Desktop (>=768px pixel-identical) */}
          <div className="hidden md:block">
            <div style={{ textAlign: "center", marginBottom: 80 }}>
              <span className="section-tag mb-4">Core Services</span>
              <h2 className="section-heading text-slate-900">The Metalplanz Advantage</h2>
            </div>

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
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <FinalCTA />
    </div>
  );
}
