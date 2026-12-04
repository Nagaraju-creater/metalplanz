"use client";
<<<<<<< HEAD
import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { CheckCircle2, ChevronDown, ArrowRight } from "lucide-react";
import Image from "next/image";
import {
  Button,
  Card,
  Chip,
  MP_EASE,
  SectionHeader,
} from "@/components/ui/MobileSystem";

const MOBILE_WORK_DESCS: Record<string, string> = {
  "cast-1": "Lost-wax components built to ±0.1mm aerospace tolerances.",
  "cast-2": "Heavy-duty industrial castings built for high load strength.",
  "cast-3": "Thin-wall aluminum housings for rapid thermal dissipation.",
  "mach-1": "5-axis simultaneous milling to micron-level tolerances.",
  "mach-2": "Turnkey sub-assemblies with surface finish and DFM.",
  "forge-1": "Refined grain-flow forgings engineered for high-stress duty.",
  "hard-1": "Custom-threaded structural fasteners for energy systems.",
};

const BLUR_DATA_URL =
  "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZjFmNWY5Ii8+PC9zdmc+";
const EASE_CURVE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const categories = ["All Works", "Casting", "Machining", "Forging", "Hardware"];

const works = [
  {
    id: "cast-1",
    title: "Investment Casting",
    category: "Casting",
    image: "/portfolio/casting-investment-auth.jpg",
    desc: "High-precision investment casting components for aerospace and medical applications. Achieved through advanced lost-wax techniques.",
    features: [
      "Tight tolerances (±0.1mm)",
      "Superior surface finish",
      "Complex geometries",
      "Material versatility",
    ],
  },
  {
    id: "cast-2",
    title: "Sand Casting",
    category: "Casting",
    image: "/portfolio/casting-sand-auth.jpg",
    desc: "Robust sand casting solutions for large-scale industrial components. Optimized for durability and cost-effectiveness in heavy machinery.",
    features: [
      "Large component capacity",
      "Rapid prototyping",
      "High strength-to-weight",
      "Cost-effective production",
    ],
  },
  {
    id: "cast-3",
    title: "Aluminum Die Casting",
    category: "Casting",
    image: "/portfolio/casting-die-auth.jpg",
    desc: "High-volume aluminum die casting for automotive and electronic housings. Precision-engineered for thermal conductivity and light weight.",
    features: [
      "High production speed",
      "Excellent repeatability",
      "Thin-wall capabilities",
      "Integral features",
    ],
  },
  {
    id: "mach-1",
    title: "Precision CNC Machining",
    category: "Machining",
    image: "/portfolio/machining-cnc-auth.jpg",
    desc: "Multi-axis CNC machining for mission-critical parts. Combining 5-axis technology with micron-level precision for diverse industries.",
    features: [
      "5-axis simultaneous milling",
      "Sub-micron accuracy",
      "Hard metal expertize",
      "Automated inspection",
    ],
  },
  {
    id: "mach-2",
    title: "Machined Components",
    category: "Machining",
    image: "/portfolio/machining-components-auth.jpg",
    desc: "Custom machined assemblies and individual components. Fully integrated manufacturing from raw stock to finished surface assembly.",
    features: [
      "Complete assembly supply",
      "Surface treatment options",
      "Just-in-time delivery",
      "DFM engineering support",
    ],
  },
  {
    id: "forge-1",
    title: "Hot Forged Components",
    category: "Forging",
    image: "/portfolio/forging-hot-auth.jpg",
    desc: "Structural hot forged parts with superior grain flow and mechanical properties. Engineered for high-stress industrial environments.",
    features: [
      "Refined grain structure",
      "Fatigue resistance",
      "Material density control",
      "Safety-critical pedigree",
    ],
  },
  {
    id: "hard-1",
    title: "Precision Hardware",
    category: "Hardware",
    image: "/portfolio/hardware-components-auth.jpg",
    desc: "Specialized hardware components for infrastructure and energy sectors. Precision fastening and structural mounting solutions.",
    features: [
      "Corrosion resistance",
      "High tensile strength",
      "Global certification",
      "Custom threading",
    ],
  },
];

