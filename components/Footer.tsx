"use client";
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
            </div>
          ))}
        </div>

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
            </div>
          </div>
        </div>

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
