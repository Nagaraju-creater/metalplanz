"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import {
  ArrowRight,
  Check,
  ChevronDown,
  CircleCheck,
  Clock,
  MessageSquare,
  Compass,
  FlaskConical,
  Cog,
  ShieldCheck,
  Truck,
  Phone,
  type LucideIcon,
} from "lucide-react";
import { Button, IconTile, MP_EASE } from "@/components/ui/MobileSystem";

export interface ProcessStepItem {
  num: string;
  phase: string;
  title: string;
  icon: string;
  desc: string;
  details: readonly string[];
  duration: string;
}

const STEP_ICONS: Record<string, LucideIcon> = {
  "01": MessageSquare,
  "02": Compass,
  "03": FlaskConical,
  "04": Cog,
  "05": ShieldCheck,
  "06": Truck,
};

const HERO_SUMMARY = [
  { value: "6", label: "Phases" },
  { value: "100%", label: "QC Traceable" },
  { value: "ISO 9001", label: "Certified" },
] as const;

export default function ProcessClient({
  steps,
}: {
  steps: readonly ProcessStepItem[];
}) {
  const shouldReduceMotion = useReducedMotion();
  const [activeStep, setActiveStep] = useState<string | null>("01");
  const [expandAll, setExpandAll] = useState(false);
  const timelineRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 75%"],
  });
  const fillScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <div className="proc-shell">
      <div className="hidden md:block" style={{ height: 20 }} />

      {/* Hero */}
      <section className="proc-hero-section">
        {/* Desktop background accents (preserved verbatim on md+) */}
        <div
          aria-hidden="true"
          className="hidden md:block"
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: "radial-gradient(#e8720a10 1px, transparent 1px)",
            backgroundSize: "32px 32px",
            opacity: 0.5,
          }}
        />
        <div
          aria-hidden="true"
          className="hidden md:block"
          style={{
            position: "absolute",
            top: 0,
            left: "25%",
            width: 500,
            height: 500,
            backgroundColor: "rgba(232, 114, 10, 0.05)",
            borderRadius: "50%",
            filter: "blur(100px)",
          }}
        />

        {/* Mobile (<768px) Hero */}
        <div className="md:hidden relative z-10">
          <p className="proc-mob-eyebrow">How we work</p>
          <h1 className="proc-mob-h1">
            A Process Built for{" "}
            <span style={{ color: "#e8720a" }}>Perfection</span>
          </h1>
          <p className="proc-mob-p">
            Our proven 6-step methodology ensures every project is delivered with
            precision, on schedule, and to specification — every single time.
          </p>

          <div className="proc-mob-ctas">
            <Button variant="primary" href="/contact" fullWidth>
              Schedule a Consultation
            </Button>
            <Button
              variant="secondary"
              href="#qc"
              fullWidth
              showArrow={false}
            >
              Explore 6-Step Workflow
            </Button>
          </div>

          <div className="proc-mob-strip">
            {HERO_SUMMARY.map((item, idx) => (
              <div
                key={item.label}
                className="proc-mob-strip-cell"
                style={{
                  borderRight:
                    idx < HERO_SUMMARY.length - 1 ? "1px solid #e2e8f0" : undefined,
                }}
              >
                <span className="proc-mob-strip-val">{item.value}</span>
                <span className="proc-mob-strip-label">{item.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Desktop (>=768px pixel-identical) */}
        <div
          className="hidden md:block"
          style={{ maxWidth: 1280, margin: "0 auto", position: "relative", zIndex: 10 }}
        >
          <div style={{ maxWidth: 896 }}>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 8,
                padding: "8px 20px",
                backgroundColor: "rgba(232, 114, 10, 0.08)",
                border: "1.5px solid rgba(232, 114, 10, 0.35)",
                borderRadius: 100,
                fontSize: 11,
                fontWeight: 700,
                color: "#e8720a",
                textTransform: "uppercase",
                letterSpacing: "0.15em",
                fontFamily: "JetBrains Mono, monospace",
                marginBottom: 24,
                paddingRight: "calc(20px - 0.15em)",
              }}
            >
              How We Work
            </div>
            <h1
              style={{
                fontSize: "clamp(32px, 8vw, 64px)",
                lineHeight: 1.1,
                fontWeight: 800,
                color: "#0f172a",
                marginBottom: 20,
                letterSpacing: "-0.02em",
              }}
            >
              A Process Built for{" "}
              <span
                style={{
                  background:
                    "linear-gradient(135deg, #0f172a 0%, #e8720a 50%, #ff8c2a 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Perfection
              </span>
            </h1>
            <p
              style={{
                fontSize: "clamp(15px,3vw,20px)",
                lineHeight: 1.6,
                color: "#64748b",
                maxWidth: 768,
              }}
            >
              Our proven 6-step methodology ensures every project is delivered with
              precision, on schedule, and to specification — every single time.
            </p>
          </div>
        </div>
      </section>

      {/* Process Steps */}
      <section id="qc" className="proc-steps-section">
        <div className="proc-steps-inner">
          {/* Mobile (<768px) Connected Interactive Timeline */}
          <div className="md:hidden">
            <div
              className="flex items-end justify-between gap-3"
              style={{ marginBottom: 24 }}
            >
              <div>
                <p className="proc-mob-eyebrow" style={{ marginBottom: 4 }}>
                  6-step methodology
                </p>
                <h2 className="proc-mob-h2">
                  Engineering <span className="text-slate-500">Workflow</span>
                </h2>
              </div>

              <button
                type="button"
                onClick={() => {
                  const next = !expandAll;
                  setExpandAll(next);
                  if (!next) setActiveStep("01");
                }}
                className="min-h-11 inline-flex items-center font-medium text-[13px] text-slate-700 bg-white border border-slate-200 active:scale-[0.98] transition-transform focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent shrink-0"
                style={{ borderRadius: 12, paddingLeft: 12, paddingRight: 12 }}
              >
                {expandAll ? "Collapse all" : "Expand all"}
              </button>
            </div>

            <div ref={timelineRef} className="proc-mob-timeline-wrap">
              {/* 1px neutral hairline track */}
              <div
                aria-hidden="true"
                className="absolute bg-slate-200"
                style={{ left: 13, top: 20, bottom: 20, width: 1 }}
              />
              {/* Scroll-driven orange progress fill */}
              <motion.div
                aria-hidden="true"
                className="absolute bg-[#e8720a]"
                style={{
                  left: 12.5,
                  top: 20,
                  bottom: 20,
                  width: 2,
                  transformOrigin: "top",
                  scaleY: shouldReduceMotion ? 1 : fillScaleY,
                }}
              />

              <div className="flex flex-col" style={{ gap: 12 }}>
                {steps.map((step) => {
                  const StepIcon = STEP_ICONS[step.num] || Cog;
                  const isOpen = expandAll || activeStep === step.num;

                  return (
                    <div key={`mob-${step.num}`} className="relative">
                      {/* Connected step node */}
                      <div
                        aria-hidden="true"
                        className={`absolute rounded-full border flex items-center justify-center font-mono text-[12px] font-semibold z-10 transition-colors duration-200 ${
                          isOpen
                            ? "bg-[#e8720a] border-[#e8720a] text-white"
                            : "bg-white border-slate-300 text-slate-700"
                        }`}
                        style={{
                          left: -38,
                          top: 16,
                          width: 28,
                          height: 28,
                          boxShadow: "0 0 0 4px #f8fafc",
                        }}
                      >
                        {step.num}
                      </div>

                      <div
                        className="proc-mob-card"
                        style={{
                          borderColor: isOpen ? "#cbd5e1" : "#e2e8f0",
                        }}
                      >
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          aria-controls={`mob-proc-panel-${step.num}`}
                          onClick={() => {
                            if (expandAll) {
                              setExpandAll(false);
                              setActiveStep(step.num);
                            } else {
                              setActiveStep((prev) =>
                                prev === step.num ? null : step.num
                              );
                            }
                          }}
                          className="proc-mob-trigger focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                        >
                          <div className="flex items-center gap-3 min-w-0 flex-1">
                            <IconTile
                              icon={StepIcon}
                              size="sm"
                              active={isOpen}
                              mobileTone="neutral"
                            />
                            <div className="min-w-0 flex-1">
                              <div
                                className="flex flex-wrap items-center gap-x-2 gap-y-0.5"
                                style={{ marginBottom: 3 }}
                              >
                                <span
                                  className="text-slate-500 font-medium"
                                  style={{ fontSize: 12.5, lineHeight: 1.25 }}
                                >
                                  {step.phase}
                                </span>
                                <span aria-hidden="true" className="text-slate-300 text-[12px]">
                                  ·
                                </span>
                                <span className="inline-flex items-center gap-1 font-mono text-[12px] font-medium text-slate-600 whitespace-nowrap">
                                  <Clock size={11} strokeWidth={1.75} aria-hidden="true" />
                                  <span>{step.duration}</span>
                                </span>
                              </div>
                              <h3
                                className="text-slate-900 font-semibold"
                                style={{
                                  fontSize: 16,
                                  lineHeight: 1.25,
                                  letterSpacing: "-0.015em",
                                  margin: 0,
                                }}
                              >
                                {step.title}
                              </h3>
                            </div>
                          </div>

                          <ChevronDown
                            size={17}
                            strokeWidth={1.5}
                            aria-hidden="true"
                            className={`text-slate-500 shrink-0 ${
                              shouldReduceMotion
                                ? ""
                                : "transition-transform duration-[250ms] ease-out"
                            } ${isOpen ? "rotate-180 text-slate-900" : ""}`}
                          />
                        </button>

                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              id={`mob-proc-panel-${step.num}`}
                              initial={
                                shouldReduceMotion
                                  ? { opacity: 0 }
                                  : { height: 0, opacity: 0 }
                              }
                              animate={
                                shouldReduceMotion
                                  ? { opacity: 1 }
                                  : { height: "auto", opacity: 1 }
                              }
                              exit={
                                shouldReduceMotion
                                  ? { opacity: 0 }
                                  : { height: 0, opacity: 0 }
                              }
                              transition={{
                                duration: shouldReduceMotion ? 0.01 : 0.25,
                                ease: MP_EASE,
                              }}
                              className="overflow-hidden"
                            >
                              <div className="proc-mob-panel">
                                <p
                                  className="text-slate-600"
                                  style={{
                                    fontSize: 15,
                                    lineHeight: 1.55,
                                    paddingTop: 12,
                                    marginBottom: 14,
                                  }}
                                >
                                  {step.desc}
                                </p>
                                <div
                                  className="bg-slate-50 border border-slate-200/80 flex flex-col"
                                  style={{
                                    borderRadius: 12,
                                    padding: "12px 14px",
                                    gap: 8,
                                  }}
                                >
                                  {step.details.map((d) => (
                                    <div
                                      key={`mob-${step.num}-${d}`}
                                      className="flex items-center gap-2.5 text-slate-700"
                                      style={{ fontSize: 14, lineHeight: 1.4 }}
                                    >
                                      <Check
                                        size={15}
                                        strokeWidth={2}
                                        className="text-slate-500 shrink-0"
                                        aria-hidden="true"
                                      />
                                      <span>{d}</span>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Desktop Cards (>=768px pixel-identical) */}
          <div className="hidden md:flex flex-col" style={{ gap: 32 }}>
            {steps.map((step) => (
              <div
                key={step.num}
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
                  gap: 40,
                  alignItems: "start",
                  backgroundColor: "#ffffff",
                  borderRadius: 24,
                  padding: 40,
                  border: "1px solid #e2e8f0",
                  boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.05)",
                  transition: "all 0.3s ease",
                }}
              >
                <div style={{ display: "flex", gap: 20, alignItems: "flex-start" }}>
                  <div
                    style={{
                      width: 64,
                      height: 64,
                      borderRadius: 16,
                      backgroundColor: "rgba(232, 114, 10, 0.08)",
                      border: "1.5px solid rgba(232, 114, 10, 0.2)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "monospace",
                        fontWeight: 700,
                        color: "#e8720a",
                        fontSize: 14,
                      }}
                    >
                      {step.num}
                    </span>
                  </div>
                  <div>
                    <p
                      style={{
                        fontFamily: "monospace",
                        fontSize: 11,
                        color: "#e8720a",
                        textTransform: "uppercase",
                        letterSpacing: "0.15em",
                        marginBottom: 4,
                      }}
                    >
                      {step.phase}
                    </p>
                    <p style={{ fontSize: 12, color: "#64748b" }}>{step.duration}</p>
                  </div>
                </div>

                <div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 16,
                      marginBottom: 20,
                    }}
                  >
                    <span style={{ fontSize: 32 }}>{step.icon}</span>
                    <h2 style={{ fontSize: 24, fontWeight: 800, color: "#0f172a" }}>
                      {step.title}
                    </h2>
                  </div>
                  <p style={{ fontSize: 15, color: "#64748b", lineHeight: 1.6 }}>
                    {step.desc}
                  </p>
                </div>

                <div
                  style={{
                    padding: 24,
                    backgroundColor: "#f8fafc",
                    borderRadius: 16,
                    border: "1px solid #f1f5f9",
                  }}
                >
                  <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                    {step.details.map((d) => (
                      <div
                        key={d}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 12,
                          fontSize: 13,
                          color: "#475569",
                        }}
                      >
                        <CircleCheck
                          size={14}
                          style={{ color: "#e8720a", flexShrink: 0 }}
                        />
                        {d}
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
      <section className="proc-cta-section">
        {/* Mobile (<768px) Dark Contrast CTA Card */}
        <div id="process-cta" data-cta-section="true" className="md:hidden">
          <div className="proc-mob-cta-card">
            <p
              className="text-slate-400 font-medium"
              style={{ fontSize: 13, lineHeight: 1.3, marginBottom: 8 }}
            >
              Free engineering review
            </p>
            <h2
              className="text-white font-bold"
              style={{
                fontSize: 26,
                lineHeight: 1.15,
                letterSpacing: "-0.02em",
                marginBottom: 12,
              }}
            >
              Ready to Start{" "}
              <span className="text-slate-400">Your Project?</span>
            </h2>
            <p
              className="text-slate-300"
              style={{ fontSize: 16, lineHeight: 1.5, marginBottom: 24 }}
            >
              Let&apos;s begin with a free consultation. Our engineers are ready to review
              your requirements and provide expert guidance.
            </p>
            <div className="flex flex-col" style={{ gap: 12 }}>
              <Button variant="primary" href="/contact" fullWidth>
                Schedule a Consultation
              </Button>
              <Button
                variant="ghost"
                tone="dark"
                href="tel:+917448982275"
                external
                fullWidth
                showArrow={false}
                className="border border-white/15"
                icon={<Phone size={16} strokeWidth={1.5} aria-hidden="true" />}
              >
                Call +91 74489 82275
              </Button>
            </div>
          </div>
        </div>

        {/* Desktop (>=768px pixel-identical) */}
        <div
          className="hidden md:block"
          style={{ maxWidth: 896, margin: "0 auto", textAlign: "center" }}
        >
          <div
            style={{
              backgroundColor: "#ffffff",
              borderRadius: "clamp(24px,4vw,40px)",
              padding: "clamp(36px,5vw,64px) clamp(24px,4vw,48px)",
              border: "1.5px solid rgba(232, 114, 10, 0.15)",
              position: "relative",
              overflow: "hidden",
              boxShadow: "0 20px 40px -10px rgba(0, 0, 0, 0.1)",
            }}
          >
            <div
              style={{
                position: "absolute",
                top: 0,
                right: 0,
                width: 256,
                height: 256,
                backgroundColor: "rgba(232, 114, 10, 0.05)",
                borderRadius: "50%",
                filter: "blur(60px)",
              }}
            />
            <h2
              style={{
                fontSize: "clamp(24px, 5vw, 40px)",
                lineHeight: 1.2,
                fontWeight: 800,
                color: "#0f172a",
                marginBottom: 20,
              }}
            >
              Ready to Start <span style={{ color: "#e8720a" }}>Your Project?</span>
            </h2>
            <p
              style={{
                fontSize: "clamp(14px,2.5vw,17px)",
                color: "#64748b",
                lineHeight: 1.6,
                marginBottom: 32,
                maxWidth: 640,
                marginLeft: "auto",
                marginRight: "auto",
              }}
            >
              Let&apos;s begin with a free consultation. Our engineers are ready to review
              your requirements and provide expert guidance.
            </p>
            <Link
              href="/contact"
              className="btn-primary"
              style={{
                padding: "16px 40px",
                fontSize: 16,
                borderRadius: 12,
                display: "inline-flex",
                alignItems: "center",
                gap: 10,
              }}
            >
              Schedule a Consultation <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
