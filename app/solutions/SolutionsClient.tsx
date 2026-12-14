"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Check,
  ChevronDown,
  TrendingUp,
  Layers,
  Box,
  Hammer,
  Crosshair,
  Cpu,
  Wrench,
  Phone,
  type LucideIcon,
} from "lucide-react";
import {
  INDUSTRIES,
  INDUSTRY_ACCENT_STYLES,
  type IndustryItem,
  type IndustrySlug,
} from "@/data/industries";
import { INDUSTRY_ICONS } from "@/components/industryIcons";
import { Button, Chip, IconTile, MP_EASE } from "@/components/ui/MobileSystem";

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

const CAPABILITY_ICONS: Record<string, LucideIcon> = {
  "investment-casting": Layers,
  "sand-casting": Box,
  forgings: Hammer,
  "precision-machined": Crosshair,
  "aluminum-die": Cpu,
  hardware: Wrench,
};

type SectorFilterId = "all" | "infrastructure" | "industrial" | "mobility";

const SECTOR_FILTERS: ReadonlyArray<{
  id: SectorFilterId;
  label: string;
  slugs?: readonly IndustrySlug[];
}> = [
  { id: "all", label: "All (8)" },
  {
    id: "infrastructure",
    label: "Infrastructure & Energy",
    slugs: ["construction", "energy-power", "industrial-hardware"],
  },
  {
    id: "industrial",
    label: "Industrial & Defense",
    slugs: ["heavy-engineering", "general-engineering", "defense"],
  },
  {
    id: "mobility",
    label: "Auto & Aerospace",
    slugs: ["automotive", "aerospace"],
  },
];

