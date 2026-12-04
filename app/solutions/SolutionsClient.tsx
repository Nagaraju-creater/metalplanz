"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import Link from "next/link";
import { ArrowRight, Check, TrendingUp } from "lucide-react";
import {
  INDUSTRIES,
  INDUSTRY_ACCENT_STYLES,
  type IndustryItem,
} from "@/data/industries";
import { INDUSTRY_ICONS } from "@/components/industryIcons";

export interface CapabilityItem {
  id: string;
  aliasId: string;
  icon: string;
  title: string;
  desc: string;
}

interface SolutionsClientProps {
  capabilities: readonly CapabilityItem[];
}

const STATS_PILLS = [
  { value: "8", label: "Core Sectors" },
  { value: "5,480+", label: "Projects Delivered" },
  { value: "40+", label: "Countries" },
  { value: "±0.01mm", label: "Tolerance Class" },
] as const;

export default function SolutionsClient({ capabilities }: SolutionsClientProps) {
  const [highlightedSlug, setHighlightedSlug] = useState<string | null>(null);
  const [expandedSlug, setExpandedSlug] = useState<string | null>(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const clearTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleHashTarget = useCallback((initialLoad: boolean) => {
    const rawHash = window.location.hash.replace(/^#/, "").trim();
    if (!rawHash) {
      if (initialLoad) {
        setHighlightedSlug(null);
      }
      return;
    }

    const targetEl = document.getElementById(rawHash);
    if (!targetEl) {
      // Unknown hash: stay safely at current top position with no jump or error
      return;
    }

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setPrefersReducedMotion(reduce);

    // Wait one animation frame after mount so layout & sticky header metrics are ready
    requestAnimationFrame(() => {
      targetEl.scrollIntoView({
        behavior: reduce ? "auto" : "smooth",
        block: "start",
      });
    });

    setHighlightedSlug(rawHash);
    if (INDUSTRIES.some((ind) => ind.slug === rawHash)) {
      setExpandedSlug(rawHash);
    }

    if (clearTimerRef.current) {
      clearTimeout(clearTimerRef.current);
    }
    clearTimerRef.current = setTimeout(() => {
      setHighlightedSlug(null);
    }, 1200);
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mq.matches);
    const onMqChange = () => setPrefersReducedMotion(mq.matches);
    mq.addEventListener("change", onMqChange);

    handleHashTarget(true);
    const onHashChange = () => handleHashTarget(false);
    window.addEventListener("hashchange", onHashChange);

    return () => {
      mq.removeEventListener("change", onMqChange);
      window.removeEventListener("hashchange", onHashChange);
      if (clearTimerRef.current) {
        clearTimeout(clearTimerRef.current);
      }
    };
  }, [handleHashTarget]);

  const getHighlightStyles = (slug: string, aliasId?: string) => {
    const isHit =
      highlightedSlug !== null &&
      (highlightedSlug === slug || (aliasId && highlightedSlug === aliasId));
    if (!isHit) return {};

    if (prefersReducedMotion) {
      return {
        borderColor: "#e8720a",
        boxShadow: "0 0 0 2px #e8720a",
        transition: "none",
      };
    }

    return {
      borderColor: "#e8720a",
      boxShadow:
        "0 0 0 3px #e8720a, 0 0 28px rgba(232, 114, 10, 0.25), 0 18px 36px -12px rgba(232, 114, 10, 0.22)",
      transition: "box-shadow 0.4s ease, border-color 0.4s ease",
    };
  };

  return (
    <main style={{ minHeight: "100vh", paddingTop: 80, backgroundColor: "#ffffff" }}>
      <div style={{ height: 20 }} />

      {/* Hero */}
      <section
        style={{
          position: "relative",
          paddingTop: 60,
          paddingBottom: 96,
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
            bottom: 0,
            left: "33%",
            width: 600,
            height: 400,
            backgroundColor: "rgba(232, 114, 10, 0.05)",
            borderRadius: "50%",
            filter: "blur(100px)",
          }}
        />
        <div
          className="mx-auto max-w-7xl px-6 relative z-10"
          style={{ maxWidth: 1280, margin: "0 auto", paddingLeft: 24, paddingRight: 24 }}
        >
          <div style={{ maxWidth: 896 }}>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 8,
                padding: "8px calc(20px - 0.15em) 8px 20px",
                backgroundColor: "rgba(232, 114, 10, 0.08)",
                border: "1.5px solid rgba(232, 114, 10, 0.35)",
                borderRadius: 100,
                fontSize: 11,
                fontWeight: 700,
                color: "#e8720a",
                textTransform: "uppercase",
                letterSpacing: "0.15em",
                fontFamily: "JetBrains Mono, monospace",
                marginBottom: 32,
              }}
            >
              Industry Solutions
            </div>
            <h1
              style={{
                fontSize: "clamp(40px, 8vw, 64px)",
                lineHeight: 1.1,
                fontWeight: 800,
                color: "#0f172a",
                marginBottom: 32,
                letterSpacing: "-0.02em",
              }}
            >
              Engineered for{" "}
              <span
                style={{
                  background:
                    "linear-gradient(135deg, #0f172a 0%, #e8720a 50%, #ff8c2a 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Every Industry
              </span>
            </h1>
            <p
              style={{
                fontSize: 20,
                lineHeight: 1.6,
                color: "#64748b",
                maxWidth: 768,
              }}
            >
              Purpose-built metal engineering solutions tailored to the specific demands of
              your sector. We understand your industry and deliver accordingly.
            </p>

            {/* Stats Pills */}
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: 16,
                marginTop: 36,
              }}
            >
              {STATS_PILLS.map((stat) => (
                <div
                  key={stat.label}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 10,
                    padding: "10px 18px",
                    backgroundColor: "#f8fafc",
                    border: "1px solid #e2e8f0",
                    borderRadius: 12,
                  }}
                >
                  <span
                    style={{
                      fontSize: 16,
                      fontWeight: 800,
                      color: "#e8720a",
                      fontFamily: "Space Grotesk, sans-serif",
                    }}
                  >
                    {stat.value}
                  </span>
                  <span
                    style={{
                      fontSize: 12,
                      fontWeight: 600,
                      color: "#475569",
                      textTransform: "uppercase",
                      letterSpacing: "0.06em",
                    }}
                  >
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Core Manufacturing Capabilities */}
      <section
        id="capabilities"
        className="scroll-mt-28"
        style={{
          paddingTop: 120,
          paddingBottom: 120,
          backgroundColor: "#f8fafc",
          position: "relative",
          overflow: "hidden",
          scrollMarginTop: 112,
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: "radial-gradient(#000000 1px, transparent 1px)",
            backgroundSize: "24px 24px",
            opacity: 0.05,
          }}
        />
        <div
          className="mx-auto max-w-7xl px-6 relative z-10"
          style={{ maxWidth: 1280, margin: "0 auto", paddingLeft: 24, paddingRight: 24 }}
        >
          <div style={{ textAlign: "center", marginBottom: 64 }}>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 8,
                padding: "8px calc(20px - 0.15em) 8px 20px",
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
              }}
            >
              What We Serve
            </div>
            <h2
              style={{
                fontSize: "clamp(34px, 5vw, 48px)",
                lineHeight: 1.15,
                fontWeight: 800,
                color: "#0f172a",
                marginTop: 16,
                letterSpacing: "-0.02em",
              }}
            >
              Core Manufacturing <span style={{ color: "#e8720a" }}>Capabilities</span>
            </h2>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: 32,
            }}
          >
            {capabilities.map((cap) => (
              <div
                key={cap.id}
                id={cap.id}
                className="scroll-mt-28 p-6 sm:p-8"
                style={{
                  backgroundColor: "#ffffff",
                  borderRadius: 24,
                  padding: 36,
                  border: "1px solid #e2e8f0",
                  boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.05)",
                  transition: prefersReducedMotion ? "none" : "all 0.3s ease",
                  scrollMarginTop: 112,
                  position: "relative",
                  ...getHighlightStyles(cap.id, cap.aliasId),
                }}
              >
                <span
                  id={cap.aliasId}
                  className="scroll-mt-28"
                  style={{ position: "absolute", top: -112 }}
                  aria-hidden="true"
                />
                <span style={{ fontSize: 44, marginBottom: 20, display: "block" }}>
                  {cap.icon}
                </span>
                <h3
                  style={{
                    fontSize: 22,
                    fontWeight: 700,
                    color: "#0f172a",
                    marginBottom: 14,
                  }}
                >
                  {cap.title}
                </h3>
                <p style={{ fontSize: 15, color: "#64748b", lineHeight: 1.6 }}>{cap.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industry Solutions Grid (Single Source of Truth: data/industries.ts) */}
      <section
        id="industries-grid"
        style={{ paddingTop: 120, paddingBottom: 120, backgroundColor: "#ffffff" }}
      >
        <div
          className="mx-auto max-w-7xl px-6"
          style={{ maxWidth: 1280, margin: "0 auto", paddingLeft: 24, paddingRight: 24 }}
        >
          <div style={{ textAlign: "center", marginBottom: 64 }}>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 8,
                padding: "8px calc(20px - 0.15em) 8px 20px",
                backgroundColor: "rgba(232, 114, 10, 0.08)",
                border: "1.5px solid rgba(232, 114, 10, 0.35)",
                borderRadius: 100,
                fontSize: 11,
                fontWeight: 700,
                color: "#e8720a",
                textTransform: "uppercase",
                letterSpacing: "0.15em",
                fontFamily: "JetBrains Mono, monospace",
                marginBottom: 20,
              }}
            >
              Sectors Served
            </div>
            <h2
              style={{
                fontSize: "clamp(34px, 5vw, 48px)",
                lineHeight: 1.15,
                fontWeight: 800,
                color: "#0f172a",
                letterSpacing: "-0.02em",
              }}
            >
              Deep Sector <span style={{ color: "#e8720a" }}>Expertise</span>
            </h2>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))",
              gap: 32,
            }}
          >
            {INDUSTRIES.map((ind: IndustryItem) => {
              const Icon = INDUSTRY_ICONS[ind.icon];
              const accentStyles = INDUSTRY_ACCENT_STYLES[ind.accentKey];
              const isExpanded = expandedSlug === ind.slug;
              return (
                <article
                  key={ind.slug}
                  id={ind.slug}
                  className="scroll-mt-28 p-6 sm:p-8"
                  style={{
                    borderRadius: 24,
                    backgroundColor: "#ffffff",
                    border: "1px solid #e2e8f0",
                    padding: 36,
                    display: "flex",
                    flexDirection: "column",
                    transition: prefersReducedMotion ? "none" : "all 0.3s ease",
                    boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.05)",
                    scrollMarginTop: 112,
                    ...getHighlightStyles(ind.slug),
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      justifyContent: "space-between",
                      gap: 16,
                      marginBottom: 24,
                    }}
                  >
                    <div
                      className={`${accentStyles.bgTintClass} ${accentStyles.borderTintClass}`}
                      style={{
                        width: 56,
                        height: 56,
                        borderRadius: 16,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        backgroundColor: `${ind.accentHex}14`,
                        border: `1px solid ${ind.accentHex}30`,
                        color: ind.accentHex,
                        flexShrink: 0,
                      }}
                    >
                      <Icon size={28} aria-hidden="true" />
                    </div>

                    <div
                      className={`${accentStyles.bgTintClass} ${accentStyles.borderTintClass}`}
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 6,
                        padding: "6px 12px",
                        borderRadius: 100,
                        backgroundColor: "#f8fafc",
                        border: "1px solid #e2e8f0",
                      }}
                    >
                      <TrendingUp
                        size={12}
                        className={accentStyles.textClass}
                        style={{ color: ind.accentHex }}
                        aria-hidden="true"
                      />
                      <span
                        className={accentStyles.textClass}
                        style={{
                          fontSize: 12,
                          fontWeight: 700,
                          color: ind.accentHex,
                          fontFamily: "JetBrains Mono, monospace",
                        }}
                      >
                        {ind.projects} projects
                      </span>
                    </div>
                  </div>

                  <p
                    style={{
                      fontFamily: "JetBrains Mono, monospace",
                      fontSize: 11,
                      color: "#64748b",
                      textTransform: "uppercase",
                      letterSpacing: "0.15em",
                      marginBottom: 8,
                    }}
                  >
                    {ind.subtitle}
                  </p>
                  <h3
                    style={{
                      fontSize: 26,
                      fontWeight: 800,
                      color: "#0f172a",
                      marginBottom: 14,
                    }}
                  >
                    {ind.title}
                  </h3>
                  <p
                    style={{
                      fontSize: 15,
                      color: "#64748b",
                      lineHeight: 1.6,
                      marginBottom: 24,
                    }}
                  >
                    {ind.solutionDescription}
                  </p>

                  <div style={{ flex: 1, marginBottom: 24 }}>
                    {ind.highlights.map((b) => (
                      <div
                        key={b}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 12,
                          fontSize: 14,
                          color: "#475569",
                          marginBottom: 10,
                        }}
                      >
                        <Check
                          size={14}
                          style={{ color: "#e8720a", flexShrink: 0 }}
                          aria-hidden="true"
                        />
                        <span>{b}</span>
                      </div>
                    ))}
                  </div>

                  {isExpanded && (
                    <div
                      style={{
                        marginBottom: 20,
                        padding: "12px 16px",
                        borderRadius: 12,
                        backgroundColor: "rgba(232, 114, 10, 0.06)",
                        border: "1px solid rgba(232, 114, 10, 0.25)",
                        fontSize: 13,
                        color: "#334155",
                        lineHeight: 1.5,
                      }}
                    >
                      Dedicated engineering support for <strong>{ind.title}</strong> with{" "}
                      {ind.projects} delivered assemblies and ISO 9001:2015 inspection.
                    </div>
                  )}

                  <div
                    style={{
                      marginTop: "auto",
                      paddingTop: 18,
                      borderTop: "1px solid #f1f5f9",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                    }}
                  >
                    <Link
                      href={`/contact?industry=${ind.slug}`}
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 8,
                        fontSize: 14,
                        fontWeight: 700,
                        color: "#e8720a",
                        textDecoration: "none",
                      }}
                    >
                      Learn More <ArrowRight size={16} aria-hidden="true" />
                    </Link>

                    <button
                      type="button"
                      onClick={() =>
                        setExpandedSlug((prev) => (prev === ind.slug ? null : ind.slug))
                      }
                      aria-expanded={isExpanded}
                      style={{
                        fontSize: 12,
                        fontWeight: 600,
                        color: "#64748b",
                        background: "none",
                        border: "none",
                        cursor: "pointer",
                        padding: "4px 6px",
                      }}
                    >
                      {isExpanded ? "Hide brief" : "Sector brief"}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Value Prop / Closing CTA */}
      <section
        style={{
          paddingTop: 120,
          paddingBottom: 120,
          backgroundColor: "#f8fafc",
          borderTop: "1px solid #e2e8f0",
        }}
      >
        <div
          className="mx-auto max-w-5xl px-6 text-center"
          style={{
            maxWidth: 1024,
            margin: "0 auto",
            paddingLeft: 24,
            paddingRight: 24,
            textAlign: "center",
          }}
        >
          <div
            style={{
              backgroundColor: "#ffffff",
              borderRadius: 40,
              padding: "64px 48px",
              border: "1.5px solid rgba(232, 114, 10, 0.15)",
              position: "relative",
              overflow: "hidden",
              boxShadow: "0 20px 40px -10px rgba(0, 0, 0, 0.1)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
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
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 8,
                padding: "8px calc(20px - 0.15em) 8px 20px",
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
              }}
            >
              Your Trusted Partner
            </div>
            <h2
              style={{
                fontSize: "clamp(34px, 5vw, 48px)",
                lineHeight: 1.15,
                fontWeight: 800,
                color: "#0f172a",
                marginBottom: 24,
              }}
            >
              One Partner. <span style={{ color: "#e8720a" }}>Every Solution.</span>
            </h2>
            <p
              style={{
                fontSize: 18,
                color: "#64748b",
                lineHeight: 1.6,
                marginBottom: 40,
                maxWidth: 672,
              }}
            >
              Stop managing multiple suppliers. Metalplanz handles your complete metal
              engineering scope—from material sourcing through fabrication to finished
              delivery.
            </p>
            <Link
              href="/contact"
              className="btn-primary"
              style={{
                padding: "16px 48px",
                fontSize: 16,
                borderRadius: 12,
                display: "inline-flex",
                alignItems: "center",
                gap: 12,
              }}
            >
              Discuss Your Project <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
