"use client";
import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

const slides = [
  {
    image: "/hero/hero_slide_1.png",
    subtitle: "Precision Engineering Excellence",
    title: "Global Leaders in\nPrecision Metal Casting",
    description: "Delivering world-class metal casting solutions with unmatched precision and quality standards for global industries.",
    cta: { label: "Explore Our Solutions", href: "/solutions" },
  },
  {
    image: "/hero/hero_slide_2.png",
    subtitle: "Manufacturing Excellence",
    title: "Unmatched Accuracy in\nEvery Component",
    description: "State-of-the-art facilities producing complex metal parts with tolerances measured in microns.",
    cta: { label: "Our Process", href: "/process" },
  },
  {
    image: "/hero/hero_slide_3.png",
    subtitle: "Reliable Industrial Partner",
    title: "Empowering Growth\nThrough Engineering",
    description: "Partnering with leading manufacturers worldwide to drive innovation and industrial excellence.",
    cta: { label: "About Us", href: "/about" },
  },
  {
    image: "/hero/hero_slide_4.png",
    subtitle: "Advanced Material Processing",
    title: "Unrivaled Durability\nFor Industrial Use",
    description: "From investment casting to precision machining — engineered materials that outlast and outperform.",
    cta: { label: "View Products", href: "/product-gallery" },
  },
  {
    image: "/hero/hero_slide_5.png",
    subtitle: "Commitment to Quality",
    title: "Rigorous Standards\nin Every Detail",
    description: "ISO-certified processes ensuring the highest levels of consistency, durability, and reliability.",
    cta: { label: "Get a Quote", href: "/contact" },
  },
];