export default function ProductGallery() {
  const [activeCategory, setActiveCategory] = useState("All Works");
  const [expandedWorkId, setExpandedWorkId] = useState<string | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const chipRowRef = useRef<HTMLDivElement>(null);
  const didMountChipRef = useRef(false);

  useEffect(() => {
    if (!didMountChipRef.current) {
      didMountChipRef.current = true;
      return;
    }
    const row = chipRowRef.current;
    if (!row) return;
    const activeEl = row.querySelector<HTMLElement>('[aria-selected="true"]');
    if (!activeEl) return;

    const rowRect = row.getBoundingClientRect();
    const elRect = activeEl.getBoundingClientRect();
    const targetLeft =
      row.scrollLeft +
      (elRect.left - rowRect.left) -
      (rowRect.width - elRect.width) / 2;

    row.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: shouldReduceMotion ? "auto" : "smooth",
    });
  }, [activeCategory, shouldReduceMotion]);

  const filteredWorks = works.filter(
    (w) => activeCategory === "All Works" || w.category === activeCategory
  );

  return (
    <section id="works" className="bg-white relative">
      {/* Mobile-only Portfolio: Sticky Snap Filter Bar + 82%-Width Peeking Carousel (<1024px) */}
      <div className="lg:hidden relative" style={{ paddingTop: 56, paddingBottom: 56 }}>
        <div
          style={{
            maxWidth: 640,
            margin: "0 auto",
            paddingLeft: 20,
            paddingRight: 20,
          }}
        >
          <SectionHeader
            eyebrow="Our Works"
            title="Manufacturing Excellence"
            lead="Experience our diverse portfolio of precision-engineered components, delivered with uncompromising quality."
          />
        </div>

        {/* Sticky Filter Chips Row with Right-Edge Fade Mask */}
        <div
          className="sticky top-14 z-30 bg-white/85 backdrop-blur-xl border-y border-slate-200/80"
          style={{ paddingTop: 10, paddingBottom: 10, marginBottom: 20 }}
        >
          <div className="relative">
            <div
              ref={chipRowRef}
              className="flex overflow-x-auto snap-x snap-mandatory no-scrollbar"
              style={{
                paddingLeft: 20,
                paddingRight: 44,
                gap: 8,
                scrollPaddingLeft: 20,
              }}
              role="tablist"
              aria-label="Filter portfolio by category"
            >
              {categories.map((cat) => {
                const isActive = activeCategory === cat;
                return (
                  <Chip
                    key={`mob-${cat}`}
                    role="tab"
                    ariaSelected={isActive}
                    active={isActive}
                    layoutId="mob-works-filter"
                    className="snap-start"
                    onClick={() => {
                      setActiveCategory(cat);
                      setExpandedWorkId(null);
                    }}
                  >
                    {cat}
                  </Chip>
                );
              })}
            </div>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-white via-white/85 to-transparent z-20"
            />
          </div>
        </div>

        {/* Horizontal Peeking Carousel (82% Card Width, snap-start, trailing right padding) */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`carousel-${activeCategory}`}
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: MP_EASE }}
            className="flex overflow-x-auto snap-x snap-mandatory no-scrollbar"
            style={{
              paddingLeft: 20,
              paddingRight: 20,
              scrollPaddingLeft: 20,
              gap: 12,
            }}
          >
            {filteredWorks.map((work) => {
              const featuresOpen = expandedWorkId === work.id;
              return (
                <article
                  key={`mob-${work.id}`}
                  className="w-[82%] max-w-[320px] shrink-0 snap-start flex flex-col"
                >
                  <Card className="h-full overflow-hidden flex flex-col">
                    <div className="relative w-full aspect-[4/3] bg-slate-100 border-b border-slate-200/80">
                      <Image
                        src={work.image}
                        alt={work.title}
                        fill
                        loading="lazy"
                        placeholder="blur"
                        blurDataURL={BLUR_DATA_URL}
                        sizes="82vw"
                        style={{ objectFit: "cover" }}
                      />
                    </div>

                    <div
                      className="flex-1 flex flex-col"
                      style={{ padding: 16, gap: 10 }}
                    >
                      <div>
                        <Chip>{work.category}</Chip>
                      </div>

                      <h3
                        className="text-slate-900 font-semibold"
                        style={{ fontSize: 18, lineHeight: 1.3, margin: 0 }}
                      >
                        {work.title}
                      </h3>

                      <p
                        className="text-slate-600 font-normal"
                        style={{
                          fontSize: 16,
                          lineHeight: 1.5,
                          margin: 0,
                          minHeight: 48,
                        }}
                      >
                        {MOBILE_WORK_DESCS[work.id] || work.desc}
                      </p>

                      {/* Collapsible Key Features */}
                      <div>
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedWorkId((prev) =>
                              prev === work.id ? null : work.id
                            )
                          }
                          aria-expanded={featuresOpen}
                          className="w-full min-h-11 flex items-center justify-between text-[14px] font-medium text-slate-800 border-y border-slate-200/80 active:scale-[0.99] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                        >
                          <span>Key features</span>
                          <ChevronDown
                            size={16}
                            strokeWidth={1.5}
                            aria-hidden="true"
                            className={`text-slate-500 ${
                              shouldReduceMotion
                                ? ""
                                : "transition-transform duration-200"
                            } ${featuresOpen ? "rotate-180 text-accent" : ""}`}
                          />
                        </button>

                        <AnimatePresence initial={false}>
                          {featuresOpen && (
                            <motion.div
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
                              transition={{ duration: 0.22, ease: MP_EASE }}
                              className="overflow-hidden"
                            >
                              <div
                                className="flex flex-col"
                                style={{ paddingTop: 10, paddingBottom: 4, gap: 8 }}
                              >
                                {work.features.map((feat) => (
                                  <div
                                    key={feat}
                                    className="flex items-center gap-2 text-[14px] text-slate-600"
                                  >
                                    <CheckCircle2
                                      size={16}
                                      strokeWidth={1.5}
                                      className="text-slate-700 shrink-0"
                                      aria-hidden="true"
                                    />
                                    <span>{feat}</span>
                                  </div>
                                ))}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>

                      <div className="mt-auto" style={{ paddingTop: 2 }}>
                        <Button
                          variant="ghost"
                          href={`/contact?work=${work.id}`}
                          fullWidth
                          className="!px-0 justify-between text-slate-900"
                        >
                          Request a quote
                        </Button>
                      </div>
                    </div>
                  </Card>
                </article>
              );
            })}
            <div aria-hidden="true" className="shrink-0 w-2" />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Desktop View (>=1024px pixel-identical) */}
      <div
        className="hidden lg:block"
        style={{
          backgroundColor: "#ffffff",
          position: "relative",
          overflow: "hidden",
          padding: "120px 24px",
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
          maxWidth: "1280px",
          margin: "0 auto",
          position: "relative",
          zIndex: 10,
        }}
      >
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "80px" }}>
=======
import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { CheckCircle2 } from "lucide-react";

