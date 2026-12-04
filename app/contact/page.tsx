"use client";
<<<<<<< HEAD

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  Sparkles,
  Globe,
  CircleCheck,
  ArrowRight,
  ExternalLink,
} from "lucide-react";
import {
  offices,
  PRIMARY_OFFICE,
  getOfficeDirectionsUrl,
  findOfficeAddressPlaceholders,
  type OfficeId,
  type OfficeInfo,
} from "@/data/offices";

const EASE_CURVE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function ContactPage() {
  const shouldReduceMotion = useReducedMotion();
  const [selectedMobileOffice, setSelectedMobileOffice] =
    useState<OfficeId>("india");

  const [formState, setFormState] = useState({
    name: "",
    email: "",
    company: "",
    project_type: "",
    preferred_office: "",
    subject: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [routedTo, setRoutedTo] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const addressPlaceholders = findOfficeAddressPlaceholders();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitError(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formState),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        routedTo?: string;
        error?: string;
      };
      if (!res.ok || !data.ok) {
        setSubmitError(data.error || "Unable to send brief. Please try again.");
        return;
      }
      setRoutedTo(data.routedTo ?? PRIMARY_OFFICE.email);
      setSubmitted(true);
    } catch {
      setSubmitError("Network error while transmitting brief. Please retry.");
    } finally {
      setSubmitting(false);
    }
  };

  const inputStyle: React.CSSProperties = {
    width: "100%",
    backgroundColor: "rgba(255, 255, 255, 0.03)",
    border: "1.5px solid rgba(255, 255, 255, 0.1)",
    borderRadius: 16,
    padding: "16px 20px",
    fontSize: 15,
    color: "#ffffff",
    outline: "none",
    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
    boxShadow: "none",
  };

  const labelStyle: React.CSSProperties = {
    display: "block",
    fontSize: 11,
    fontWeight: 800,
    color: "rgba(255, 255, 255, 0.55)",
    marginBottom: 10,
    marginLeft: 4,
    textTransform: "uppercase",
    letterSpacing: "0.1em",
  };

  const renderOfficeCard = (office: OfficeInfo) => {
    const directionsUrl = getOfficeDirectionsUrl(office);
    return (
      <article
        key={office.id}
        style={{
          backgroundColor: "#ffffff",
          borderRadius: 24,
          border: "1px solid #e2e8f0",
          padding: 28,
          boxShadow: "0 10px 30px -10px rgba(15, 23, 42, 0.06)",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          gap: 20,
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div className="flex items-center justify-between gap-2">
            <span
              className="inline-flex items-center font-mono text-[12px] font-bold uppercase tracking-wider text-orange-700 bg-orange-50 border border-orange-200"
              style={{ borderRadius: 999, padding: "4px 12px" }}
            >
              {office.label} Office
            </span>
            {office.isPrimary && (
              <span className="text-[12px] font-semibold text-slate-500">
                Headquarters
              </span>
            )}
          </div>

          <h3
            className="text-slate-900 font-extrabold"
            style={{ fontSize: 20, lineHeight: 1.3, margin: 0, overflowWrap: "anywhere" }}
          >
            {office.company}
          </h3>

          <div className="flex items-start gap-3 text-slate-600" style={{ fontSize: 15, lineHeight: 1.55 }}>
            <MapPin
              size={18}
              className="text-accent shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <span>{office.addressLines.join(", ")}</span>
          </div>

          <div className="flex flex-col" style={{ gap: 4 }}>
            <a
              href={`mailto:${office.email}`}
              className="min-h-11 inline-flex items-center gap-3 text-slate-800 font-semibold hover:text-accent transition-colors"
              style={{ fontSize: 15, textDecoration: "none" }}
            >
              <Mail size={17} className="text-accent shrink-0" aria-hidden="true" />
              <span className="break-all">{office.email}</span>
            </a>

            <a
              href={office.phoneHref}
              className="min-h-11 inline-flex items-center gap-3 text-slate-800 font-semibold hover:text-accent transition-colors"
              style={{ fontSize: 15, textDecoration: "none" }}
            >
              <Phone size={17} className="text-accent shrink-0" aria-hidden="true" />
              <span>{office.phone}</span>
            </a>

            {office.hours && (
              <div
                className="min-h-11 flex items-center gap-3 text-slate-600"
                style={{ fontSize: 14 }}
              >
                <Clock size={17} className="text-slate-500 shrink-0" aria-hidden="true" />
                <span>{office.hours}</span>
              </div>
            )}
          </div>
        </div>

        {/* Action Row: Call, Email, Get directions (all >= 44px tap targets) */}
        <div
          className="flex flex-wrap items-center border-t border-slate-100"
          style={{ paddingTop: 16, gap: 10 }}
        >
          <a
            href={office.phoneHref}
            className="min-h-11 inline-flex items-center justify-center rounded-xl bg-slate-900 text-white font-semibold text-[14px] active:scale-[0.98] transition-transform hover:bg-slate-800"
            style={{ padding: "10px 16px", gap: 8, textDecoration: "none" }}
          >
            <Phone size={15} aria-hidden="true" />
            <span>Call</span>
          </a>

          <a
            href={`mailto:${office.email}`}
            className="min-h-11 inline-flex items-center justify-center rounded-xl bg-slate-50 border border-slate-200 text-slate-900 font-semibold text-[14px] active:scale-[0.98] transition-transform hover:border-slate-300"
            style={{ padding: "10px 16px", gap: 8, textDecoration: "none" }}
          >
            <Mail size={15} aria-hidden="true" />
            <span>Email</span>
          </a>

          <a
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-11 inline-flex items-center justify-center rounded-xl border border-orange-200 bg-orange-50/70 text-orange-700 font-semibold text-[14px] active:scale-[0.98] transition-transform hover:bg-orange-100/70"
            style={{ padding: "10px 16px", gap: 8, textDecoration: "none" }}
          >
            <span>Get directions</span>
            <ExternalLink size={14} aria-hidden="true" />
          </a>
        </div>
      </article>
    );
  };

  const sidebarCards = [
    {
      icon: Mail,
      color: "#3b82f6",
      bg: "#3b82f612",
      label: "Technical Inquiries",
      value: PRIMARY_OFFICE.email,
      sub: "Response within 24 hours",
    },
    {
      icon: Phone,
      color: "#10b981",
      bg: "#10b98112",
      label: "Direct Engineering Line",
      value: PRIMARY_OFFICE.phone,
      sub: PRIMARY_OFFICE.hours || "Mon–Sat",
    },
    {
      icon: MapPin,
      color: "#f59e0b",
      bg: "#f59e0b12",
      label: PRIMARY_OFFICE.hubLabel,
      value: `${PRIMARY_OFFICE.addressLines[0]}, ${PRIMARY_OFFICE.addressLines[1]}`,
      sub: `${PRIMARY_OFFICE.addressLines[2]}, ${PRIMARY_OFFICE.addressLines[3]}`,
    },
    {
      icon: Clock,
      color: "#8b5cf6",
      bg: "#8b5cf612",
      label: "Facility Hours",
      value: PRIMARY_OFFICE.hours || "Mon–Sat, 8am–7pm",
      sub: PRIMARY_OFFICE.hoursSub || "Production shifts 24/6",
    },
  ];

  const activeMobileOffice =
    offices.find((o) => o.id === selectedMobileOffice) ?? offices[0];

  return (
    <main style={{ minHeight: "100vh", backgroundColor: "#ffffff" }}>
      {/* Hero */}
      <section
        style={{
          position: "relative",
          padding: "120px 24px 160px",
          backgroundColor: "#0f172a",
          overflow: "hidden",
        }}
      >
        <div style={{ position: "absolute", inset: 0, zIndex: 1 }}>
=======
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
>>>>>>> 55b88f9cefbd3ed98e149e20217300e6b30bd0a3
          <Image
            src="/hero/industrial-1.png"
            alt="Engineering Contact"
            fill
<<<<<<< HEAD
            priority
            sizes="100vw"
            style={{ objectFit: "cover", opacity: 0.3 }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: "linear-gradient(to right, #0f172a 35%, transparent 100%)",
            }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(to bottom, #0f172a 0%, transparent 20%, transparent 80%, #0f172a 100%)",
            }}
          />
        </div>

        <div style={{ maxWidth: 1280, margin: "0 auto", position: "relative", zIndex: 10 }}>
          <div style={{ maxWidth: 850 }}>
=======
            style={{ objectFit: 'cover', opacity: 0.3 }}
            priority
          />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, #0f172a 35%, transparent 100%)' }} />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, #0f172a 0%, transparent 20%, transparent 80%, #0f172a 100%)' }} />
        </div>

        <div style={{ maxWidth: '1280px', margin: '0 auto', position: 'relative', zIndex: 10 }}>
          <div style={{ maxWidth: '850px' }}>
>>>>>>> 55b88f9cefbd3ed98e149e20217300e6b30bd0a3
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              style={{
<<<<<<< HEAD
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                padding: "8px 24px",
                backgroundColor: "rgba(232, 114, 10, 0.15)",
                border: "1px solid rgba(232, 114, 10, 0.4)",
                borderRadius: 100,
                fontSize: 11,
                fontWeight: 700,
                color: "#e8720a",
                textTransform: "uppercase",
                letterSpacing: "0.2em",
                marginBottom: 32,
=======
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
>>>>>>> 55b88f9cefbd3ed98e149e20217300e6b30bd0a3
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
<<<<<<< HEAD
                fontSize: "clamp(44px, 8vw, 76px)",
                lineHeight: 1,
                fontWeight: 900,
                color: "#ffffff",
                marginBottom: 40,
                letterSpacing: "-0.04em",
              }}
            >
              Ready to Start Your
              <br />
              <span
                style={{
                  background: "linear-gradient(135deg, #e8720a 0%, #ff8c2a 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Specialized Project?
              </span>
=======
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
>>>>>>> 55b88f9cefbd3ed98e149e20217300e6b30bd0a3
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              style={{
<<<<<<< HEAD
                fontSize: 22,
                lineHeight: 1.6,
                color: "rgba(255, 255, 255, 0.7)",
                maxWidth: 680,
              }}
            >
              Our multi-disciplinary engineering team is standing by to transform your technical
              requirements into precision-manufactured reality.
=======
                fontSize: '22px',
                lineHeight: 1.6,
                color: 'rgba(255, 255, 255, 0.7)',
                maxWidth: '680px'
              }}
            >
              Our multi-disciplinary engineering team is standing by to transform your technical requirements into precision-manufactured reality.
>>>>>>> 55b88f9cefbd3ed98e149e20217300e6b30bd0a3
            </motion.p>
          </div>
        </div>
      </section>

<<<<<<< HEAD
      {/* Global Offices Cards (Desktop Side-by-Side | Mobile India/Qatar Segmented Toggle) */}
      <section
        aria-label="Global offices"
        style={{
          padding: "48px 20px 24px",
          backgroundColor: "#ffffff",
        }}
      >
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          {process.env.NODE_ENV === "development" &&
            addressPlaceholders.length > 0 && (
              <div
                role="alert"
                className="border border-red-300 bg-red-50 text-red-900 rounded-2xl text-[14px] font-medium"
                style={{ padding: "12px 16px", marginBottom: 24 }}
              >
                Dev Warning: Office address placeholder (&lt;...&gt;) detected in{" "}
                <code>data/offices.ts</code>:{" "}
                {addressPlaceholders.map((p) => `${p.label}: ${p.line}`).join(", ")}
              </div>
            )}

          {/* Desktop: Side-by-Side 2-Column Offices */}
          <div className="hidden lg:grid lg:grid-cols-2" style={{ gap: 24 }}>
            {offices.map((office) => renderOfficeCard(office))}
          </div>

          {/* Mobile: "India | Qatar" Segmented Toggle + Animated Panel (default India) */}
          <div className="lg:hidden">
            <div
              role="tablist"
              aria-label="Select office region"
              className="grid grid-cols-2 bg-slate-100 border border-slate-200 rounded-2xl p-1"
              style={{ marginBottom: 16, padding: 4, gap: 4 }}
            >
              {offices.map((office) => {
                const active = selectedMobileOffice === office.id;
                return (
                  <button
                    key={office.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedMobileOffice(office.id)}
                    className={`relative min-h-11 rounded-xl text-[14px] font-semibold transition-colors cursor-pointer ${
                      active ? "text-white" : "text-slate-700"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="contact-office-pill"
                        transition={
                          shouldReduceMotion
                            ? { duration: 0.01 }
                            : { type: "spring", stiffness: 500, damping: 40 }
                        }
                        className="absolute inset-0 rounded-xl bg-slate-900"
                      />
                    )}
                    <span className="relative z-10">{office.label}</span>
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeMobileOffice.id}
                initial={
                  shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 10 }
                }
                animate={{ opacity: 1, y: 0 }}
                exit={
                  shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }
                }
                transition={{ duration: shouldReduceMotion ? 0.12 : 0.24, ease: EASE_CURVE }}
              >
                {renderOfficeCard(activeMobileOffice)}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Form + Contact Info */}
      <section
        style={{
          padding: "24px 20px 140px",
          backgroundColor: "#ffffff",
          position: "relative",
          zIndex: 30,
        }}
      >
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div
            className="grid grid-cols-1 lg:grid-cols-[1fr_400px] items-start"
            style={{ gap: 48 }}
          >
            {/* Form Card */}
=======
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
>>>>>>> 55b88f9cefbd3ed98e149e20217300e6b30bd0a3
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
<<<<<<< HEAD
              className="!p-6 sm:!p-12"
              style={{
                backgroundColor: "#0f172a",
                borderRadius: 36,
                border: "1px solid rgba(255, 255, 255, 0.05)",
                boxShadow: "0 40px 100px -20px rgba(0, 0, 0, 0.3)",
                position: "relative",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  width: "100%",
                  height: 6,
                  background: "linear-gradient(90deg, #e8720a, #ff8c2a)",
                }}
              />

              {submitted ? (
                <div style={{ textAlign: "center", padding: "48px 16px" }}>
                  <CheckCircle2
                    size={64}
                    style={{ color: "#e8720a", margin: "0 auto 24px" }}
                  />
                  <h2
                    style={{
                      fontSize: 32,
                      fontWeight: 900,
                      color: "#ffffff",
                      marginBottom: 16,
                    }}
                  >
                    Technical Brief Received
                  </h2>
                  <p
                    style={{
                      color: "rgba(255,255,255,0.7)",
                      fontSize: 16,
                      marginBottom: 32,
                      lineHeight: 1.6,
                    }}
                  >
                    Thank you for reaching out. Your submission was routed to{" "}
                    <span style={{ color: "#ffffff", fontWeight: 700 }}>
                      {routedTo}
                    </span>
                    , and our engineering team will respond within 24 hours.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setRoutedTo(null);
                    }}
                    className="btn-primary"
                  >
                    Submit Another Brief
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} style={{ position: "relative", zIndex: 10 }}>
                  <div style={{ marginBottom: 40 }}>
                    <h2
                      style={{
                        fontSize: 32,
                        fontWeight: 900,
                        color: "#ffffff",
                        marginBottom: 12,
                      }}
                    >
                      Project Briefing Form
                    </h2>
                    <p style={{ color: "rgba(255, 255, 255, 0.55)", fontSize: 16 }}>
                      Provide your technical details and our team will prepare a preliminary
                      analysis.
                    </p>
                  </div>

                  <div
                    className="grid grid-cols-1 sm:grid-cols-2"
                    style={{ gap: 24, marginBottom: 24 }}
                  >
                    <div>
                      <label htmlFor="contact-name" style={labelStyle}>
                        Full Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        name="name"
                        placeholder="Alexander Pierce"
                        value={formState.name}
                        onChange={(e) =>
                          setFormState({ ...formState, name: e.target.value })
                        }
                        style={inputStyle}
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-email" style={labelStyle}>
                        Corporate Email *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        name="email"
                        placeholder="name@company.com"
                        value={formState.email}
                        onChange={(e) =>
                          setFormState({ ...formState, email: e.target.value })
                        }
                        style={inputStyle}
                      />
                    </div>
                  </div>

                  <div
                    className="grid grid-cols-1 sm:grid-cols-2"
                    style={{ gap: 24, marginBottom: 24 }}
                  >
                    <div>
                      <label htmlFor="contact-company" style={labelStyle}>
                        Company Name
                      </label>
                      <input
                        id="contact-company"
                        type="text"
                        name="company"
                        placeholder="Global Manufacturing Inc."
                        value={formState.company}
                        onChange={(e) =>
                          setFormState({ ...formState, company: e.target.value })
                        }
                        style={inputStyle}
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-project-type" style={labelStyle}>
                        Project Type
                      </label>
                      <select
                        id="contact-project-type"
                        name="project_type"
                        value={formState.project_type}
                        onChange={(e) =>
                          setFormState({ ...formState, project_type: e.target.value })
                        }
                        style={{
                          ...inputStyle,
                          appearance: "none",
                          backgroundImage:
                            "url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3E%3Cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='m6 8 4 4 4-4'/%3E%3C/svg%3E\")",
                          backgroundRepeat: "no-repeat",
                          backgroundPosition: "right 1rem center",
                        }}
                      >
                        <option value="" style={{ backgroundColor: "#0f172a" }}>
                          Select Category...
                        </option>
                        <option value="precision" style={{ backgroundColor: "#0f172a" }}>
                          Precision Machining
                        </option>
                        <option value="casting" style={{ backgroundColor: "#0f172a" }}>
                          Industrial Casting
                        </option>
                        <option value="forging" style={{ backgroundColor: "#0f172a" }}>
                          Heavy Forging
                        </option>
                        <option value="structural" style={{ backgroundColor: "#0f172a" }}>
                          Structural Assembly
                        </option>
                        <option value="rd" style={{ backgroundColor: "#0f172a" }}>
                          Research &amp; Development
                        </option>
                      </select>
                    </div>
                  </div>

                  {/* Optional Preferred Office Routing Selector */}
                  <div style={{ marginBottom: 24 }}>
                    <label htmlFor="contact-preferred-office" style={labelStyle}>
                      Preferred Office (Optional)
                    </label>
                    <select
                      id="contact-preferred-office"
                      name="preferred_office"
                      value={formState.preferred_office}
                      onChange={(e) =>
                        setFormState({
                          ...formState,
                          preferred_office: e.target.value,
                        })
                      }
                      style={{
                        ...inputStyle,
                        appearance: "none",
                        backgroundImage:
                          "url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3E%3Cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='m6 8 4 4 4-4'/%3E%3C/svg%3E\")",
                        backgroundRepeat: "no-repeat",
                        backgroundPosition: "right 1rem center",
                      }}
                    >
                      <option value="none" style={{ backgroundColor: "#0f172a" }}>
                        No preference
                      </option>
                      {offices.map((office) => (
                        <option
                          key={office.id}
                          value={office.id}
                          style={{ backgroundColor: "#0f172a" }}
                        >
                          {office.label} — {office.company}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div style={{ marginBottom: 24 }}>
                    <label htmlFor="contact-subject" style={labelStyle}>
                      Technical Subject *
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      required
                      name="subject"
                      placeholder="Project overview or part number"
                      value={formState.subject}
                      onChange={(e) =>
                        setFormState({ ...formState, subject: e.target.value })
                      }
                      style={inputStyle}
                    />
                  </div>

                  <div style={{ marginBottom: 32 }}>
                    <label htmlFor="contact-message" style={labelStyle}>
                      Project Requirements *
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      required
                      rows={6}
                      placeholder="Outline project scope, material specifications, and expected delivery timelines..."
                      value={formState.message}
                      onChange={(e) =>
                        setFormState({ ...formState, message: e.target.value })
                      }
                      style={{ ...inputStyle, resize: "none" }}
                    />
                  </div>

                  {submitError && (
                    <p
                      role="alert"
                      style={{
                        color: "#fca5a5",
                        fontSize: 14,
                        marginBottom: 16,
                      }}
                    >
                      {submitError}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="group"
                    style={{
                      width: "100%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: 12,
                      padding: "20px 32px",
                      fontSize: 17,
                      fontWeight: 800,
                      backgroundColor: "#e8720a",
                      color: "#ffffff",
                      borderRadius: 20,
                      border: "none",
                      cursor: submitting ? "not-allowed" : "pointer",
                      opacity: submitting ? 0.7 : 1,
                      boxShadow: "0 20px 40px -10px rgba(232, 114, 10, 0.4)",
                      transition: "all 0.3s",
                    }}
                  >
                    {submitting ? "Transmitting..." : "Transmit Technical Brief"}
                    <Send
                      size={20}
                      className="group-hover:translate-x-1 transition-transform"
                    />
                  </button>
                </form>
              )}
            </motion.div>

            {/* Right Sidebar */}
            <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
              <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                {sidebarCards.map((card, i) => (
                  <motion.div
                    key={card.label}
=======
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
>>>>>>> 55b88f9cefbd3ed98e149e20217300e6b30bd0a3
                    initial={{ opacity: 0, x: 40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: i * 0.1 }}
                    whileHover={{ scale: 1.02, y: -4 }}
                    style={{
<<<<<<< HEAD
                      backgroundColor: "#ffffff",
                      borderRadius: 24,
                      padding: "24px 28px",
                      border: "1px solid #f1f5f9",
                      display: "flex",
                      alignItems: "center",
                      gap: 20,
                      boxShadow: "0 10px 30px -10px rgba(0,0,0,0.05)",
                      cursor: "default",
                    }}
                  >
                    <div
                      style={{
                        width: 56,
                        height: 56,
                        borderRadius: 18,
                        backgroundColor: card.bg,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                      }}
                    >
                      <card.icon size={24} color={card.color} />
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <h4
                        style={{
                          fontSize: 11,
                          fontWeight: 800,
                          color: "#64748b",
                          textTransform: "uppercase",
                          letterSpacing: "0.15em",
                          marginBottom: 4,
                        }}
                      >
                        {card.label}
                      </h4>
                      <p
                        style={{
                          fontSize: 17,
                          fontWeight: 800,
                          color: "#0f172a",
                          overflowWrap: "anywhere",
                        }}
                      >
                        {card.value}
                      </p>
                      <p style={{ fontSize: 13, color: "#64748b", marginTop: 2 }}>
                        {card.sub}
                      </p>
=======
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
>>>>>>> 55b88f9cefbd3ed98e149e20217300e6b30bd0a3
                    </div>
                  </motion.div>
                ))}
              </div>

<<<<<<< HEAD
=======
              {/* Service Commitments Card */}
>>>>>>> 55b88f9cefbd3ed98e149e20217300e6b30bd0a3
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.4 }}
                style={{
<<<<<<< HEAD
                  backgroundColor: "#f8fafc",
                  borderRadius: 32,
                  padding: 36,
                  border: "1.5px dashed rgba(15, 23, 42, 0.1)",
                  textAlign: "center",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "center",
                    gap: 24,
                    marginBottom: 28,
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      gap: 10,
                    }}
                  >
                    <div
                      style={{
                        width: 56,
                        height: 56,
                        borderRadius: 14,
                        backgroundColor: "#ffffff",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        boxShadow: "0 8px 16px rgba(0,0,0,0.04)",
                      }}
                    >
                      <Globe size={24} color="#e8720a" />
                    </div>
                    <span
                      style={{
                        fontSize: 11,
                        fontWeight: 800,
                        color: "#64748b",
                        textTransform: "uppercase",
                        letterSpacing: "0.05em",
                      }}
                    >
                      Global Scale
                    </span>
                  </div>
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      gap: 10,
                    }}
                  >
                    <div
                      style={{
                        width: 56,
                        height: 56,
                        borderRadius: 14,
                        backgroundColor: "#ffffff",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        boxShadow: "0 8px 16px rgba(0,0,0,0.04)",
                      }}
                    >
                      <CircleCheck size={24} color="#e8720a" />
                    </div>
                    <span
                      style={{
                        fontSize: 11,
                        fontWeight: 800,
                        color: "#64748b",
                        textTransform: "uppercase",
                        letterSpacing: "0.05em",
                      }}
                    >
                      Quality Promise
                    </span>
                  </div>
                </div>

                <h3
                  style={{
                    fontSize: 22,
                    fontWeight: 900,
                    color: "#0f172a",
                    marginBottom: 16,
                  }}
                >
                  Engineering Support
                </h3>
                <p style={{ fontSize: 15, lineHeight: 1.6, color: "#64748b" }}>
                  Every project is managed by a dedicated account specialist. We guarantee a
                  preliminary technical evaluation within 24 hours.
                </p>
                <Link
                  href="/about"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 8,
                    marginTop: 28,
                    fontSize: 14,
                    fontWeight: 800,
                    color: "#e8720a",
                    textDecoration: "none",
                  }}
                >
                  Explore Company Values <ArrowRight size={18} />
                </Link>
              </motion.div>
=======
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

>>>>>>> 55b88f9cefbd3ed98e149e20217300e6b30bd0a3
            </div>
          </div>
        </div>
      </section>
<<<<<<< HEAD

      {/* Map Section */}
      <section style={{ padding: "0 20px 120px", backgroundColor: "#ffffff", position: "relative" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
=======
      {/* Visit Us on Maps Section */}
      <section style={{ padding: '0 24px 120px', backgroundColor: '#ffffff', position: 'relative' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
>>>>>>> 55b88f9cefbd3ed98e149e20217300e6b30bd0a3
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
<<<<<<< HEAD
            style={{ textAlign: "center", marginBottom: 64 }}
          >
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                padding: "8px 20px",
                backgroundColor: "rgba(232, 114, 10, 0.08)",
                border: "1.5px solid rgba(232, 114, 10, 0.35)",
                borderRadius: 100,
                fontSize: 11,
                fontWeight: 700,
                color: "#e8720a",
                textTransform: "uppercase",
                letterSpacing: "0.15em",
                marginBottom: 24,
              }}
            >
              Visit Us
            </div>
            <h2
              style={{
                fontSize: 48,
                fontWeight: 900,
                color: "#0f172a",
                letterSpacing: "-0.02em",
              }}
            >
              Visit Our Facility
            </h2>
            <p
              style={{
                fontSize: 18,
                color: "#64748b",
                marginTop: 16,
                maxWidth: 600,
                margin: "16px auto 0",
              }}
            >
              Experience our precision manufacturing capabilities first-hand. Our facility is
              open for technical consultations and facility tours by appointment.
=======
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
>>>>>>> 55b88f9cefbd3ed98e149e20217300e6b30bd0a3
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            style={{
<<<<<<< HEAD
              position: "relative",
              width: "100%",
              height: 500,
              borderRadius: 32,
              overflow: "hidden",
              boxShadow: "0 40px 100px -20px rgba(0,0,0,0.15)",
              border: "1px solid #e2e8f0",
=======
              position: 'relative',
              width: '100%',
              height: '500px',
              borderRadius: '32px',
              overflow: 'hidden',
              boxShadow: '0 40px 100px -20px rgba(0,0,0,0.15)',
              border: '1px solid #e2e8f0'
>>>>>>> 55b88f9cefbd3ed98e149e20217300e6b30bd0a3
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
<<<<<<< HEAD
              title="Metalplanz Facility Map"
            />
            <div style={{ position: "absolute", bottom: 32, left: 32, zIndex: 10 }}>
              <a
                href={getOfficeDirectionsUrl(PRIMARY_OFFICE)}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  padding: "16px 32px",
                  backgroundColor: "#0f172a",
                  color: "#ffffff",
                  borderRadius: 16,
                  fontSize: 15,
                  fontWeight: 800,
                  textDecoration: "none",
                  boxShadow: "0 20px 40px rgba(0,0,0,0.3)",
                }}
              >
                Open in Google Maps
                <MapPin size={18} color="#e8720a" />
=======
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
>>>>>>> 55b88f9cefbd3ed98e149e20217300e6b30bd0a3
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
