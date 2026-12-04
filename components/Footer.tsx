"use client";
<<<<<<< HEAD
import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  Twitter,
  Linkedin,
  Instagram,
  MapPin,
  Mail,
  Phone,
  ShieldCheck,
  ArrowRight,
  ChevronDown,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { MP_EASE } from "@/components/ui/MobileSystem";
import { offices, findOfficeAddressPlaceholders } from "@/data/offices";

const coreNav = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Our Process", href: "/process" },
  { label: "R&D", href: "/rd" },
  { label: "Product Gallery", href: "/product-gallery" },
  { label: "Contact Us", href: "/contact" },
];

const solutionLinks = [
  { label: "Investment Casting", href: "/solutions#investment-casting" },
  { label: "Sand Casting", href: "/solutions#sand-casting" },
  { label: "Forging", href: "/solutions#forgings" },
  { label: "HPDC", href: "/solutions#aluminum-die" },
  { label: "Pipes & Fittings", href: "/solutions#hardware" },
];

const companyLinks = [
  { label: "Our Story", href: "/about#story" },
  { label: "Quality Standards", href: "/about#values" },
  { label: "Global Reach", href: "/contact" },
];

const MOBILE_FOOTER_GROUPS = [
  { id: "core", title: "Core Navigation", links: coreNav },
  { id: "solutions", title: "Solutions", links: solutionLinks },
  { id: "company", title: "Company", links: companyLinks },
];

