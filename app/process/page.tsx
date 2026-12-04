import type { Metadata } from "next";
import Link from "next/link";
<<<<<<< HEAD
import { ArrowRight, CircleCheck } from "lucide-react";
=======
import { ArrowRight, CheckCircle2 } from "lucide-react";
>>>>>>> 55b88f9cefbd3ed98e149e20217300e6b30bd0a3

export const metadata: Metadata = {
  title: "Our Process",
  description:
    "Discover Metalplanz's rigorous 6-step engineering process: from consultation and design through manufacturing, quality assurance, and global delivery.",
};

const steps = [
  {
<<<<<<< HEAD
    num: "01",
    phase: "Discover",
    title: "Initial Consultation",
    icon: "💬",
    desc: "We start by deeply understanding your project requirements, timeline, and technical specifications. Our engineers work directly with your team to define the optimal approach.",
    details: [
      "Technical requirements review",
      "Material selection advisory",
      "Feasibility and cost analysis",
      "Timeline and milestone planning",
      "NDA and project agreement",
    ],
    duration: "1–3 Days",
  },
  {
    num: "02",
    phase: "Design",
    title: "Engineering Design",
    icon: "📐",
    desc: "Our CAD/CAM design team develops detailed technical drawings, 3D models, and engineering calculations to validate the design before a single cut is made.",
    details: [
      "3D CAD model development",
      "FEA structural analysis",
      "Tolerance and fit analysis",
      "Design for Manufacture review",
      "Client approval sign-off",
    ],
    duration: "2–7 Days",
  },
  {
    num: "03",
    phase: "Prototype",
    title: "Prototype & Validation",
    icon: "🔬",
    desc: "For critical and complex components, we produce prototype samples for physical testing and client review before committing to full production runs.",
    details: [
      "First Article Inspection (FAI)",
      "Dimensional verification",
      "Material certificate review",
      "Client sample approval",
      "Process freeze documentation",
    ],
    duration: "3–10 Days",
  },
  {
    num: "04",
    phase: "Manufacture",
    title: "Precision Manufacturing",
    icon: "⚙️",
    desc: "Full-scale production using our advanced CNC machining centres, fabrication bays, and specialist equipment — all under continuous quality monitoring.",
    details: [
      "5-axis CNC machining",
      "Robotic welding systems",
      "In-process dimensional checks",
      "Surface treatment application",
      "Sub-assembly and integration",
    ],
    duration: "Varies by Order",
  },
  {
    num: "05",
    phase: "QA",
    title: "Quality Assurance",
    icon: "✅",
    desc: "Every product undergoes rigorous multi-stage quality inspection including dimensional checks, material verification, and NDT testing before release.",
    details: [
      "CMM dimensional inspection",
      "NDT testing (UT, MT, PT)",
      "Hydrostatic pressure testing",
      "Surface finish inspection",
      "Full traceability documentation",
    ],
    duration: "1–5 Days",
  },
  {
    num: "06",
    phase: "Deliver",
    title: "Global Delivery",
    icon: "🚀",
    desc: "Secure, efficient logistics managed by our experienced shipping team, with real-time tracking from our facility to your site anywhere in the world.",
    details: [
      "Custom packaging & protection",
      "Export documentation",
      "Real-time shipment tracking",
      "Duty & customs support",
      "On-site delivery confirmation",
    ],
=======
    num: "01", phase: "Discover", title: "Initial Consultation", icon: "💬",
    desc: "We start by deeply understanding your project requirements, timeline, and technical specifications. Our engineers work directly with your team to define the optimal approach.",
    details: ["Technical requirements review", "Material selection advisory", "Feasibility and cost analysis", "Timeline and milestone planning", "NDA and project agreement"],
    duration: "1–3 Days",
  },
  {
    num: "02", phase: "Design", title: "Engineering Design", icon: "📐",
    desc: "Our CAD/CAM design team develops detailed technical drawings, 3D models, and engineering calculations to validate the design before a single cut is made.",
    details: ["3D CAD model development", "FEA structural analysis", "Tolerance and fit analysis", "Design for Manufacture review", "Client approval sign-off"],
    duration: "2–7 Days",
  },
  {
    num: "03", phase: "Prototype", title: "Prototype & Validation", icon: "🔬",
    desc: "For critical and complex components, we produce prototype samples for physical testing and client review before committing to full production runs.",
    details: ["First Article Inspection (FAI)", "Dimensional verification", "Material certificate review", "Client sample approval", "Process freeze documentation"],
    duration: "3–10 Days",
  },
  {
    num: "04", phase: "Manufacture", title: "Precision Manufacturing", icon: "⚙️",
    desc: "Full-scale production using our advanced CNC machining centres, fabrication bays, and specialist equipment — all under continuous quality monitoring.",
    details: ["5-axis CNC machining", "Robotic welding systems", "In-process dimensional checks", "Surface treatment application", "Sub-assembly and integration"],
    duration: "Varies by Order",
  },
  {
    num: "05", phase: "QA", title: "Quality Assurance", icon: "✅",
    desc: "Every product undergoes rigorous multi-stage quality inspection including dimensional checks, material verification, and NDT testing before release.",
    details: ["CMM dimensional inspection", "NDT testing (UT, MT, PT)", "Hydrostatic pressure testing", "Surface finish inspection", "Full traceability documentation"],
    duration: "1–5 Days",
  },
  {
    num: "06", phase: "Deliver", title: "Global Delivery", icon: "🚀",
    desc: "Secure, efficient logistics managed by our experienced shipping team, with real-time tracking from our facility to your site anywhere in the world.",
    details: ["Custom packaging & protection", "Export documentation", "Real-time shipment tracking", "Duty & customs support", "On-site delivery confirmation"],
>>>>>>> 55b88f9cefbd3ed98e149e20217300e6b30bd0a3
    duration: "3–21 Days",
  },
];

