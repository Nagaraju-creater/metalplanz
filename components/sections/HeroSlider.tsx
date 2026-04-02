"use client";
import { useState, useEffect, useRef } from "react";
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
    accent: "#e8720a",
  },
  {
    image: "/hero/hero_slide_2.png",
    subtitle: "Manufacturing Excellence",
    title: "Unmatched Accuracy in\nEvery Component",
    description: "State-of-the-art facilities producing complex metal parts with tolerances measured in microns.",
    cta: { label: "Our Process", href: "/process" },
    accent: "#e8720a",
  },
  {
    image: "/hero/hero_slide_3.png",
    subtitle: "Reliable Industrial Partner",
    title: "Empowering Growth\nThrough Engineering",
    description: "Partnering with leading manufacturers worldwide to drive innovation and industrial excellence.",
    cta: { label: "About Us", href: "/about" },
    accent: "#e8720a",
  },
  {
    image: "/hero/hero_slide_4.png",
    subtitle: "Advanced Material Processing",
    title: "Unrivaled Durability\nFor Industrial Use",
    description: "From investment casting to precision machining — engineered materials that outlast and outperform.",
    cta: { label: "View Products", href: "/product-gallery" },
    accent: "#e8720a",
  },
  {
    image: "/hero/hero_slide_5.png",
    subtitle: "Commitment to Quality",
    title: "Rigorous Standards\nin Every Detail",
    description: "ISO-certified processes ensuring the highest levels of consistency, durability, and reliability.",
    cta: { label: "Get a Quote", href: "/contact" },
    accent: "#e8720a",
  },
];