const portfolioItems = [
  { 
    id: 'cast-1', 
    title: 'Investment Casting', 
    category: 'Casting', 
    image: '/portfolio/casting-investment-auth.jpg',
    desc: 'High-precision investment casting components for aerospace and medical applications. Achieved through advanced lost-wax techniques.',
    features: ['Tight tolerances (±0.1mm)', 'Superior surface finish', 'Complex geometries', 'Material versatility']
  },
  { 
    id: 'cast-2', 
    title: 'Sand Casting', 
    category: 'Casting', 
    image: '/portfolio/casting-sand-auth.jpg',
    desc: 'Robust sand casting solutions for large-scale industrial components. Optimized for durability and cost-effectiveness in heavy machinery.',
    features: ['Large component capacity', 'Rapid prototyping', 'High strength-to-weight', 'Cost-effective production']
  },
  { 
    id: 'cast-3', 
    title: 'Aluminum Die Casting', 
    category: 'Casting', 
    image: '/portfolio/casting-die-auth.jpg',
    desc: 'High-volume aluminum die casting for automotive and electronic housings. Precision-engineered for thermal conductivity and light weight.',
    features: ['High production speed', 'Excellent repeatability', 'Thin-wall capabilities', 'Integral features']
  },
  { 
    id: 'mach-1', 
    title: 'Precision CNC Machining', 
    category: 'Machining', 
    image: '/portfolio/machining-cnc-auth.jpg',
    desc: 'Multi-axis CNC machining for mission-critical parts. Combining 5-axis technology with micron-level precision for diverse industries.',
    features: ['5-axis simultaneous milling', 'Sub-micron accuracy', 'Hard metal expertize', 'Automated inspection']
  },
  { 
    id: 'mach-2', 
    title: 'Machined Components', 
    category: 'Machining', 
    image: '/portfolio/machining-components-auth.jpg',
    desc: 'Custom machined assemblies and individual components. Fully integrated manufacturing from raw stock to finished surface assembly.',
    features: ['Complete assembly supply', 'Surface treatment options', 'Just-in-time delivery', 'DFM engineering support']
  },
  { 
    id: 'forge-1', 
    title: 'Hot Forged Components', 
    category: 'Forging', 
    image: '/portfolio/forging-hot-auth.jpg',
    desc: 'Structural hot forged parts with superior grain flow and mechanical properties. Engineered for high-stress industrial environments.',
    features: ['Refined grain structure', 'Fatigue resistance', 'Material density control', 'Safety-critical pedigree']
  },
  { 
    id: 'hard-1', 
    title: 'Precision Hardware', 
    category: 'Hardware', 
    image: '/portfolio/hardware-components-auth.jpg',
    desc: 'Specialized hardware components for infrastructure and energy sectors. Precision fastening and structural mounting solutions.',
    features: ['Corrosion resistance', 'High tensile strength', 'Global certification', 'Custom threading']
  },
];

