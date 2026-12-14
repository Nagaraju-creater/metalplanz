"use client";
import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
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

const COMPACT_FEATURE_SUMMARIES: Record<string, string> = {
  "Quality Assurance": "ISO 9001 batch control.",
  "Advanced Tech": "5-axis CNC & foundries.",
  "Expert Engineering": "In-house DFM engineering.",
  "Global Logistics": "Air & sea global freight.",
  Sustainability: "Closed-loop alloy reuse.",
  "24/7 Support": "Dedicated support desk.",
};

const features = [
  {
    icon: ShieldCheck,
    title: "Quality Assurance",
    description:
      "ISO certified processes and 100% inspection protocols for every single component.",
    color: "#3b82f6",
  },
  {
    icon: Cpu,
    title: "Advanced Tech",
    description:
      "State-of-the-art CNC machining and AI-driven predictive maintenance in our foundry.",
    color: "#8b5cf6",
  },
  {
    icon: Zap,
    title: "Expert Engineering",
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
  },
  {
    icon: Recycle,
    title: "Sustainability",
    description:
      "Commitment to 30% recycled material usage and carbon-neutral foundry initiatives.",
    color: "#14b8a6",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    description:
      "Dedicated account managers providing technical assistance around the clock.",
    color: "#ec4899",
  },
];

const XL_COMPLIANCE_ITEMS = [
  { code: "ISO", title: "ISO 9001:2015", meta: "Certified QMS traceability" },
  { code: "NDT", title: "NDT Certified", meta: "Ultrasonic & MPI inspection" },
  { code: "ASTM", title: "ASTM / DIN Spec", meta: "Certified mill test reports" },
  { code: "CMM", title: "CMM Inspected", meta: "±0.01mm coordinate accuracy" },
];

