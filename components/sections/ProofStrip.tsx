"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ShieldCheck, Microscope, FileCheck2, Ruler } from "lucide-react";
import { Card, IconTile, MP_EASE } from "@/components/ui/MobileSystem";

const PROOF_ITEMS = [
  {
    icon: ShieldCheck,
    badge: "ISO",
    title: "ISO 9001:2015",
    meta: "Cert asset pending",
    mobileMeta: "Quality management",
  },
  {
    icon: Microscope,
    badge: "NDT",
    title: "NDT Certified",
    meta: "UT & MPI protocol",
    mobileMeta: "UT & MPI protocol",
  },
  {
    icon: FileCheck2,
    badge: "ASTM",
    title: "ASTM / DIN Spec",
    meta: "Mill test reports",
    mobileMeta: "Mill test reports",
  },
  {
    icon: Ruler,
    badge: "CMM",
    title: "CMM Inspected",
    meta: "±0.01mm tolerance",
    mobileMeta: "±0.01mm tolerance",
  },
];

export default function ProofStrip() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="quality-standards"
      aria-label="Quality and compliance standards"
      className="lg:hidden bg-white"
    >
      <div
        className="mob-proof-wrap"
        style={{
          maxWidth: 640,
          margin: "0 auto",
        }}
      >
        <div className="mob-proof-header flex items-center justify-between">
          <span
            className="md:uppercase max-md:normal-case max-md:!tracking-normal max-md:!text-[13px] font-semibold text-slate-500"
            style={{
              fontSize: 12,
              letterSpacing: "0.08em",
              lineHeight: 1.2,
            }}
          >
            <span className="md:hidden">Verified quality standards</span>
            <span className="hidden md:inline">Verified Quality Standards</span>
          </span>
        </div>

        <motion.div
          initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 0.28, ease: MP_EASE }}
          className="grid grid-cols-2 auto-rows-fr max-md:gap-3 md:gap-[10px]"
        >
          {PROOF_ITEMS.map((item) => (
            <Card
              key={item.title}
              className="mob-proof-card h-full flex flex-col justify-between gap-3 md:gap-[10px]"
            >
              {/* Mobile (<768px): Border-only credential card with 40px monogram slot */}
              <div className="flex flex-col gap-3 md:hidden h-full">
                <div
                  className="w-10 h-10 rounded-[12px] border border-slate-200 bg-slate-50 flex items-center justify-center font-mono text-[11px] font-bold tracking-tight text-slate-800 shrink-0"
                  aria-hidden="true"
                >
                  {item.badge}
                </div>
                <div className="min-w-0">
                  <h3
                    className="text-slate-900 font-semibold text-[16px]"
                    style={{ lineHeight: 1.25, margin: 0 }}
                  >
                    {item.title}
                  </h3>
                  <p
                    className="text-slate-500 font-normal text-[13px]"
                    style={{ lineHeight: 1.35, margin: 0, marginTop: 4 }}
                  >
                    {item.mobileMeta}
                  </p>
                </div>
              </div>

              {/* Tablet (768px..1023px): preserved exact layout */}
              <div className="hidden md:flex md:flex-col md:justify-between md:gap-[10px] h-full">
                <div className="mob-proof-card-top flex items-center justify-between gap-2">
                  <IconTile icon={item.icon} size="sm" mobileTone="info" />
                </div>
                <div className="min-w-0">
                  <p
                    className="text-slate-900 font-semibold text-[14px]"
                    style={{ lineHeight: 1.25, margin: 0 }}
                  >
                    {item.title}
                  </p>
                  <p
                    className="mob-proof-meta font-mono text-slate-500"
                    style={{ fontSize: 12, lineHeight: 1.35 }}
                  >
                    {item.meta}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