const categories = ["All Works", "Casting", "Machining", "Forging", "Hardware"];

export default function ProductGallery() {
  const [activeCategory, setActiveCategory] = useState("All Works");

  const filteredItems = portfolioItems.filter(
    (item) => activeCategory === "All Works" || item.category === activeCategory
  );

  return (
    <section id="works" style={{ backgroundColor: '#ffffff', position: 'relative', overflow: 'hidden', padding: '120px 24px' }}>
      {/* Background Pattern */}
      <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(#e8720a10 1px, transparent 1px)', backgroundSize: '32px 32px', opacity: 0.5 }} />
      
      <div style={{ maxWidth: '1280px', margin: '0 auto', position: 'relative', zIndex: 10 }}>
        {/* Section Header */}
        <div style={{ textAlign: 'center', marginBottom: '80px' }}>
>>>>>>> 55b88f9cefbd3ed98e149e20217300e6b30bd0a3
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
<<<<<<< HEAD
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "8px",
                padding: "8px 20px",
                backgroundColor: "rgba(232, 114, 10, 0.08)",
                border: "1.5px solid rgba(232, 114, 10, 0.35)",
                borderRadius: "100px",
                fontSize: "11px",
                fontWeight: 700,
                color: "#e8720a",
                textTransform: "uppercase",
                letterSpacing: "0.15em",
                fontFamily: "JetBrains Mono, monospace",
                marginBottom: "24px",
                paddingRight: "calc(20px - 0.15em)",
              }}
            >
              Our Works
            </div>
            <h2
              style={{
                fontSize: "clamp(34px, 5vw, 48px)",
                lineHeight: 1.15,
                fontWeight: 800,
                color: "#0f172a",
                marginBottom: "24px",
                letterSpacing: "-0.02em",
              }}
            >
              Manufacturing Excellence
            </h2>
            <p
              style={{
                fontSize: "18px",
                lineHeight: 1.6,
                color: "#64748b",
                maxWidth: "640px",
                margin: "0 auto",
              }}
            >
              Experience our diverse portfolio of precision-engineered components,
              delivered with uncompromising quality.
=======
            <div style={{ 
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              padding: '8px 20px',
              backgroundColor: 'rgba(232, 114, 10, 0.08)',
              border: '1.5px solid rgba(232, 114, 10, 0.35)',
              borderRadius: '100px',
              fontSize: '11px',
              fontWeight: 700,
              color: '#e8720a',
              textTransform: 'uppercase',
              letterSpacing: '0.15em',
              fontFamily: 'JetBrains Mono, monospace',
              marginBottom: '24px',
              paddingRight: 'calc(20px - 0.15em)'
            }}>Our Works</div>
            <h2 style={{ 
              fontSize: 'clamp(34px, 5vw, 48px)',
              lineHeight: 1.15,
              fontWeight: 800,
              color: '#0f172a',
              marginBottom: '24px',
              letterSpacing: '-0.02em'
            }}>
              Manufacturing Excellence
            </h2>
            <p style={{ 
              fontSize: '18px', 
              lineHeight: 1.6, 
              color: '#64748b', 
              maxWidth: '640px', 
              margin: '0 auto' 
            }}>
              Experience our diverse portfolio of precision-engineered components, delivered with uncompromising quality.
>>>>>>> 55b88f9cefbd3ed98e149e20217300e6b30bd0a3
            </p>
          </motion.div>
        </div>

<<<<<<< HEAD
        {/* Filter Buttons */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "12px",
            marginBottom: "64px",
          }}
        >
