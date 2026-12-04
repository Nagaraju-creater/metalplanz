"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import WorkflowCard from "@/components/WorkflowCard";

export interface TimelinePhase {
  title: string;
  description: string;
  duration: string;
  iconSrc: string;
  mobileBg: string;
}

const EASE_CURVE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function Timeline({
  phases,
}: {
  phases: readonly TimelinePhase[];
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 75%", "end 70%"],
  });
  const fillScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <div
      ref={containerRef}
      className="lg:hidden relative mx-auto"
      style={{ maxWidth: 640, paddingLeft: 20, paddingRight: 20 }}
    >
      <div className="relative" style={{ paddingLeft: 40 }}>
        {/* Unified 1px hairline track */}
        <div
          aria-hidden="true"
          className="absolute bg-slate-200"
          style={{ left: 16, top: 20, bottom: 20, width: 1 }}
        />

        {/* Scroll-driven orange progress fill (GPU scaleY transform) */}
        <motion.div
          aria-hidden="true"
          className="absolute bg-accent"
          style={{
            left: 16,
            top: 20,
            bottom: 20,
            width: 1,
            transformOrigin: "top",
            scaleY: shouldReduceMotion ? 1 : fillScaleY,
          }}
        />

        <div className="flex flex-col" style={{ gap: 16 }}>
          {phases.map((phase, idx) => {
            const num = String(idx + 1).padStart(2, "0");
            return (
              <motion.div
                key={phase.title}
                initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10% 0px" }}
                transition={{
                  duration: shouldReduceMotion ? 0.18 : 0.3,
                  delay: shouldReduceMotion ? 0 : Math.min(idx * 0.04, 0.2),
                  ease: EASE_CURVE,
                }}
                className="relative"
              >
                <motion.div
                  aria-hidden="true"
                  initial={
                    shouldReduceMotion
                      ? { backgroundColor: "#e8720a", borderColor: "#e8720a", color: "#ffffff" }
                      : { backgroundColor: "#ffffff", borderColor: "#cbd5e1", color: "#475569" }
                  }
                  whileInView={{
                    backgroundColor: "#e8720a",
                    borderColor: "#e8720a",
                    color: "#ffffff",
                  }}
                  viewport={{ once: true, margin: "-10% 0px" }}
                  transition={{ duration: 0.25, ease: EASE_CURVE }}
                  className="absolute rounded-full border flex items-center justify-center font-mono text-[12px] font-semibold z-10"
                  style={{
                    left: -40,
                    top: 22,
                    width: 32,
                    height: 32,
                  }}
                >
                  {num}
                </motion.div>

                <WorkflowCard
                  index={idx}
                  title={phase.title}
                  description={phase.description}
                  duration={phase.duration}
                  iconSrc={phase.iconSrc}
                  bgClassName={phase.mobileBg}
                />
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