export default function SolutionsClient({ capabilities }: SolutionsClientProps) {
  const shouldReduceMotion = useReducedMotion();
  const [highlightedSlug, setHighlightedSlug] = useState<string | null>(null);
  const [expandedSlug, setExpandedSlug] = useState<string | null>(null);
  const [mobExpandedSlug, setMobExpandedSlug] = useState<string | null>(
    INDUSTRIES[0]?.slug ?? null
  );
  const [activeFilter, setActiveFilter] = useState<SectorFilterId>("all");
  const clearTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleHashTarget = useCallback((initialLoad: boolean) => {
    const rawHash = window.location.hash.replace(/^#/, "").trim();
    if (!rawHash) {
      if (initialLoad) {
        setHighlightedSlug(null);
      }
      return;
    }

    if (INDUSTRIES.some((ind) => ind.slug === rawHash)) {
      setActiveFilter("all");
      setExpandedSlug(rawHash);
      setMobExpandedSlug(rawHash);
    }

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    requestAnimationFrame(() => {
      const targetEl = document.getElementById(rawHash);
      if (!targetEl) return;
      targetEl.scrollIntoView({
        behavior: reduce ? "auto" : "smooth",
        block: "start",
      });
    });

    setHighlightedSlug(rawHash);

    if (clearTimerRef.current) {
      clearTimeout(clearTimerRef.current);
    }
    clearTimerRef.current = setTimeout(() => {
      setHighlightedSlug(null);
    }, 1200);
  }, []);

  useEffect(() => {
    const initFrame = requestAnimationFrame(() => {
      handleHashTarget(true);
    });
    const onHashChange = () => handleHashTarget(false);
    window.addEventListener("hashchange", onHashChange);

    return () => {
      cancelAnimationFrame(initFrame);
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

    if (shouldReduceMotion) {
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

  const activeFilterSlugs = SECTOR_FILTERS.find(
    (f) => f.id === activeFilter
  )?.slugs;

  return (
    <div className="sol-shell">
      <div className="hidden md:block" style={{ height: 20 }} />

      {/* Hero */}
      <section className="sol-hero-section">
        {/* Desktop background accents (hidden on mobile for clean hairline clarity) */}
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
            bottom: 0,
            left: "33%",
            width: 600,
            height: 400,
            backgroundColor: "rgba(232, 114, 10, 0.05)",
            borderRadius: "50%",
            filter: "blur(100px)",
          }}
        />

        {/* Mobile (<768px) Hero */}
        <div className="md:hidden relative z-10">
          <p className="sol-mob-hero-eyebrow">Industry solutions</p>
          <h1 className="sol-mob-hero-h1">
            Engineered for{" "}
            <span style={{ color: "#e8720a" }}>Every Industry</span>
          </h1>
          <p className="sol-mob-hero-p">
            Purpose-built metal engineering solutions tailored to the specific demands of
            your sector. We understand your industry and deliver accordingly.
          </p>

          <div className="sol-mob-hero-ctas">
            <Button variant="primary" href="/contact" fullWidth>
              Request Custom Quote
            </Button>
            <Button
              variant="secondary"
              href="#capabilities"
              fullWidth
              showArrow={false}
            >
              Explore Capabilities
            </Button>
          </div>

          <div className="sol-mob-stats-grid">
            {STATS_PILLS.map((stat, idx) => (
              <div
                key={`mob-stat-${stat.label}`}
                className="sol-mob-stat-cell"
                style={{
                  borderRight: idx % 2 === 0 ? "1px solid #e2e8f0" : undefined,
                  borderBottom: idx < 2 ? "1px solid #e2e8f0" : undefined,
                }}
              >
                <span className="sol-mob-stat-val">{stat.value}</span>
                <span className="sol-mob-stat-label">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Desktop (>=768px pixel-identical) */}
        <div
          className="hidden md:block mx-auto max-w-7xl px-6 relative z-10"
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
      <section id="capabilities" className="sol-cap-section">
        <div
          aria-hidden="true"
          className="hidden md:block"
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: "radial-gradient(#000000 1px, transparent 1px)",
            backgroundSize: "24px 24px",
            opacity: 0.05,
          }}
        />
        <div className="sol-cap-inner">
          {/* Mobile Header (<768px) */}
          <div className="md:hidden">
            <p className="sol-mob-section-eyebrow">What we serve</p>
            <h2 className="sol-mob-section-h2">
              Core Manufacturing{" "}
              <span className="text-slate-500">Capabilities</span>
            </h2>
          </div>

          {/* Desktop Header (>=768px) */}
          <div className="hidden md:block" style={{ textAlign: "center", marginBottom: 64 }}>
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

          {/* Unified Capability Cards (2-col compact Lucide cards on mobile, 3-col original on desktop) */}
          <div className="sol-cap-grid">
            {capabilities.map((cap, idx) => {
              const CapIcon = CAPABILITY_ICONS[cap.id] || Wrench;
              const num = String(idx + 1).padStart(2, "0");
              return (
                <div
                  key={cap.id}
                  id={cap.id}
                  className="sol-cap-card"
                  style={getHighlightStyles(cap.id, cap.aliasId)}
                >
                  <span
                    id={cap.aliasId}
                    className="scroll-mt-28"
                    style={{ position: "absolute", top: -112 }}
                    aria-hidden="true"
                  />

                  {/* Mobile (<768px) compact visual card */}
                  <Link
                    href={`/contact?capability=${cap.id}`}
                    className="md:hidden flex flex-col justify-between h-full min-h-[136px] text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent rounded-[12px]"
                    style={{ textDecoration: "none" }}
                  >
                    <div>
                      <div
                        className="flex items-center justify-between"
                        style={{ marginBottom: 12 }}
                      >
                        <IconTile icon={CapIcon} size="sm" mobileTone="neutral" />
                        <span className="font-mono text-[12px] font-medium text-slate-500">
                          {num}
                        </span>
                      </div>
                      <h3
                        className="text-slate-900 font-semibold"
                        style={{
                          fontSize: 15.5,
                          lineHeight: 1.25,
                          letterSpacing: "-0.015em",
                          marginBottom: 6,
                        }}
                      >
                        {cap.title}
                      </h3>
                      <p
                        className="text-slate-600 font-normal"
                        style={{ fontSize: 13.5, lineHeight: 1.4, margin: 0 }}
                      >
                        {cap.desc}
                      </p>
                    </div>
                  </Link>

                  {/* Desktop (>=768px pixel-identical) */}
                  <div className="hidden md:block">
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
                    <p style={{ fontSize: 15, color: "#64748b", lineHeight: 1.6 }}>
                      {cap.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Industry Solutions Grid (Single Source of Truth: data/industries.ts) */}
      <section id="industries-grid" className="sol-ind-section">
        <div className="sol-ind-inner">
          {/* Mobile (<768px) Header + iOS Filter Chips */}
          <div className="md:hidden">
            <p className="sol-mob-section-eyebrow">Sectors served</p>
            <h2 className="sol-mob-section-h2" style={{ marginBottom: 16 }}>
              Deep Sector <span className="text-slate-500">Expertise</span>
            </h2>

            <div
              role="tablist"
              aria-label="Filter sectors by category"
              className="sol-mob-filter-bar no-scrollbar"
            >
              {SECTOR_FILTERS.map((filter) => {
                const isSelected = activeFilter === filter.id;
                return (
                  <Chip
                    key={filter.id}
                    role="tab"
                    ariaSelected={isSelected}
                    active={isSelected}
                    layoutId="mob-sol-sector-filter"
                    onClick={() => {
                      setActiveFilter(filter.id);
                      if (filter.slugs && filter.slugs.length > 0) {
                        setMobExpandedSlug(filter.slugs[0]);
                      }
                    }}
                  >
                    {filter.label}
                  </Chip>
                );
              })}
            </div>
          </div>

          {/* Desktop (>=768px) Header */}
          <div className="hidden md:block" style={{ textAlign: "center", marginBottom: 64 }}>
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

          <div className="sol-ind-grid">
            {INDUSTRIES.map((ind: IndustryItem) => {
              const Icon = INDUSTRY_ICONS[ind.icon];
              const accentStyles = INDUSTRY_ACCENT_STYLES[ind.accentKey];
              const isExpanded = expandedSlug === ind.slug;
              const isMobExpanded = mobExpandedSlug === ind.slug;
              const matchesMobFilter =
                !activeFilterSlugs || activeFilterSlugs.includes(ind.slug);

              return (
                <article
                  key={ind.slug}
                  id={ind.slug}
                  className={`sol-ind-card ${
                    matchesMobFilter ? "" : "max-md:hidden"
                  }`}
                  style={getHighlightStyles(ind.slug)}
                >
                  {/* Mobile (<768px) Expandable Sector Row */}
                  <div className="md:hidden">
                    <button
                      type="button"
                      aria-expanded={isMobExpanded}
                      aria-controls={`mob-ind-panel-${ind.slug}`}
                      onClick={() =>
                        setMobExpandedSlug((prev) =>
                          prev === ind.slug ? null : ind.slug
                        )
                      }
                      className="sol-mob-ind-trigger focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                    >
                      <div className="flex items-center gap-3 min-w-0 flex-1">
                        <IconTile
                          icon={Icon}
                          size="md"
                          active={isMobExpanded}
                          mobileTone="neutral"
                        />
                        <div className="min-w-0 flex-1">
                          <h3
                            className="text-slate-900 font-semibold"
                            style={{
                              fontSize: 16,
                              lineHeight: 1.2,
                              letterSpacing: "-0.015em",
                              margin: 0,
                              marginBottom: 2,
                            }}
                          >
                            {ind.title}
                          </h3>
                          <p
                            className="text-slate-600 font-normal"
                            style={{ fontSize: 13, lineHeight: 1.3, margin: 0 }}
                          >
                            {ind.subtitle}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <span
                          className="font-mono text-[12px] font-medium text-slate-600 bg-slate-50 border border-slate-200"
                          style={{ borderRadius: 999, padding: "3px 8px" }}
                        >
                          {ind.projects}
                        </span>
                        <ChevronDown
                          size={18}
                          strokeWidth={1.5}
                          aria-hidden="true"
                          className={`text-slate-500 shrink-0 ${
                            shouldReduceMotion
                              ? ""
                              : "transition-transform duration-[250ms] ease-out"
                          } ${isMobExpanded ? "rotate-180 text-slate-900" : ""}`}
                        />
                      </div>
                    </button>

                    <AnimatePresence initial={false}>
                      {isMobExpanded && (
                        <motion.div
                          id={`mob-ind-panel-${ind.slug}`}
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
                          <div className="sol-mob-ind-panel">
                            <p
                              className="text-slate-600"
                              style={{
                                fontSize: 15,
                                lineHeight: 1.5,
                                paddingTop: 12,
                                marginBottom: 14,
                              }}
                            >
                              {ind.solutionDescription}
                            </p>

                            <div
                              className="grid grid-cols-1"
                              style={{ gap: 8, marginBottom: 16 }}
                            >
                              {ind.highlights.map((b) => (
                                <div
                                  key={`mob-${ind.slug}-${b}`}
                                  className="flex items-center gap-2.5 text-slate-700"
                                  style={{ fontSize: 14, lineHeight: 1.4 }}
                                >
                                  <Check
                                    size={15}
                                    strokeWidth={2}
                                    className="text-slate-500 shrink-0"
                                    aria-hidden="true"
                                  />
                                  <span>{b}</span>
                                </div>
                              ))}
                            </div>

                            <Button
                              variant="secondary"
                              href={`/contact?industry=${ind.slug}`}
                              fullWidth
                              className="!h-11"
                            >
                              Inquire for {ind.title}
                            </Button>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Desktop (>=768px pixel-identical) */}
                  <div className="hidden md:flex md:flex-col md:flex-1 md:h-full">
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
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Value Prop / Closing CTA */}
      <section className="sol-cta-section">
        {/* Mobile (<768px) Dark Contrast CTA Card */}
        <div id="solutions-cta" data-cta-section="true" className="md:hidden">
          <div className="sol-mob-cta-card">
            <p className="sol-mob-cta-eyebrow">Your trusted partner</p>
            <h2 className="sol-mob-cta-h2">
              One Partner. <span className="text-slate-400">Every Solution.</span>
            </h2>
            <p className="sol-mob-cta-p">
              Stop managing multiple suppliers. Metalplanz handles your complete metal
              engineering scope—from material sourcing through fabrication to finished
              delivery.
            </p>
            <div className="flex flex-col" style={{ gap: 12 }}>
              <Button variant="primary" href="/contact" fullWidth>
                Discuss Your Project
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
          className="hidden md:block mx-auto max-w-5xl px-6 text-center"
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
    </div>
  );
}
