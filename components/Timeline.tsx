"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import {
  Clock,
  Compass,
  Wrench,
  Flame,
  Cpu,
  ShieldCheck,
  Truck,
  type LucideIcon,
} from "lucide-react";
import WorkflowCard from "@/components/WorkflowCard";
import { Card, IconTile } from "@/components/ui/MobileSystem";

export interface TimelinePhase {
  title: string;
  description: string;
  duration: string;
  iconSrc: string;
  mobileBg: string;
}

const EASE_CURVE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const PHASE_ICONS: readonly LucideIcon[] = [
  Compass,
  Wrench,
  Flame,
  Cpu,
  ShieldCheck,
  Truck,
];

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
          className="absolute bg-slate-200 left-4 w-px top-5 bottom-5 max-md:top-6 max-md:bottom-6"
        />

        {/* Scroll-driven orange progress fill (GPU scaleY transform) */}
        <motion.div
          aria-hidden="true"
          className="absolute bg-accent left-4 w-px top-5 bottom-5 max-md:top-6 max-md:bottom-6 max-md:w-[2px] max-md:-ml-[0.5px]"
          style={{
            transformOrigin: "top",
            scaleY: shouldReduceMotion ? 1 : fillScaleY,
          }}
        />

        <div className="flex flex-col max-md:gap-3 md:gap-4">
          {phases.map((phase, idx) => {
            const num = String(idx + 1).padStart(2, "0");
            const PhaseIcon = PHASE_ICONS[idx % PHASE_ICONS.length];

            return (
              <motion.div
                key={phase.title}
                initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10% 0px" }}
                transition={{
                  duration: shouldReduceMotion ? 0.18 : 0.28,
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
                  className="absolute -left-10 w-8 h-8 rounded-full border flex items-center justify-center font-mono text-[12px] font-semibold z-10 top-[22px] max-md:top-4 max-md:shadow-[0_0_0_4px_#ffffff]"
                >
                  {num}
                </motion.div>

                {/* Mobile (<768px): Clean Linear timeline card (no ghost numerals, single neutral/orange icon, single-line badge) */}
                <div className="md:hidden">
                  <Card className="mob-timeline-card flex flex-col gap-2.5">
                    <div className="flex items-start justify-between gap-2.5">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <IconTile icon={PhaseIcon} size="sm" mobileTone="accent" />
                        <h3
                          className="text-slate-900 font-semibold m-0"
                          style={{ fontSize: 16, lineHeight: 1.3, letterSpacing: "-0.015em" }}
                        >
                          {phase.title}
                        </h3>
                      </div>
                      <span
                        className="mob-week-badge inline-flex items-center gap-1 shrink-0 whitespace-nowrap font-mono text-[12px] font-medium text-slate-700 bg-slate-50 border border-slate-200"
                        style={{ borderRadius: 999 }}
                      >
                        <Clock size={12} strokeWidth={1.75} className="text-accent shrink-0" aria-hidden="true" />
                        <span>{phase.duration}</span>
                      </span>
                    </div>

                    <p
                      className="text-slate-600 font-normal m-0"
                      style={{ fontSize: 15, lineHeight: 1.55 }}
                    >
                      {phase.description}
                    </p>
                  </Card>
                </div>

                {/* Tablet (768px..1023px): preserved exact baseline */}
                <div className="hidden md:block">
                  <WorkflowCard
                    index={idx}
                    title={phase.title}
                    description={phase.description}
                    duration={phase.duration}
                    iconSrc={phase.iconSrc}
                    bgClassName={phase.mobileBg}
                  />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
