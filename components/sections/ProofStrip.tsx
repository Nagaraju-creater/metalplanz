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
  },
  {
    icon: Microscope,
    badge: "NDT",
    title: "NDT Certified",
    meta: "UT & MPI protocol",
  },
  {
    icon: FileCheck2,
    badge: "SPEC",
    title: "ASTM / DIN Spec",
    meta: "Mill test reports",
  },
  {
    icon: Ruler,
    badge: "CMM",
    title: "CMM Inspected",
    meta: "±0.01mm tolerance",
  },
];

export default function ProofStrip() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section aria-label="Quality and compliance standards" className="lg:hidden bg-white">
      <div
        className="mob-proof-wrap"
        style={{
          maxWidth: 640,
          margin: "0 auto",
        }}
      >
        <div
          className="mob-proof-header flex items-center justify-between"
        >
          <span
            className="uppercase font-semibold text-slate-500"
            style={{
              fontSize: 12,
              letterSpacing: "0.08em",
              lineHeight: 1.2,
            }}
          >
            Verified Quality Standards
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
              <div className="mob-proof-card-top flex items-center justify-between gap-2 max-md:border-b max-md:border-slate-100">
                <IconTile icon={item.icon} size="sm" mobileTone="info" />
                <span className="mob-proof-badge max-md:inline-flex hidden items-center font-mono text-[12px] font-medium text-slate-500 bg-slate-50 border border-slate-200 rounded-full">
                  {item.badge}
                </span>
              </div>
              <div className="min-w-0">
                <p
                  className="text-slate-900 font-semibold max-md:text-[15px] md:text-[14px]"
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
            </Card>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