=======
        {/* Category Filters */}
        <div style={{ 
          display: 'flex', 
          flexWrap: 'wrap', 
          justifyContent: 'center', 
          gap: '12px', 
          marginBottom: '64px' 
        }}>
>>>>>>> 55b88f9cefbd3ed98e149e20217300e6b30bd0a3
          {categories.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                style={{
<<<<<<< HEAD
                  padding: "12px 28px",
                  fontSize: "11px",
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "0.1em",
                  borderRadius: "100px",
                  transition: "all 0.3s ease",
                  border: isActive ? "1.5px solid #e8720a" : "1.5px solid #e2e8f0",
                  cursor: "pointer",
                  backgroundColor: isActive ? "#ffffff" : "#f8fafc",
                  color: isActive ? "#e8720a" : "#64748b",
                  fontFamily: "JetBrains Mono, monospace",
=======
                  padding: '12px 28px',
                  fontSize: '11px',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '0.1em',
                  borderRadius: '100px',
                  transition: 'all 0.3s ease',
                  border: isActive ? '1.5px solid #e8720a' : '1.5px solid #e2e8f0',
                  cursor: 'pointer',
                  backgroundColor: isActive ? '#ffffff' : '#f8fafc',
                  color: isActive ? '#e8720a' : '#64748b',
                  fontFamily: 'JetBrains Mono, monospace'
>>>>>>> 55b88f9cefbd3ed98e149e20217300e6b30bd0a3
                }}
              >
                {cat}
              </button>
            );
          })}
        </div>

