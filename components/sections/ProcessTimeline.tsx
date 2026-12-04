"use client";
import { motion } from "framer-motion";
<<<<<<< HEAD
import Timeline from "@/components/Timeline";
import WorkflowCard from "@/components/WorkflowCard";
import { SectionHeader } from "@/components/ui/MobileSystem";

const steps = [
  {
    iconSrc: "/workflow/engineering-design.svg",
    title: "Engineering Design",
    description:
      "Collaborative design process using advanced CAD/CAM software to optimize component performance and manufacturability.",
    duration: "Week 1-2",
    mobileBg: "bg-blue-50",
    desktopBg: "bg-blue-50",
  },
  {
    iconSrc: "/workflow/precision-tooling.svg",
    title: "Precision Tooling",
    description:
      "In-house manufacturing of high-accuracy molds and dies using high-grade materials for long-lasting performance.",
    duration: "Week 3-5",
    mobileBg: "bg-emerald-50",
    desktopBg: "bg-emerald-50",
  },
  {
    iconSrc: "/workflow/advanced-casting.svg",
    title: "Advanced Casting",
    description:
      "Utilizing state-of-the-art investment and sand casting technology to produce complex geometries with superior surface finish.",
    duration: "Week 6-8",
    mobileBg: "bg-amber-50",
    desktopBg: "bg-amber-50",
  },
  {
    iconSrc: "/workflow/high-speed-machining.svg",
    title: "High-Speed Machining",
    description:
      "CNC machining to achieve tight tolerances and ensure all dimensional specifications are met with extreme precision.",
    duration: "Week 8-10",
    mobileBg: "bg-purple-50",
    desktopBg: "bg-purple-50",
  },
  {
    iconSrc: "/workflow/quality-assurance.svg",
    title: "Quality Assurance",
    description:
      "Compromise-free testing and inspection including NDT, chemical analysis, and dimensional verification.",
    duration: "Continuous",
    mobileBg: "bg-rose-50",
    desktopBg: "bg-rose-50",
  },
  {
    iconSrc: "/workflow/global-delivery.svg",
    title: "Global Delivery",
    description:
      "Secure packaging and efficient logistics management to ensure on-time delivery to your facility, anywhere in the world.",
    duration: "Week 12+",
    mobileBg: "bg-slate-50",
    desktopBg: "bg-slate-50",
=======
import { Compass, PencilRuler, Flame, Cog, ShieldCheck, Truck } from "lucide-react";

const steps = [
  {
    icon: Compass,
    title: "Engineering Design",
    description: "Collaborative design process using advanced CAD/CAM software to optimize component performance and manufacturability.",
    duration: "Week 1-2",
    bg: "bg-blue-50",
  },
  {
    icon: PencilRuler,
    title: "Precision Tooling",
    description: "In-house manufacturing of high-accuracy molds and dies using high-grade materials for long-lasting performance.",
    duration: "Week 3-5",
    bg: "bg-emerald-50",
  },
  {
    icon: Flame,
    title: "Advanced Casting",
    description: "Utilizing state-of-the-art investment and sand casting technology to produce complex geometries with superior surface finish.",
    duration: "Week 6-8",
    bg: "bg-amber-50",
  },
  {
    icon: Cog,
    title: "High-Speed Machining",
    description: "CNC machining to achieve tight tolerances and ensure all dimensional specifications are met with extreme precision.",
    duration: "Week 8-10",
    bg: "bg-purple-50",
  },
  {
    icon: ShieldCheck,
    title: "Quality Assurance",
    description: "Compromise-free testing and inspection including NDT, chemical analysis, and dimensional verification.",
    duration: "Continuous",
    bg: "bg-rose-50",
  },
  {
    icon: Truck,
    title: "Global Delivery",
    description: "Secure packaging and efficient logistics management to ensure on-time delivery to your facility, anywhere in the world.",
    duration: "Week 12+",
    bg: "bg-slate-50",
>>>>>>> 55b88f9cefbd3ed98e149e20217300e6b30bd0a3
  },
];

export default function ProcessTimeline() {
  return (
<<<<<<< HEAD
    <section id="process" className="bg-white overflow-hidden scroll-mt-24">
      <div
        className="lg:hidden"
        style={{ paddingTop: "56px", paddingBottom: "56px" }}
      >
        <div
          style={{
            maxWidth: "640px",
            margin: "0 auto",
            paddingLeft: "20px",
            paddingRight: "20px",
          }}
        >
          <SectionHeader
            eyebrow="Our Workflow"
            title="The Precision Engineering Journey"
            lead="From initial concept to final delivery, we follow a rigorous 6-step engineering process to ensure uncompromising quality."
          />
        </div>

        {/* Mobile Vertical Scroll-Progress Timeline (<1024px) */}
        <Timeline phases={steps} />
      </div>

      <div
        className="hidden lg:block"
        style={{ paddingTop: "100px", paddingBottom: "100px" }}
      >
        <div
          style={{
            maxWidth: "1280px",
            margin: "0 auto",
            padding: "0 24px",
            textAlign: "center",
            marginBottom: "64px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            style={{
              width: "100%",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <span className="section-tag mb-4">Our Workflow</span>
            <h2 className="section-heading text-slate-900 mb-6" style={{ width: "100%" }}>
              The Precision Engineering Journey
            </h2>
            <p className="body-text mx-auto mb-10" style={{ maxWidth: "800px" }}>
              From initial concept to final delivery, we follow a rigorous 6-step engineering
              process to ensure uncompromising quality.
            </p>
          </motion.div>
        </div>

        {/* Desktop Alternating Timeline with Curved SVG Connectors */}
        <div
          style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 24px" }}
        >
        <div className="relative space-y-24">
          {steps.map((step, i) => {
            const isLeft = i % 2 === 0;
=======
    <section id="process" className="bg-white overflow-hidden scroll-mt-24" style={{ paddingTop: "100px", paddingBottom: "100px" }}>

      {/* Section header */}
      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 24px", textAlign: "center", marginBottom: "64px", display: "flex", flexDirection: "column", alignItems: "center" }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ width: "100%", display: "flex", flexDirection: "column", alignItems: "center" }}
        >
          <span className="section-tag mb-4">Our Workflow</span>
          <h2 className="section-heading text-slate-900 mb-6" style={{ width: "100%" }}>
            The Precision Engineering Journey
          </h2>
          <p className="body-text mx-auto mb-10" style={{ maxWidth: "800px" }}>
            From initial concept to final delivery, we follow a rigorous 6-step engineering process to ensure uncompromising quality.
          </p>
        </motion.div>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          MOBILE: clean vertical timeline  (visible below lg)
      ───────────────────────────────────────────────────────────── */}
      <div className="block lg:hidden" style={{ maxWidth: "600px", margin: "0 auto", padding: "0 20px" }}>
        <div style={{ position: "relative", paddingLeft: "52px" }}>
          {/* Vertical line */}
          <div style={{
            position: "absolute", left: "19px", top: "20px", bottom: "20px",
            width: "2px",
            background: "linear-gradient(to bottom, #e8720a 0%, rgba(232,114,10,0.12) 100%)",
          }} />

          {steps.map((step, i) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.45, delay: i * 0.07, ease: [0.16, 1, 0.3, 1] }}
              style={{ position: "relative", marginBottom: i < steps.length - 1 ? "24px" : "0" }}
            >
              {/* Circle node on the line */}
              <div style={{
                position: "absolute", left: "-40px", top: "20px",
                width: "38px", height: "38px", borderRadius: "50%",
                background: "#fff", border: "2.5px solid #e8720a",
                display: "flex", alignItems: "center", justifyContent: "center",
                boxShadow: "0 0 0 5px rgba(232,114,10,0.09)",
                zIndex: 10,
              }}>
                <step.icon size={16} style={{ color: "#e8720a" }} />
              </div>

              {/* Card */}
              <div className={`${step.bg} rounded-2xl border border-slate-200/80 overflow-hidden`}
                style={{ boxShadow: "0 2px 12px rgba(0,0,0,0.06)" }}>
                {/* Header row */}
                <div style={{
                  padding: "14px 16px 12px",
                  borderBottom: "1px solid rgba(0,0,0,0.05)",
                  display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px",
                }}>
                  <h3 style={{ fontSize: "15px", fontWeight: 800, color: "#0f172a", lineHeight: 1.25, margin: 0 }}>
                    {step.title}
                  </h3>
                  <span style={{
                    flexShrink: 0,
                    fontSize: "9px", fontWeight: 700, color: "#e8720a",
                    textTransform: "uppercase", letterSpacing: "0.1em",
                    backgroundColor: "rgba(255,255,255,0.8)",
                    border: "1px solid rgba(232,114,10,0.25)",
                    borderRadius: "100px", padding: "3px 10px",
                    fontFamily: "JetBrains Mono, monospace",
                    whiteSpace: "nowrap",
                  }}>
                    Phase 0{i + 1}
                  </span>
                </div>
                {/* Body */}
                <div style={{ padding: "12px 16px 14px" }}>
                  <p style={{ fontSize: "13px", color: "#64748b", lineHeight: 1.65, margin: "0 0 12px" }}>
                    {step.description}
                  </p>
                  <span style={{
                    display: "inline-flex",
                    alignItems: "center",
                    fontSize: "9px", fontWeight: 700,
                    color: "#e8720a", textTransform: "uppercase", letterSpacing: "0.15em",
                    backgroundColor: "rgba(255,255,255,0.7)",
                    border: "1px solid rgba(232,114,10,0.2)",
                    borderRadius: "100px", padding: "4px 12px",
                    fontFamily: "JetBrains Mono, monospace",
                  }}>
                    Timeline: {step.duration}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          DESKTOP: original zigzag layout  (visible on lg+)
      ───────────────────────────────────────────────────────────── */}
      <div className="hidden lg:block" style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 24px" }}>
        <div className="relative space-y-24">
          {steps.map((step, i) => {
            const isLeft = i % 2 === 0;
            const bgColors = ["!bg-blue-50","!bg-emerald-50","!bg-amber-50","!bg-purple-50","!bg-rose-50","!bg-slate-50"];

>>>>>>> 55b88f9cefbd3ed98e149e20217300e6b30bd0a3
            return (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-20%" }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="relative w-full flex flex-col lg:flex-row items-start lg:items-center justify-between"
              >
<<<<<<< HEAD
                {/* Animated Center Dot */}
=======
                {/* Center node */}
>>>>>>> 55b88f9cefbd3ed98e149e20217300e6b30bd0a3
                <motion.div
                  initial={{ backgroundColor: "#0f172a", scale: 0.8 }}
                  whileInView={{ backgroundColor: "#e8720a", scale: 1 }}
                  viewport={{ once: true, margin: "-20%" }}
                  transition={{ duration: 0.4, delay: 0.4 }}
                  className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 w-5 h-5 rounded-full border-[4px] border-white shadow-[0_0_0_4px_rgba(232,114,10,0.15)] z-20 outline outline-1 outline-slate-100 transition-all duration-300 hover:scale-125"
                />

<<<<<<< HEAD
                {/* Curved SVG Connector from Previous Step */}
                {i > 0 && isLeft && (
                  <svg
                    className="absolute bottom-1/2 left-[50%] w-[250px] xl:w-[350px] h-[200px] z-0"
                    viewBox="0 0 350 200"
                    fill="none"
                    preserveAspectRatio="none"
                  >
                    <path
                      d="M 350,0 L 350,180 Q 350,200 330,200 L 0,200"
                      stroke="#e2e8f0"
                      strokeWidth="4"
                      vectorEffect="non-scaling-stroke"
                    />
                    <motion.path
                      d="M 350,0 L 350,180 Q 350,200 330,200 L 0,200"
                      stroke="#e8720a"
                      strokeWidth="4"
                      vectorEffect="non-scaling-stroke"
                      initial={{ pathLength: 0 }}
                      whileInView={{ pathLength: 1 }}
                      viewport={{ once: true, margin: "-20%" }}
                      transition={{ duration: 0.8, ease: "easeInOut" }}
                      style={{ filter: "drop-shadow(0 0 8px rgba(232,114,10,0.8))" }}
                    />
                  </svg>
                )}

                {i > 0 && !isLeft && (
                  <svg
                    className="absolute bottom-1/2 right-[50%] w-[250px] xl:w-[350px] h-[200px] z-0"
                    viewBox="0 0 350 200"
                    fill="none"
                    preserveAspectRatio="none"
                  >
                    <path
                      d="M 0,0 L 0,180 Q 0,200 20,200 L 350,200"
                      stroke="#e2e8f0"
                      strokeWidth="4"
                      vectorEffect="non-scaling-stroke"
                    />
                    <motion.path
                      d="M 0,0 L 0,180 Q 0,200 20,200 L 350,200"
                      stroke="#e8720a"
                      strokeWidth="4"
                      vectorEffect="non-scaling-stroke"
                      initial={{ pathLength: 0 }}
                      whileInView={{ pathLength: 1 }}
                      viewport={{ once: true, margin: "-20%" }}
                      transition={{ duration: 0.8, ease: "easeInOut" }}
                      style={{ filter: "drop-shadow(0 0 8px rgba(232,114,10,0.8))" }}
                    />
                  </svg>
                )}

                {!isLeft && (
                  <div className="w-full lg:w-[calc(50%-48px)] xl:w-[calc(50%-60px)]" />
                )}

                <div
                  className={`w-full lg:w-[calc(50%-48px)] xl:w-[calc(50%-60px)] flex relative z-10 ${
                    isLeft ? "lg:justify-end" : "lg:justify-start"
                  }`}
                >
                  <WorkflowCard
                    index={i}
                    title={step.title}
                    description={step.description}
                    duration={step.duration}
                    iconSrc={step.iconSrc}
                    bgClassName={step.desktopBg}
                    className="w-full max-w-[480px]"
                  />
                </div>

                {isLeft && (
                  <div className="w-full lg:w-[calc(50%-48px)] xl:w-[calc(50%-60px)]" />
                )}
=======
                {/* S-Connectors */}
                {i > 0 && (
                  <>
                    {isLeft && (
                      <svg className="absolute bottom-1/2 left-[50%] w-[250px] xl:w-[350px] h-[200px] z-0" viewBox="0 0 350 200" fill="none" preserveAspectRatio="none">
                        <path d="M 350,0 L 350,180 Q 350,200 330,200 L 0,200" stroke="#e2e8f0" strokeWidth="4" vectorEffect="non-scaling-stroke" />
                        <motion.path d="M 350,0 L 350,180 Q 350,200 330,200 L 0,200" stroke="#e8720a" strokeWidth="4" vectorEffect="non-scaling-stroke"
                          initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true, margin: "-20%" }}
                          transition={{ duration: 0.8, ease: "easeInOut" }} style={{ filter: "drop-shadow(0 0 8px rgba(232,114,10,0.8))" }} />
                      </svg>
                    )}
                    {!isLeft && (
                      <svg className="absolute bottom-1/2 right-[50%] w-[250px] xl:w-[350px] h-[200px] z-0" viewBox="0 0 350 200" fill="none" preserveAspectRatio="none">
                        <path d="M 0,0 L 0,180 Q 0,200 20,200 L 350,200" stroke="#e2e8f0" strokeWidth="4" vectorEffect="non-scaling-stroke" />
                        <motion.path d="M 0,0 L 0,180 Q 0,200 20,200 L 350,200" stroke="#e8720a" strokeWidth="4" vectorEffect="non-scaling-stroke"
                          initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true, margin: "-20%" }}
                          transition={{ duration: 0.8, ease: "easeInOut" }} style={{ filter: "drop-shadow(0 0 8px rgba(232,114,10,0.8))" }} />
                      </svg>
                    )}
                  </>
                )}

                {!isLeft && <div className="w-full lg:w-[calc(50%-48px)] xl:w-[calc(50%-60px)]" />}

                <div className={`w-full lg:w-[calc(50%-48px)] xl:w-[calc(50%-60px)] flex relative z-10 ${isLeft ? "lg:justify-end" : "lg:justify-start"}`}>
                  <div className={`card-base card-hover w-full max-w-[480px] text-left group !pl-10 !pr-8 !py-8 flex flex-col ${bgColors[i]}`}>
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center text-accent shadow-sm transition-transform duration-300 group-hover:scale-110">
                        <step.icon size={24} />
                      </div>
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest bg-white px-3 py-1 rounded-full shadow-sm border border-slate-200">
                        Phase 0{i + 1}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 leading-tight mb-4 group-hover:text-accent transition-colors duration-300">
                      {step.title}
                    </h3>
                    <p className="text-slate-500 text-base leading-relaxed mb-10">
                      {step.description}
                    </p>
                    <div className="flex items-center gap-3 text-accent font-bold text-[10px] uppercase tracking-[0.2em] justify-start mt-auto">
                      <span className="bg-white px-4 py-2 rounded-full border border-slate-200 shadow-sm">Timeline: {step.duration}</span>
                    </div>
                  </div>
                </div>

                {isLeft && <div className="w-full lg:w-[calc(50%-48px)] xl:w-[calc(50%-60px)]" />}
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
