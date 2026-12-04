"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ShieldCheck, Microscope, FileCheck2, Ruler } from "lucide-react";
import { Card, IconTile, MP_EASE } from "@/components/ui/MobileSystem";

const PROOF_ITEMS = [
  {
    icon: ShieldCheck,
    title: "ISO 9001:2015",
    meta: "Cert asset pending",
  },
  {
    icon: Microscope,
    title: "NDT Certified",
    meta: "UT & MPI protocol",
  },
  {
    icon: FileCheck2,
    title: "ASTM / DIN Spec",
    meta: "Mill test reports",
  },
  {
    icon: Ruler,
    title: "CMM Inspected",
    meta: "±0.01mm tolerance",
  },
];

export default function ProofStrip() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section aria-label="Quality and compliance standards" className="lg:hidden bg-white">
      <div
        style={{
          maxWidth: 640,
          margin: "0 auto",
          paddingTop: 8,
          paddingBottom: 24,
          paddingLeft: 20,
          paddingRight: 20,
        }}
      >
        <div
          className="flex items-center justify-between"
          style={{ marginBottom: 12 }}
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
          className="grid grid-cols-2 auto-rows-fr"
          style={{ gap: 10 }}
        >
          {PROOF_ITEMS.map((item) => (
            <Card
              key={item.title}
              className="h-full flex flex-col justify-between"
              style={{ padding: 12, gap: 10 }}
            >
              <IconTile icon={item.icon} size="sm" />
              <div className="min-w-0">
                <p
                  className="text-slate-900 font-semibold"
                  style={{ fontSize: 14, lineHeight: 1.25, margin: 0 }}
                >
                  {item.title}
                </p>
                <p
                  className="font-mono text-slate-500"
                  style={{ fontSize: 12, lineHeight: 1.35, margin: 0, marginTop: 2 }}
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
