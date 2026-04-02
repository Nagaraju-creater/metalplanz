"use client";
import React, { useState } from "react";
import { Mail, Phone, MapPin, Clock, Send, CheckCircle2, Globe, ArrowRight, Sparkles, Loader2, AlertCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";

export default function ContactPage() {
  const [formState, setFormState] = useState({
    name: "", email: "", company: "", phone: "", subject: "", message: "", projectType: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionError, setSubmissionError] = useState<string | null>(null);
  const [activeField, setActiveField] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmissionError(null);

    const form = e.target as HTMLFormElement;
    const formData = new FormData(form);

    // TODO: ⚠️ Replace the value below with your actual Web3Forms Access Key
    // Get your free key at https://web3forms.com — enter metalplanz@gmail.com, activate via email
    formData.append("access_key", "615b54ed-5eed-48b5-ae47-e3849169258e");
    formData.append("from_name", "Metalplanz Contact Form");
    formData.append("subject", `New Project Inquiry: ${formState.subject}`);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });

      const data = await response.json();

      if (data.success) {
        setSubmitted(true);
      } else {
        setSubmissionError(data.message || "Failed to send message. Please try again or email us directly.");
      }
    } catch (err) {
      setSubmissionError("A network error occurred. Please check your connection and try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    { icon: Mail, label: "Technical Inquiries", value: "metalplanz@gmail.com", sub: "Response within 24 hours", accent: "#3b82f6" },
    { icon: Phone, label: "Direct Engineering Line", value: "+91 74489 82275", sub: "Mon-Sat, 9am–6pm IST", accent: "#10b981" },
    { icon: MapPin, label: "Manufacturing Hub", value: "Zuzuvadi, Hosur, TN", sub: "Tamil Nadu - 635126, India", accent: "#f59e0b" },
    { icon: Clock, label: "Facility Hours", value: "Mon–Sat, 8am–7pm", sub: "Production shifts 24/6", accent: "#8b5cf6" },
  ];

  const inputStyle = (fieldName: string) => ({
    width: '100%',
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
    border: `1.5px solid ${activeField === fieldName ? '#e8720a' : 'rgba(255, 255, 255, 0.1)'}`,
    borderRadius: '16px',
    padding: '16px 20px',
    fontSize: '15px',
    color: '#ffffff',
    outline: 'none',
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    boxShadow: activeField === fieldName ? '0 0 0 4px rgba(232, 114, 10, 0.15)' : 'none'
  });

  const labelStyle = {
    display: 'block',
    fontSize: '11px',
    fontWeight: 800,
    color: 'rgba(255, 255, 255, 0.4)',
    marginBottom: '10px',
    marginLeft: '4px',
    textTransform: 'uppercase' as const,
    letterSpacing: '0.1em'
  };

  return (
    <main style={{ minHeight: '100vh', backgroundColor: '#ffffff' }}>

      {/* Cinematic Dark Hero with New Background */}
      <section style={{ position: 'relative', padding: '120px 24px 160px', backgroundColor: '#0f172a', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, zIndex: 1 }}>
          <Image
            src="/hero/industrial-1.png"
            alt="Engineering Contact"
            fill
            style={{ objectFit: 'cover', opacity: 0.3 }}
            priority
          />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, #0f172a 35%, transparent 100%)' }} />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, #0f172a 0%, transparent 20%, transparent 80%, #0f172a 100%)' }} />
        </div>

        <div style={{ maxWidth: '1280px', margin: '0 auto', position: 'relative', zIndex: 10 }}>
          <div style={{ maxWidth: '850px' }}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '8px 24px',
                backgroundColor: 'rgba(232, 114, 10, 0.15)',
                border: '1px solid rgba(232, 114, 10, 0.4)',
                borderRadius: '100px',
                fontSize: '11px',
                fontWeight: 700,
                color: '#e8720a',
                textTransform: 'uppercase',
                letterSpacing: '0.2em',
                marginBottom: '32px'
              }}
            >
              <Sparkles size={14} />
              Let&apos;s Build the Future
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              style={{
                fontSize: 'clamp(44px, 8vw, 76px)',
                lineHeight: 1,
                fontWeight: 900,
                color: '#ffffff',
                marginBottom: '40px',
                letterSpacing: '-0.04em'
              }}
            >
              Ready to Start Your<br />
              <span style={{
                background: 'linear-gradient(135deg, #e8720a 0%, #ff8c2a 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text'
              }}>Specialized Project?</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              style={{
                fontSize: '22px',
                lineHeight: 1.6,
                color: 'rgba(255, 255, 255, 0.7)',
                maxWidth: '680px'
              }}
            >
              Our multi-disciplinary engineering team is standing by to transform your technical requirements into precision-manufactured reality.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Main Grid Section */}
      <section style={{ padding: '0 24px 140px', backgroundColor: '#ffffff', position: 'relative', marginTop: '40px', zIndex: 30 }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '64px',
            alignItems: 'start'
          }} className="grid lg:grid-cols-[1fr_400px]">

            {/* Project Briefing Card */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              style={{
                backgroundColor: '#0f172a',
                borderRadius: '40px',
                padding: '64px 48px',
                border: '1px solid rgba(255, 255, 255, 0.05)',
                boxShadow: '0 40px 100px -20px rgba(0, 0, 0, 0.3)',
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
                    <h2 style={{ fontSize: '36px', fontWeight: 900, color: '#ffffff', marginBottom: '16px' }}>Message Sent!</h2>
                    <p style={{ fontSize: '18px', color: 'rgba(255, 255, 255, 0.6)', marginBottom: '40px', maxWidth: '480px', margin: '0 auto 40px' }}>
                      Thank you for your interest. A specialist from our engineering department will review your brief and contact you within one business day.
                    </p>
                    <button
                      onClick={() => setSubmitted(false)}
                      style={{
                        padding: '16px 40px',
                        backgroundColor: '#e8720a',
                        color: 'white',
                        borderRadius: '16px',
                        fontWeight: 800,
                        border: 'none',
                        cursor: 'pointer',
                        transition: 'all 0.3s'
                      }}
                    >
                      Send Another Brief
                    </button>
                  </motion.div>
                ) : (
                  <form key="form" onSubmit={handleSubmit} style={{ position: 'relative', zIndex: 10 }}>
                    <div style={{ marginBottom: '48px' }}>
                      <h2 style={{ fontSize: '32px', fontWeight: 900, color: '#ffffff', marginBottom: '12px' }}>Project Briefing Form</h2>
                      <p style={{ color: 'rgba(255, 255, 255, 0.5)', fontSize: '16px' }}>Provide your technical details and our team will prepare a preliminary analysis.</p>
                    </div>

                    {submissionError && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        style={{
                          backgroundColor: 'rgba(239, 68, 68, 0.1)',
                          border: '1px solid rgba(239, 68, 68, 0.2)',
                          borderRadius: '12px',
                          padding: '12px 16px',
                          marginBottom: '24px',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '12px',
                          color: '#fca5a5',
                          fontSize: '14px'
                        }}
                      >
                        <AlertCircle size={18} /> {submissionError}
                      </motion.div>
                    )}

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '24px', marginBottom: '24px' }}>
                      <div>
                        <label style={labelStyle}>Full Name *</label>
                        <input
                          type="text"
                          name="name"
                          required
                          onFocus={() => setActiveField('name')}
                          onBlur={() => setActiveField(null)}
                          value={formState.name}
                          onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                          placeholder="Alexander Pierce"
                          style={inputStyle('name')}
                        />
                      </div>
                      <div>
                        <label style={labelStyle}>Corporate Email *</label>
                        <input
                          type="email"
                          name="email"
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

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '24px', marginBottom: '24px' }}>
                      <div>
                        <label style={labelStyle}>Company Name</label>
                        <input
                          type="text"
                          name="company"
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
                          name="project_type"
                          onFocus={() => setActiveField('projectType')}
                          onBlur={() => setActiveField(null)}
                          value={formState.projectType}
                          onChange={(e) => setFormState({ ...formState, projectType: e.target.value })}
                          style={{
                            ...inputStyle('projectType'),
                            appearance: 'none',
                            backgroundImage: 'url("data:image/svg+xml;charset=utf-8,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' fill=\'none\' viewBox=\'0 0 20 20\'%3E%3Cpath stroke=\'%236b7280\' stroke-linecap=\'round\' stroke-linejoin=\'round\' stroke-width=\'1.5\' d=\'m6 8 4 4 4-4\'/%3E%3C/svg%3E")',
                            backgroundRepeat: 'no-repeat',
                            backgroundPosition: 'right 1rem center'
                          }}
                        >
                          <option value="" style={{ backgroundColor: '#0f172a' }}>Select Category...</option>
                          <option value="precision" style={{ backgroundColor: '#0f172a' }}>Precision Machining</option>
                          <option value="casting" style={{ backgroundColor: '#0f172a' }}>Industrial Casting</option>
                          <option value="forging" style={{ backgroundColor: '#0f172a' }}>Heavy Forging</option>
                          <option value="structural" style={{ backgroundColor: '#0f172a' }}>Structural Assembly</option>
                          <option value="rd" style={{ backgroundColor: '#0f172a' }}>Research & Development</option>
                        </select>
                      </div>
                    </div>

                    <div style={{ marginBottom: '24px' }}>
                      <label style={labelStyle}>Technical Subject *</label>
                      <input
                        type="text"
                        name="subject"
                        required
                        onFocus={() => setActiveField('subject')}
                        onBlur={() => setActiveField(null)}
                        value={formState.subject}
                        onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                        placeholder="Project overview or part number"
                        style={inputStyle('subject')}
                      />
                    </div>

                    <div style={{ marginBottom: '48px' }}>
                      <label style={labelStyle}>Project Requirements *</label>
                      <textarea
                        name="message"
                        required
                        rows={6}
                        onFocus={() => setActiveField('message')}
                        onBlur={() => setActiveField(null)}
                        value={formState.message}
                        onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                        placeholder="Outline project scope, material specifications, and expected delivery timelines..."
                        style={{ ...inputStyle('message'), resize: 'none' }}
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      style={{
                        width: '100%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '12px',
                        padding: '24px 40px',
                        fontSize: '18px',
                        fontWeight: 900,
                        backgroundColor: isSubmitting ? '#94a3b8' : '#e8720a',
                        color: '#ffffff',
                        borderRadius: '20px',
                        border: 'none',
                        cursor: isSubmitting ? 'not-allowed' : 'pointer',
                        boxShadow: isSubmitting ? 'none' : '0 20px 40px -10px rgba(232, 114, 10, 0.4)',
                        transition: 'all 0.3s'
                      }}
                      className="group"
                    >
                      {isSubmitting ? (
                        <>Transmitting Brief... <Loader2 size={20} className="animate-spin" /></>
                      ) : (
                        <>Transmit Technical Brief <Send size={20} className="group-hover:translate-x-1 transition-transform" /></>
                      )}
                    </button>
                  </form>
                )}
              </AnimatePresence>
            </motion.div>

            {/* Sidebar Info */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                {contactInfo.map(({ icon: Icon, label, value, sub, accent }, i) => (
                  <motion.div
                    key={label}
                    initial={{ opacity: 0, x: 40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: i * 0.1 }}
                    whileHover={{ scale: 1.02, y: -4 }}
                    style={{
                      backgroundColor: '#ffffff',
                      borderRadius: '24px',
                      padding: '28px 32px',
                      border: '1px solid #f1f5f9',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '24px',
                      boxShadow: '0 10px 30px -10px rgba(0,0,0,0.05)',
                      cursor: 'default'
                    }}
                  >
                    <div style={{
                      width: '60px',
                      height: '60px',
                      borderRadius: '18px',
                      backgroundColor: `${accent}12`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0
                    }}>
                      <Icon size={26} color={accent} />
                    </div>
                    <div>
                      <h4 style={{ fontSize: '11px', fontWeight: 800, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: '4px' }}>{label}</h4>
                      <p style={{ fontSize: '18px', fontWeight: 800, color: '#0f172a' }}>{value}</p>
                      <p style={{ fontSize: '13px', color: '#64748b', marginTop: '2px' }}>{sub}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Service Commitments Card */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.4 }}
                style={{
                  backgroundColor: '#f8fafc',
                  borderRadius: '32px',
                  padding: '40px',
                  border: '1.5px dashed rgba(15, 23, 42, 0.1)',
                  textAlign: 'center'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'center', gap: '24px', marginBottom: '32px' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px' }}>
                    <div style={{ width: '56px', height: '56px', borderRadius: '14px', backgroundColor: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 8px 16px rgba(0,0,0,0.04)' }}>
                      <Globe size={24} color="#e8720a" />
                    </div>
                    <span style={{ fontSize: '10px', fontWeight: 800, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Global Scale</span>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px' }}>
                    <div style={{ width: '56px', height: '56px', borderRadius: '14px', backgroundColor: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 8px 16px rgba(0,0,0,0.04)' }}>
                      <CheckCircle2 size={24} color="#e8720a" />
                    </div>
                    <span style={{ fontSize: '10px', fontWeight: 800, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Quality Promise</span>
                  </div>
                </div>
                <h3 style={{ fontSize: '22px', fontWeight: 900, color: '#0f172a', marginBottom: '16px' }}>Engineering Support</h3>
                <p style={{ fontSize: '15px', lineHeight: 1.6, color: '#64748b' }}>
                  Every project is managed by a dedicated account specialist. We guarantee a preliminary technical evaluation within 24 hours.
                </p>
                <Link href="/about" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', marginTop: '32px', fontSize: '14px', fontWeight: 800, color: '#e8720a', textDecoration: 'none' }}>
                  Explore Company Values <ArrowRight size={18} />
                </Link>
              </motion.div>

            </div>
          </div>
        </div>
      </section>
      {/* Visit Us on Maps Section */}
      <section style={{ padding: '0 24px 120px', backgroundColor: '#ffffff', position: 'relative' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            style={{ textAlign: 'center', marginBottom: '64px' }}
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
              marginBottom: '24px'
            }}>Visit Us</div>
            <h2 style={{ fontSize: '48px', fontWeight: 900, color: '#0f172a', letterSpacing: '-0.02em' }}>Visit Our Facility</h2>
            <p style={{ fontSize: '18px', color: '#64748b', marginTop: '16px', maxWidth: '600px', margin: '16px auto 0' }}>
              Experience our precision manufacturing capabilities first-hand. Our facility is open for technical consultations and facility tours by appointment.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            style={{
              position: 'relative',
              width: '100%',
              height: '500px',
              borderRadius: '32px',
              overflow: 'hidden',
              boxShadow: '0 40px 100px -20px rgba(0,0,0,0.15)',
              border: '1px solid #e2e8f0'
            }}
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15560.814343167448!2d77.72826725!3d12.7329584!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae713f05d535b9%3A0xc3f5b721869e80e1!2sMetalplanz!5e0!3m2!1sen!2sin!4v1712053000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>

            {/* Map Overlay Button */}
            <div style={{ position: 'absolute', bottom: '32px', left: '32px', zIndex: 10 }}>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Metalplanz+Zuzuvadi+Hosur+Tamil+Nadu+635126"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '16px 32px',
                  backgroundColor: '#0f172a',
                  color: '#ffffff',
                  borderRadius: '16px',
                  fontSize: '15px',
                  fontWeight: 800,
                  textDecoration: 'none',
                  boxShadow: '0 20px 40px rgba(0,0,0,0.3)',
                  transition: 'all 0.3s'
                }}
              >
                Open in Google Maps <MapPin size={18} color="#e8720a" />
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