export default function Footer() {
  const shouldReduceMotion = useReducedMotion();
  const [openGroup, setOpenGroup] = useState<string | null>("core");

  return (
    <footer
      className="!pb-[calc(68px+env(safe-area-inset-bottom))] lg:!pb-[40px]"
      style={{
        backgroundColor: "#0a0d17",
        color: "#ffffff",
        paddingTop: 0,
        position: "relative",
        overflow: "hidden",
        borderTop: "1px solid rgba(255, 255, 255, 0.06)",
      }}
    >
      {/* Mobile-only Compact Collapsible Footer (<1024px) */}
      <div
        className="lg:hidden relative z-10"
        style={{
          maxWidth: 640,
          margin: "0 auto",
          paddingTop: 40,
          paddingBottom: 16,
          paddingLeft: 20,
          paddingRight: 20,
        }}
      >
        {/* Brand Block */}
        <div style={{ marginBottom: 28 }}>
          <div className="flex items-center justify-between" style={{ marginBottom: 14 }}>
            <Link
              href="/"
              className="flex items-center gap-2.5 min-h-11 rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <div className="relative w-8 h-8 rounded-full overflow-hidden border border-white/20 shrink-0">
                <Image
                  src="/logo-v2.png"
                  alt="Metalplanz"
                  fill
                  sizes="32px"
                  className="object-cover"
                />
              </div>
              <span className="font-semibold text-[16px] tracking-[-0.02em] text-white">
                Metalplanz
              </span>
            </Link>

            <span
              className="inline-flex items-center gap-1.5 font-mono text-[12px] text-slate-300 border border-white/10 bg-white/[0.04]"
              style={{ borderRadius: 999, padding: "4px 10px" }}
            >
              <ShieldCheck size={14} strokeWidth={1.5} className="text-accent" aria-hidden="true" />
              ISO 9001:2015
            </span>
          </div>

          <p
            className="text-slate-300 font-normal"
            style={{ fontSize: 14, lineHeight: 1.55, margin: 0, marginBottom: 16 }}
          >
            Precision metal casting, forging, and CNC-machined engineering components delivered globally.
          </p>

          <div className="flex items-center" style={{ gap: 10 }}>
            {[
              { icon: Linkedin, href: "https://linkedin.com", label: "Metalplanz on LinkedIn" },
              { icon: Twitter, href: "https://twitter.com", label: "Metalplanz on X" },
              { icon: Instagram, href: "https://instagram.com", label: "Metalplanz on Instagram" },
            ].map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                style={{ borderRadius: 12 }}
                className="w-11 h-11 flex items-center justify-center border border-white/10 bg-white/[0.04] text-slate-200 active:scale-[0.96] transition-transform focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <social.icon size={18} strokeWidth={1.5} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        {/* Collapsible Link Groups */}
        <div
          className="border-t border-white/10"
          style={{ marginBottom: 24 }}
        >
          {MOBILE_FOOTER_GROUPS.map((group) => {
            const isOpen = openGroup === group.id;
            return (
              <div key={group.id} className="border-b border-white/10">
                <button
                  type="button"
                  onClick={() => setOpenGroup(isOpen ? null : group.id)}
                  aria-expanded={isOpen}
                  aria-controls={`mob-footer-group-${group.id}`}
                  className="w-full min-h-12 flex items-center justify-between text-left text-white font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  style={{ fontSize: 15, paddingTop: 12, paddingBottom: 12 }}
                >
                  <span>{group.title}</span>
                  <ChevronDown
                    size={18}
                    strokeWidth={1.5}
                    aria-hidden="true"
                    className={`text-slate-400 ${
                      shouldReduceMotion ? "" : "transition-transform duration-200"
                    } ${isOpen ? "rotate-180 text-accent" : ""}`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`mob-footer-group-${group.id}`}
                      initial={shouldReduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                      animate={shouldReduceMotion ? { opacity: 1 } : { height: "auto", opacity: 1 }}
                      exit={shouldReduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                      transition={{ duration: 0.22, ease: MP_EASE }}
                      className="overflow-hidden"
                    >
                      <div
                        className="flex flex-col"
                        style={{ paddingBottom: 12, gap: 2 }}
                      >
                        {group.links.map((item) => (
                          <Link
                            key={`${group.id}-${item.label}`}
                            href={item.href}
                            className="min-h-11 flex items-center justify-between text-slate-300 font-normal active:text-white [@media(hover:hover)]:hover:text-white"
                            style={{ fontSize: 14, textDecoration: "none" }}
                          >
                            <span>{item.label}</span>
                            <ArrowRight
                              size={14}
                              strokeWidth={1.5}
                              className="text-slate-500"
                              aria-hidden="true"
                            />
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Dev-only placeholder guard warning */}
        {process.env.NODE_ENV === "development" &&
          findOfficeAddressPlaceholders().length > 0 && (
            <div
              role="alert"
              className="border border-amber-400/50 bg-amber-950/60 text-amber-200 rounded-xl text-[13px]"
              style={{ padding: "10px 14px", marginBottom: 16 }}
            >
              Warning: Replace placeholder &lt;...&gt; office address lines in{" "}
              <code>data/offices.ts</code> before shipping.
            </div>
          )}

        {/* Stacked Office Contact Cards */}
        <div className="flex flex-col" style={{ gap: 12, marginBottom: 24 }}>
          {offices.map((office) => (
            <div
              key={`mob-office-${office.id}`}
              className="border border-white/10 bg-white/[0.03] flex flex-col"
              style={{ borderRadius: 16, padding: 16, gap: 4 }}
            >
              <div
                className="flex items-center justify-between gap-2"
                style={{ marginBottom: 6 }}
              >
                <h3
                  className="text-white font-semibold"
                  style={{ fontSize: 15, lineHeight: 1.35, margin: 0 }}
                >
                  {office.company}
                </h3>
                <span className="font-mono text-[12px] text-slate-400 shrink-0">
                  {office.label}
                </span>
              </div>

              <div
                className="flex items-start gap-3 text-slate-300"
                style={{ fontSize: 14, lineHeight: 1.45, marginBottom: 4 }}
              >
                <MapPin
                  size={16}
                  strokeWidth={1.5}
                  className="text-accent shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>{office.addressLines.join(", ")}</span>
              </div>

              <a
                href={`mailto:${office.email}`}
                className="min-h-11 flex items-center gap-3 text-slate-200 [@media(hover:hover)]:hover:text-white"
                style={{ fontSize: 14, textDecoration: "none" }}
              >
                <Mail
                  size={16}
                  strokeWidth={1.5}
                  className="text-accent shrink-0"
                  aria-hidden="true"
                />
                <span className="break-all">{office.email}</span>
              </a>

              <a
                href={office.phoneHref}
                className="min-h-11 flex items-center gap-3 text-slate-200 [@media(hover:hover)]:hover:text-white"
                style={{ fontSize: 14, textDecoration: "none" }}
              >
                <Phone
                  size={16}
                  strokeWidth={1.5}
                  className="text-accent shrink-0"
                  aria-hidden="true"
                />
                <span>{office.phone}</span>
              </a>
=======
import React from "react";
import Link from "next/link";
import Image from "next/image";
import { 
  Twitter, 
  Linkedin, 
  Instagram, 
  MapPin, 
  Phone, 
  Mail,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  MessageSquare
} from "lucide-react";
import { motion } from "framer-motion";

const footerLinks = {
  "Core Navigation": [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Our Process", href: "/process" },
    { label: "R&D", href: "/rd" },
    { label: "Product Gallery", href: "/products" },
    { label: "Contact Us", href: "/contact" },
  ],
  "Solutions": [
    { label: "Investment Casting", href: "/solutions#investment" },
    { label: "Sand Casting", href: "/solutions#sand" },
    { label: "Forging", href: "/solutions#forging" },
    { label: "HPDC", href: "/solutions#hpdc" },
    { label: "Pipes & Fittings", href: "/solutions#pipes" },
  ],
  "Company": [
    { label: "Our Story", href: "/about#story" },
    { label: "Quality Standards", href: "/about#values" },
    { label: "Global Reach", href: "/contact" },
  ],
};

const socialLinks = [
  { Icon: Twitter, href: "#", name: "Twitter" },
  { Icon: Linkedin, href: "#", name: "LinkedIn" },
  { Icon: Instagram, href: "#", name: "Instagram" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer style={{ 
      backgroundColor: '#0a0d17', 
      color: '#ffffff', 
      paddingTop: '0',
      paddingBottom: '40px',
      position: 'relative', 
      overflow: 'hidden',
      borderTop: '1px solid rgba(255, 255, 255, 0.03)'
    }}>
      
      {/* Cinematic Background Elements */}
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 0 }}>
        {/* Subtle Grid Pattern Overlay */}
        <div style={{ 
          position: 'absolute', 
          inset: 0, 
          backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(232, 114, 10, 0.05) 1px, transparent 0)', 
          backgroundSize: '40px 40px',
          opacity: 0.5
        }} />
        
        {/* Large Atmospheric Gradients */}
        <div style={{ position: 'absolute', top: '20%', right: '-10%', width: '800px', height: '800px', background: 'radial-gradient(circle, rgba(232, 114, 10, 0.08) 0%, transparent 70%)', filter: 'blur(100px)' }} />
        <div style={{ position: 'absolute', bottom: '-20%', left: '-10%', width: '600px', height: '600px', background: 'radial-gradient(circle, rgba(232, 114, 10, 0.05) 0%, transparent 70%)', filter: 'blur(80px)' }} />
      </div>

      <div style={{ maxWidth: '1280px', margin: '80px auto 0', position: 'relative', zIndex: 10, padding: '0 24px' }}>
        
        {/* Middle Section: Top Row Navigation Grid */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
          gap: '60px', 
          marginBottom: '80px'
        }}>
          {/* Brand Identity Column */}
          <div style={{ gridColumn: 'span 1 / span 2', minWidth: '320px' }}>
            <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '16px', textDecoration: 'none', marginBottom: '32px' }}>
              <div style={{ position: 'relative', width: '64px', height: '64px', backgroundColor: '#ffffff', borderRadius: '50%', overflow: 'hidden', padding: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid rgba(255, 255, 255, 0.2)', boxShadow: '0 10px 20px -5px rgba(0,0,0,0.3)' }}>
                <Image src="/logo-v2.png" alt="Metalplanz" width={48} height={48} style={{ objectFit: 'contain' }} />
              </div>
              <div>
                <span style={{ fontSize: '32px', fontWeight: 900, color: '#ffffff', letterSpacing: '-0.02em', display: 'block', lineHeight: 1 }}>Metalplanz</span>
                <span style={{ fontSize: '11px', color: 'rgba(255, 255, 255, 0.5)', textTransform: 'uppercase', letterSpacing: '0.4em', fontWeight: 800 }}>Engineering</span>
              </div>
            </Link>
            <p style={{ fontSize: '17px', lineHeight: 1.7, color: 'rgba(255, 255, 255, 0.65)', marginBottom: '40px', maxWidth: '380px' }}>
              Delivering precision engineering and high-fidelity fabrication solutions since 2020. Our facility is the hub where complex industrial challenges meet elegant manufacturing solutions.
            </p>
            <div style={{ display: 'flex', gap: '16px' }}>
              {socialLinks.map(({ Icon, href, name }, i) => (
                <motion.a
                  key={i}
                  href={href}
                  aria-label={name}
                  whileHover={{ scale: 1.1, backgroundColor: 'rgba(232, 114, 10, 0.2)', borderColor: 'rgba(232, 114, 10, 0.3)' }}
                  style={{ 
                    width: '48px', 
                    height: '48px', 
                    borderRadius: '16px', 
                    backgroundColor: 'rgba(255, 255, 255, 0.05)', 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center', 
                    color: '#ffffff', 
                    textDecoration: 'none',
                    border: '1px solid rgba(255, 255, 255, 0.08)',
                    transition: 'all 0.3s ease'
                  }}
                >
                  <Icon size={20} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Dynamic Link Groups */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h5 style={{ fontSize: '13px', fontWeight: 800, color: '#ffffff', textTransform: 'uppercase', letterSpacing: '0.2em', marginBottom: '32px', position: 'relative' }}>
                {category}
                <div style={{ position: 'absolute', bottom: '-12px', left: 0, width: '24px', height: '2px', backgroundColor: '#e8720a' }} />
              </h5>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {links.map((link) => (
                  <li key={link.label}>
                    <Link 
                      href={link.href} 
                      style={{ 
                        fontSize: '15px', 
                        color: 'rgba(255, 255, 255, 0.55)', 
                        textDecoration: 'none', 
                        transition: 'all 0.3s ease',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '8px'
                      }}
                      className="footer-link-premium"
                    >
                      <ArrowRight size={14} className="link-arrow" style={{ opacity: 0, marginLeft: '-18px', transition: 'all 0.3s ease' }} />
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
>>>>>>> 55b88f9cefbd3ed98e149e20217300e6b30bd0a3
            </div>
          ))}
        </div>

<<<<<<< HEAD
        {/* Legal Row */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10" style={{ paddingTop: 18 }}>
          <p className="text-slate-400" style={{ fontSize: 14, margin: 0 }}>
            © {new Date().getFullYear()} Metalplanz Engineering.
          </p>
          <div className="flex items-center gap-5">
            <Link
              href="/privacy"
              className="min-h-11 inline-flex items-center text-slate-300 font-medium"
              style={{ fontSize: 14, textDecoration: "none" }}
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="min-h-11 inline-flex items-center text-slate-300 font-medium"
              style={{ fontSize: 14, textDecoration: "none" }}
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>

      {/* Desktop View (>=1024px pixel-identical) */}
      <div className="hidden lg:block">
      {/* Background Glows & Grid */}
      <div style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 0 }}>
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "radial-gradient(circle at 2px 2px, rgba(232, 114, 10, 0.05) 1px, transparent 0)",
            backgroundSize: "40px 40px",
            opacity: 0.5,
          }}
        />
        <div
          style={{
            position: "absolute",
            top: "20%",
            right: "-10%",
            width: 800,
            height: 800,
            background:
              "radial-gradient(circle, rgba(232, 114, 10, 0.08) 0%, transparent 70%)",
            filter: "blur(100px)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "-20%",
            left: "-10%",
            width: 600,
            height: 600,
            background:
              "radial-gradient(circle, rgba(232, 114, 10, 0.05) 0%, transparent 70%)",
            filter: "blur(80px)",
          }}
        />
      </div>

      <div
        style={{
          maxWidth: 1280,
          margin: "80px auto 0",
          position: "relative",
          zIndex: 10,
          padding: "0 24px",
        }}
      >
        {/* Top Columns */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: 60,
            marginBottom: 80,
          }}
        >
          {/* Brand Column */}
          <div style={{ gridColumn: "span 1 / span 2", minWidth: 320 }}>
            <Link
              href="/"
              style={{
                display: "flex",
                alignItems: "center",
                gap: 16,
                textDecoration: "none",
                marginBottom: 32,
              }}
            >
              <div
                style={{
                  position: "relative",
                  width: 64,
                  height: 64,
                  backgroundColor: "#ffffff",
                  borderRadius: "50%",
                  overflow: "hidden",
                  padding: 10,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  border: "1px solid rgba(255, 255, 255, 0.2)",
                  boxShadow: "0 10px 20px -5px rgba(0,0,0,0.3)",
                }}
              >
                <Image
                  src="/logo-v2.png"
                  alt="Metalplanz"
                  width={48}
                  height={48}
                  style={{ objectFit: "contain" }}
                />
              </div>
              <div>
                <span
                  style={{
                    fontSize: 32,
                    fontWeight: 900,
                    color: "#ffffff",
                    letterSpacing: "-0.02em",
                    display: "block",
                    lineHeight: 1,
                  }}
                >
                  Metalplanz
                </span>
                <span
                  style={{
                    fontSize: 11,
                    color: "rgba(255, 255, 255, 0.5)",
                    textTransform: "uppercase",
                    letterSpacing: "0.4em",
                    fontWeight: 800,
                  }}
                >
                  Engineering
                </span>
              </div>
            </Link>

            <p
              style={{
                fontSize: 17,
                lineHeight: 1.7,
                color: "rgba(255, 255, 255, 0.65)",
                marginBottom: 40,
                maxWidth: 380,
              }}
            >
              Delivering precision engineering and high-fidelity fabrication solutions since
              2020. Our facility is the hub where complex industrial challenges meet elegant
              manufacturing solutions.
            </p>

            <div style={{ display: "flex", gap: 16 }}>
              {[
                { Icon: Twitter, label: "Twitter" },
                { Icon: Linkedin, label: "LinkedIn" },
                { Icon: Instagram, label: "Instagram" },
              ].map(({ Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="hover:!border-accent hover:!text-accent"
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 16,
                    backgroundColor: "rgba(255, 255, 255, 0.05)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#ffffff",
                    textDecoration: "none",
                    border: "1px solid rgba(255, 255, 255, 0.08)",
                    transition: "all 0.3s ease",
                  }}
                >
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>

          {/* Core Navigation */}
          <div>
            <h5
              style={{
                fontSize: 13,
                fontWeight: 800,
                color: "#ffffff",
                textTransform: "uppercase",
                letterSpacing: "0.2em",
                marginBottom: 32,
                position: "relative",
              }}
            >
              Core Navigation
              <div
                style={{
                  position: "absolute",
                  bottom: -12,
                  left: 0,
                  width: 24,
                  height: 2,
                  backgroundColor: "#e8720a",
                }}
              />
            </h5>
            <ul
              style={{
                listStyle: "none",
                padding: 0,
                margin: 0,
                display: "flex",
                flexDirection: "column",
                gap: 16,
              }}
            >
              {coreNav.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="footer-link-premium"
                    style={{
                      fontSize: 15,
                      color: "rgba(255, 255, 255, 0.55)",
                      textDecoration: "none",
                      transition: "all 0.3s ease",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 8,
                    }}
                  >
                    <ArrowRight
                      size={14}
                      className="link-arrow"
                      style={{
                        opacity: 0,
                        marginLeft: -18,
                        transition: "all 0.3s ease",
                      }}
                    />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Solutions */}
          <div>
            <h5
              style={{
                fontSize: 13,
                fontWeight: 800,
                color: "#ffffff",
                textTransform: "uppercase",
                letterSpacing: "0.2em",
                marginBottom: 32,
                position: "relative",
              }}
            >
              Solutions
              <div
                style={{
                  position: "absolute",
                  bottom: -12,
                  left: 0,
                  width: 24,
                  height: 2,
                  backgroundColor: "#e8720a",
                }}
              />
            </h5>
            <ul
              style={{
                listStyle: "none",
                padding: 0,
                margin: 0,
                display: "flex",
                flexDirection: "column",
                gap: 16,
              }}
            >
              {solutionLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="footer-link-premium"
                    style={{
                      fontSize: 15,
                      color: "rgba(255, 255, 255, 0.55)",
                      textDecoration: "none",
                      transition: "all 0.3s ease",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 8,
                    }}
                  >
                    <ArrowRight
                      size={14}
                      className="link-arrow"
                      style={{
                        opacity: 0,
                        marginLeft: -18,
                        transition: "all 0.3s ease",
                      }}
                    />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h5
              style={{
                fontSize: 13,
                fontWeight: 800,
                color: "#ffffff",
                textTransform: "uppercase",
                letterSpacing: "0.2em",
                marginBottom: 32,
                position: "relative",
              }}
            >
              Company
              <div
                style={{
                  position: "absolute",
                  bottom: -12,
                  left: 0,
                  width: 24,
                  height: 2,
                  backgroundColor: "#e8720a",
                }}
              />
            </h5>
            <ul
              style={{
                listStyle: "none",
                padding: 0,
                margin: 0,
                display: "flex",
                flexDirection: "column",
                gap: 16,
              }}
            >
              {companyLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="footer-link-premium"
                    style={{
                      fontSize: 15,
                      color: "rgba(255, 255, 255, 0.55)",
                      textDecoration: "none",
                      transition: "all 0.3s ease",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 8,
                    }}
                  >
                    <ArrowRight
                      size={14}
                      className="link-arrow"
                      style={{
                        opacity: 0,
                        marginLeft: -18,
                        transition: "all 0.3s ease",
                      }}
                    />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Two Equal-Column Global Office Blocks + ISO Badge */}
        <div
          style={{
            paddingBottom: 64,
            borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
          }}
        >
          {process.env.NODE_ENV === "development" &&
            findOfficeAddressPlaceholders().length > 0 && (
              <div
                role="alert"
                className="border border-amber-400/50 bg-amber-950/60 text-amber-200 rounded-xl text-[13px]"
                style={{ padding: "12px 16px", marginBottom: 24 }}
              >
                Warning: Placeholder &lt;...&gt; found in <code>data/offices.ts</code> address lines.
              </div>
            )}

          <div
            className="grid grid-cols-2"
            style={{ gap: 32, marginBottom: 24 }}
          >
            {offices.map((office) => (
              <div
                key={`desktop-office-${office.id}`}
                style={{
                  backgroundColor: "rgba(255, 255, 255, 0.02)",
                  padding: 24,
                  borderRadius: 24,
                  border: "1px solid rgba(255, 255, 255, 0.05)",
                  display: "flex",
                  flexDirection: "column",
                  gap: 10,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 12,
                  }}
                >
                  <span
                    style={{
                      fontSize: 11,
                      fontWeight: 800,
                      color: "rgba(255, 255, 255, 0.45)",
                      textTransform: "uppercase",
                      letterSpacing: "0.1em",
                    }}
                  >
                    {office.label} Office
                  </span>
                </div>

                <h4
                  style={{
                    fontSize: 16,
                    fontWeight: 700,
                    color: "#ffffff",
                    lineHeight: 1.35,
                    margin: 0,
                  }}
                >
                  {office.company}
                </h4>

                <div
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: 12,
                    color: "rgba(255, 255, 255, 0.72)",
                    fontSize: 14,
                    lineHeight: 1.5,
                    marginTop: 4,
                  }}
                >
                  <MapPin
                    size={18}
                    style={{ color: "#e8720a", flexShrink: 0, marginTop: 2 }}
                    aria-hidden="true"
                  />
                  <span>{office.addressLines.join(", ")}</span>
                </div>

                <div style={{ display: "flex", flexWrap: "wrap", gap: "4px 20px", marginTop: 2 }}>
                  <a
                    href={`mailto:${office.email}`}
                    className="min-h-11 inline-flex items-center gap-2.5 text-white/90 hover:text-accent transition-colors"
                    style={{
                      fontSize: 14,
                      fontWeight: 600,
                      textDecoration: "none",
                    }}
                  >
                    <Mail size={16} style={{ color: "#e8720a", flexShrink: 0 }} aria-hidden="true" />
                    <span>{office.email}</span>
                  </a>

                  <a
                    href={office.phoneHref}
                    className="min-h-11 inline-flex items-center gap-2.5 text-white/90 hover:text-accent transition-colors"
                    style={{
                      fontSize: 14,
                      fontWeight: 600,
                      textDecoration: "none",
                    }}
                  >
                    <Phone size={16} style={{ color: "#e8720a", flexShrink: 0 }} aria-hidden="true" />
                    <span>{office.phone}</span>
                  </a>
                </div>
              </div>
            ))}
          </div>

          <div
            style={{
              display: "flex",
              gap: 20,
              alignItems: "center",
              background:
                "linear-gradient(135deg, rgba(232, 114, 10, 0.15) 0%, transparent 100%)",
              padding: 24,
              borderRadius: 24,
              border: "1px solid rgba(232, 114, 10, 0.2)",
            }}
          >
            <div
              style={{
                width: 56,
                height: 56,
                backgroundColor: "rgba(232, 114, 10, 0.2)",
                borderRadius: 16,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#e8720a",
                flexShrink: 0,
              }}
            >
              <ShieldCheck size={24} />
            </div>
            <div>
              <span
                style={{
                  fontSize: 11,
                  fontWeight: 800,
                  color: "rgba(255, 255, 255, 0.4)",
                  textTransform: "uppercase",
                  letterSpacing: "0.1em",
                  display: "block",
                  marginBottom: 4,
                }}
              >
                ISO Certified
              </span>
              <p
                style={{
                  fontSize: 14,
                  fontWeight: 700,
                  color: "#ffffff",
                  lineHeight: 1.4,
                }}
              >
                ISO 9001:2015 Excellence
              </p>
=======
        {/* Info Blocks Bottom Row */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', 
          gap: '32px',
          paddingBottom: '80px',
          borderBottom: '1px solid rgba(255, 255, 255, 0.08)'
        }}>
          {/* Location Block */}
          <div style={{ display: 'flex', gap: '20px', alignItems: 'center', backgroundColor: 'rgba(255, 255, 255, 0.02)', padding: '24px', borderRadius: '24px', border: '1px solid rgba(255, 255, 255, 0.05)' }}>
            <div style={{ width: '56px', height: '56px', backgroundColor: 'rgba(232, 114, 10, 0.1)', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#e8720a' }}>
              <MapPin size={24} />
            </div>
            <div>
              <span style={{ fontSize: '11px', fontWeight: 800, color: 'rgba(255, 255, 255, 0.4)', textTransform: 'uppercase', letterSpacing: '0.1em', display: 'block', marginBottom: '4px' }}>Manufacturing Hub</span>
              <p style={{ fontSize: '14px', fontWeight: 700, color: '#ffffff', lineHeight: 1.4 }}>Zuzuvadi, Hosur, TN - 635126</p>
            </div>
          </div>

          {/* Contact Block */}
          <div style={{ display: 'flex', gap: '20px', alignItems: 'center', backgroundColor: 'rgba(255, 255, 255, 0.02)', padding: '24px', borderRadius: '24px', border: '1px solid rgba(255, 255, 255, 0.05)' }}>
            <div style={{ width: '56px', height: '56px', backgroundColor: 'rgba(59, 130, 246, 0.1)', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#3b82f6' }}>
              <Mail size={24} />
            </div>
            <div>
              <span style={{ fontSize: '11px', fontWeight: 800, color: 'rgba(255, 255, 255, 0.4)', textTransform: 'uppercase', letterSpacing: '0.1em', display: 'block', marginBottom: '4px' }}>Technical Inquiries</span>
              <a href="mailto:metalplanz@gmail.com" style={{ fontSize: '14px', fontWeight: 700, color: '#ffffff', textDecoration: 'none' }}>metalplanz@gmail.com</a>
            </div>
          </div>

          {/* Trust Block */}
          <div style={{ display: 'flex', gap: '20px', alignItems: 'center', backgroundColor: 'linear-gradient(135deg, rgba(232, 114, 10, 0.15) 0%, transparent 100%)', padding: '24px', borderRadius: '24px', border: '1px solid rgba(232, 114, 10, 0.2)' }}>
            <div style={{ width: '56px', height: '56px', backgroundColor: 'rgba(232, 114, 10, 0.2)', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#e8720a' }}>
              <ShieldCheck size={24} />
            </div>
            <div>
              <span style={{ fontSize: '11px', fontWeight: 800, color: 'rgba(255, 255, 255, 0.4)', textTransform: 'uppercase', letterSpacing: '0.1em', display: 'block', marginBottom: '4px' }}>ISO Certified</span>
              <p style={{ fontSize: '14px', fontWeight: 700, color: '#ffffff', lineHeight: 1.4 }}>ISO 9001:2015 Excellence</p>
>>>>>>> 55b88f9cefbd3ed98e149e20217300e6b30bd0a3
            </div>
          </div>
        </div>

<<<<<<< HEAD
        {/* Bottom Copyright Row */}
        <div
          className="footer-copyright-container"
          style={{
            paddingTop: 40,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 24,
          }}
        >
          <p
            style={{
              fontSize: 13,
              color: "rgba(255, 255, 255, 0.35)",
              fontWeight: 500,
            }}
          >
            © {new Date().getFullYear()} Metalplanz. Precision Engineered in India.
          </p>
          <div style={{ display: "flex", gap: 32 }}>
            <Link href="/privacy" className="legal-link">
              Privacy Policy
            </Link>
            <Link href="/terms" className="legal-link">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
      </div>

      <style jsx>{`
        .footer-link-premium:hover {
          transform: translate(18px);
          color: #e8720a !important;
        }
        .footer-link-premium:hover :global(.link-arrow) {
          opacity: 1 !important;
          margin-left: -24px !important;
        }
        :global(.legal-link) {
          color: rgba(255, 255, 255, 0.35);
          font-size: 13px;
          text-decoration: none;
          transition: color 0.2s;
        }
        :global(.legal-link:hover) {
=======
        {/* Final Copyright Row */}
        <div style={{ 
          paddingTop: '40px', 
          display: 'flex', 
          flexDirection: 'column', 
          justifyContent: 'space-between', 
          alignItems: 'center', 
          gap: '24px' 
        }} className="footer-copyright-container">
          <p style={{ fontSize: '13px', color: 'rgba(255, 255, 255, 0.35)', fontWeight: 500 }}>
            © {currentYear} Metalplanz. Precision Engineered in India.
          </p>
          <div style={{ display: 'flex', gap: '32px' }}>
            <Link href="/privacy" className="legal-link">Privacy Policy</Link>
            <Link href="/terms" className="legal-link">Terms of Service</Link>
          </div>
        </div>
      </div>

      <style jsx>{`
        .footer-link-premium:hover {
          color: #e8720a !important;
          transform: translateX(18px);
        }
        .footer-link-premium:hover .link-arrow {
          opacity: 1 !important;
          margin-left: -24px !important;
        }
        .cta-button-hover:hover {
          transform: scale(1.05) translateY(-4px) !important;
          box-shadow: 0 30px 60px -15px rgba(232, 114, 10, 0.5) !important;
        }
        .legal-link {
          font-size: 13px;
          color: rgba(255, 255, 255, 0.35);
          text-decoration: none;
          transition: color 0.2s;
        }
        .legal-link:hover {
>>>>>>> 55b88f9cefbd3ed98e149e20217300e6b30bd0a3
          color: #ffffff;
        }
        @media (min-width: 768px) {
          .footer-copyright-container {
            flex-direction: row !important;
          }
        }
      `}</style>
    </footer>
  );
}
