"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, CheckCircle2, Clock } from "lucide-react";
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
  },
];

const XL_STAGE_DELIVERABLES: string[][] = [
  ["3D CAD & gating layout review", "DFM & draft tolerance analysis", "Solidification & FEA check"],
  ["Hardened tool-steel dies & patterns", "Wax / sand core box calibration", "First-article tooling sign-off"],
  ["Controlled furnace alloy melt", "Ceramic shell or green-sand pour", "Controlled cooling & fettling"],
  ["5-axis CNC fixture machining", "Datum bore & thread accuracy", "Deburring & surface finish"],
  ["Spectrometer alloy verification", "NDT ultrasonic / MPI screening", "CMM ±0.01mm report release"],
  ["Export-grade corrosion packing", "Lot traceability documentation", "Air / sea freight scheduling"],
];

export default function ProcessTimeline() {
  const [activeStepIdx, setActiveStepIdx] = useState(0);
  const activeStep = steps[activeStepIdx];
  const deliverables = XL_STAGE_DELIVERABLES[activeStepIdx] ?? [];
  return (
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
            hideEyebrowMobile
            title="The Precision Engineering Journey"
            lead="From initial concept to final delivery, we follow a rigorous 6-step engineering process to ensure uncompromising quality."
          />
        </div>

        {/* Mobile Vertical Scroll-Progress Timeline (<1024px) */}
        <Timeline phases={steps} />
      </div>

      {/* Tablet/Small-Desktop Zigzag Preserved (1024px..1279px) */}
      <div
        className="hidden lg:block xl:hidden"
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
            return (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-20%" }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="relative w-full flex flex-col lg:flex-row items-start lg:items-center justify-between"
              >
                {/* Animated Center Dot */}
                <motion.div
                  initial={{ backgroundColor: "#0f172a", scale: 0.8 }}
                  whileInView={{ backgroundColor: "#e8720a", scale: 1 }}
                  viewport={{ once: true, margin: "-20%" }}
                  transition={{ duration: 0.4, delay: 0.4 }}
                  className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 w-5 h-5 rounded-full border-[4px] border-white shadow-[0_0_0_4px_rgba(232,114,10,0.15)] z-20 outline outline-1 outline-slate-100 transition-all duration-300 hover:scale-125"
                />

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
              </motion.div>
            );
          })}
        </div>
      </div>
      </div>

      {/* Desktop Interactive Stage Inspector (>=1280px) */}
      <div className="hidden xl:block">
        <div className="hx-band-slate">
          <div className="hx-wrap">
            <div className="hx-header-row">
              <div>
                <p className="hx-eyebrow">Our Workflow</p>
                <h2 className="hx-h2">The Precision Engineering Journey</h2>
                <p className="hx-lead">
                  Six controlled stages taking raw engineering concepts to verified,
                  delivery-ready components.
                </p>
              </div>
              <Link href="/process" className="hx-outline-link">
                <span>View Full Process Architecture</span>
                <ArrowRight size={15} className="text-accent" aria-hidden="true" />
              </Link>
            </div>

            <div className="hx-proc-grid">
              {/* Left 6-Stage Selector Rail */}
              <div
                role="tablist"
                aria-label="Engineering workflow stages"
                className="hx-proc-rail"
              >
                {steps.map((step, i) => {
                  const isActive = i === activeStepIdx;
                  const num = String(i + 1).padStart(2, "0");
                  return (
                    <button
                      key={`xl-step-${step.title}`}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveStepIdx(i)}
                      className="hx-proc-step-btn focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-accent"
                    >
                      <div className="flex items-center min-w-0" style={{ gap: 14 }}>
                        <span
                          className="font-mono text-[12px] font-bold shrink-0"
                          style={{ color: isActive ? "#e8720a" : "#94a3b8" }}
                        >
                          {num}
                        </span>
                        <Image
                          src={step.iconSrc}
                          alt=""
                          width={32}
                          height={32}
                          unoptimized={step.iconSrc.endsWith(".svg")}
                          className="w-8 h-8 object-contain shrink-0"
                          aria-hidden="true"
                        />
                        <span
                          className="font-semibold text-[15.5px] truncate"
                          style={{ color: isActive ? "#0f172a" : "#334155" }}
                        >
                          {step.title}
                        </span>
                      </div>

                      <span
                        className="font-mono text-[11.5px] font-medium shrink-0 rounded-md border"
                        style={{
                          padding: "3px 8px",
                          backgroundColor: isActive
                            ? "rgba(232, 114, 10, 0.08)"
                            : "#f8fafc",
                          borderColor: isActive
                            ? "rgba(232, 114, 10, 0.35)"
                            : "#e2e8f0",
                          color: isActive ? "#c25e08" : "#64748b",
                        }}
                      >
                        {step.duration}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Right Active Engineering Stage Inspector */}
              <div
                role="tabpanel"
                aria-label={activeStep.title}
                className="hx-proc-stage"
              >
                <div>
                  <div
                    className="flex items-center justify-between gap-4"
                    style={{ marginBottom: 24 }}
                  >
                    <div className="flex items-center" style={{ gap: 14 }}>
                      <div
                        className="w-14 h-14 rounded-2xl bg-white/[0.06] border border-white/15 flex items-center justify-center shrink-0"
                        style={{ padding: 10 }}
                      >
                        <Image
                          src={activeStep.iconSrc}
                          alt=""
                          width={40}
                          height={40}
                          unoptimized={activeStep.iconSrc.endsWith(".svg")}
                          className="w-10 h-10 object-contain"
                          aria-hidden="true"
                        />
                      </div>
                      <div>
                        <span className="block font-mono text-[12px] font-semibold uppercase tracking-[0.12em] text-accent">
                          Stage {String(activeStepIdx + 1).padStart(2, "0")} of 06
                        </span>
                        <h3
                          className="text-white font-bold"
                          style={{
                            fontSize: 26,
                            lineHeight: 1.2,
                            letterSpacing: "-0.02em",
                            margin: 0,
                          }}
                        >
                          {activeStep.title}
                        </h3>
                      </div>
                    </div>

                    <span
                      className="inline-flex items-center font-mono text-[12.5px] font-medium text-slate-200 bg-white/[0.06] border border-white/15 rounded-full shrink-0"
                      style={{ padding: "6px 12px", gap: 6 }}
                    >
                      <Clock size={13} className="text-accent" aria-hidden="true" />
                      {activeStep.duration}
                    </span>
                  </div>

                  <p
                    className="text-slate-300"
                    style={{ fontSize: 16, lineHeight: 1.6, marginBottom: 24 }}
                  >
                    {activeStep.description}
                  </p>

                  <div
                    className="border-t border-white/10"
                    style={{ paddingTop: 20 }}
                  >
                    <p
                      className="font-mono text-[11.5px] uppercase tracking-[0.1em] text-slate-400"
                      style={{ marginBottom: 12 }}
                    >
                      Key Verification Gates
                    </p>
                    <div className="flex flex-col" style={{ gap: 10 }}>
                      {deliverables.map((item) => (
                        <div
                          key={item}
                          className="flex items-center text-[14.5px] text-slate-200"
                          style={{ gap: 10 }}
                        >
                          <CheckCircle2
                            size={15}
                            className="text-accent shrink-0"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Progress Strip + Stepper Controls */}
                <div
                  className="border-t border-white/10 flex flex-col"
                  style={{ paddingTop: 20, gap: 16 }}
                >
                  <div className="grid grid-cols-6" style={{ gap: 6 }}>
                    {steps.map((s, idx) => (
                      <div
                        key={`prog-${s.title}`}
                        className="h-1.5 rounded-full transition-colors duration-200"
                        style={{
                          backgroundColor:
                            idx <= activeStepIdx
                              ? "#e8720a"
                              : "rgba(255, 255, 255, 0.14)",
                        }}
                      />
                    ))}
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center" style={{ gap: 8 }}>
                      <button
                        type="button"
                        onClick={() =>
                          setActiveStepIdx((p) => (p > 0 ? p - 1 : steps.length - 1))
                        }
                        className="min-h-10 inline-flex items-center rounded-xl border border-white/15 bg-white/[0.04] text-slate-200 text-[13.5px] font-semibold hover:bg-white/10 transition-colors cursor-pointer"
                        style={{ padding: "8px 14px", gap: 6 }}
                      >
                        <ArrowLeft size={14} aria-hidden="true" />
                        <span>Previous</span>
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setActiveStepIdx((p) => (p + 1) % steps.length)
                        }
                        className="min-h-10 inline-flex items-center rounded-xl bg-[#e8720a] text-white text-[13.5px] font-semibold hover:bg-[#d46506] transition-colors cursor-pointer"
                        style={{ padding: "8px 14px", gap: 6 }}
                      >
                        <span>Next Stage</span>
                        <ArrowRight size={14} aria-hidden="true" />
                      </button>
                    </div>

                    <Link
                      href="/contact"
                      className="text-[13.5px] font-semibold text-slate-300 hover:text-white underline underline-offset-4"
                    >
                      Start technical review
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
