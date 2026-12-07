"use client";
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

const COMPACT_FEATURE_SUMMARIES: Record<string, string> = {
  "Quality Assurance": "ISO 9001 batch control.",
  "Advanced Tech": "5-axis CNC & foundries.",
  "Expert Engineering": "In-house DFM engineering.",
  "Global Logistics": "Air & sea global freight.",
  Sustainability: "Closed-loop alloy reuse.",
  "24/7 Support": "Dedicated support desk.",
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
    </section>
  );
}