const SLIDE_DURATION = 6000;

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const [progress, setProgress] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const progressRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const startTimers = () => {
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
  };

  useEffect(() => {
    startTimers();
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      if (progressRef.current) clearInterval(progressRef.current);
    };
  }, []);

  useEffect(() => {
    startTimers();
  }, [current]);

  const goTo = (index: number) => {
    setCurrent(index);
  };

  const next = () => setCurrent((prev) => (prev + 1) % slides.length);
  const prev = () => setCurrent((prev) => (prev - 1 + slides.length) % slides.length);

  const slide = slides[current];

  return (
    <div style={{ position: 'relative', height: '100vh', minHeight: '640px', width: '100%', overflow: 'hidden', background: '#0a0e1a' }}>

      {/* Background images with Ken Burns zoom */}
      <AnimatePresence initial={false}>
        <motion.div
          key={`bg-${current}`}
          initial={{ opacity: 0, scale: 1.08 }}
          animate={{ opacity: 1, scale: 1.0 }}
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 1.4, ease: "easeInOut" }}
          style={{ position: 'absolute', inset: 0 }}
        >
          <Image
            src={slide.image}
            alt={slide.title}
            fill
            style={{ objectFit: 'cover', objectPosition: 'center' }}
            priority
            sizes="100vw"
          />
          {/* Multi-layer overlay for cinematic depth */}
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(10,14,26,0.75) 0%, rgba(10,14,26,0.3) 60%, rgba(10,14,26,0.5) 100%)' }} />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(10,14,26,0.9) 0%, transparent 50%)' }} />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, rgba(10,14,26,0.6) 0%, transparent 70%)' }} />
        </motion.div>
      </AnimatePresence>

      {/* Left accent line */}
      <div style={{ position: 'absolute', left: '64px', top: '50%', transform: 'translateY(-50%)', width: '3px', height: '120px', background: 'linear-gradient(to bottom, transparent, #e8720a, transparent)', zIndex: 10 }} />

      {/* Text Content */}
      <div style={{ position: 'relative', zIndex: 10, height: '100%', display: 'flex', alignItems: 'center', paddingLeft: '96px', paddingRight: '48px' }}>
        <div style={{ maxWidth: '720px' }}>
          <AnimatePresence mode="wait">
            <motion.div key={`content-${current}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>

              {/* Subtitle tag */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2, duration: 0.6, ease: "easeOut" }}
                style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}
              >
                <div style={{ width: '32px', height: '2px', background: '#e8720a' }} />
                <span style={{ color: '#e8720a', fontWeight: 700, fontSize: '11px', letterSpacing: '0.25em', textTransform: 'uppercase' }}>
                  {slide.subtitle}
                </span>
              </motion.div>

              {/* Main title */}
              <motion.h1
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35, duration: 0.8, ease: "easeOut" }}
                style={{
                  fontSize: 'clamp(36px, 5.5vw, 72px)',
                  lineHeight: 1.08,
                  fontWeight: 900,
                  color: '#ffffff',
                  letterSpacing: '-0.02em',
                  marginBottom: '24px',
                  whiteSpace: 'pre-line',
                  textShadow: '0 4px 30px rgba(0,0,0,0.4)',
                }}
              >
                {slide.title}
              </motion.h1>

              {/* Description */}
              <motion.p
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.55, duration: 0.7, ease: "easeOut" }}
                style={{
                  fontSize: 'clamp(14px, 1.5vw, 17px)',
                  color: 'rgba(255,255,255,0.65)',
                  lineHeight: 1.7,
                  marginBottom: '40px',
                  maxWidth: '560px',
                  fontWeight: 400,
                }}
              >
                {slide.description}
              </motion.p>

              {/* CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.72, duration: 0.6, ease: "easeOut" }}
                style={{ display: 'flex', flexWrap: 'wrap', gap: '16px' }}
              >
                <Link
                  href={slide.cta.href}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '10px',
                    background: 'linear-gradient(135deg, #e8720a, #f59332)',
                    color: '#ffffff',
                    fontWeight: 700,
                    fontSize: '14px',
                    letterSpacing: '0.03em',
                    padding: '14px 28px',
                    borderRadius: '50px',
                    textDecoration: 'none',
                    boxShadow: '0 8px 32px rgba(232,114,10,0.35)',
                    transition: 'all 0.3s ease',
                  }}
                  onMouseEnter={e => {
                    (e.currentTarget as HTMLElement).style.transform = 'translateY(-2px)';
                    (e.currentTarget as HTMLElement).style.boxShadow = '0 12px 40px rgba(232,114,10,0.5)';
                  }}
                  onMouseLeave={e => {
                    (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
                    (e.currentTarget as HTMLElement).style.boxShadow = '0 8px 32px rgba(232,114,10,0.35)';
                  }}
                >
                  {slide.cta.label}
                  <ArrowRight size={16} />
                </Link>
                <Link
                  href="/contact"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px',
                    color: 'rgba(255,255,255,0.8)',
                    fontWeight: 600,
                    fontSize: '14px',
                    textDecoration: 'none',
                    padding: '14px 20px',
                    borderRadius: '50px',
                    border: '1px solid rgba(255,255,255,0.2)',
                    backdropFilter: 'blur(8px)',
                    transition: 'all 0.3s ease',
                  }}
                  onMouseEnter={e => {
                    (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.1)';
                    (e.currentTarget as HTMLElement).style.color = '#ffffff';
                  }}
                  onMouseLeave={e => {
                    (e.currentTarget as HTMLElement).style.background = 'transparent';
                    (e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.8)';
                  }}
                >
                  Contact Us
                </Link>
              </motion.div>

            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Bottom bar: indicators + controls */}
      <div style={{ position: 'absolute', bottom: '36px', left: '64px', right: '64px', zIndex: 20, display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>

        {/* Slide indicators with progress */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              style={{
                height: '3px',
                borderRadius: '2px',
                border: 'none',
                cursor: 'pointer',
                padding: 0,
                background: current === i ? 'transparent' : 'rgba(255,255,255,0.2)',
                width: current === i ? '64px' : '24px',
                transition: 'all 0.4s ease',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              {current === i && (
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'rgba(255,255,255,0.2)',
                    borderRadius: '2px',
                  }}
                />
              )}
              {current === i && (
                <motion.div
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    height: '100%',
                    background: '#e8720a',
                    borderRadius: '2px',
                    width: `${progress}%`
                  }}
                />
              )}
            </button>
          ))}
        </div>

        {/* Navigation arrows + counter - Hidden on small mobile */}
        <div className="hidden sm:flex items-center gap-4">

          <button
            onClick={prev}
            style={{
              width: '44px', height: '44px', borderRadius: '50%',
              border: '1px solid rgba(255,255,255,0.15)',
              background: 'rgba(255,255,255,0.05)',
              backdropFilter: 'blur(8px)',
              color: 'rgba(255,255,255,0.8)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              cursor: 'pointer',
              transition: 'all 0.2s ease',
            }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.15)'; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.05)'; }}
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={next}
            style={{
              width: '44px', height: '44px', borderRadius: '50%',
              border: '1px solid rgba(232,114,10,0.4)',
              background: 'rgba(232,114,10,0.15)',
              backdropFilter: 'blur(8px)',
              color: '#e8720a',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              cursor: 'pointer',
              transition: 'all 0.2s ease',
            }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = '#e8720a'; (e.currentTarget as HTMLElement).style.color = '#fff'; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(232,114,10,0.15)'; (e.currentTarget as HTMLElement).style.color = '#e8720a'; }}
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>



    </div>
  );
}
