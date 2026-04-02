"use client";
import React, { useState } from "react";
import Link from "next/link";
import { Mail, Phone, MapPin, Clock, Send, CheckCircle2, ChevronRight, Globe, Shield, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function ContactPage() {
  const [formState, setFormState] = useState({
    name: "", email: "", company: "", phone: "", subject: "", message: "", projectType: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [activeField, setActiveField] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const contactInfo = [
    { icon: Mail, label: "Email Support", value: "metalplanz@gmail.com", sub: "Response within 24 hours", accent: "#3b82f6" },
    { icon: Phone, label: "Direct Call", value: "+91 98430 12345", sub: "Mon-Sat, 9am–6pm IST", accent: "#10b981" },
    { icon: MapPin, label: "Factory & HQ", value: "1st Floor, 2/357, Thiruvalluvar Nagar", sub: "Near Ok Transports, Zuzuvadi, Hosur, TN - 635126", accent: "#f59e0b" },
    { icon: Clock, label: "Availability", value: "Mon–Sat, 8am–7pm", sub: "Emergency support 24/7", accent: "#8b5cf6" },
  ];

  const inputStyle = (fieldName: string) => ({
    width: '100%',
    backgroundColor: '#ffffff',
    border: `2px solid ${activeField === fieldName ? '#e8720a' : '#e2e8f0'}`,
    borderRadius: '16px',
    padding: '14px 20px',
    fontSize: '15px',
    color: '#1e293b',
    outline: 'none',
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    boxShadow: activeField === fieldName ? '0 0 0 4px rgba(232, 114, 10, 0.1)' : 'none'
  });

  const labelStyle = {
    display: 'block',
    fontSize: '13px',
    fontWeight: 700,
    color: '#64748b',
    marginBottom: '8px',
    marginLeft: '4px',
    textTransform: 'uppercase' as const,
    letterSpacing: '0.05em'
  };

  return (
    <main style={{ minHeight: '100vh', backgroundColor: '#ffffff', paddingTop: '80px', overflowX: 'hidden' }}>
      <div style={{ height: '20px' }} /> {/* Navbar Spacer */}
      
      {/* Hero Section */}
      <section style={{ position: 'relative', padding: '60px 24px 100px', backgroundColor: '#ffffff', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(#e8720a10 1px, transparent 1px)', backgroundSize: '32px 32px', opacity: 0.5 }} />
        <div style={{ position: 'absolute', top: '-10%', right: '-5%', width: '600px', height: '600px', backgroundColor: 'rgba(232, 114, 10, 0.04)', borderRadius: '50%', filter: 'blur(120px)' }} />
        
        <div style={{ maxWidth: '1280px', margin: '0 auto', position: 'relative', zIndex: 10 }}>
          <div style={{ maxWidth: '896px' }}>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <div style={{ 
                display: 'inline-flex',
                alignItems: 'center',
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
                marginBottom: '32px'
              }}>Get In Touch</div>
              
              <h1 style={{ 
                fontSize: 'clamp(44px, 8vw, 76px)',
                lineHeight: 1.05,
                fontWeight: 900,
                color: '#0f172a',
                marginBottom: '32px',
                letterSpacing: '-0.04em'
              }}>
                Ready to Start Your{" "}
                <span style={{ 
                  background: 'linear-gradient(135deg, #0f172a 0%, #e8720a 50%, #ff8c2a 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  display: 'inline-block'
                }}>Next Project?</span>
              </h1>
              
              <p style={{ 
                fontSize: '22px',
                lineHeight: 1.6,
                color: '#64748b',
                maxWidth: '720px',
                fontWeight: 400
              }}>
                Our multi-disciplinary engineering team is standing by to transform your technical requirements into precision-manufactured reality.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Main Connection Grid */}
      <section style={{ padding: '0 24px 120px', backgroundColor: '#ffffff', position: 'relative' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <div style={{ 
            display: 'grid', 
            gap: '64px',
            alignItems: 'start'
          }} className="grid lg:grid-cols-[1fr_440px]">
            
            {/* Contact Form Card */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              style={{
                backgroundColor: '#ffffff',
                borderRadius: '40px',
                padding: '48px',
                border: '1px solid #e2e8f0',
                boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.08)',
                position: 'relative',
                overflow: 'hidden'
              }}
            >
              <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '6px', background: 'linear-gradient(90deg, #e8720a, #ff8c2a)' }} />
              
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div 
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    style={{ textAlign: 'center', padding: '40px 0' }}
                  >
                    <div style={{ 
                      width: '100px', 
                      height: '100px', 
                      backgroundColor: 'rgba(16, 185, 129, 0.1)', 
                      borderRadius: '50%', 
                      display: 'flex', 
                      alignItems: 'center', 
                      justifyContent: 'center', 
                      margin: '0 auto 32px' 
                    }}>
                      <CheckCircle2 size={48} color="#10b981" />
                    </div>
                    <h2 style={{ fontSize: '36px', fontWeight: 900, color: '#0f172a', marginBottom: '16px' }}>Message Sent!</h2>
                    <p style={{ fontSize: '18px', color: '#64748b', marginBottom: '40px', maxWidth: '480px', margin: '0 auto 40px' }}>
                      Thank you for your interest. A specialist from our engineering department will review your brief and contact you within one business day.
                    </p>
                    <button 
                      onClick={() => setSubmitted(false)}
                      style={{
                        padding: '16px 40px',
                        backgroundColor: '#0f172a',
                        color: 'white',
                        borderRadius: '16px',
                        fontWeight: 700,
                        border: 'none',
                        cursor: 'pointer',
                        transition: 'opacity 0.2s'
                      }}
                    >
                      Send Another Brief
                    </button>
                  </motion.div>
                ) : (
                  <form key="form" onSubmit={handleSubmit} style={{ position: 'relative', zIndex: 10 }}>
                    <div style={{ marginBottom: '40px' }}>
                      <h2 style={{ fontSize: '28px', fontWeight: 800, color: '#0f172a', marginBottom: '8px' }}>Project Briefing Form</h2>
                      <p style={{ color: '#64748b' }}>Provide your technical details and our team will prepare a preliminary analysis.</p>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px', marginBottom: '24px' }}>
                      <div>
                        <label style={labelStyle}>Full Name *</label>
                        <input
                          type="text"
                          required
                          onFocus={() => setActiveField('name')}
                          onBlur={() => setActiveField(null)}
                          value={formState.name}
                          onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                          placeholder="E.g. Alexander Pierce"
                          style={inputStyle('name')}
                        />
                      </div>
                      <div>
                        <label style={labelStyle}>Corporate Email *</label>
                        <input
                          type="email"
                          required
                          onFocus={() => setActiveField('email')}
                          onBlur={() => setActiveField(null)}
                          value={formState.email}
                          onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                          placeholder="name@company.com"
                          style={inputStyle('email')}
                        />
                      </div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px', marginBottom: '24px' }}>
                      <div>
                        <label style={labelStyle}>Company Name</label>
                        <input
                          type="text"
                          onFocus={() => setActiveField('company')}
                          onBlur={() => setActiveField(null)}
                          value={formState.company}
                          onChange={(e) => setFormState({ ...formState, company: e.target.value })}
                          placeholder="Global Manufacturing Inc."
                          style={inputStyle('company')}
                        />
                      </div>
                      <div>
                        <label style={labelStyle}>Project Type</label>
                        <select
                          onFocus={() => setActiveField('projectType')}
                          onBlur={() => setActiveField(null)}
                          value={formState.projectType}
                          onChange={(e) => setFormState({ ...formState, projectType: e.target.value })}
                          style={inputStyle('projectType')}
                        >
                          <option value="">Select Category...</option>
                          <option value="precision">Precision Machining</option>
                          <option value="casting">Industrial Casting</option>
                          <option value="forging">Heavy Forging</option>
                          <option value="structural">Structural Assembly</option>
                          <option value="rd">Research & Development</option>
                        </select>
                      </div>
                    </div>

                    <div style={{ marginBottom: '24px' }}>
                      <label style={labelStyle}>Technical Subject *</label>
                      <input
                        type="text"
                        required
                        onFocus={() => setActiveField('subject')}
                        onBlur={() => setActiveField(null)}
                        value={formState.subject}
                        onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                        placeholder="Project overview or part number"
                        style={inputStyle('subject')}
                      />
                    </div>

                    <div style={{ marginBottom: '40px' }}>
                      <label style={labelStyle}>Project Requirements *</label>
                      <textarea
                        required
                        rows={6}
                        onFocus={() => setActiveField('message')}
                        onBlur={() => setActiveField(null)}
                        value={formState.message}
                        onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                        placeholder="Outline project scope, material specifications, quantities, and expected delivery timelines..."
                        style={{ ...inputStyle('message'), resize: 'none' }}
                      />
                    </div>

                    <button 
                      type="submit" 
                      className="btn-primary" 
                      style={{ 
                        width: '100%', 
                        justifyContent: 'center', 
                        padding: '20px 40px', 
                        fontSize: '18px', 
                        borderRadius: '20px',
                        boxShadow: '0 10px 30px -10px rgba(232, 114, 10, 0.4)' 
                      }}
                    >
                      Transmit Brief <Send size={20} style={{ marginLeft: '12px' }} />
                    </button>
                  </form>
                )}
              </AnimatePresence>
            </motion.div>

            {/* Sidebar Info */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
              
              {/* Connection Cards */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                {contactInfo.map(({ icon: Icon, label, value, sub, accent }, i) => (
                  <motion.div
                    key={label}
                    initial={{ opacity: 0, x: 40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: i * 0.1 }}
                    style={{
                      backgroundColor: '#ffffff',
                      borderRadius: '24px',
                      padding: '24px 32px',
                      border: '1px solid #f1f5f9',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '24px',
                      boxShadow: '0 4px 15px rgba(0,0,0,0.03)',
                      transition: 'all 0.3s ease'
                    }}
                    className="group hover:shadow-xl hover:-translate-y-1"
                  >
                    <div style={{ 
                      width: '56px', 
                      height: '56px', 
                      borderRadius: '16px', 
                      backgroundColor: `${accent}15`, 
                      display: 'flex', 
                      alignItems: 'center', 
                      justifyContent: 'center',
                      flexShrink: 0,
                      transition: 'all 0.3s ease'
                    }} className="group-hover:scale-110">
                      <Icon size={24} color={accent} />
                    </div>
                    <div>
                      <h4 style={{ fontSize: '12px', fontWeight: 800, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '4px' }}>{label}</h4>
                      <p style={{ fontSize: '17px', fontWeight: 700, color: '#1e293b' }}>{value}</p>
                      <p style={{ fontSize: '13px', color: '#64748b', marginTop: '2px' }}>{sub}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Service Commitments */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.4 }}
                style={{
                  backgroundColor: '#f8fafc',
                  borderRadius: '32px',
                  padding: '40px',
                  border: '1.5px dashed #cbd5e1',
                  textAlign: 'center'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'center', gap: '24px', marginBottom: '32px' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                    <div style={{ width: '48px', height: '48px', borderRadius: '12px', backgroundColor: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
                      <Globe size={20} color="#e8720a" />
                    </div>
                    <span style={{ fontSize: '10px', fontWeight: 800, color: '#64748b', textTransform: 'uppercase' }}>Global Scale</span>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                    <div style={{ width: '48px', height: '48px', borderRadius: '12px', backgroundColor: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
                      <Shield size={20} color="#e8720a" />
                    </div>
                    <span style={{ fontSize: '10px', fontWeight: 800, color: '#64748b', textTransform: 'uppercase' }}>ISO Certified</span>
                  </div>
                </div>
                <h3 style={{ fontSize: '20px', fontWeight: 800, color: '#0f172a', marginBottom: '12px' }}>Our Quality Promise</h3>
                <p style={{ fontSize: '14px', lineHeight: 1.6, color: '#64748b' }}>
                  Every project is managed by a dedicated account engineer. We guarantee technical consultation within 24 hours of brief receipt.
                </p>
                <Link href="/about" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', marginTop: '24px', fontSize: '13px', fontWeight: 800, color: '#e8720a', textDecoration: 'none' }}>
                  Learn about our Standards <ChevronRight size={16} />
                </Link>
              </motion.div>

            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
