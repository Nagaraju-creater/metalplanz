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
  ShieldCheck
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
  "Our Solutions": [
    { label: "Structural Steel", href: "/solutions#structural" },
    { label: "Precision Machining", href: "/solutions#machining" },
    { label: "Custom Fabrication", href: "/solutions#fabrication" },
    { label: "Surface Treatment", href: "/solutions#surface" },
  ],
  "Company": [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
    { label: "Global Presence", href: "/contact" },
  ],
};

const socialLinks = [
  { Icon: Twitter, href: "#" },
  { Icon: Linkedin, href: "#" },
  { Icon: Instagram, href: "#" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer style={{ 
      backgroundColor: '#0f172a', 
      color: '#ffffff', 
      padding: '60px 24px 40px', 
      position: 'relative', 
      overflow: 'hidden',
      borderTop: '1px solid rgba(255, 255, 255, 0.05)'
    }}>
      {/* Background Decor */}
      <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none', opacity: 0.4 }}>
        <div style={{ position: 'absolute', top: '-10%', right: '-5%', width: '500px', height: '500px', background: 'radial-gradient(circle, rgba(232, 114, 10, 0.08) 0%, transparent 70%)', filter: 'blur(60px)' }} />
        <div style={{ position: 'absolute', bottom: '-10%', left: '-5%', width: '400px', height: '400px', background: 'radial-gradient(circle, rgba(232, 114, 10, 0.05) 0%, transparent 70%)', filter: 'blur(60px)' }} />
      </div>

      <div style={{ maxWidth: '1280px', margin: '0 auto', position: 'relative', zIndex: 10 }}>
        
        {/* Top Section: Brand & High-Level Info */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
          gap: '60px', 
          marginBottom: '50px',
          paddingBottom: '50px',
          borderBottom: '1px solid rgba(255, 255, 255, 0.1)'
        }}>
          {/* Brand Column */}
          <div style={{ maxWidth: '440px' }}>
            <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '16px', textDecoration: 'none', marginBottom: '32px' }}>
              <div style={{ position: 'relative', width: '60px', height: '60px', backgroundColor: '#ffffff', borderRadius: '50%', overflow: 'hidden', padding: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid rgba(255, 255, 255, 0.1)' }}>
                <Image src="/logo-v2.png" alt="Metalplanz" width={44} height={44} style={{ objectFit: 'contain' }} />
              </div>
              <div>
                <span style={{ fontSize: '28px', fontWeight: 900, color: '#ffffff', letterSpacing: '-0.02em', display: 'block', lineHeight: 1 }}>Metalplanz</span>
                <span style={{ fontSize: '10px', color: 'rgba(255, 255, 255, 0.5)', textTransform: 'uppercase', letterSpacing: '0.3em', fontWeight: 800 }}>Engineering</span>
              </div>
            </Link>
            <p style={{ fontSize: '17px', lineHeight: 1.6, color: 'rgba(255, 255, 255, 0.7)', marginBottom: '32px' }}>
              Precision engineering solutions delivered with five years of manufacturing excellence and global supply chain expertise.
            </p>
            <div style={{ display: 'flex', gap: '12px' }}>
              {socialLinks.map(({ Icon, href }, i) => (
                <motion.a
                  key={i}
                  href={href}
                  whileHover={{ scale: 1.1, backgroundColor: 'rgba(255, 255, 255, 0.15)' }}
                  style={{ 
                    width: '44px', 
                    height: '44px', 
                    borderRadius: '12px', 
                    backgroundColor: 'rgba(255, 255, 255, 0.08)', 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center', 
                    color: '#ffffff', 
                    textDecoration: 'none',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    transition: 'border-color 0.2s'
                  }}
                >
                  <Icon size={18} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Contact Summary Column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <h4 style={{ fontSize: '13px', fontWeight: 800, color: '#e8720a', textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: '8px' }}>Global Presence</h4>
            
            <div style={{ display: 'flex', alignItems: 'start', gap: '20px' }}>
              <div style={{ width: '48px', height: '48px', backgroundColor: 'rgba(232, 114, 10, 0.1)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <MapPin size={20} color="#e8720a" />
              </div>
              <div>
                <span style={{ fontSize: '11px', fontWeight: 800, color: 'rgba(255, 255, 255, 0.4)', textTransform: 'uppercase', display: 'block', marginBottom: '4px' }}>Headquarters</span>
                <p style={{ fontSize: '15px', fontWeight: 700, color: '#ffffff', lineHeight: 1.4 }}>
                  1st Floor, 2/357, Thiruvalluvar Nagar,<br />
                  Zuzuvadi, Hosur, TN - 635126
                </p>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'start', gap: '20px' }}>
              <div style={{ width: '48px', height: '48px', backgroundColor: 'rgba(59, 130, 246, 0.1)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Mail size={20} color="#3b82f6" />
              </div>
              <div>
                <span style={{ fontSize: '11px', fontWeight: 800, color: 'rgba(255, 255, 255, 0.4)', textTransform: 'uppercase', display: 'block', marginBottom: '4px' }}>Inquiries</span>
                <a href="mailto:metalplanz@gmail.com" style={{ fontSize: '16px', fontWeight: 700, color: '#ffffff', textDecoration: 'none', borderBottom: '1px solid rgba(255, 255, 255, 0.1)' }}>metalplanz@gmail.com</a>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'start', gap: '20px' }}>
              <div style={{ width: '48px', height: '48px', backgroundColor: 'rgba(16, 185, 129, 0.1)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Phone size={20} color="#10b981" />
              </div>
              <div>
                <span style={{ fontSize: '11px', fontWeight: 800, color: 'rgba(255, 255, 255, 0.4)', textTransform: 'uppercase', display: 'block', marginBottom: '4px' }}>Call Us</span>
                <p style={{ fontSize: '16px', fontWeight: 700, color: '#ffffff' }}>+91 74489 82275</p>
              </div>
            </div>
          </div>
        </div>

        {/* Middle Section: Navigation Layout */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', 
          gap: '40px',
          marginBottom: '40px'
        }}>
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h5 style={{ fontSize: '12px', fontWeight: 800, color: 'rgba(255, 255, 255, 0.5)', textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: '24px' }}>{category}</h5>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '14px' }}>
                {links.map((link) => (
                  <li key={link.label}>
                    <Link 
                      href={link.href} 
                      style={{ 
                        fontSize: '15px', 
                        color: 'rgba(255, 255, 255, 0.7)', 
                        textDecoration: 'none', 
                        transition: 'all 0.2s ease',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px'
                      }}
                      className="footer-link-hover"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Quality Column */}
          <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.03)', borderRadius: '24px', padding: '32px', border: '1px solid rgba(255, 255, 255, 0.05)' }}>
            <div style={{ display: 'flex', gap: '12px', marginBottom: '20px' }}>
              <ShieldCheck size={20} color="#e8720a" />
              <span style={{ fontSize: '13px', fontWeight: 800, color: '#ffffff' }}>ISO 9001:2015</span>
            </div>
            <p style={{ fontSize: '13px', lineHeight: 1.5, color: 'rgba(255, 255, 255, 0.5)', marginBottom: '20px' }}>
              Committed to delivering world-class engineering standards with zero-defect quality assurance.
            </p>
            <Link href="/about" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', fontSize: '12px', fontWeight: 800, color: '#e8720a', textDecoration: 'none' }}>
              Quality Policy <ArrowRight size={14} />
            </Link>
          </div>
        </div>

        {/* Bottom Section: Copyright & Legal */}
        <div style={{ 
          borderTop: '1px solid rgba(255, 255, 255, 0.1)', 
          paddingTop: '32px', 
          display: 'flex', 
          flexDirection: 'column', 
          justifyContent: 'space-between', 
          alignItems: 'center', 
          gap: '24px' 
        }} className="footer-bottom">
          <p style={{ fontSize: '13px', color: 'rgba(255, 255, 255, 0.4)', fontWeight: 500 }}>
            © {currentYear} Metalplanz Engineering. All rights reserved. Precision manufactured in India.
          </p>
          <div style={{ display: 'flex', gap: '32px' }}>
            <Link href="/privacy" style={{ fontSize: '13px', color: 'rgba(255, 255, 255, 0.4)', textDecoration: 'none' }}>Privacy Policy</Link>
            <Link href="/terms" style={{ fontSize: '13px', color: 'rgba(255, 255, 255, 0.4)', textDecoration: 'none' }}>Terms of Service</Link>
          </div>
        </div>
      </div>

      <style jsx>{`
        .footer-link-hover:hover {
          color: #e8720a !important;
          transform: translateX(4px);
        }
        @media (min-width: 768px) {
          .footer-bottom {
            flex-direction: row !important;
          }
        }
      `}</style>
    </footer>
  );
}