export default function ProcessPage() {
  return (
<<<<<<< HEAD
    <main style={{ minHeight: "100vh", paddingTop: 80, backgroundColor: "#ffffff" }}>
      <div style={{ height: 20 }} />

      {/* Hero */}
      <section
        style={{
          position: "relative",
          padding: "clamp(40px,7vw,60px) clamp(20px,5vw,24px) clamp(60px,8vw,100px)",
          backgroundColor: "#ffffff",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: "radial-gradient(#e8720a10 1px, transparent 1px)",
            backgroundSize: "32px 32px",
            opacity: 0.5,
          }}
        />
        <div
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
        <div style={{ maxWidth: 1280, margin: "0 auto", position: "relative", zIndex: 10 }}>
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
              Our proven 6-step methodology ensures every project is delivered with precision,
              on schedule, and to specification — every single time.
=======
    <main style={{ minHeight: "100vh", paddingTop: "80px", backgroundColor: "#ffffff" }}>
      <div style={{ height: "20px" }} />

      {/* ── Hero ── */}
      <section style={{ position: "relative", padding: "clamp(40px,7vw,60px) clamp(20px,5vw,24px) clamp(60px,8vw,100px)", backgroundColor: "#ffffff", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(#e8720a10 1px, transparent 1px)", backgroundSize: "32px 32px", opacity: 0.5 }} />
        <div style={{ position: "absolute", top: 0, left: "25%", width: "500px", height: "500px", backgroundColor: "rgba(232, 114, 10, 0.05)", borderRadius: "50%", filter: "blur(100px)" }} />
        <div style={{ maxWidth: "1280px", margin: "0 auto", position: "relative", zIndex: 10 }}>
          <div style={{ maxWidth: "896px" }}>
            <div style={{
              display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "8px",
              padding: "8px 20px", backgroundColor: "rgba(232, 114, 10, 0.08)",
              border: "1.5px solid rgba(232, 114, 10, 0.35)", borderRadius: "100px",
              fontSize: "11px", fontWeight: 700, color: "#e8720a",
              textTransform: "uppercase", letterSpacing: "0.15em",
              fontFamily: "JetBrains Mono, monospace", marginBottom: "24px",
              paddingRight: "calc(20px - 0.15em)",
            }}>How We Work</div>
            <h1 style={{ fontSize: "clamp(32px, 8vw, 64px)", lineHeight: 1.1, fontWeight: 800, color: "#0f172a", marginBottom: "20px", letterSpacing: "-0.02em" }}>
              A Process Built for{" "}
              <span style={{ background: "linear-gradient(135deg, #0f172a 0%, #e8720a 50%, #ff8c2a 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                Perfection
              </span>
            </h1>
            <p style={{ fontSize: "clamp(15px,3vw,20px)", lineHeight: 1.6, color: "#64748b", maxWidth: "768px" }}>
              Our proven 6-step methodology ensures every project is delivered with precision, on schedule, and to specification — every single time.
>>>>>>> 55b88f9cefbd3ed98e149e20217300e6b30bd0a3
            </p>
          </div>
        </div>
      </section>

<<<<<<< HEAD
      {/* Process Steps */}
      <section
        id="qc"
        style={{
          padding: "clamp(48px,8vw,80px) clamp(16px,4vw,24px) clamp(60px,10vw,120px)",
          backgroundColor: "#ffffff",
        }}
      >
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          {/* Mobile Timeline */}
          <div
            className="flex flex-col md:hidden"
            style={{ position: "relative", paddingLeft: 52 }}
          >
            <div
              style={{
                position: "absolute",
                left: 19,
                top: 18,
                bottom: 18,
                width: 2,
                background:
                  "linear-gradient(to bottom, #e8720a 0%, rgba(232,114,10,0.15) 100%)",
              }}
            />
            {steps.map((step, i) => (
              <div
                key={step.num}
                style={{
                  position: "relative",
                  marginBottom: i === steps.length - 1 ? 0 : 28,
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    left: -40,
                    top: 18,
                    width: 38,
                    height: 38,
                    borderRadius: "50%",
                    background: "#fff",
                    border: "2px solid #e8720a",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    boxShadow: "0 0 0 5px rgba(232,114,10,0.08)",
                    zIndex: 10,
                  }}
                >
                  <span
                    style={{
                      fontFamily: "monospace",
                      fontSize: 11,
                      fontWeight: 800,
                      color: "#e8720a",
                    }}
                  >
                    {step.num}
                  </span>
                </div>

                <div
                  style={{
                    backgroundColor: "#fff",
                    borderRadius: 20,
                    border: "1px solid #e2e8f0",
                    overflow: "hidden",
                    boxShadow: "0 4px 16px rgba(0,0,0,0.05)",
                  }}
                >
                  <div
                    style={{
                      padding: "14px 18px",
                      background:
                        "linear-gradient(135deg, #f8fafc 0%, rgba(232,114,10,0.04) 100%)",
                      borderBottom: "1px solid #f1f5f9",
                      display: "flex",
                      alignItems: "center",
                      gap: 12,
                    }}
                  >
                    <span style={{ fontSize: 26, lineHeight: 1, flexShrink: 0 }}>
                      {step.icon}
                    </span>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <p
                        style={{
                          fontFamily: "JetBrains Mono, monospace",
                          fontSize: 9,
                          color: "#e8720a",
                          textTransform: "uppercase",
                          letterSpacing: "0.15em",
                          marginBottom: 2,
                        }}
                      >
                        {step.phase}
                      </p>
                      <h2
                        style={{
                          fontSize: 16,
                          fontWeight: 800,
                          color: "#0f172a",
                          lineHeight: 1.25,
                          margin: 0,
                        }}
                      >
                        {step.title}
                      </h2>
                    </div>
                    <div
                      style={{
                        flexShrink: 0,
                        backgroundColor: "rgba(232,114,10,0.08)",
                        border: "1px solid rgba(232,114,10,0.2)",
                        borderRadius: 8,
                        padding: "4px 8px",
                        fontSize: 9,
                        fontWeight: 700,
                        color: "#e8720a",
                        fontFamily: "JetBrains Mono, monospace",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {step.duration}
                    </div>
                  </div>
                  <div style={{ padding: "16px 18px 18px" }}>
                    <p
                      style={{
                        fontSize: 13.5,
                        color: "#64748b",
                        lineHeight: 1.65,
                        marginBottom: 14,
                      }}
                    >
                      {step.desc}
                    </p>
                    <div
                      style={{
                        backgroundColor: "#f8fafc",
                        borderRadius: 12,
                        padding: "12px 14px",
                        border: "1px solid #f1f5f9",
                        display: "flex",
                        flexDirection: "column",
                        gap: 8,
                      }}
                    >
                      {step.details.map((d) => (
                        <div
                          key={d}
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: 9,
                            fontSize: 12.5,
                            color: "#475569",
                          }}
                        >
                          <CircleCheck
                            size={13}
                            style={{ color: "#e8720a", flexShrink: 0 }}
                          />
                          {d}
=======
      {/* ── Process Steps ── */}
      <section style={{ padding: "clamp(48px,8vw,80px) clamp(16px,4vw,24px) clamp(60px,10vw,120px)", backgroundColor: "#ffffff" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>

          {/* ─── MOBILE: vertical connecting timeline (hidden on md+) ─── */}
          <div className="flex flex-col md:hidden" style={{ position: "relative", paddingLeft: "52px" }}>
            {/* Orange gradient connector line */}
            <div style={{
              position: "absolute", left: "19px", top: "18px", bottom: "18px",
              width: "2px",
              background: "linear-gradient(to bottom, #e8720a 0%, rgba(232,114,10,0.15) 100%)",
            }} />

            {steps.map((step, i) => (
              <div key={step.num} style={{ position: "relative", marginBottom: i < steps.length - 1 ? "28px" : "0" }}>
                {/* Step circle node */}
                <div style={{
                  position: "absolute", left: "-40px", top: "18px",
                  width: "38px", height: "38px", borderRadius: "50%",
                  background: "#fff", border: "2px solid #e8720a",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  boxShadow: "0 0 0 5px rgba(232,114,10,0.08)",
                  zIndex: 10,
                }}>
                  <span style={{ fontFamily: "monospace", fontSize: "11px", fontWeight: 800, color: "#e8720a" }}>{step.num}</span>
                </div>

                {/* Step card */}
                <div style={{ backgroundColor: "#fff", borderRadius: "20px", border: "1px solid #e2e8f0", overflow: "hidden", boxShadow: "0 4px 16px rgba(0,0,0,0.05)" }}>
                  {/* Card header row */}
                  <div style={{
                    padding: "14px 18px",
                    background: "linear-gradient(135deg, #f8fafc 0%, rgba(232,114,10,0.04) 100%)",
                    borderBottom: "1px solid #f1f5f9",
                    display: "flex", alignItems: "center", gap: "12px",
                  }}>
                    <span style={{ fontSize: "26px", lineHeight: 1, flexShrink: 0 }}>{step.icon}</span>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <p style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "9px", color: "#e8720a", textTransform: "uppercase", letterSpacing: "0.15em", marginBottom: "2px" }}>
                        {step.phase}
                      </p>
                      <h2 style={{ fontSize: "16px", fontWeight: 800, color: "#0f172a", lineHeight: 1.25, margin: 0 }}>{step.title}</h2>
                    </div>
                    {/* Duration badge */}
                    <div style={{
                      flexShrink: 0,
                      backgroundColor: "rgba(232,114,10,0.08)", border: "1px solid rgba(232,114,10,0.2)",
                      borderRadius: "8px", padding: "4px 8px",
                      fontSize: "9px", fontWeight: 700, color: "#e8720a",
                      fontFamily: "JetBrains Mono, monospace", whiteSpace: "nowrap",
                    }}>
                      {step.duration}
                    </div>
                  </div>

                  {/* Card body */}
                  <div style={{ padding: "16px 18px 18px" }}>
                    <p style={{ fontSize: "13.5px", color: "#64748b", lineHeight: 1.65, marginBottom: "14px" }}>{step.desc}</p>
                    {/* Checklist */}
                    <div style={{
                      backgroundColor: "#f8fafc", borderRadius: "12px",
                      padding: "12px 14px", border: "1px solid #f1f5f9",
                      display: "flex", flexDirection: "column", gap: "8px",
                    }}>
                      {step.details.map((detail) => (
                        <div key={detail} style={{ display: "flex", alignItems: "center", gap: "9px", fontSize: "12.5px", color: "#475569" }}>
                          <CheckCircle2 size={13} style={{ color: "#e8720a", flexShrink: 0 }} />
                          {detail}
>>>>>>> 55b88f9cefbd3ed98e149e20217300e6b30bd0a3
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

<<<<<<< HEAD
          {/* Desktop Cards */}
          <div className="hidden md:flex flex-col" style={{ gap: 32 }}>
=======
          {/* ─── DESKTOP: original 3-column grid (visible on md+) ─── */}
          <div className="hidden md:flex flex-col" style={{ gap: "32px" }}>
>>>>>>> 55b88f9cefbd3ed98e149e20217300e6b30bd0a3
            {steps.map((step) => (
              <div
                key={step.num}
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
<<<<<<< HEAD
                  gap: 40,
                  alignItems: "start",
                  backgroundColor: "#ffffff",
                  borderRadius: 24,
                  padding: 40,
                  border: "1px solid #e2e8f0",
=======
                  gap: "40px", alignItems: "start",
                  backgroundColor: "#ffffff", borderRadius: "24px",
                  padding: "40px", border: "1px solid #e2e8f0",
>>>>>>> 55b88f9cefbd3ed98e149e20217300e6b30bd0a3
                  boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.05)",
                  transition: "all 0.3s ease",
                }}
              >
<<<<<<< HEAD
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
=======
                <div style={{ display: "flex", gap: "20px", alignItems: "flex-start" }}>
                  <div style={{ width: "64px", height: "64px", borderRadius: "16px", backgroundColor: "rgba(232, 114, 10, 0.08)", border: "1.5px solid rgba(232, 114, 10, 0.2)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <span style={{ fontFamily: "monospace", fontWeight: 700, color: "#e8720a", fontSize: "14px" }}>{step.num}</span>
                  </div>
                  <div>
                    <p style={{ fontFamily: "monospace", fontSize: "11px", color: "#e8720a", textTransform: "uppercase", letterSpacing: "0.15em", marginBottom: "4px" }}>{step.phase}</p>
                    <p style={{ fontSize: "12px", color: "#64748b" }}>{step.duration}</p>
                  </div>
                </div>
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "20px" }}>
                    <span style={{ fontSize: "32px" }}>{step.icon}</span>
                    <h2 style={{ fontSize: "24px", fontWeight: 800, color: "#0f172a" }}>{step.title}</h2>
                  </div>
                  <p style={{ fontSize: "15px", color: "#64748b", lineHeight: 1.6 }}>{step.desc}</p>
                </div>
                <div style={{ padding: "24px", backgroundColor: "#f8fafc", borderRadius: "16px", border: "1px solid #f1f5f9" }}>
                  <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                    {step.details.map((detail) => (
                      <div key={detail} style={{ display: "flex", alignItems: "center", gap: "12px", fontSize: "13px", color: "#475569" }}>
                        <CheckCircle2 size={14} style={{ color: "#e8720a", flexShrink: 0 }} />
                        {detail}
>>>>>>> 55b88f9cefbd3ed98e149e20217300e6b30bd0a3
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
<<<<<<< HEAD
        </div>
      </section>

      {/* CTA */}
      <section
        style={{
          padding: "clamp(64px,8vw,120px) clamp(16px,4vw,24px)",
          backgroundColor: "#f8fafc",
          borderTop: "1px solid #e2e8f0",
        }}
      >
        <div style={{ maxWidth: 896, margin: "0 auto", textAlign: "center" }}>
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
              Let&apos;s begin with a free consultation. Our engineers are ready to review your
              requirements and provide expert guidance.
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
=======

        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{ padding: "clamp(64px,8vw,120px) clamp(16px,4vw,24px)", backgroundColor: "#f8fafc", borderTop: "1px solid #e2e8f0" }}>
        <div style={{ maxWidth: "896px", margin: "0 auto", textAlign: "center" }}>
          <div style={{ backgroundColor: "#ffffff", borderRadius: "clamp(24px,4vw,40px)", padding: "clamp(36px,5vw,64px) clamp(24px,4vw,48px)", border: "1.5px solid rgba(232, 114, 10, 0.15)", position: "relative", overflow: "hidden", boxShadow: "0 20px 40px -10px rgba(0, 0, 0, 0.1)" }}>
            <div style={{ position: "absolute", top: 0, right: 0, width: "256px", height: "256px", backgroundColor: "rgba(232, 114, 10, 0.05)", borderRadius: "50%", filter: "blur(60px)" }} />
            <h2 style={{ fontSize: "clamp(24px, 5vw, 40px)", lineHeight: 1.2, fontWeight: 800, color: "#0f172a", marginBottom: "20px" }}>
              Ready to Start{" "}<span style={{ color: "#e8720a" }}>Your Project?</span>
            </h2>
            <p style={{ fontSize: "clamp(14px,2.5vw,17px)", color: "#64748b", lineHeight: 1.6, marginBottom: "32px", maxWidth: "640px", marginLeft: "auto", marginRight: "auto" }}>
              Let&apos;s begin with a free consultation. Our engineers are ready to review your requirements and provide expert guidance.
            </p>
            <Link href="/contact" className="btn-primary" style={{ padding: "16px 40px", fontSize: "16px", borderRadius: "12px", display: "inline-flex", alignItems: "center", gap: "10px" }}>
>>>>>>> 55b88f9cefbd3ed98e149e20217300e6b30bd0a3
              Schedule a Consultation <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
