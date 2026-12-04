"use client";
import Link from "next/link";
import Image from "next/image";
<<<<<<< HEAD
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import {
  MAIN_NAV_LINKS,
  WHAT_WE_SERVE_ITEMS,
  WHAT_WE_SERVE_FOOTER,
} from "./navConfig";
import { NavDropdown } from "./NavDropdown";
import MobileNav from "./MobileNav";

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    handleScroll();
=======
import { useState, useEffect } from "react";
import { Menu, X, ChevronDown, ArrowRight, Home, Info, Cpu, Layers, Image as ImageIcon, Phone, FlaskConical, Linkedin, Instagram } from "lucide-react";
import { motion, AnimatePresence, stagger } from "framer-motion";
import { usePathname } from "next/navigation";

const navLinks = [
  { label: "Home", href: "/", icon: Home },
  { label: "About Us", href: "/about", icon: Info },
  {
    label: "What We Serve",
    href: "/solutions",
    icon: Cpu,
    dropdown: [
      { label: "Capabilities", href: "/solutions#capabilities" },
      { label: "Investment Casting", href: "/solutions#investment-casting" },
      { label: "Sand Casting", href: "/solutions#sand-casting" },
      { label: "Forgings", href: "/solutions#forgings" },
      { label: "Precision Machined", href: "/solutions#precision-machined" },
      { label: "Aluminum Die Castings", href: "/solutions#aluminum-die" },
      { label: "Hardware Components", href: "/solutions#hardware" },
    ],
  },
  { label: "Our Process", href: "/process", icon: Layers },
  { label: "R&D", href: "/rd", icon: FlaskConical },
  { label: "Product Gallery", href: "/product-gallery", icon: ImageIcon },
  { label: "Contact Us", href: "/contact", icon: Phone },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const pathname = usePathname();
  const isHomePage = pathname === "/";
  const isSolid = scrolled || !isHomePage;

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
>>>>>>> 55b88f9cefbd3ed98e149e20217300e6b30bd0a3
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

<<<<<<< HEAD
  const isLightHeader = scrolled || pathname !== "/";

  return (
    <>
      <header
        className={`hidden lg:block fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isLightHeader
            ? "bg-white border-b border-slate-200/50 h-[80px] shadow-sm"
            : "bg-transparent h-[100px]"
        }`}
      >
        <nav
          className="max-w-7xl mx-auto h-full flex items-center justify-between"
          style={{ paddingLeft: "64px", paddingRight: "64px" }}
        >
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group relative z-10 py-2">
            <div
              style={{
                position: "relative",
                width: 56,
                height: 56,
                flexShrink: 0,
                transition: "transform 0.3s",
                borderRadius: "50%",
                overflow: "hidden",
                border: isLightHeader
                  ? "2px solid #e2e8f0"
                  : "2px solid rgba(255,255,255,0.2)",
              }}
              className="group-hover:scale-105"
            >
              <Image
                src="/logo-v2.png"
                alt="Company Logo"
                fill
                sizes="(max-width: 768px) 56px, 56px"
                className="object-cover"
=======
  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isSolid 
            ? "bg-white border-b border-slate-200/50 h-[80px] shadow-sm" 
            : "bg-transparent h-[100px]"
        }`}
      >
        <nav className="max-w-7xl mx-auto h-full flex items-center justify-between" style={{ paddingLeft: '64px', paddingRight: '64px' }}>
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group relative z-10 py-2">
            <div style={{ position: 'relative', width: '56px', height: '56px', flexShrink: 0, transition: 'transform 0.3s', borderRadius: '50%', overflow: 'hidden', border: isSolid ? '2px solid #e2e8f0' : '2px solid rgba(255,255,255,0.2)' }}>
              <Image 
                src="/logo-v2.png" 
                alt="Company Logo" 
                fill
                sizes="(max-width: 768px) 56px, 56px"
                style={{ objectFit: 'cover' }}
>>>>>>> 55b88f9cefbd3ed98e149e20217300e6b30bd0a3
                priority
              />
            </div>
            <div className="flex flex-col justify-center">
<<<<<<< HEAD
              <span
                className={`font-display font-black text-[22px] leading-none tracking-tight transition-colors duration-300 ${
                  isLightHeader ? "text-slate-900" : "text-white"
                }`}
              >
                Metalplanz
              </span>
              <span
                className={`text-[10px] font-bold tracking-[0.2em] uppercase mt-1 transition-colors duration-300 ${
                  isLightHeader ? "text-slate-500" : "text-slate-300"
                }`}
              >
=======
              <span className={`font-display font-black text-[22px] leading-none tracking-tight transition-colors duration-300 ${isSolid ? 'text-slate-900' : 'text-white'}`}>
                Metalplanz
              </span>
              <span className={`text-[10px] font-bold tracking-[0.2em] uppercase mt-1 transition-colors duration-300 ${isSolid ? 'text-slate-500' : 'text-slate-300'}`}>
>>>>>>> 55b88f9cefbd3ed98e149e20217300e6b30bd0a3
                Engineering
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
<<<<<<< HEAD
          <div className="hidden lg:flex items-center h-full" style={{ gap: "6px" }}>
            {MAIN_NAV_LINKS.map((link) =>
              link.hasSolutionsMenu ? (
                <NavDropdown
                  key={link.label}
                  label={link.label}
                  href={link.href}
                  items={WHAT_WE_SERVE_ITEMS}
                  footerActions={WHAT_WE_SERVE_FOOTER}
                  isLightHeader={isLightHeader}
                />
              ) : (
                <div
                  key={link.label}
                  className="relative group h-full flex items-center"
                >
                  <Link
                    href={link.href}
                    style={{ padding: "8px 14px" }}
                    className={`flex items-center gap-1.5 text-[15px] font-bold transition-all duration-200 rounded-lg relative group/link whitespace-nowrap ${
                      isLightHeader
                        ? "text-slate-600 hover:text-accent hover:bg-accent/[0.06]"
                        : "text-white/90 hover:text-white hover:bg-white/10"
                    }`}
                  >
                    <span className="relative z-10">{link.label}</span>
                  </Link>
                </div>
              )
            )}
          </div>

          {/* CTA */}
=======
          <div className="hidden lg:flex items-center gap-4">
            {navLinks.map((link) => (
              <div
                key={link.label}
                className="relative group h-full flex items-center"
                onMouseEnter={() => setActiveDropdown(link.label)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <Link
                  href={link.href}
                  className={`flex items-center gap-1.5 px-4 py-2 text-[15px] font-bold transition-all duration-200 rounded-lg relative group/link ${
                    isSolid 
                      ? "text-slate-600 hover:text-accent hover:bg-accent/[0.06]" 
                      : "text-white/90 hover:text-white hover:bg-white/10"
                  }`}
                >
                  <span className="relative z-10">{link.label}</span>
                  {link.dropdown && <ChevronDown size={14} className={`relative z-10 transition-transform duration-300 ${activeDropdown === link.label ? 'rotate-180 text-accent' : ''}`} />}
                </Link>

                {/* Dropdown Menu */}
                <AnimatePresence>
                  {link.dropdown && activeDropdown === link.label && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 4, scale: 0.97 }}
                      transition={{ duration: 0.18, ease: 'easeOut' }}
                      className="absolute top-[calc(100%+8px)] left-1/2 -translate-x-1/2 w-[280px] rounded-2xl z-50 overflow-hidden"
                      style={{
                        background: '#ffffff',
                        boxShadow: '0 20px 50px -12px rgba(0,0,0,0.15), 0 0 0 1px rgba(0,0,0,0.05)',
                        borderTop: '2px solid #e8720a',
                      }}
                    >
                      <div className="py-2 px-2">
                        {link.dropdown.map((sub) => (
                          <Link
                            key={sub.label}
                            href={sub.href}
                            className="block px-4 py-2.5 mx-1 mb-1 last:mb-0 text-[14px] text-center font-bold text-slate-700 rounded-xl hover:text-accent hover:bg-accent/[0.05] transition-all duration-300"
                          >
                            {sub.label}
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>

          {/* CTA + Mobile Toggle */}
>>>>>>> 55b88f9cefbd3ed98e149e20217300e6b30bd0a3
          <div className="flex items-center gap-6 relative z-10">
            <Link
              href="/contact"
              className="hidden sm:inline-flex btn-primary !py-2.5 !px-6 !text-sm !rounded-full shadow-md shadow-accent/20 hover:scale-105 hover:shadow-lg hover:shadow-accent/40 transition-all duration-300"
            >
              Get a Quote
            </Link>
<<<<<<< HEAD
=======
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className={`lg:hidden p-2 rounded-lg transition-all ${
                isSolid ? "text-slate-900 bg-slate-50" : "text-white bg-white/10"
              }`}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
>>>>>>> 55b88f9cefbd3ed98e149e20217300e6b30bd0a3
          </div>
        </nav>
      </header>

<<<<<<< HEAD
      {/* Mobile Compact Sticky Header + Slide-in Sheet (<1024px) */}
      <MobileNav />
=======
      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[60] lg:hidden"
          >
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="absolute inset-0 bg-slate-900/70 backdrop-blur-md" 
            />
            
            {/* Sidebar Panel */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 280 }}
              className="absolute right-0 top-0 bottom-0 w-[320px] flex flex-col"
              style={{
                background: "linear-gradient(160deg, #0d1829 0%, #0f172a 40%, #111827 100%)",
                borderLeft: "1px solid rgba(255,255,255,0.06)",
                boxShadow: "-20px 0 60px rgba(0,0,0,0.5)",
              }}
            >
              {/* Decorative accent glow */}
              <div style={{
                position: "absolute",
                top: "-60px",
                right: "-40px",
                width: "220px",
                height: "220px",
                borderRadius: "50%",
                background: "radial-gradient(circle, rgba(232,114,10,0.12) 0%, transparent 70%)",
                pointerEvents: "none",
              }} />

              {/* Header */}
              <div className="flex items-center justify-between px-6 pt-8 pb-6" style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                <Link href="/" className="flex items-center gap-3 flex-shrink-0" onClick={() => setMobileOpen(false)}>
                  <div style={{ position: 'relative', width: '44px', height: '44px', flexShrink: 0, borderRadius: '50%', overflow: 'hidden', border: '2px solid rgba(232,114,10,0.3)', boxShadow: '0 0 12px rgba(232,114,10,0.15)' }}>
                    <Image 
                      src="/logo-v2.png" 
                      alt="Company Logo" 
                      fill
                      sizes="44px"
                      style={{ objectFit: 'cover' }}
                    />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[18px] font-display font-black text-white leading-none tracking-tight">Metalplanz</span>
                    <span className="text-[8px] font-bold tracking-[0.25em] uppercase mt-1" style={{ color: '#e8720a' }}>Engineering</span>
                  </div>
                </Link>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  className="w-9 h-9 rounded-xl flex items-center justify-center text-slate-400 hover:text-white transition-colors"
                  style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)" }}
                >
                  <X size={18} />
                </button>
              </div>

              {/* Nav Links */}
              <div className="flex-1 overflow-y-auto custom-scrollbar" style={{ padding: "16px 16px 8px" }}>
                <div className="flex flex-col gap-1">
                  {navLinks.map((link, idx) => {
                    const isActive = pathname === link.href || (link.href !== "/" && pathname.startsWith(link.href));
                    const isDropdownOpen = activeDropdown === link.label;

                    return (
                      <motion.div
                        key={link.label}
                        initial={{ opacity: 0, x: 24 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                          duration: 0.45,
                          delay: 0.05 + idx * 0.07,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                      >
                        {link.dropdown ? (
                          <div>
                            {/* Accordion Toggle */}
                            <button
                              type="button"
                              onClick={() => setActiveDropdown(isDropdownOpen ? null : link.label)}
                              className="w-full flex items-center gap-3 px-3 py-3 rounded-xl transition-all group"
                              style={{
                                background: isDropdownOpen ? "rgba(232,114,10,0.08)" : "transparent",
                                border: isDropdownOpen ? "1px solid rgba(232,114,10,0.15)" : "1px solid transparent",
                              }}
                            >
                              <div
                                className="flex items-center justify-center w-9 h-9 rounded-lg flex-shrink-0 transition-all"
                                style={{
                                  background: isDropdownOpen ? "rgba(232,114,10,0.15)" : "rgba(255,255,255,0.05)",
                                  border: isDropdownOpen ? "1px solid rgba(232,114,10,0.3)" : "1px solid rgba(255,255,255,0.06)",
                                }}
                              >
                                {link.icon && <link.icon size={16} style={{ color: isDropdownOpen ? "#e8720a" : "#64748b" }} />}
                              </div>
                              <span
                                className="flex-1 text-left text-[15px] font-bold tracking-tight"
                                style={{ color: isDropdownOpen ? "#ffffff" : "#94a3b8" }}
                              >
                                {link.label}
                              </span>
                              <ChevronDown
                                size={15}
                                style={{
                                  color: isDropdownOpen ? "#e8720a" : "#475569",
                                  transform: isDropdownOpen ? "rotate(180deg)" : "rotate(0deg)",
                                  transition: "transform 0.3s ease",
                                }}
                              />
                            </button>

                            {/* Accordion Body */}
                            <AnimatePresence>
                              {isDropdownOpen && (
                                <motion.div
                                  initial={{ opacity: 0, height: 0 }}
                                  animate={{ opacity: 1, height: "auto" }}
                                  exit={{ opacity: 0, height: 0 }}
                                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                                  style={{ overflow: "hidden" }}
                                >
                                  <div className="mt-1 ml-3 pl-4 flex flex-col gap-0.5 pb-2" style={{ borderLeft: "2px solid rgba(232,114,10,0.2)" }}>
                                    {link.dropdown.map((sub, sidx) => (
                                      <motion.div
                                        key={sub.label}
                                        initial={{ opacity: 0, x: 8 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: sidx * 0.04 }}
                                      >
                                        <Link
                                          href={sub.href}
                                          onClick={() => setMobileOpen(false)}
                                          className="group flex items-center justify-between px-3 py-2.5 rounded-lg transition-all"
                                          style={{ color: "#64748b" }}
                                          onMouseEnter={e => {
                                            (e.currentTarget as HTMLElement).style.color = "#ffffff";
                                            (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.04)";
                                          }}
                                          onMouseLeave={e => {
                                            (e.currentTarget as HTMLElement).style.color = "#64748b";
                                            (e.currentTarget as HTMLElement).style.background = "transparent";
                                          }}
                                        >
                                          <span className="text-[13px] font-semibold">{sub.label}</span>
                                          <ArrowRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" style={{ color: "#e8720a" }} />
                                        </Link>
                                      </motion.div>
                                    ))}
                                  </div>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        ) : (
                          <Link
                            href={link.href}
                            onClick={() => setMobileOpen(false)}
                            className="group flex items-center gap-3 px-3 py-3 rounded-xl transition-all"
                            style={{
                              background: isActive ? "rgba(232,114,10,0.1)" : "transparent",
                              border: isActive ? "1px solid rgba(232,114,10,0.2)" : "1px solid transparent",
                            }}
                          >
                            <div
                              className="flex items-center justify-center w-9 h-9 rounded-lg flex-shrink-0 transition-all"
                              style={{
                                background: isActive ? "rgba(232,114,10,0.15)" : "rgba(255,255,255,0.05)",
                                border: isActive ? "1px solid rgba(232,114,10,0.3)" : "1px solid rgba(255,255,255,0.06)",
                              }}
                            >
                              {link.icon && <link.icon size={16} style={{ color: isActive ? "#e8720a" : "#64748b" }} />}
                            </div>
                            <span
                              className="flex-1 text-[15px] font-bold tracking-tight transition-colors"
                              style={{ color: isActive ? "#ffffff" : "#94a3b8" }}
                            >
                              {link.label}
                            </span>
                            {isActive ? (
                              <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#e8720a", flexShrink: 0 }} />
                            ) : (
                              <ArrowRight size={15} className="opacity-0 group-hover:opacity-100 transition-all -translate-x-1 group-hover:translate-x-0" style={{ color: "#e8720a" }} />
                            )}
                          </Link>
                        )}
                      </motion.div>
                    );
                  })}
                </div>
              </div>

              {/* Footer */}
              <div style={{ padding: "16px 20px 24px", borderTop: "1px solid rgba(255,255,255,0.05)", background: "rgba(0,0,0,0.2)" }}>
                {/* Social row */}
                <div className="flex items-center justify-center gap-3 mb-4">
                  <span className="text-[10px] font-bold tracking-[0.15em] uppercase text-slate-600">Follow us</span>
                  <div className="flex gap-2">
                    <a
                      href="#"
                      className="w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-300"
                      style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)", color: "#64748b" }}
                      onMouseEnter={e => {
                        (e.currentTarget as HTMLElement).style.background = "rgba(232,114,10,0.15)";
                        (e.currentTarget as HTMLElement).style.borderColor = "rgba(232,114,10,0.4)";
                        (e.currentTarget as HTMLElement).style.color = "#e8720a";
                      }}
                      onMouseLeave={e => {
                        (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.05)";
                        (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.08)";
                        (e.currentTarget as HTMLElement).style.color = "#64748b";
                      }}
                    >
                      <Linkedin size={15} />
                    </a>
                    <a
                      href="#"
                      className="w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-300"
                      style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)", color: "#64748b" }}
                      onMouseEnter={e => {
                        (e.currentTarget as HTMLElement).style.background = "rgba(232,114,10,0.15)";
                        (e.currentTarget as HTMLElement).style.borderColor = "rgba(232,114,10,0.4)";
                        (e.currentTarget as HTMLElement).style.color = "#e8720a";
                      }}
                      onMouseLeave={e => {
                        (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.05)";
                        (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.08)";
                        (e.currentTarget as HTMLElement).style.color = "#64748b";
                      }}
                    >
                      <Instagram size={15} />
                    </a>
                  </div>
                </div>

                {/* CTA Button */}
                <Link
                  href="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="w-full flex items-center justify-center gap-2 font-black text-white rounded-2xl transition-all active:scale-[0.97]"
                  style={{
                    padding: "14px 24px",
                    background: "linear-gradient(135deg, #e8720a 0%, #ff8c2a 100%)",
                    boxShadow: "0 4px 20px rgba(232,114,10,0.35), inset 0 1px 0 rgba(255,255,255,0.1)",
                    fontSize: "15px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  Get a Quote
                  <ArrowRight size={17} />
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
>>>>>>> 55b88f9cefbd3ed98e149e20217300e6b30bd0a3
    </>
  );
}
