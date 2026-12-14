"use client";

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
  ChevronRight,
} from "lucide-react";
import { Button, IconTile } from "@/components/ui/MobileSystem";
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

  const renderMobileOfficeCard = (office: OfficeInfo) => {
    const directionsUrl = getOfficeDirectionsUrl(office);
    return (
      <article
        key={office.id}
        style={{
          backgroundColor: "#ffffff",
          borderRadius: 16,
          border: "1px solid #e2e8f0",
          padding: 20,
          display: "flex",
          flexDirection: "column",
          gap: 16,
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          <div className="flex items-center justify-between gap-2">
            <span
              className="text-slate-600 font-semibold"
              style={{ fontSize: 12.5, lineHeight: 1.3 }}
            >
              {office.label} Office
              {office.isPrimary ? " · Headquarters" : ""}
            </span>
          </div>

          <h3
            className="text-slate-900 font-bold"
            style={{
              fontSize: 18,
              lineHeight: 1.25,
              letterSpacing: "-0.015em",
              margin: 0,
              overflowWrap: "anywhere",
            }}
          >
            {office.company}
          </h3>
        </div>

        <div
          className="border-t border-slate-100"
          style={{
            paddingTop: 12,
            display: "flex",
            flexDirection: "column",
            gap: 10,
          }}
        >
          <div
            className="flex items-start gap-2.5 text-slate-600"
            style={{ fontSize: 14.5, lineHeight: 1.5 }}
          >
            <MapPin
              size={16}
              strokeWidth={1.6}
              className="text-slate-500 shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <span>{office.addressLines.join(", ")}</span>
          </div>

          <a
            href={`mailto:${office.email}`}
            className="min-h-11 flex items-center gap-2.5 text-slate-900 font-medium active:opacity-75 transition-opacity"
            style={{ fontSize: 14.5, textDecoration: "none" }}
          >
            <Mail
              size={16}
              strokeWidth={1.6}
              className="text-slate-500 shrink-0"
              aria-hidden="true"
            />
            <span style={{ overflowWrap: "anywhere" }}>{office.email}</span>
          </a>

          <a
            href={office.phoneHref}
            className="min-h-11 flex items-center gap-2.5 text-slate-900 font-medium active:opacity-75 transition-opacity"
            style={{ fontSize: 14.5, textDecoration: "none" }}
          >
            <Phone
              size={16}
              strokeWidth={1.6}
              className="text-slate-500 shrink-0"
              aria-hidden="true"
            />
            <span>{office.phone}</span>
          </a>

          {office.hours && (
            <div
              className="flex items-center gap-2.5 text-slate-600"
              style={{ fontSize: 14, lineHeight: 1.45, paddingTop: 2 }}
            >
              <Clock
                size={16}
                strokeWidth={1.6}
                className="text-slate-500 shrink-0"
                aria-hidden="true"
              />
              <span>{office.hours}</span>
            </div>
          )}
        </div>

        <div
          className="border-t border-slate-100"
          style={{
            paddingTop: 14,
            display: "flex",
            flexDirection: "column",
            gap: 8,
          }}
        >
          <div className="grid grid-cols-2" style={{ gap: 8 }}>
            <a
              href={office.phoneHref}
              className="min-h-11 inline-flex items-center justify-center rounded-xl bg-slate-900 text-white font-semibold text-[14.5px] active:scale-[0.98] transition-transform focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              style={{ padding: "10px 14px", gap: 8, textDecoration: "none" }}
            >
              <Phone size={15} strokeWidth={1.75} aria-hidden="true" />
              <span>Call</span>
            </a>

            <a
              href={`mailto:${office.email}`}
              className="min-h-11 inline-flex items-center justify-center rounded-xl bg-slate-50 border border-slate-200 text-slate-900 font-semibold text-[14.5px] active:scale-[0.98] transition-transform focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              style={{ padding: "10px 14px", gap: 8, textDecoration: "none" }}
            >
              <Mail size={15} strokeWidth={1.75} aria-hidden="true" />
              <span>Email</span>
            </a>
          </div>

          <a
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-11 w-full inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-800 font-semibold text-[14.5px] active:scale-[0.98] transition-transform focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            style={{ padding: "10px 14px", gap: 8, textDecoration: "none" }}
          >
            <MapPin size={15} strokeWidth={1.75} className="text-slate-600" aria-hidden="true" />
            <span>Get directions</span>
            <ExternalLink size={14} strokeWidth={1.6} className="text-slate-500" aria-hidden="true" />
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
    <div className="contact-shell">
      {/* Hero */}
      <section className="contact-hero-section">
        <div style={{ position: "absolute", inset: 0, zIndex: 1 }}>
          <Image
            src="/hero/industrial-1.png"
            alt="Engineering Contact"
            fill
            priority
            sizes="100vw"
            style={{ objectFit: "cover", opacity: 0.3 }}
          />
          <div
            className="hidden md:block"
            style={{
              position: "absolute",
              inset: 0,
              background: "linear-gradient(to right, #0f172a 35%, transparent 100%)",
            }}
          />
          <div
            className="hidden md:block"
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(to bottom, #0f172a 0%, transparent 20%, transparent 80%, #0f172a 100%)",
            }}
          />
          <div
            className="md:hidden"
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(180deg, rgba(10,14,26,0.92) 0%, rgba(10,14,26,0.78) 55%, #0a0e1a 100%)",
            }}
          />
        </div>

        <div style={{ maxWidth: 1280, margin: "0 auto", position: "relative", zIndex: 10 }}>
          {/* Mobile Hero (<768px) */}
          <div className="md:hidden contact-hero-reveal">
            <p
              className="text-slate-300 font-medium"
              style={{ fontSize: 13, lineHeight: 1.3, marginBottom: 12 }}
            >
              Let&apos;s build the future
            </p>
            <h1
              style={{
                fontSize: 36,
                lineHeight: 1.1,
                fontWeight: 800,
                color: "#ffffff",
                letterSpacing: "-0.025em",
                marginBottom: 14,
              }}
            >
              Ready to Start Your{" "}
              <span style={{ color: "#e8720a" }}>Specialized Project?</span>
            </h1>
            <p
              className="text-slate-300 font-normal"
              style={{
                fontSize: 15.5,
                lineHeight: 1.5,
                marginBottom: 24,
                maxWidth: "38ch",
              }}
            >
              Our multi-disciplinary engineering team is standing by to transform your
              technical requirements into precision-manufactured reality.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <Button href="#project-brief-form" external variant="primary" fullWidth>
                Start Project Brief
              </Button>
              <Button
                href={PRIMARY_OFFICE.phoneHref}
                variant="secondary"
                tone="dark"
                fullWidth
                showArrow={false}
                icon={<Phone size={17} strokeWidth={1.75} aria-hidden="true" />}
              >
                Call {PRIMARY_OFFICE.phone}
              </Button>
            </div>
          </div>

          {/* Desktop Hero (>=768px) */}
          <div className="hidden md:block" style={{ maxWidth: 850 }}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              style={{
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
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              style={{
                fontSize: 22,
                lineHeight: 1.6,
                color: "rgba(255, 255, 255, 0.7)",
                maxWidth: 680,
              }}
            >
              Our multi-disciplinary engineering team is standing by to transform your technical
              requirements into precision-manufactured reality.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Global Offices Cards (Desktop Side-by-Side | Mobile India/Qatar Segmented Toggle) */}
      <section aria-label="Global offices" className="contact-offices-section">
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <h2 className="sr-only">Global Engineering Offices</h2>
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

          {/* Mobile (<768px) Segmented Toggle + Compact Neutral Card */}
          <div className="md:hidden">
            <div
              role="tablist"
              aria-label="Select office region"
              className="grid grid-cols-2 bg-slate-100 border border-slate-200"
              style={{ borderRadius: 12, marginBottom: 14, padding: 4, gap: 4 }}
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
                    className={`relative min-h-11 rounded-[10px] text-[14.5px] font-semibold transition-colors cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                      active ? "text-white" : "text-slate-700"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="contact-mobile-office-pill"
                        transition={
                          shouldReduceMotion
                            ? { duration: 0.01 }
                            : { type: "spring", stiffness: 500, damping: 40 }
                        }
                        className="absolute inset-0 rounded-[10px] bg-slate-900"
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
                initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                transition={{ duration: shouldReduceMotion ? 0.1 : 0.22, ease: EASE_CURVE }}
              >
                {renderMobileOfficeCard(activeMobileOffice)}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Tablet (768px-1023px): Original Segmented Toggle preserved identically */}
          <div className="hidden md:block lg:hidden">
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
      <section className="contact-form-section">
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_400px] items-start contact-form-grid">
            {/* Form Card */}
            <motion.div
              id="project-brief-form"
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="contact-form-card"
              style={{ scrollMarginTop: 72 }}
            >
              <div className="contact-form-topbar" />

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
                  <div className="contact-form-header">
                    <h2 className="contact-form-h2">
                      Project Briefing Form
                    </h2>
                    <p className="contact-form-desc">
                      Provide your technical details and our team will prepare a preliminary
                      analysis.
                    </p>
                  </div>

                  <div
                    className="md:hidden border-t border-white/10"
                    style={{ paddingTop: 14, marginBottom: 12 }}
                  >
                    <p
                      className="text-slate-400 font-semibold"
                      style={{ fontSize: 12.5, letterSpacing: "0.02em" }}
                    >
                      1. Contact Details
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 contact-form-group-row">
                    <div>
                      <label htmlFor="contact-name" className="contact-form-label">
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
                        className="contact-form-input"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="contact-form-label">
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
                        className="contact-form-input"
                      />
                    </div>
                  </div>

                  <div
                    className="md:hidden border-t border-white/10"
                    style={{ paddingTop: 14, marginBottom: 12 }}
                  >
                    <p
                      className="text-slate-400 font-semibold"
                      style={{ fontSize: 12.5, letterSpacing: "0.02em" }}
                    >
                      2. Scope &amp; Office Routing
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 contact-form-group-row">
                    <div>
                      <label htmlFor="contact-company" className="contact-form-label">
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
                        className="contact-form-input"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-project-type" className="contact-form-label">
                        Project Type
                      </label>
                      <select
                        id="contact-project-type"
                        name="project_type"
                        value={formState.project_type}
                        onChange={(e) =>
                          setFormState({ ...formState, project_type: e.target.value })
                        }
                        className="contact-form-input contact-form-select"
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
                  <div className="contact-form-field">
                    <label htmlFor="contact-preferred-office" className="contact-form-label">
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
                      className="contact-form-input contact-form-select"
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

                  <div
                    className="md:hidden border-t border-white/10"
                    style={{ paddingTop: 14, marginBottom: 12 }}
                  >
                    <p
                      className="text-slate-400 font-semibold"
                      style={{ fontSize: 12.5, letterSpacing: "0.02em" }}
                    >
                      3. Technical Brief
                    </p>
                  </div>

                  <div className="contact-form-field">
                    <label htmlFor="contact-subject" className="contact-form-label">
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
                      className="contact-form-input"
                    />
                  </div>

                  <div className="contact-form-field-last">
                    <label htmlFor="contact-message" className="contact-form-label">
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
                      className="contact-form-input contact-form-textarea"
                      style={{ resize: "none" }}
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
                    className="group contact-form-submit"
                    style={{
                      cursor: submitting ? "not-allowed" : "pointer",
                      opacity: submitting ? 0.7 : 1,
                    }}
                  >
                    <span>
                      {submitting ? "Transmitting..." : "Transmit Technical Brief"}
                    </span>
                    <Send
                      size={18}
                      className="group-hover:translate-x-1 transition-transform shrink-0"
                      aria-hidden="true"
                    />
                  </button>
                </form>
              )}
            </motion.div>

            {/* Right Sidebar */}
            <div>
              {/* Mobile Right Column (<768px): Hairline Directory + Engineering Support Card */}
              <div className="md:hidden">
                <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                <div
                  style={{
                    backgroundColor: "#ffffff",
                    borderRadius: 16,
                    border: "1px solid #e2e8f0",
                    overflow: "hidden",
                  }}
                >
                  {sidebarCards.map((card, i) => {
                    const rowHref =
                      i === 0
                        ? `mailto:${PRIMARY_OFFICE.email}`
                        : i === 1
                          ? PRIMARY_OFFICE.phoneHref
                          : null;
                    const rowInner = (
                      <>
                        <IconTile icon={card.icon} size="sm" mobileTone="neutral" />
                        <div style={{ minWidth: 0, flex: 1 }}>
                          <p
                            className="text-slate-500 font-medium"
                            style={{ fontSize: 12.5, lineHeight: 1.3, marginBottom: 2 }}
                          >
                            {card.label}
                          </p>
                          <p
                            className="text-slate-900 font-semibold"
                            style={{
                              fontSize: 15,
                              lineHeight: 1.35,
                              overflowWrap: "anywhere",
                            }}
                          >
                            {card.value}
                          </p>
                          <p
                            className="text-slate-500"
                            style={{ fontSize: 13, lineHeight: 1.4, marginTop: 2 }}
                          >
                            {card.sub}
                          </p>
                        </div>
                        {rowHref && (
                          <ChevronRight
                            size={16}
                            strokeWidth={1.6}
                            className="text-slate-400 shrink-0"
                            aria-hidden="true"
                          />
                        )}
                      </>
                    );

                    const rowBorder: React.CSSProperties =
                      i > 0 ? { borderTop: "1px solid #f1f5f9" } : {};

                    if (rowHref) {
                      return (
                        <a
                          key={card.label}
                          href={rowHref}
                          className="min-h-[68px] flex items-center active:bg-slate-50 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-accent"
                          style={{
                            ...rowBorder,
                            padding: "14px 16px",
                            gap: 12,
                            textDecoration: "none",
                          }}
                        >
                          {rowInner}
                        </a>
                      );
                    }

                    return (
                      <div
                        key={card.label}
                        className="min-h-[68px] flex items-center"
                        style={{
                          ...rowBorder,
                          padding: "14px 16px",
                          gap: 12,
                        }}
                      >
                        {rowInner}
                      </div>
                    );
                  })}
                </div>

                {/* Why Choose Us / Engineering Support */}
                <div
                  style={{
                    backgroundColor: "#f8fafc",
                    borderRadius: 16,
                    padding: 20,
                    border: "1px solid #e2e8f0",
                  }}
                >
                  <h3
                    className="text-slate-900 font-bold"
                    style={{
                      fontSize: 18,
                      lineHeight: 1.25,
                      letterSpacing: "-0.015em",
                      marginBottom: 8,
                    }}
                  >
                    Engineering Support
                  </h3>
                  <p
                    className="text-slate-600"
                    style={{ fontSize: 14.5, lineHeight: 1.5, marginBottom: 16 }}
                  >
                    Every project is managed by a dedicated account specialist. We guarantee a
                    preliminary technical evaluation within 24 hours.
                  </p>

                  <div className="grid grid-cols-2" style={{ gap: 10, marginBottom: 16 }}>
                    <div
                      className="flex items-center bg-white border border-slate-200 rounded-xl"
                      style={{ padding: "10px 12px", gap: 10 }}
                    >
                      <IconTile icon={Globe} size="sm" mobileTone="neutral" />
                      <span
                        className="text-slate-800 font-semibold"
                        style={{ fontSize: 13, lineHeight: 1.25 }}
                      >
                        Global Scale
                      </span>
                    </div>
                    <div
                      className="flex items-center bg-white border border-slate-200 rounded-xl"
                      style={{ padding: "10px 12px", gap: 10 }}
                    >
                      <IconTile icon={CircleCheck} size="sm" mobileTone="neutral" />
                      <span
                        className="text-slate-800 font-semibold"
                        style={{ fontSize: 13, lineHeight: 1.25 }}
                      >
                        Quality Promise
                      </span>
                    </div>
                  </div>

                  <Button href="/about" variant="secondary" fullWidth size="md">
                    Explore Company Values
                  </Button>
                </div>
                </div>
              </div>

              {/* Desktop Right Column (>=768px): Original Markup Preserved */}
              <div
                className="hidden md:flex"
                style={{ flexDirection: "column", gap: 32 }}
              >
                <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                  {sidebarCards.map((card, i) => (
                    <motion.div
                      key={card.label}
                      initial={{ opacity: 0, x: 40 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: i * 0.1 }}
                      whileHover={{ scale: 1.02, y: -4 }}
                      style={{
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
                        <h3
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
                        </h3>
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
                      </div>
                    </motion.div>
                  ))}
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                  style={{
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
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="contact-map-section">
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          {/* Mobile Map Header (<768px) */}
          <div className="md:hidden" style={{ marginBottom: 20 }}>
            <h2
              style={{
                fontSize: 26,
                lineHeight: 1.15,
                letterSpacing: "-0.02em",
                fontWeight: 800,
                color: "#0f172a",
                marginBottom: 8,
              }}
            >
              Visit Our Facility
            </h2>
            <p
              className="text-slate-600"
              style={{ fontSize: 15, lineHeight: 1.5 }}
            >
              Experience our precision manufacturing capabilities first-hand. Our facility is
              open for technical consultations and facility tours by appointment.
            </p>
          </div>

          {/* Desktop Map Header (>=768px) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="hidden md:block"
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
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="contact-map-frame"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15560.814343167448!2d77.72826725!3d12.7329584!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae713f05d535b9%3A0xc3f5b721869e80e1!2sMetalplanz!5e0!3m2!1sen!2sin!4v1712053000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Metalplanz Facility Map"
            />
            <div
              className="hidden md:block"
              style={{ position: "absolute", bottom: 32, left: 32, zIndex: 10 }}
            >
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
              </a>
            </div>
          </motion.div>

          {/* Mobile Directions CTA (<768px) */}
          <div className="md:hidden" style={{ marginTop: 14 }}>
            <a
              href={getOfficeDirectionsUrl(PRIMARY_OFFICE)}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-12 w-full inline-flex items-center justify-center rounded-xl bg-slate-900 text-white font-semibold text-[15.5px] active:scale-[0.98] transition-transform focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              style={{ padding: "12px 20px", gap: 10, textDecoration: "none" }}
            >
              <MapPin size={17} strokeWidth={1.75} className="text-accent shrink-0" aria-hidden="true" />
              <span>Open in Google Maps</span>
              <ExternalLink size={15} strokeWidth={1.6} className="text-slate-400 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