export default function FeaturesGrid() {
  const [hovered, setHovered] = useState<number | null>(null);
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="advantage" className="bg-slate-50">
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
          hideEyebrowMobile
          title="The Metalplanz Advantage"
          lead="Engineering excellence and reliability tailored to your enterprise."
        />

        {/* Hairline-Divided Metric Strip */}
        <div
          className="grid grid-cols-3 border border-slate-200 bg-white divide-x divide-slate-200 max-md:overflow-hidden"
          style={{ borderRadius: 16, marginBottom: 20 }}
        >
          {MOBILE_ADVANTAGE_STATS.map((m) => (
            <Stat
              key={`mob-stat-${m.label}`}
              value={m.value}
              prefix={m.prefix}
              suffix={m.suffix}
              label={m.label}
              highlight={m.prefix === "<"}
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
                className="mob-feature-card h-full flex flex-col max-md:justify-start md:justify-between"
              >
                <div style={{ marginBottom: 12 }}>
                  <IconTile
                    icon={feature.icon}
                    mobileTone="info"
                    className="max-md:!w-10 max-md:!h-10"
                  />
                </div>
                <div>
                  <h3
                    className="text-slate-900 font-semibold max-md:text-[15.5px] max-md:tracking-[-0.02em] max-md:leading-[1.25] md:text-[15px] md:leading-[1.3]"
                    style={{
                      margin: 0,
                      marginBottom: 4,
                    }}
                  >
                    {feature.title}
                  </h3>
                  <p
                    className="text-slate-500 font-normal max-md:text-[15px] max-md:leading-[1.45] md:text-[14px] md:leading-[1.4]"
                    style={{ margin: 0 }}
                  >
                    <span className="md:hidden">
                      {COMPACT_FEATURE_SUMMARIES[feature.title] || feature.description}
                    </span>
                    <span className="hidden md:inline">
                      {MOBILE_FEATURE_SUMMARIES[feature.title] || feature.description}
                    </span>
                  </p>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Tablet/Small-Desktop View (1024px..1279px pixel-identical) */}
      <div
        className="hidden lg:block xl:hidden"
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
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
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
          </p>
        </motion.div>
      </div>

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
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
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
                  }}
                >
                  <feature.icon size={28} />
                </div>
                <h3
                  className="sub-heading"
                  style={{
                    fontSize: "20px",
                    marginBottom: "16px",
                    color: isHovered ? feature.color : "#0f172a",
                    transition: "color 0.3s ease",
                  }}
                >
                  {feature.title}
                </h3>
                <p className="text-slate-500 leading-relaxed" style={{ fontSize: "16px" }}>
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
      </div>

      {/* Desktop Split Advantage + Compliance Proof Bento (>=1280px) */}
      <div className="hidden xl:block">
        <div className="hx-band-slate">
          <div className="hx-wrap">
            <div className="hx-adv-layout">
              {/* Left Column: Engineering Summary + Compliance Standards */}
              <div className="flex flex-col" style={{ gap: 24 }}>
                <div>
                  <p className="hx-eyebrow">Why Partner With Us</p>
                  <h2 className="hx-h2">The Metalplanz Advantage</h2>
                  <p className="hx-lead">
                    We deliver more than individual parts—we back every production lot
                    with metallurgical traceability, inline metrology, and global logistics.
                  </p>
                </div>

                {/* Tabular Metric Strip */}
                <div
                  className="grid grid-cols-3 border border-slate-200 bg-white divide-x divide-slate-200"
                  style={{ borderRadius: 12, overflow: "hidden" }}
                >
                  {MOBILE_ADVANTAGE_STATS.map((st) => (
                    <div key={`xl-adv-st-${st.label}`} style={{ padding: "14px 16px" }}>
                      <div
                        className="font-extrabold text-slate-900"
                        style={{
                          fontSize: 22,
                          lineHeight: 1.1,
                          fontVariantNumeric: "tabular-nums",
                        }}
                      >
                        {st.prefix}
                        {st.value}
                        <span className="text-accent">{st.suffix}</span>
                      </div>
                      <p
                        className="text-slate-600"
                        style={{ fontSize: 12.5, lineHeight: 1.35, marginTop: 4 }}
                      >
                        {st.label}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Desktop Verified Quality & Compliance Matrix (surfaces hidden ProofStrip on desktop) */}
                <div>
                  <p
                    className="font-mono uppercase text-slate-500 font-semibold"
                    style={{ fontSize: 11.5, letterSpacing: "0.1em", marginBottom: 10 }}
                  >
                    Verified Quality Standards
                  </p>
                  <div className="hx-proof-matrix">
                    {XL_COMPLIANCE_ITEMS.map((item) => (
                      <div key={`xl-proof-${item.code}`} className="hx-proof-cell">
                        <span
                          className="w-9 h-9 rounded-lg border border-slate-200 bg-slate-50 inline-flex items-center justify-center font-mono text-[11px] font-bold text-slate-800"
                          aria-hidden="true"
                        >
                          {item.code}
                        </span>
                        <div>
                          <h3
                            className="text-slate-900 font-semibold"
                            style={{ fontSize: 15, lineHeight: 1.25, margin: 0 }}
                          >
                            {item.title}
                          </h3>
                          <p
                            className="text-slate-500"
                            style={{ fontSize: 12.5, lineHeight: 1.4, marginTop: 2 }}
                          >
                            {item.meta}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column: Unified 2x3 Neutral Hairline Bento */}
              <div className="hx-adv-bento">
                {features.map((feature, idx) => {
                  const Icon = feature.icon;
                  return (
                    <div key={`xl-feat-${feature.title}`} className="hx-adv-cell">
                      <div className="flex items-center justify-between">
                        <span
                          className="w-10 h-10 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 inline-flex items-center justify-center"
                          aria-hidden="true"
                        >
                          <Icon size={19} strokeWidth={1.65} />
                        </span>
                        <span className="font-mono text-[11.5px] font-medium text-slate-400">
                          0{idx + 1}
                        </span>
                      </div>
                      <div>
                        <h3
                          className="text-slate-900 font-bold"
                          style={{
                            fontSize: 17.5,
                            lineHeight: 1.25,
                            letterSpacing: "-0.015em",
                            marginBottom: 6,
                          }}
                        >
                          {feature.title}
                        </h3>
                        <p
                          className="text-slate-600"
                          style={{ fontSize: 14, lineHeight: 1.55, margin: 0 }}
                        >
                          {feature.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