const SLIDE_DURATION = 6000;

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const progressRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  // Detect mobile
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 640);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const startTimers = useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    if (progressRef.current) clearInterval(progressRef.current);
    setProgress(0);
    let elapsed = 0;
    progressRef.current = setInterval(() => {
      elapsed += 50;
      setProgress((elapsed / SLIDE_DURATION) * 100);
      if (elapsed >= SLIDE_DURATION) clearInterval(progressRef.current!);
    }, 50);
    intervalRef.current = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, SLIDE_DURATION);
  }, []);

  useEffect(() => {
    startTimers();
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      if (progressRef.current) clearInterval(progressRef.current);
    };
  }, [startTimers]);

  useEffect(() => { startTimers(); }, [current, startTimers]);

  const goTo = (index: number) => setCurrent(index);
  const next = () => setCurrent((prev) => (prev + 1) % slides.length);
  const prev = () => setCurrent((prev) => (prev - 1 + slides.length) % slides.length);

  // Touch / swipe support
  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    touchEndX.current = null;
  };
  const onTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.touches[0].clientX;
  };
  const onTouchEnd = () => {
    if (touchStartX.current === null || touchEndX.current === null) return;
    const diff = touchStartX.current - touchEndX.current;
    if (Math.abs(diff) > 50) diff > 0 ? next() : prev();
    touchStartX.current = null;
    touchEndX.current = null;
  };

  const slide = slides[current];

  return (
    <div
      style={{ position: "relative", height: "100vh", minHeight: "560px", width: "100%", overflow: "hidden", background: "#0a0e1a" }}
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
      onTouchEnd={onTouchEnd}
    >
      {/* ── Background + Ken Burns ── */}
      <AnimatePresence initial={false}>
        <motion.div
          key={`bg-${current}`}
          initial={{ opacity: 0, scale: 1.08 }}
          animate={{ opacity: 1, scale: 1.0 }}
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 1.4, ease: "easeInOut" }}
          style={{ position: "absolute", inset: 0 }}
        >
          <Image
            src={slide.image}
            alt={slide.title}
            fill
            style={{ objectFit: "cover", objectPosition: "center" }}
            priority
            sizes="100vw"
          />
          {/* Cinematic layered overlays */}
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, rgba(10,14,26,0.80) 0%, rgba(10,14,26,0.28) 60%, rgba(10,14,26,0.55) 100%)" }} />
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(10,14,26,0.95) 0%, transparent 55%)" }} />
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to right, rgba(10,14,26,0.65) 0%, transparent 65%)" }} />
          {/* Subtle vignette */}
          <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at center, transparent 40%, rgba(10,14,26,0.5) 100%)" }} />
        </motion.div>
      </AnimatePresence>

      {/* ── Accent line — desktop only ── */}
      {!isMobile && (
        <div style={{ position: "absolute", left: "64px", top: "50%", transform: "translateY(-50%)", width: "3px", height: "120px", background: "linear-gradient(to bottom, transparent, #e8720a, transparent)", zIndex: 10 }} />
      )}



      {/* ── Text Content ── */}
      <div style={{
        position: "relative",
        zIndex: 10,
        height: "100%",
        display: "flex",
        alignItems: "center",
        paddingLeft: isMobile ? "24px" : "96px",
        paddingRight: isMobile ? "24px" : "48px",
        paddingTop: isMobile ? "100px" : "0px",
        paddingBottom: isMobile ? "120px" : "0px",
      }}>
        <div style={{ maxWidth: isMobile ? "100%" : "720px" }}>
          <AnimatePresence mode="wait">
            <motion.div
              key={`content-${current}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              {/* Subtitle */}
              <motion.div
                initial={{ opacity: 0, x: -24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2, duration: 0.6, ease: "easeOut" }}
                style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: isMobile ? "12px" : "20px" }}
              >
                <div style={{ width: isMobile ? "20px" : "32px", height: "2px", background: "#e8720a", flexShrink: 0 }} />
                <span style={{
                  color: "#e8720a",
                  fontWeight: 700,
                  fontSize: isMobile ? "9px" : "11px",
                  letterSpacing: "0.22em",
                  textTransform: "uppercase",
                  fontFamily: "JetBrains Mono, monospace",
                }}>
                  {slide.subtitle}
                </span>
              </motion.div>

              {/* Main Title */}
              <motion.h1
                initial={{ opacity: 0, y: 32 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35, duration: 0.8, ease: "easeOut" }}
                style={{
                  fontSize: isMobile ? "clamp(26px, 7.5vw, 38px)" : "clamp(38px, 5.5vw, 72px)",
                  lineHeight: isMobile ? 1.15 : 1.08,
                  fontWeight: 900,
                  color: "#ffffff",
                  letterSpacing: "-0.02em",
                  marginBottom: isMobile ? "14px" : "24px",
                  whiteSpace: "pre-line",
                  textShadow: "0 4px 30px rgba(0,0,0,0.4)",
                }}
              >
                {slide.title}
              </motion.h1>

              {/* Description */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.55, duration: 0.7, ease: "easeOut" }}
                style={{
                  fontSize: isMobile ? "clamp(12px, 3.2vw, 14px)" : "clamp(14px, 1.5vw, 17px)",
                  color: "rgba(255,255,255,0.65)",
                  lineHeight: 1.7,
                  marginBottom: isMobile ? "28px" : "40px",
                  maxWidth: isMobile ? "100%" : "560px",
                  fontWeight: 400,
                }}
              >
                {slide.description}
              </motion.p>

              {/* CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.72, duration: 0.6, ease: "easeOut" }}
                style={{ display: "flex", flexWrap: "wrap", gap: isMobile ? "10px" : "16px" }}
              >
                <Link
                  href={slide.cta.href}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "8px",
                    background: "linear-gradient(135deg, #e8720a, #f59332)",
                    color: "#ffffff",
                    fontWeight: 700,
                    fontSize: isMobile ? "12px" : "14px",
                    letterSpacing: "0.03em",
                    padding: isMobile ? "11px 20px" : "14px 28px",
                    borderRadius: "50px",
                    textDecoration: "none",
                    boxShadow: "0 8px 32px rgba(232,114,10,0.35)",
                    transition: "all 0.3s ease",
                  }}
                  onMouseEnter={e => {
                    (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)";
                    (e.currentTarget as HTMLElement).style.boxShadow = "0 12px 40px rgba(232,114,10,0.5)";
                  }}
                  onMouseLeave={e => {
                    (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
                    (e.currentTarget as HTMLElement).style.boxShadow = "0 8px 32px rgba(232,114,10,0.35)";
                  }}
                >
                  {slide.cta.label}
                  <ArrowRight size={isMobile ? 14 : 16} />
                </Link>
                <Link
                  href="/contact"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "8px",
                    color: "rgba(255,255,255,0.8)",
                    fontWeight: 600,
                    fontSize: isMobile ? "12px" : "14px",
                    textDecoration: "none",
                    padding: isMobile ? "11px 18px" : "14px 20px",
                    borderRadius: "50px",
                    border: "1px solid rgba(255,255,255,0.2)",
                    backdropFilter: "blur(8px)",
                    transition: "all 0.3s ease",
                  }}
                  onMouseEnter={e => {
                    (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.1)";
                    (e.currentTarget as HTMLElement).style.color = "#ffffff";
                  }}
                  onMouseLeave={e => {
                    (e.currentTarget as HTMLElement).style.background = "transparent";
                    (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.8)";
                  }}
                >
                  Contact Us
                </Link>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* ── Bottom bar ── */}
      <div style={{
        position: "absolute",
        bottom: isMobile ? "24px" : "36px",
        left: isMobile ? "50%" : "64px",
        right: isMobile ? "auto" : "64px",
        transform: isMobile ? "translateX(-50%)" : "none",
        zIndex: 20,
        display: "flex",
        alignItems: "center",
        justifyContent: isMobile ? "center" : "space-between",
        gap: isMobile ? "12px" : "0",
        width: isMobile ? "auto" : undefined,
      }}>

        {/* Prev arrow — visible on mobile too */}
        <button
          onClick={prev}
          aria-label="Previous slide"
          style={{
            width: isMobile ? "36px" : "44px",
            height: isMobile ? "36px" : "44px",
            borderRadius: "50%",
            border: "1px solid rgba(255,255,255,0.15)",
            background: "rgba(255,255,255,0.05)",
            backdropFilter: "blur(8px)",
            color: "rgba(255,255,255,0.8)",
            display: "flex", alignItems: "center", justifyContent: "center",
            cursor: "pointer",
            transition: "all 0.2s ease",
            flexShrink: 0,
          }}
          onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.15)"; }}
          onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.05)"; }}
        >
          <ChevronLeft size={isMobile ? 16 : 20} />
        </button>

        {/* Progress indicators */}
        <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              aria-label={`Go to slide ${i + 1}`}
              style={{
                height: "3px",
                borderRadius: "2px",
                border: "none",
                cursor: "pointer",
                padding: 0,
                background: current === i ? "transparent" : "rgba(255,255,255,0.2)",
                width: current === i ? (isMobile ? "40px" : "64px") : (isMobile ? "16px" : "24px"),
                transition: "all 0.4s ease",
                position: "relative",
                overflow: "hidden",
              }}
            >
              {current === i && (
                <div style={{ position: "absolute", inset: 0, background: "rgba(255,255,255,0.2)", borderRadius: "2px" }} />
              )}
              {current === i && (
                <motion.div
                  style={{
                    position: "absolute",
                    top: 0, left: 0,
                    height: "100%",
                    background: "#e8720a",
                    borderRadius: "2px",
                    width: `${progress}%`,
                  }}
                />
              )}
            </button>
          ))}
        </div>

        {/* Next arrow */}
        <button
          onClick={next}
          aria-label="Next slide"
          style={{
            width: isMobile ? "36px" : "44px",
            height: isMobile ? "36px" : "44px",
            borderRadius: "50%",
            border: "1px solid rgba(232,114,10,0.4)",
            background: "rgba(232,114,10,0.15)",
            backdropFilter: "blur(8px)",
            color: "#e8720a",
            display: "flex", alignItems: "center", justifyContent: "center",
            cursor: "pointer",
            transition: "all 0.2s ease",
            flexShrink: 0,
          }}
          onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = "#e8720a"; (e.currentTarget as HTMLElement).style.color = "#fff"; }}
          onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = "rgba(232,114,10,0.15)"; (e.currentTarget as HTMLElement).style.color = "#e8720a"; }}
        >
          <ChevronRight size={isMobile ? 16 : 20} />
        </button>

      </div>
    </div>
  );
}
