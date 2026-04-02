"use client";
import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { Menu, X, ChevronDown, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  {
    label: "What We Serve",
    href: "/solutions",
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
  { label: "Our Process", href: "/process" },
  { label: "R&D", href: "/rd" },
  { label: "Product Gallery", href: "/product-gallery" },
  { label: "Contact Us", href: "/contact" },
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
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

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
                priority
              />
            </div>
            <div className="flex flex-col justify-center">
              <span className={`font-display font-black text-[22px] leading-none tracking-tight transition-colors duration-300 ${isSolid ? 'text-slate-900' : 'text-white'}`}>
                Metalplanz
              </span>
              <span className={`text-[10px] font-bold tracking-[0.2em] uppercase mt-1 transition-colors duration-300 ${isSolid ? 'text-slate-500' : 'text-slate-300'}`}>
                Engineering
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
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
                        background: 'linear-gradient(160deg, #0f172a 0%, #1e293b 100%)',
                        boxShadow: '0 20px 50px -10px rgba(0,0,0,0.4), 0 0 0 1px rgba(232,114,10,0.2)',
                        borderTop: '2px solid #e8720a',
                      }}
                    >
                      <div className="py-2 px-2">
                        {link.dropdown.map((sub) => (
                          <Link
                            key={sub.label}
                            href={sub.href}
                            className="block px-4 py-2.5 mx-1 mb-1 last:mb-0 text-[14px] text-center font-semibold text-slate-300 rounded-xl hover:text-white hover:bg-white/10 transition-all duration-200"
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
          <div className="flex items-center gap-6 relative z-10">
            <Link
              href="/contact"
              className="hidden sm:inline-flex btn-primary !py-2.5 !px-6 !text-sm !rounded-full shadow-md shadow-accent/20 hover:scale-105 hover:shadow-lg hover:shadow-accent/40 transition-all duration-300"
            >
              Get a Quote
            </Link>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className={`lg:hidden p-2 rounded-lg transition-all ${
                isSolid ? "text-slate-900 bg-slate-50" : "text-white bg-white/10"
              }`}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed inset-0 z-[60] lg:hidden"
          >
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" 
            />
            
            <div className="absolute right-0 top-0 bottom-0 w-[300px] bg-white shadow-2xl flex flex-col">
                <div className="flex items-center justify-between px-6 pt-6 mb-8">
                  <Link href="/" className="flex items-center gap-3 flex-shrink-0" onClick={() => setMobileOpen(false)}>
                    <div style={{ position: 'relative', width: '48px', height: '48px', flexShrink: 0, borderRadius: '50%', overflow: 'hidden', border: '2px solid #e2e8f0' }}>
                      <Image 
                        src="/logo-v2.png" 
                        alt="Company Logo" 
                        fill
                        sizes="(max-width: 768px) 48px, 48px"
                        style={{ objectFit: 'cover' }}
                      />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-xl font-display font-black text-slate-900 leading-none tracking-tight whitespace-nowrap">Metalplanz</span>
                      <span className="text-[9px] font-bold text-slate-500 tracking-[0.15em] uppercase mt-0.5">Engineering</span>
                    </div>
                  </Link>
                  <button
                    type="button"
                    className="p-2 -mr-2 text-slate-500 hover:text-slate-900"
                    onClick={() => setMobileOpen(false)}
                  >
                  <X size={24} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-6 py-8">
                <div className="flex flex-col gap-4">
                  {navLinks.map((link, idx) => (
                    <motion.div 
                      key={link.label}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 + idx * 0.05 }}
                    >
                      {link.dropdown ? (
                        <div className="flex flex-col gap-2">
                          <div className="text-xs font-black uppercase tracking-widest text-slate-400 mb-1">
                            {link.label}
                          </div>
                          <div className="flex flex-col gap-1">
                            {link.dropdown.map((sub) => (
                              <Link
                                key={sub.label}
                                href={sub.href}
                                onClick={() => setMobileOpen(false)}
                                className="group flex items-center justify-between py-2 text-lg font-bold text-slate-800 hover:text-accent transition-all"
                              >
                                {sub.label}
                                <ArrowRight size={18} className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                              </Link>
                            ))}
                          </div>
                        </div>
                      ) : (
                        <Link
                          href={link.href}
                          onClick={() => setMobileOpen(false)}
                          className="group flex items-center justify-between py-2 text-xl font-black text-slate-900 hover:text-accent transition-all"
                        >
                          {link.label}
                          <ArrowRight size={20} className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                        </Link>
                      )}
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="p-6 border-t border-slate-100 bg-slate-50">
                <Link
                  href="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="btn-primary w-full justify-center py-4 rounded-xl text-base shadow-lg shadow-accent/20"
                >
                  Get a Quote
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
