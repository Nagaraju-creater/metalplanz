"use client";
import { useState, useEffect, useRef } from "react";
import { motion, useInView, animate, useReducedMotion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import {
  Compass,
  Flame,
  Layers,
  Hammer,
  Cog,
  Box,
  Wrench,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import {
  Button,
  MP_EASE,
  SectionHeader,
  Stat,
} from "@/components/ui/MobileSystem";

const MOBILE_ABOUT_STATS = [
  { value: 5480, suffix: "+", label: "Projects Delivered" },
  { value: 40, suffix: "+", label: "Countries Served" },
  { value: 8, suffix: "", label: "Core Sectors" },
];

const MOBILE_CAPABILITIES = [
  { name: "R&D and Design Support", icon: Compass },
  { name: "Investment Casting", icon: Flame },
  { name: "Sand Casting", icon: Layers },
  { name: "Forging", icon: Hammer },
  { name: "Precision Machining", icon: Cog },
  { name: "HPDC", icon: Box },
  { name: "Pipes & Fittings", icon: Wrench },
];

const capabilities = [
  { name: "R&D and Design Support", color: "#6366f1" },
  { name: "Investment Casting", color: "#3b82f6" },
  { name: "Sand Casting", color: "#8b5cf6" },
  { name: "Forging", color: "#e8720a" },
  { name: "Precision Machined", color: "#10b981" },
  { name: "HPDC", color: "#06b6d4" },
  { name: "Pipes & Fittings", color: "#ef4444" },
];

const stats = [
  { value: 185, suffix: "+", label: "Projects Completed", color: "#10b981" },
  { value: 18, suffix: "+", label: "Global Clients", color: "#3b82f6" },
  { value: 5, suffix: "+", label: "Years Experience", color: "#e8720a" },
];

const XL_CAPABILITY_NOTES: Record<string, string> = {
  "R&D and Design Support":
    "FEA stress simulation, solidification modeling, and pattern gating design.",
  "Investment Casting":
    "Lost-wax ceramic shell components held to ISO 8062 ±0.1mm repeatability.",
  "Sand Casting":
    "Green-sand and resin-bonded heavy iron & steel housings with high structural mass.",
  Forging:
    "Closed- and open-die hot forgings engineered for dense, continuous grain flow.",
  "Precision Machining":
    "Multi-face 5-axis simultaneous milling, boring, and automated CMM inspection.",
  HPDC:
    "High-pressure aluminum die castings with thin-wall ribs and integral thermal paths.",
  "Pipes & Fittings":
    "Pressure-tested flanges, manifold couplings, and industrial fluid connectors.",
};

function StatCounter({
  value,
  suffix,
  label,
  color,
}: {
  value: number;
  suffix: string;
  label: string;
  color: string;
}) {
  const [display, setDisplay] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, value, {
      duration: 2,
      ease: "easeOut",
      onUpdate: (latest) => setDisplay(Math.floor(latest)),
    });
    return () => controls.stop();
  }, [inView, value]);

  return (
    <div ref={ref} style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
      <div
        style={{
          fontSize: "28px",
          fontWeight: 900,
          color,
          lineHeight: 1,
        }}
      >
        {display}
        {suffix}
      </div>
      <div
        style={{
          fontSize: "9px",
          fontWeight: 800,
          color: "#94a3b8",
          textTransform: "uppercase",
          letterSpacing: "0.05em",
          lineHeight: 1.2,
        }}
      >
        {label}
      </div>
    </div>
  );
}

