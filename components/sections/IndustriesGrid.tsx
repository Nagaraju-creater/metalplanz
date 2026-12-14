"use client";
import { useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { INDUSTRIES } from "@/data/industries";
import { INDUSTRY_ICONS } from "@/components/industryIcons";
import {
  Card,
  IconTile,
  MP_EASE,
  SectionHeader,
} from "@/components/ui/MobileSystem";

export default function IndustriesGrid() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="industries" className="bg-slate-50 scroll-mt-24">
      {/* Mobile-only Compact 2-Column Sector Grid (<1024px) */}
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
          eyebrow="Industries Served"
          title="Providing Excellence Across Sectors"
        />

        <div
          className="grid grid-cols-2 auto-rows-fr"
          style={{ gap: "12px", width: "100%" }}
        >
          {INDUSTRIES.map((item, idx) => {
            const Icon = INDUSTRY_ICONS[item.icon];
            const isOddLast =
              INDUSTRIES.length % 2 === 1 && idx === INDUSTRIES.length - 1;
            return (
              <motion.div
                key={`mob-${item.slug}`}
                initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10% 0px" }}
                transition={{
                  duration: shouldReduceMotion ? 0.18 : 0.28,
                  delay: shouldReduceMotion ? 0 : Math.min(idx * 0.04, 0.24),
                  ease: MP_EASE,
                }}
                className={`h-full ${isOddLast ? "max-md:col-span-2" : ""}`}
              >
                <Link
                  href={`/solutions#${item.slug}`}
                  aria-label={`View ${item.title} solutions`}
                  className="group block h-full min-h-[44px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  style={{ borderRadius: 16, textDecoration: "none" }}
                >
                  <Card
                    interactive
                    className="mob-sector-card h-full flex flex-col justify-between"
                  >
                    <div
                      className="flex items-center justify-between"
                      style={{ marginBottom: 12 }}
                    >
                      <IconTile icon={Icon} size="sm" mobileTone="info" />
                      <ArrowRight
                        size={15}
                        strokeWidth={1.5}
                        aria-hidden="true"
                        className="text-slate-400 shrink-0 transition-transform duration-200 group-active:translate-x-0.5 [@media(hover:hover)]:group-hover:translate-x-0.5 [@media(hover:hover)]:group-hover:text-slate-700"
                      />
                    </div>
                    <div>
                      <h3
                        className="text-slate-900 font-semibold max-md:text-[16px] max-md:!leading-[1.25] md:text-[15px]"
                        style={{
                          lineHeight: 1.3,
                          margin: 0,
                          marginBottom: 4,
                        }}
                      >
                        {item.title}
                      </h3>
                      <p
                        className="text-slate-500 font-normal max-md:text-[15px] max-md:leading-[1.5] md:text-[14px] md:leading-[1.4]"
                        style={{ margin: 0 }}
                      >
                        <span className="md:hidden">{item.compactMobileDescription}</span>
                        <span className="hidden md:inline">{item.mobileShortDescription}</span>
                      </p>
                    </div>
                  </Card>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Tablet/Small-Desktop View (1024px..1279px preserved pixel-identical) */}
      <div
        className="hidden lg:block xl:hidden px-mobile"
        style={{
          paddingTop: "clamp(64px, 10vh, 120px)",
          paddingBottom: "clamp(64px, 10vh, 120px)",
        }}
      >
      <div
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          marginBottom: "clamp(40px, 8vh, 64px)",
        }}
      >
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.6 }}
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            width: "100%",
          }}
        >
          <span className="section-tag" style={{ marginBottom: "16px" }}>
            Industries Served
          </span>
          <h2
            className="section-heading text-slate-900"
            style={{ marginBottom: "24px", width: "100%" }}
          >
            Providing Excellence Across Sectors
          </h2>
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
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "24px",
            width: "100%",
          }}
        >
          {INDUSTRIES.map((item, i) => {
            const isHighlighted = activeIndex === i;
            const Icon = INDUSTRY_ICONS[item.icon];
            return (
              <motion.div
                key={item.slug}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: shouldReduceMotion ? 0 : 0.5,
                  delay: shouldReduceMotion ? 0 : 0.1 * i,
                }}
                style={{ width: "100%", display: "flex" }}
              >
                <Link
                  href={`/solutions#${item.slug}`}
                  aria-label={`View ${item.title} solutions`}
                  onMouseEnter={() => setActiveIndex(i)}
                  onMouseLeave={() => setActiveIndex(null)}
                  onFocus={() => setActiveIndex(i)}
                  onBlur={() => setActiveIndex(null)}
                  className="group focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  style={{
                    width: "100%",
                    boxSizing: "border-box",
                    padding: "32px",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "flex-start",
                    textAlign: "left",
                    textDecoration: "none",
                    backgroundColor: "white",
                    borderRadius: "20px",
                    border: isHighlighted
                      ? `1px solid ${item.accentHex}`
                      : "1px solid #f1f5f9",
                    boxShadow: isHighlighted
                      ? `0 12px 24px -6px rgba(15, 23, 42, 0.08), 0 0 0 1px ${item.accentHex}33`
                      : "0 4px 6px -1px rgba(0, 0, 0, 0.05)",
                    transform:
                      isHighlighted && !shouldReduceMotion
                        ? "translateY(-2px)"
                        : "translateY(0)",
                    transition: shouldReduceMotion
                      ? "border-color 0.15s ease, box-shadow 0.15s ease"
                      : "transform 0.25s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.25s ease, box-shadow 0.25s ease",
                    cursor: "pointer",
                  }}
                >
                  <div
                    style={{
                      width: "100%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      marginBottom: "20px",
                    }}
                  >
                    <div
                      style={{
                        width: "48px",
                        height: "48px",
                        borderRadius: "12px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        backgroundColor: isHighlighted ? item.accentHex : "#f8fafc",
                        color: isHighlighted ? "white" : item.accentHex,
                        border: isHighlighted
                          ? "none"
                          : `1px solid ${item.accentHex}22`,
                        transition: "all 0.25s ease",
                        boxShadow: isHighlighted
                          ? `0 8px 16px -4px ${item.accentHex}66`
                          : "none",
                      }}
                    >
                      <Icon size={24} aria-hidden="true" />
                    </div>

                    <ArrowRight
                      size={18}
                      aria-hidden="true"
                      style={{
                        color: item.accentHex,
                        opacity: isHighlighted ? 1 : 0,
                        transform:
                          isHighlighted || shouldReduceMotion
                            ? "translateX(0)"
                            : "translateX(-6px)",
                        transition: shouldReduceMotion
                          ? "opacity 0.15s ease"
                          : "opacity 0.2s ease, transform 0.25s cubic-bezier(0.16, 1, 0.3, 1)",
                      }}
                    />
                  </div>

                  <h3
                    className="sub-heading"
                    style={{
                      fontSize: "20px",
                      marginBottom: "12px",
                      color: isHighlighted ? item.accentHex : "#0f172a",
                      transition: "color 0.25s ease",
                      fontWeight: 700,
                      lineHeight: 1.2,
                    }}
                  >
                    {item.title}
                  </h3>
                  <p
                    style={{
                      fontSize: "14px",
                      color: "#64748b",
                      lineHeight: 1.6,
                      margin: 0,
                    }}
                  >
                    {item.shortDescription}
                  </p>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
      </div>

      {/* Desktop Architecture Grid (>=1280px) */}
      <div className="hidden xl:block">
        <div className="hx-band-slate">
          <div className="hx-wrap">
            <div className="hx-header-row">
              <div>
                <p className="hx-eyebrow">Industries Served</p>
                <h2 className="hx-h2">Providing Excellence Across Sectors</h2>
                <p className="hx-lead">
                  Safety-critical castings, forgings, and CNC-machined assemblies built to
                  sector-specific global compliance standards.
                </p>
              </div>
              <Link href="/solutions" className="hx-outline-link">
                <span>Explore Sector Solutions</span>
                <ArrowRight size={15} className="text-accent" aria-hidden="true" />
              </Link>
            </div>

            <div className="hx-sectors-matrix">
              {INDUSTRIES.map((item, i) => {
                const Icon = INDUSTRY_ICONS[item.icon];
                const num = String(i + 1).padStart(2, "0");
                return (
                  <Link
                    key={`xl-${item.slug}`}
                    href={`/solutions#${item.slug}`}
                    aria-label={`View ${item.title} solutions`}
                    className="group hx-sector-cell focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-accent"
                  >
                    <div
                      className="flex items-center justify-between w-full"
                      style={{ marginBottom: 20 }}
                    >
                      <span className="hx-sector-icon" aria-hidden="true">
                        <Icon size={19} strokeWidth={1.65} />
                      </span>
                      <div className="flex items-center" style={{ gap: 8 }}>
                        <span className="font-mono text-[11.5px] font-medium text-slate-400">
                          {num}
                        </span>
                        <ArrowRight
                          size={15}
                          aria-hidden="true"
                          className="text-slate-400 group-hover:text-accent group-hover:translate-x-0.5 transition-all"
                        />
                      </div>
                    </div>

                    <div>
                      <h3
                        className="text-slate-900 font-bold group-hover:text-slate-950"
                        style={{
                          fontSize: 18,
                          lineHeight: 1.25,
                          letterSpacing: "-0.015em",
                          marginBottom: 8,
                        }}
                      >
                        {item.title}
                      </h3>
                      <p
                        className="text-slate-600"
                        style={{ fontSize: 14, lineHeight: 1.55, margin: 0 }}
                      >
                        {item.shortDescription}
                      </p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
