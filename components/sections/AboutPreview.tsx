"use client";
import React, { useState, useEffect, useRef } from "react";
import { motion, useSpring, useTransform, animate, useInView } from "framer-motion";
import Link from "next/link";
import Image from "next/image";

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

function CountingStat({ value, suffix, label, color }: { value: number; suffix: string; label: string; color: string }) {
  const [displayValue, setDisplayValue] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (isInView) {
      const controls = animate(0, value, {
        duration: 2,
        ease: "easeOut",
        onUpdate: (latest) => setDisplayValue(Math.floor(latest)),
      });
      return () => controls.stop();
    }
  }, [isInView, value]);

  return (
    <div ref={ref} style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
      <div style={{ fontSize: '28px', fontWeight: 900, color: color, lineHeight: 1 }}>
        {displayValue}{suffix}
      </div>
      <div style={{ fontSize: '9px', fontWeight: 800, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.05em', lineHeight: 1.2 }}>
        {label}
      </div>
    </div>
  );
}

export default function AboutPreview() {
  const [hoveredTech, setHoveredTech] = useState<number | null>(null);
  const [activeGlow, setActiveGlow] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveGlow((prev) => (prev + 1) % capabilities.length);
    }, 2000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="bg-white overflow-hidden" style={{ paddingTop: '100px', paddingBottom: '120px' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px' }}>
        
        {/* Responsive 2-Column Grid */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', 
          gap: '80px', 
          alignItems: 'center' 
        }}>
          
          {/* Left Column: Premium 3D Graphic with Border Box */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            style={{ 
              position: 'relative', 
              width: '100%', 
              maxWidth: '560px', 
              aspectRatio: '1/1.1', 
              margin: '0 auto',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '40px',
              backgroundColor: 'rgba(255, 255, 255, 0.4)',
              backdropFilter: 'blur(8px)',
              borderRadius: '60px',
              border: '1px solid #f1f5f9',
              boxShadow: '0 40px 100px -20px rgba(0,0,0,0.05), inset 0 2px 20px rgba(255,255,255,0.8)',
              perspective: '1500px',
              zIndex: 10
            }}
          >
            {/* Center Logo Hub with Enhanced 3D Depth */}
            <div 
              style={{ 
                position: 'relative',
                zIndex: 30,
                width: '160px',
                height: '160px',
                backgroundColor: 'white',
                borderRadius: '50%',
                overflow: 'hidden',
                boxShadow: '0 25px 60px -12px rgba(0,0,0,0.18), inset 0 4px 12px rgba(0,0,0,0.06)',
                border: '1px solid #f8fafc',
                transform: 'translateZ(30px)'
              }}
            >
              <Image 
                src="/logo-v2.png" 
                alt="Metalplanz Logo" 
                fill
                className="object-cover" 
              />
              <div className="absolute inset-0 border-2 border-accent/20 rounded-full animate-pulse-glow" />
            </div>

            {/* Orbiting Interactive Hexagons with Intense 3D Effect */}
            <div style={{ position: 'absolute', inset: 0, transformStyle: 'preserve-3d' }}>
              {capabilities.map((tech: any, index) => {
                const angleStep = 360 / capabilities.length;
                const angle = (index * angleStep - 90) * (Math.PI / 180);
                const radiusX = 42; 
                const radiusY = 38;
                const left = 50 + radiusX * Math.cos(angle);
                const top = 50 + radiusY * Math.sin(angle);
                const isHovered = hoveredTech === index;
                const isGlowing = index === activeGlow || isHovered;

                return (
                  <motion.div
                    key={index}
                    style={{ 
                      position: 'absolute',
                      zIndex: isHovered ? 100 : 40,
                      left: `${left}%`, 
                      top: `${top}%`,
                      width: '110px',
                      height: '96px',
                      transform: 'translate(-50%, -50%)',
                      cursor: 'pointer',
                      transformStyle: 'preserve-3d',
                      pointerEvents: 'auto'
                    }}
                    onMouseEnter={() => setHoveredTech(index)}
                    onMouseLeave={() => setHoveredTech(null)}
                  >
                    <div 
                      style={{
                        position: 'absolute',
                        inset: 4,
                        backgroundColor: '#0f172a',
                        filter: 'blur(8px)',
                        opacity: 0.4,
                        transform: 'translateZ(-15px)',
                        clipPath: 'polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)',
                      }}
                    />

                    <div 
                      style={{ 
                        width: '100%',
                        height: '100%',
                        backgroundColor: isGlowing ? tech.color : '#0f172a',
                        clipPath: 'polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        padding: '12px',
                        textAlign: 'center',
                        transition: 'all 0.6s cubic-bezier(0.19, 1, 0.22, 1)',
                        boxShadow: isGlowing 
                          ? `0 35px 70px ${tech.color}66, inset 0 0 20px rgba(255,255,255,0.3)` 
                          : '0 20px 40px rgba(0,0,0,0.35)',
                        transform: isHovered 
                          ? 'translateZ(70px) rotateX(15deg) rotateY(15deg)' 
                          : isGlowing 
                            ? 'translateZ(40px) rotateX(12deg) rotateY(8deg)'
                            : 'translateZ(20px) rotateX(10deg) rotateY(-5deg)',
                        border: isGlowing 
                          ? '2px solid rgba(255,255,255,0.5)' 
                          : '1px solid rgba(255,255,255,0.15)'
                      }}
                    >
                      <span style={{ 
                        color: 'white', 
                        fontWeight: 900, 
                        fontSize: '10px', 
                        lineHeight: '1.1',
                        transition: 'all 0.5s ease',
                        textShadow: isGlowing 
                          ? `0 0 10px #fff, 0 0 20px ${tech.color}` 
                          : 'none',
                        transform: isGlowing ? 'scale(1.15)' : 'scale(1)',
                        display: 'block'
                      }}>
                        {tech.name}
                      </span>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Floating 3D Badge - Positioned Bottom-Right to avoid hexagon overlap while keeping seal feel */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 1, duration: 0.8 }}
              viewport={{ once: true }}
              style={{
                position: 'absolute',
                bottom: '-15px',
                right: '-15px',
                zIndex: 20, 
                backgroundColor: '#ff7244',
                color: 'white',
                padding: '16px 20px',
                borderRadius: '20px',
                boxShadow: '0 15px 35px -8px rgba(232, 114, 10, 0.4), inset 0 2px 8px rgba(255,255,255,0.3)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                minWidth: '100px',
                transform: 'translateZ(60px) rotateX(5deg) rotateY(-15deg)'
              }}
              className="animate-float"
            >
              <span style={{ fontSize: '32px', fontWeight: 900, lineHeight: 1 }}>5</span>
              <span style={{ fontSize: '9px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.08em', textAlign: 'center' }}>
                Years<br/>Experience
              </span>
            </motion.div>
          </motion.div>

          {/* Right Column: Content with Animated Stats */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}
          >
            <div>
              <span className="section-tag mb-4">Get To Know Us</span>
              <h2 className="section-heading text-slate-900 mb-6" style={{ fontSize: 'clamp(28px, 4vw, 44px)', lineHeight: '1.2' }}>
                Your Trusted <span className="text-accent">Manufacturing</span> Partner
              </h2>
              <p className="body-text" style={{ fontSize: '17px', lineHeight: '1.6', color: '#64748b' }}>
                Metalplanz is a global leader in precision engineering, delivering sustainable supply chain solutions built on five years of manufacturing excellence.
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '28px', alignItems: 'flex-start' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <h3 style={{ fontSize: '18px', fontWeight: 700, color: '#0f172a', borderLeft: '4px solid #ff7244', paddingLeft: '16px' }}>
                  Strategic Partnership for Engineered Components
                </h3>
                
                <Link 
                  href="/about" 
                  className="btn-primary hover:scale-105 transition-all duration-300 shadow-lg shadow-accent/25"
                  style={{ padding: '16px 48px', fontSize: '16px', borderRadius: '12px', width: 'fit-content' }}
                >
                  Discover Our Story
                </Link>
              </div>

              {/* Compact Animated Stats - Repositioned under the button */}
              <div style={{ 
                display: 'grid', 
                gridTemplateColumns: 'repeat(3, 1fr)', 
                gap: '32px',
                paddingTop: '32px',
                marginTop: '12px',
                borderTop: '1px solid #f1f5f9',
                width: '100%'
              }}>
                {stats.map((stat, i) => (
                  <CountingStat 
                    key={i} 
                    value={stat.value} 
                    suffix={stat.suffix} 
                    label={stat.label} 
                    color={stat.color} 
                  />
                ))}
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