<<<<<<< HEAD
        {/* Portfolio Items */}
        <div style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
          <AnimatePresence mode="popLayout">
            {filteredWorks.map((work) => (
              <motion.div
                key={work.id}
=======
        {/* Vertical Product List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, i) => (
              <motion.div
                key={item.id}
>>>>>>> 55b88f9cefbd3ed98e149e20217300e6b30bd0a3
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                style={{
<<<<<<< HEAD
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
                  gap: "40px",
                  alignItems: "start",
                  backgroundColor: "#ffffff",
                  borderRadius: "24px",
                  padding: "32px",
                  border: "1px solid #e2e8f0",
                  boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.05)",
                }}
              >
                {/* Image */}
                <div
                  style={{
                    position: "relative",
                    width: "100%",
                    aspectRatio: "16/10",
                    borderRadius: "16px",
                    overflow: "hidden",
                    backgroundColor: "#f1f5f9",
                  }}
                >
                  <Image
                    src={work.image}
                    alt={work.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 400px"
                    style={{ objectFit: "cover" }}
                  />
                  <div style={{ position: "absolute", top: "16px", left: "16px" }}>
                    <div
                      style={{
                        padding: "6px 14px",
                        backgroundColor: "rgba(15, 23, 42, 0.8)",
                        backdropFilter: "blur(8px)",
                        borderRadius: "100px",
                        fontSize: "10px",
                        fontWeight: 700,
                        color: "#ffffff",
                        textTransform: "uppercase",
                        letterSpacing: "0.1em",
                        fontFamily: "JetBrains Mono, monospace",
                      }}
                    >
                      {work.category}
                    </div>
                  </div>
                </div>

                {/* Description */}
                <div>
                  <h3
                    style={{
                      fontSize: "24px",
                      fontWeight: 800,
                      color: "#0f172a",
                      marginBottom: "16px",
                    }}
                  >
                    {work.title}
                  </h3>
                  <p
                    style={{
                      fontSize: "15px",
                      color: "#64748b",
                      lineHeight: 1.6,
                      marginBottom: "24px",
                    }}
                  >
                    {work.desc}
                  </p>
                  <p
                    style={{
                      fontFamily: "JetBrains Mono, monospace",
                      fontSize: "11px",
                      color: "#e8720a",
                      fontWeight: 700,
                      textTransform: "uppercase",
                      letterSpacing: "0.15em",
                    }}
                  >
                    Verified Quality
                  </p>
                </div>

                {/* Features Box */}
                <div
                  style={{
                    padding: "24px",
                    backgroundColor: "#f8fafc",
                    borderRadius: "16px",
                    border: "1px solid #f1f5f9",
                  }}
                >
                  <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                    {work.features.map((feat) => (
                      <div
                        key={feat}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "12px",
                          fontSize: "13px",
                          color: "#475569",
                        }}
                      >
                        <CheckCircle2
                          size={14}
                          style={{ color: "#e8720a", flexShrink: 0 }}
                        />
                        {feat}
=======
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                  gap: '40px',
                  alignItems: 'start',
                  backgroundColor: '#ffffff',
                  borderRadius: '24px',
                  padding: '32px',
                  border: '1px solid #e2e8f0',
                  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)',
                }}
              >
                {/* Product Image */}
                <div style={{ 
                  position: 'relative', 
                  width: '100%', 
                  aspectRatio: '16/10', 
                  borderRadius: '16px', 
                  overflow: 'hidden',
                  backgroundColor: '#f1f5f9' 
                }}>
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    style={{ objectFit: 'cover' }}
                  />
                  <div style={{ position: 'absolute', top: '16px', left: '16px' }}>
                    <div style={{ 
                      padding: '6px 14px', 
                      backgroundColor: 'rgba(15, 23, 42, 0.8)', 
                      backdropFilter: 'blur(8px)',
                      borderRadius: '100px',
                      fontSize: '10px',
                      fontWeight: 700,
                      color: '#ffffff',
                      textTransform: 'uppercase',
                      letterSpacing: '0.1em',
                      fontFamily: 'JetBrains Mono, monospace'
                    }}>{item.category}</div>
                  </div>
                </div>

                {/* Product Info */}
                <div>
                  <h3 style={{ fontSize: '24px', fontWeight: 800, color: '#0f172a', marginBottom: '16px' }}>{item.title}</h3>
                  <p style={{ fontSize: '15px', color: '#64748b', lineHeight: 1.6, marginBottom: '24px' }}>{item.desc}</p>
                  <p style={{ 
                    fontFamily: 'JetBrains Mono, monospace', 
                    fontSize: '11px', 
                    color: '#e8720a', 
                    fontWeight: 700,
                    textTransform: 'uppercase', 
                    letterSpacing: '0.15em' 
                  }}>Verified Quality</p>
                </div>

                {/* Features List */}
                <div style={{ padding: '24px', backgroundColor: '#f8fafc', borderRadius: '16px', border: '1px solid #f1f5f9' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {item.features.map((feature) => (
                      <div key={feature} style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '13px', color: '#475569' }}>
                        <CheckCircle2 size={14} style={{ color: '#e8720a', flexShrink: 0 }} />
                        {feature}
>>>>>>> 55b88f9cefbd3ed98e149e20217300e6b30bd0a3
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
<<<<<<< HEAD
      </div>
=======
>>>>>>> 55b88f9cefbd3ed98e149e20217300e6b30bd0a3
    </section>
  );
}