export default function AboutPreview() {
  const [hovered, setHovered] = useState<number | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % capabilities.length);
    }, 2000);
    return () => clearInterval(timer);
  }, [shouldReduceMotion]);

  return (
    <section className="bg-white overflow-hidden">
      {/* Mobile View (<1024px): clean typographic hierarchy, hairline stat bar, quiet 2-col capability rows */}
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
        <motion.div
          initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 0.3, ease: MP_EASE }}
        >
          <SectionHeader
            eyebrow="Get To Know Us"
            hideEyebrowMobile
            title="Your Trusted Manufacturing Partner"
          />

          <p
            className="text-slate-600 font-normal"
            style={{
              fontSize: 16,
              lineHeight: 1.6,
              maxWidth: "46ch",
              marginTop: -8,
              marginBottom: 18,
            }}
          >
            Metalplanz delivers precision metal casting, forging, and machining
            supply chains engineered for demanding global industries.
          </p>

          <div
            className="mob-callout-box max-md:bg-slate-50 max-md:border max-md:border-slate-200 max-md:border-l-[3px] max-md:border-l-accent max-md:rounded-[12px] md:border-l-2 md:border-accent"
            style={{ marginBottom: 22 }}
          >
            <span className="mob-callout-eyebrow hidden max-md:block font-semibold text-slate-600 text-[13px] leading-[1.2]">
              Strategic partnership
            </span>
            <p
              className="text-slate-900 font-medium m-0 max-md:text-[15px]"
              style={{
                fontSize: 16,
                lineHeight: 1.5,
              }}
            >
              Strategic Partnership for Engineered Components
            </p>
          </div>

          <div style={{ marginBottom: 28 }}>
            <Button variant="secondary" href="/about" fullWidth>
              Discover Our Story
            </Button>
          </div>

          {/* 3-Column Hairline-Divided Stats Row (aligned baseline & tabular-nums) */}
          <div
            className="grid grid-cols-3 border border-slate-200 bg-slate-50/70 divide-x divide-slate-200 items-stretch"
            style={{ borderRadius: 16, marginBottom: 28 }}
          >
            {MOBILE_ABOUT_STATS.map((s) => (
              <Stat
                key={`mob-${s.label}`}
                value={s.value}
                suffix={s.suffix}
                label={s.label}
              />
            ))}
          </div>

          {/* Capabilities: clean horizontal scroll chips (<md) / aligned grid (md+) */}
          <div>
            <span
              className="block md:uppercase max-md:normal-case font-semibold text-slate-500 max-md:text-slate-600 max-md:text-[13px] md:text-[12px] max-md:tracking-normal md:tracking-[0.08em]"
              style={{
                lineHeight: 1.2,
                marginBottom: 12,
              }}
            >
              Core capabilities
            </span>

            <div className="relative max-md:-mx-5">
              <ul
                className="max-md:flex max-md:overflow-x-auto max-md:snap-x max-md:no-scrollbar max-md:px-5 max-md:pr-10 md:grid md:grid-cols-2 md:auto-rows-fr list-none"
                style={{ gap: 8, paddingTop: 0, paddingBottom: 0, margin: 0 }}
              >
                {MOBILE_CAPABILITIES.map((cap, idx) => {
                  const Icon = cap.icon;
                  return (
                    <li
                      key={cap.name}
                      className={`mob-cap-chip h-full min-h-11 flex items-center border border-slate-200 bg-white max-md:bg-slate-50/80 max-md:shrink-0 max-md:snap-start max-md:gap-2 md:gap-[6px] ${
                        idx === 0 ? "md:col-span-2" : ""
                      }`}
                      style={{
                        borderRadius: 12,
                      }}
                    >
                      <Icon
                        size={15}
                        strokeWidth={1.5}
                        aria-hidden="true"
                        className="text-slate-700 max-md:text-blue-700 shrink-0"
                      />
                      <span
                        className="text-slate-800 font-medium whitespace-nowrap max-md:text-[13px] md:text-[14px]"
                        style={{
                          lineHeight: 1.25,
                          letterSpacing: "-0.015em",
                        }}
                      >
                        {cap.name}
                      </span>
                    </li>
                  );
                })}
              </ul>
              <div
                aria-hidden="true"
                className="pointer-events-none hidden max-md:block absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-white via-white/85 to-transparent"
              />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Tablet/Small-Desktop View (1024px..1279px pixel-identical) */}
      <div
        className="hidden lg:block xl:hidden"
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          paddingTop: "100px",
          paddingBottom: "120px",
          paddingLeft: "24px",
          paddingRight: "24px",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: "80px",
            alignItems: "center",
          }}
        >
          {/* Left Graphic: 3D Hexagonal Orbit */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            style={{
              position: "relative",
              width: "100%",
              maxWidth: "560px",
              aspectRatio: "1/1.1",
              margin: "0 auto",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "40px",
              backgroundColor: "rgba(255, 255, 255, 0.4)",
              backdropFilter: "blur(8px)",
              borderRadius: "60px",
              border: "1px solid #f1f5f9",
              boxShadow:
                "0 40px 100px -20px rgba(0,0,0,0.05), inset 0 2px 20px rgba(255,255,255,0.8)",
              perspective: "1500px",
              zIndex: 10,
            }}
          >
            {/* Center Logo Hub */}
            <div
              style={{
                position: "relative",
                zIndex: 30,
                width: "160px",
                height: "160px",
                backgroundColor: "white",
                borderRadius: "50%",
                overflow: "hidden",
                boxShadow:
                  "0 25px 60px -12px rgba(0,0,0,0.18), inset 0 4px 12px rgba(0,0,0,0.06)",
                border: "1px solid #f8fafc",
                transform: "translateZ(30px)",
              }}
            >
              <Image
                src="/logo-v2.png"
                alt="Metalplanz Logo"
                fill
                sizes="160px"
                className="object-cover"
              />
              <div className="absolute inset-0 border-2 border-accent/20 rounded-full animate-pulse-glow" />
            </div>

            {/* 7 Orbiting Hexagons */}
            <div style={{ position: "absolute", inset: 0, transformStyle: "preserve-3d" }}>
              {capabilities.map((item, idx) => {
                const angle =
                  (Math.PI / 180) * (idx * (360 / capabilities.length) - 90);
                const left = 50 + 42 * Math.cos(angle);
                const top = 50 + 38 * Math.sin(angle);
                const isHovered = hovered === idx;
                const isActive = idx === activeIndex || isHovered;

                return (
                  <motion.div
                    key={idx}
                    style={{
                      position: "absolute",
                      zIndex: isHovered ? 100 : 40,
                      left: `${left}%`,
                      top: `${top}%`,
                      width: "110px",
                      height: "96px",
                      transform: "translate(-50%, -50%)",
                      cursor: "pointer",
                      transformStyle: "preserve-3d",
                      pointerEvents: "auto",
                    }}
                    onMouseEnter={() => setHovered(idx)}
                    onMouseLeave={() => setHovered(null)}
                  >
                    <div
                      style={{
                        position: "absolute",
                        inset: 4,
                        backgroundColor: "#0f172a",
                        filter: "blur(8px)",
                        opacity: 0.4,
                        transform: "translateZ(-15px)",
                        clipPath:
                          "polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)",
                      }}
                    />
                    <div
                      style={{
                        width: "100%",
                        height: "100%",
                        backgroundColor: isActive ? item.color : "#0f172a",
                        clipPath:
                          "polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        padding: "12px",
                        textAlign: "center",
                        transition: "all 0.6s cubic-bezier(0.19, 1, 0.22, 1)",
                        boxShadow: isActive
                          ? `0 35px 70px ${item.color}66, inset 0 0 20px rgba(255,255,255,0.3)`
                          : "0 20px 40px rgba(0,0,0,0.35)",
                        transform: isHovered
                          ? "translateZ(70px) rotateX(15deg) rotateY(15deg)"
                          : isActive
                            ? "translateZ(40px) rotateX(12deg) rotateY(8deg)"
                            : "translateZ(20px) rotateX(10deg) rotateY(-5deg)",
                        border: isActive
                          ? "2px solid rgba(255,255,255,0.5)"
                          : "1px solid rgba(255,255,255,0.15)",
                      }}
                    >
                      <span
                        style={{
                          color: "white",
                          fontWeight: 900,
                          fontSize: "10px",
                          lineHeight: "1.1",
                          transition: "all 0.5s ease",
                          textShadow: isActive
                            ? `0 0 10px #fff, 0 0 20px ${item.color}`
                            : "none",
                          transform: isActive ? "scale(1.15)" : "scale(1)",
                          display: "block",
                        }}
                      >
                        {item.name}
                      </span>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Floating Experience Badge */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 1, duration: 0.8 }}
              viewport={{ once: true }}
              style={{
                position: "absolute",
                bottom: "-15px",
                right: "-15px",
                zIndex: 20,
                backgroundColor: "#ff7244",
                color: "white",
                padding: "16px 20px",
                borderRadius: "20px",
                boxShadow:
                  "0 15px 35px -8px rgba(232, 114, 10, 0.4), inset 0 2px 8px rgba(255,255,255,0.3)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                minWidth: "100px",
                transform: "translateZ(60px) rotateX(5deg) rotateY(-15deg)",
              }}
              className="animate-float"
            >
              <span style={{ fontSize: "32px", fontWeight: 900, lineHeight: 1 }}>5</span>
              <span
                style={{
                  fontSize: "9px",
                  fontWeight: 800,
                  textTransform: "uppercase",
                  letterSpacing: "0.08em",
                  textAlign: "center",
                }}
              >
                Years
                <br />
                Experience
              </span>
            </motion.div>
          </motion.div>

          {/* Right Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            style={{ display: "flex", flexDirection: "column", gap: "32px" }}
          >
            <div>
              <span className="section-tag mb-4">Get To Know Us</span>
              <h2
                className="section-heading text-slate-900 mb-6"
                style={{ fontSize: "clamp(28px, 4vw, 44px)", lineHeight: "1.2" }}
              >
                Your Trusted <span className="text-accent">Manufacturing</span> Partner
              </h2>
              <p
                className="body-text"
                style={{ fontSize: "17px", lineHeight: "1.6", color: "#64748b" }}
              >
                Metalplanz is a global leader in precision engineering, delivering
                sustainable supply chain solutions built on five years of manufacturing
                excellence.
              </p>
            </div>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "28px",
                alignItems: "flex-start",
              }}
            >
              <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                <h3
                  style={{
                    fontSize: "18px",
                    fontWeight: 700,
                    color: "#0f172a",
                    borderLeft: "4px solid #ff7244",
                    paddingLeft: "16px",
                  }}
                >
                  Strategic Partnership for Engineered Components
                </h3>
                <Link
                  href="/about"
                  className="btn-primary hover:scale-105 transition-all duration-300 shadow-lg shadow-accent/25"
                  style={{
                    padding: "16px 48px",
                    fontSize: "16px",
                    borderRadius: "12px",
                    width: "fit-content",
                  }}
                >
                  Discover Our Story
                </Link>
              </div>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(3, 1fr)",
                  gap: "32px",
                  paddingTop: "32px",
                  marginTop: "12px",
                  borderTop: "1px solid #f1f5f9",
                  width: "100%",
                }}
              >
                {stats.map((s) => (
                  <StatCounter
                    key={s.label}
                    value={s.value}
                    suffix={s.suffix}
                    label={s.label}
                    color={s.color}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Desktop Integrated Engineering Manifesto (>=1280px) */}
      <div className="hidden xl:block">
        <div className="hx-band-white">
          <div className="hx-wrap">
            <div className="hx-about-grid">
              {/* Left Interactive Capability Index Panel */}
              <div className="hx-about-dark-panel">
                <div>
                  <div
                    className="flex items-center justify-between"
                    style={{ marginBottom: 14 }}
                  >
                    <span className="font-mono text-[11.5px] font-semibold uppercase tracking-[0.12em] text-slate-400">
                      Core Capability Stack
                    </span>
                    <span
                      className="font-mono text-[11px] font-medium text-accent rounded-full border border-accent/35 bg-accent/10"
                      style={{ padding: "3px 10px" }}
                    >
                      ISO 9001:2015
                    </span>
                  </div>

                  <div className="flex flex-col" style={{ gap: 8 }}>
                    {MOBILE_CAPABILITIES.map((cap, idx) => {
                      const CapIcon = cap.icon;
                      const isSel = idx === activeIndex;
                      return (
                        <button
                          key={`xl-cap-${cap.name}`}
                          type="button"
                          aria-pressed={isSel}
                          data-active={isSel ? "true" : "false"}
                          onMouseEnter={() => setHovered(idx)}
                          onMouseLeave={() => setHovered(null)}
                          onClick={() => setActiveIndex(idx)}
                          className="hx-about-cap-item focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                        >
                          <div className="flex items-center" style={{ gap: 12 }}>
                            <span
                              className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-colors"
                              style={{
                                backgroundColor: isSel
                                  ? "#e8720a"
                                  : "rgba(255,255,255,0.06)",
                                color: isSel ? "#ffffff" : "#cbd5e1",
                              }}
                              aria-hidden="true"
                            >
                              <CapIcon size={16} strokeWidth={1.6} />
                            </span>
                            <span
                              className="font-semibold text-[14px]"
                              style={{ color: isSel ? "#ffffff" : "#e2e8f0" }}
                            >
                              {cap.name}
                            </span>
                          </div>
                          <ArrowRight
                            size={14}
                            aria-hidden="true"
                            style={{
                              color: isSel ? "#ff9b42" : "#64748b",
                              opacity: isSel ? 1 : 0.45,
                            }}
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div
                  className="border-t border-white/10 flex items-start"
                  style={{ paddingTop: 14, gap: 10 }}
                >
                  <CheckCircle2
                    size={16}
                    className="text-accent shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <p
                    className="text-slate-300"
                    style={{ fontSize: 13.5, lineHeight: 1.5, margin: 0 }}
                  >
                    {
                      XL_CAPABILITY_NOTES[
                        MOBILE_CAPABILITIES[
                          hovered !== null ? hovered : activeIndex
                        ]?.name || "Investment Casting"
                      ]
                    }
                  </p>
                </div>
              </div>

              {/* Right Editorial Story & Hairline KPI Bar */}
              <div
                className="flex flex-col justify-between"
                style={{ gap: 28 }}
              >
                <div>
                  <p className="hx-eyebrow">Get To Know Us</p>
                  <h2 className="hx-h2" style={{ marginBottom: 16 }}>
                    Your Trusted{" "}
                    <span className="text-accent">Manufacturing</span> Partner
                  </h2>
                  <p
                    className="text-slate-600"
                    style={{ fontSize: 16, lineHeight: 1.65, marginBottom: 24 }}
                  >
                    Metalplanz delivers precision engineering and resilient global
                    supply chain solutions—combining 5+ years of plant operations
                    with over 200 combined engineering years across casting, forging,
                    and multi-axis CNC machining.
                  </p>

                  <div
                    className="border-l-2 border-accent bg-slate-50"
                    style={{
                      padding: "14px 18px",
                      borderRadius: "0 12px 12px 0",
                      marginBottom: 24,
                    }}
                  >
                    <p
                      className="text-slate-900 font-semibold"
                      style={{ fontSize: 15.5, lineHeight: 1.4, margin: 0 }}
                    >
                      Strategic Partnership for Engineered Components
                    </p>
                  </div>

                  <Link
                    href="/about"
                    className="group inline-flex items-center min-h-12 rounded-xl bg-[#e8720a] text-white font-semibold text-[15px] hover:bg-[#d46506] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                    style={{ padding: "12px 24px", gap: 10, textDecoration: "none" }}
                  >
                    <span>Discover Our Story</span>
                    <ArrowRight
                      size={16}
                      className="group-hover:translate-x-0.5 transition-transform"
                      aria-hidden="true"
                    />
                  </Link>
                </div>

                <div className="hx-about-kpis">
                  {stats.map((s) => (
                    <div key={`xl-kpi-${s.label}`} className="hx-about-kpi-cell">
                      <div
                        className="font-extrabold text-slate-900"
                        style={{
                          fontSize: 30,
                          lineHeight: 1.05,
                          fontVariantNumeric: "tabular-nums",
                          letterSpacing: "-0.02em",
                        }}
                      >
                        {s.value}
                        <span className="text-accent">{s.suffix}</span>
                      </div>
                      <p
                        className="text-slate-600 font-medium"
                        style={{ fontSize: 12.5, lineHeight: 1.35, marginTop: 6 }}
                      >
                        {s.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
