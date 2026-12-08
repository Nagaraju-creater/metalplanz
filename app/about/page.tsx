"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, animate, useReducedMotion } from "framer-motion";
import { ArrowRight, Sparkles, Target, Shield, Zap, Globe } from "lucide-react";
import { Button } from "@/components/ui/MobileSystem";

function RevealOnView({
  children,
  delayMs = 0,
  className = "",
}: {
  children: ReactNode;
  delayMs?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (shouldReduceMotion) {
      setVisible(true);
      return;
    }
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [shouldReduceMotion]);

  const isShown = shouldReduceMotion || visible;

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: isShown ? 1 : 0,
        transform: isShown ? "translate3d(0, 0, 0)" : "translate3d(0, 10px, 0)",
        transition: shouldReduceMotion
          ? "none"
          : `opacity 260ms cubic-bezier(0.22, 1, 0.36, 1) ${delayMs}ms, transform 260ms cubic-bezier(0.22, 1, 0.36, 1) ${delayMs}ms`,
      }}
    >
      {children}
    </div>
  );
}

const milestones = [
  {
    year: "2020",
    title: "Founded",
    desc: "Launched as a precision-focused workshop with a dedicated vision for quality engineering.",
  },
  {
    year: "2021",
    title: "Global Reach",
    desc: "Rapidly expanded operations to support international industrial clients.",
  },
  {
    year: "2022",
    title: "Scale & Tech",
    desc: "Integrated advanced multi-axis CNC systems for complex component delivery.",
  },
  {
    year: "2024",
    title: "Future-Ready",
    desc: "Currently delivering excellence to 40+ countries with state-of-the-art capability.",
  },
];

const stats = [
  { value: "0.01mm", numValue: 0.01, decimals: 2, unit: "mm", label: "Precision", sub: "Tolerance" },
  { value: "4+", numValue: 4, decimals: 0, unit: "+", label: "Expertise", sub: "Years" },
  { value: "40+", numValue: 40, decimals: 0, unit: "+", label: "Global Reach", sub: "Countries" },
  { value: "100%", numValue: 100, decimals: 0, unit: "%", label: "Quality Scale", sub: "Inspection" },
];

function MobileStatCell({
  stat,
  index,
}: {
  stat: (typeof stats)[number];
  index: number;
}) {
  const shouldReduceMotion = useReducedMotion();
  const [display, setDisplay] = useState(stat.numValue);
  const cellRef = useRef<HTMLDivElement>(null);
  const animatedRef = useRef(false);

  useEffect(() => {
    if (shouldReduceMotion || animatedRef.current) return;
    const el = cellRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    let controls: { stop: () => void } | null = null;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && !animatedRef.current) {
            animatedRef.current = true;
            observer.unobserve(entry.target);
            observer.disconnect();
            controls = animate(0, stat.numValue, {
              duration: 0.9,
              ease: [0.22, 1, 0.36, 1],
              onUpdate: (v) => setDisplay(v),
            });
            break;
          }
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      controls?.stop();
    };
  }, [stat.numValue, shouldReduceMotion]);

  const activeVal = shouldReduceMotion ? stat.numValue : display;
  const formatted =
    stat.decimals > 0
      ? activeVal.toFixed(stat.decimals)
      : String(Math.round(activeVal));

  const borderStyle: React.CSSProperties = {
    borderRight: index % 2 === 0 ? "1px solid #e2e8f0" : undefined,
    borderBottom: index < 2 ? "1px solid #e2e8f0" : undefined,
  };

  return (
    <div ref={cellRef} className="about-mob-stat-cell" style={borderStyle}>
      <div className="about-mob-stat-val">
        <span>{formatted}</span>
        <span className="about-mob-stat-unit">{stat.unit}</span>
      </div>
      <div className="about-mob-stat-label">{stat.label}</div>
      <div className="about-mob-stat-sub">{stat.sub}</div>
    </div>
  );
}

const principles = [
  {
    icon: Target,
    title: "Precision First",
    desc: "We engineering to tolerances that define industry standards. Accuracy is our core promise.",
  },
  {
    icon: Shield,
    title: "Unyielding Quality",
    desc: "Zero compromises. Every component that leaves our facility undergoes rigorous verification.",
  },
  {
    icon: Zap,
    title: "Agile Innovation",
    desc: "Investment in the latest multi-axis technology keeps us at the leading edge of fabrication.",
  },
  {
    icon: Globe,
    title: "Global Standard",
    desc: "Implementing world-class manufacturing protocols to serve industrial clients across 40+ countries.",
  },
];

export default function AboutPage() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="about-shell">
      <div className="hidden md:block" style={{ height: 20 }} />

      {/* Hero */}
      <section className="about-hero">
        <div style={{ position: "absolute", inset: 0, zIndex: 1 }}>
          <Image
            src="/hero/industrial-3.png"
            alt="Metal Engineering"
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-35 md:opacity-25"
          />
          <div
            aria-hidden="true"
            className="md:hidden absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(10, 14, 26, 0.72) 0%, rgba(10, 14, 26, 0.82) 55%, rgba(10, 14, 26, 0.95) 100%)",
            }}
          />
          <div
            aria-hidden="true"
            className="hidden md:block absolute inset-0"
            style={{
              background: "linear-gradient(to right, #0f172a 30%, transparent 100%)",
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
          <div style={{ maxWidth: 896 }}>
            <p className="md:hidden about-hero-eyebrow">About Metalplanz</p>

            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="hidden md:inline-flex"
              style={{
                alignItems: "center",
                gap: 8,
                padding: "8px 20px",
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
              About Metalplanz
            </motion.div>

            <motion.h1
              initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="about-hero-h1 max-md:!opacity-100 max-md:!transform-none"
            >
              Engineered on <br />
              <span className="text-[#e8720a] md:bg-gradient-to-br md:from-[#e8720a] md:to-[#ff8c2a] md:bg-clip-text md:[-webkit-text-fill-color:transparent]">
                Precision &amp; Trust
              </span>
            </motion.h1>

            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="about-hero-p max-md:!opacity-100 max-md:!transform-none"
            >
              Since 2020, we&apos;ve transformed from a focused fabrication shop into a global
              leader in precision metal solutions. Our journey is defined by pushing the limits
              of what&apos;s possible in modern engineering.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section id="story" className="about-story-section">
        {/* Mobile (<768px) */}
        <div className="md:hidden">
          <p className="about-mob-eyebrow">Our journey</p>
          <h2 className="about-mob-h2">
            Defining the Gold Standard{" "}
            <span className="text-slate-500">in Fabrication</span>
          </h2>
          <p className="about-mob-p">
            Metalplanz was founded with a singular belief: that manufacturing excellence
            shouldn&apos;t be a compromise. We rapidly evolved by prioritizing long-term
            client trust over short-term gains.
          </p>
          <p className="about-mob-p-last">
            Every component we craft reflects our obsession with accuracy. Our facility is
            more than just a shop—it&apos;s a hub of engineering innovation where complex
            challenges meet elegant solutions.
          </p>

          <div className="about-mob-timeline">
            <div aria-hidden="true" className="about-mob-timeline-track" />
            <div className="about-mob-timeline-list">
              {milestones.map((m, i) => {
                const isLatest = i === milestones.length - 1;
                return (
                  <RevealOnView key={`mob-${m.year}`} delayMs={i * 50}>
                    <div style={{ position: "relative" }}>
                      <div
                        aria-hidden="true"
                        className="about-mob-timeline-node"
                        style={{
                          backgroundColor: isLatest ? "#e8720a" : "#ffffff",
                          border: isLatest ? "2px solid #e8720a" : "2px solid #94a3b8",
                        }}
                      />
                      <span className="about-mob-timeline-year">{m.year}</span>
                      <h3 className="about-mob-timeline-title">{m.title}</h3>
                      <p className="about-mob-timeline-desc">{m.desc}</p>
                    </div>
                  </RevealOnView>
                );
              })}
            </div>
          </div>
        </div>

        {/* Desktop (>=768px pixel-identical) */}
        <div className="hidden md:block" style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
              gap: 80,
              alignItems: "center",
            }}
          >
            <div>
              <div
                style={{
                  display: "inline-flex",
                  padding: "8px 20px",
                  backgroundColor: "rgba(15, 23, 42, 0.05)",
                  borderRadius: 100,
                  fontSize: 12,
                  fontWeight: 800,
                  color: "#0f172a",
                  textTransform: "uppercase",
                  letterSpacing: "0.15em",
                  marginBottom: 32,
                }}
              >
                Our Journey
              </div>
              <h2
                style={{
                  fontSize: 48,
                  lineHeight: 1.1,
                  fontWeight: 900,
                  color: "#0f172a",
                  marginBottom: 32,
                  letterSpacing: "-0.02em",
                }}
              >
                Defining the <span style={{ color: "#e8720a" }}>Gold Standard</span> in
                Fabrication
              </h2>
              <p
                style={{
                  fontSize: 19,
                  lineHeight: 1.7,
                  color: "#64748b",
                  marginBottom: 32,
                }}
              >
                Metalplanz was founded with a singular belief: that manufacturing excellence
                shouldn&apos;t be a compromise. We rapidly evolved by prioritizing long-term
                client trust over short-term gains.
              </p>
              <p style={{ fontSize: 19, lineHeight: 1.7, color: "#64748b" }}>
                Every component we craft reflects our obsession with accuracy. Our facility is
                more than just a shop—it&apos;s a hub of engineering innovation where complex
                challenges meet elegant solutions.
              </p>
            </div>

            <div style={{ position: "relative" }}>
              <div
                style={{
                  position: "absolute",
                  left: 23,
                  top: 24,
                  bottom: 24,
                  width: 2,
                  background: "linear-gradient(to bottom, #e8720a, rgba(232, 114, 10, 0.1))",
                }}
              />
              <div style={{ display: "flex", flexDirection: "column", gap: 44 }}>
                {milestones.map((m, i) => (
                  <motion.div
                    key={m.year}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    style={{
                      display: "flex",
                      gap: 32,
                      position: "relative",
                      paddingLeft: 56,
                    }}
                  >
                    <div
                      style={{
                        position: "absolute",
                        left: 8,
                        top: 4,
                        width: 32,
                        height: 32,
                        borderRadius: "50%",
                        backgroundColor: "#ffffff",
                        border: "3px solid #e8720a",
                        zIndex: 2,
                        boxShadow: "0 0 0 8px rgba(232, 114, 10, 0.1)",
                      }}
                    />
                    <div>
                      <span
                        style={{
                          fontSize: 14,
                          fontWeight: 900,
                          color: "#e8720a",
                          display: "block",
                          marginBottom: 4,
                        }}
                      >
                        {m.year}
                      </span>
                      <h3
                        style={{
                          fontSize: 22,
                          fontWeight: 800,
                          color: "#0f172a",
                          marginBottom: 8,
                        }}
                      >
                        {m.title}
                      </h3>
                      <p style={{ fontSize: 15, color: "#64748b", lineHeight: 1.6 }}>
                        {m.desc}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Band */}
      <section className="about-stats-section">
        {/* Mobile (<768px): 2x2 hairline grid */}
        <div className="md:hidden">
          <div className="about-mob-stats-grid">
            {stats.map((s, idx) => (
              <MobileStatCell key={`mob-${s.label}`} stat={s} index={idx} />
            ))}
          </div>
        </div>

        {/* Desktop (>=768px pixel-identical) */}
        <div className="hidden md:block" style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
              gap: 40,
            }}
          >
            {stats.map((s) => (
              <div key={s.label} style={{ textAlign: "center" }}>
                <div
                  style={{
                    fontSize: 48,
                    fontWeight: 900,
                    color: "#0f172a",
                    marginBottom: 8,
                    letterSpacing: "-0.02em",
                  }}
                >
                  {s.value}
                </div>
                <div
                  style={{
                    fontSize: 12,
                    fontWeight: 800,
                    color: "#e8720a",
                    textTransform: "uppercase",
                    letterSpacing: "0.2em",
                  }}
                >
                  {s.label}
                </div>
                <div style={{ fontSize: 14, color: "#64748b", marginTop: 4 }}>{s.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section id="values" className="about-values-section">
        {/* Mobile (<768px): left-aligned heading + single bordered container with 4 compact rows */}
        <div className="md:hidden">
          <h2 className="about-mob-h2" style={{ marginBottom: 24 }}>
            The Principles <span className="text-slate-500">Drive Us</span>
          </h2>

          <RevealOnView>
            <div className="about-mob-principles-card">
              {principles.map((p, idx) => (
                <div
                  key={`mob-${p.title}`}
                  className="about-mob-principle-row"
                  style={{
                    borderBottom:
                      idx < principles.length - 1 ? "1px solid #e2e8f0" : undefined,
                  }}
                >
                  <span aria-hidden="true" className="about-mob-principle-icon">
                    <p.icon size={16} strokeWidth={1.5} />
                  </span>
                  <div style={{ minWidth: 0, flex: 1 }}>
                    <h3 className="about-mob-principle-title">{p.title}</h3>
                    <p className="about-mob-principle-desc">{p.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </RevealOnView>
        </div>

        {/* Desktop (>=768px pixel-identical) */}
        <div className="hidden md:block" style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 80 }}>
            <h2
              style={{
                fontSize: 48,
                fontWeight: 900,
                color: "#0f172a",
                marginBottom: 24,
                letterSpacing: "-0.02em",
              }}
            >
              The Principles <span style={{ color: "#e8720a" }}>Drive Us</span>
            </h2>
            <div
              style={{
                width: 80,
                height: 4,
                backgroundColor: "#e8720a",
                margin: "0 auto",
              }}
            />
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: 32,
            }}
          >
            {principles.map((p) => (
              <motion.div
                key={p.title}
                whileHover={{
                  y: -10,
                  boxShadow: "0 30px 60px -12px rgba(15, 23, 42, 0.12)",
                }}
                style={{
                  backgroundColor: "#ffffff",
                  borderRadius: 32,
                  padding: 48,
                  border: "1px solid #e2e8f0",
                  transition: "all 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
                }}
              >
                <div
                  style={{
                    width: 64,
                    height: 64,
                    backgroundColor: "rgba(232, 114, 10, 0.1)",
                    borderRadius: 16,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#e8720a",
                    marginBottom: 32,
                  }}
                >
                  <p.icon />
                </div>
                <h3
                  style={{
                    fontSize: 24,
                    fontWeight: 800,
                    color: "#0f172a",
                    marginBottom: 16,
                  }}
                >
                  {p.title}
                </h3>
                <p style={{ fontSize: 15, color: "#64748b", lineHeight: 1.7 }}>{p.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="about-cta-section">
        {/* Mobile (<768px): unified dark card, no glow blob, equal 48px full-width buttons */}
        <div id="about-cta" data-cta-section="true" className="md:hidden">
          <RevealOnView>
            <div className="about-mob-cta-card">
              <h2 className="about-mob-cta-h2">
                Ready to Engineer{" "}
                <span className="text-slate-400">the Next Breakthrough?</span>
              </h2>
              <p className="about-mob-cta-p">
                Join our global network of industrial partners and experience fabrication at
                the limits of precision.
              </p>
              <div className="about-mob-cta-actions">
                <Button variant="primary" href="/contact" fullWidth>
                  Get a Free Quote
                </Button>
                <Button
                  variant="ghost"
                  tone="dark"
                  href="/solutions"
                  fullWidth
                  showArrow={false}
                  className="border border-white/15"
                >
                  Learn More
                </Button>
              </div>
            </div>
          </RevealOnView>
        </div>

        {/* Desktop (>=768px pixel-identical) */}
        <div
          className="hidden md:block"
          style={{
            maxWidth: 1280,
            margin: "0 auto",
            backgroundColor: "#0f172a",
            borderRadius: 48,
            padding: "80px 40px",
            textAlign: "center",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: 0,
              backgroundImage:
                "radial-gradient(circle at top right, rgba(232, 114, 10, 0.2), transparent 50%)",
            }}
          />
          <div style={{ position: "relative", zIndex: 10, maxWidth: 800, margin: "0 auto" }}>
            <h2
              style={{
                fontSize: "clamp(32px, 5vw, 56px)",
                fontWeight: 900,
                color: "#ffffff",
                marginBottom: 24,
                lineHeight: 1.1,
                letterSpacing: "-0.02em",
              }}
            >
              Ready to Engineer <br /> the{" "}
              <span style={{ color: "#e8720a" }}>Next Breakthrough?</span>
            </h2>
            <p style={{ fontSize: 20, color: "rgba(255,255,255,0.6)", marginBottom: 48 }}>
              Join our global network of industrial partners and experience fabrication at the
              limits of precision.
            </p>
            <div
              style={{
                display: "flex",
                gap: 20,
                flexWrap: "wrap",
                justifyContent: "center",
              }}
            >
              <Link
                href="/contact"
                style={{
                  backgroundColor: "#e8720a",
                  color: "#ffffff",
                  padding: "20px 48px",
                  borderRadius: 100,
                  fontSize: 16,
                  fontWeight: 800,
                  textDecoration: "none",
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                }}
              >
                Get a Free Quote <ArrowRight size={20} />
              </Link>
              <Link
                href="/solutions"
                style={{
                  backgroundColor: "transparent",
                  color: "#ffffff",
                  padding: "20px 48px",
                  borderRadius: 100,
                  fontSize: 16,
                  fontWeight: 800,
                  textDecoration: "none",
                  border: "1px solid rgba(255,255,255,0.2)",
                }}
              >
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
