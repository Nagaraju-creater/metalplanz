"use client";

import { useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import {
  ChevronDown,
  Compass,
  Wrench,
  Flame,
  Cpu,
  ShieldCheck,
  Truck,
  type LucideIcon,
} from "lucide-react";
import WorkflowCard from "@/components/WorkflowCard";
import { Card, IconTile, MP_EASE } from "@/components/ui/MobileSystem";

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
  const [activeStep, setActiveStep] = useState<number>(0);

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
            const isActive = activeStep === idx;

            return (
              <motion.div
                key={phase.title}
                initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10% 0px" }}
                transition={{
                  duration: shouldReduceMotion ? 0.18 : 0.25,
                  delay: shouldReduceMotion ? 0 : Math.min(idx * 0.04, 0.2),
                  ease: EASE_CURVE,
                }}
                className="relative"
              >
                {/* Mobile (<768px) node: neutral default, orange ONLY on active step */}
                <div
                  aria-hidden="true"
                  className={`md:hidden absolute -left-10 top-3.5 w-8 h-8 rounded-full border flex items-center justify-center font-mono text-[12px] font-semibold z-10 shadow-[0_0_0_4px_#ffffff] transition-colors duration-200 ${
                    isActive
                      ? "bg-accent border-accent text-white"
                      : "bg-white border-slate-300 text-slate-600"
                  }`}
                >
                  {num}
                </div>

                {/* Tablet (768px..1023px) node: preserved baseline */}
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
                  className="hidden md:flex absolute -left-10 w-8 h-8 rounded-full border items-center justify-center font-mono text-[12px] font-semibold z-10 top-[22px]"
                >
                  {num}
                </motion.div>

                {/* Mobile (<768px): Compact collapsible timeline card */}
                <div className="md:hidden">
                  <Card
                    interactive
                    className={`mob-timeline-card flex flex-col transition-colors duration-150 ${
                      isActive ? "border-accent/40" : ""
                    }`}
                  >
                    <button
                      type="button"
                      aria-expanded={isActive}
                      aria-controls={`mob-wf-desc-${idx}`}
                      onClick={() =>
                        setActiveStep((prev) => (prev === idx ? -1 : idx))
                      }
                      className="w-full min-h-[44px] flex items-center justify-between gap-2 text-left bg-transparent border-0 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent rounded-[12px]"
                    >
                      <div className="flex items-center gap-2.5 min-w-0 flex-1">
                        <IconTile
                          icon={PhaseIcon}
                          size="sm"
                          active={isActive}
                          mobileTone="neutral"
                        />
                        <h3
                          className="text-slate-900 font-semibold m-0 min-w-0"
                          style={{
                            fontSize: 16,
                            lineHeight: 1.25,
                            letterSpacing: "-0.015em",
                          }}
                        >
                          {phase.title}
                        </h3>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <span
                          className={`mob-week-badge inline-flex items-center whitespace-nowrap font-mono text-[12.5px] font-medium border transition-colors duration-150 ${
                            isActive
                              ? "bg-accent/[0.08] border-accent/35 text-[#c25e08]"
                              : "bg-slate-50 border-slate-200 text-slate-600"
                          }`}
                          style={{ borderRadius: 999 }}
                        >
                          {phase.duration}
                        </span>
                        <ChevronDown
                          size={16}
                          strokeWidth={1.5}
                          aria-hidden="true"
                          className={`text-slate-400 shrink-0 ${
                            shouldReduceMotion
                              ? ""
                              : "transition-transform duration-[250ms] ease-out"
                          } ${isActive ? "rotate-180 text-accent" : ""}`}
                        />
                      </div>
                    </button>

                    <AnimatePresence initial={false}>
                      {isActive && (
                        <motion.div
                          id={`mob-wf-desc-${idx}`}
                          initial={
                            shouldReduceMotion
                              ? { opacity: 0 }
                              : { height: 0, opacity: 0 }
                          }
                          animate={
                            shouldReduceMotion
                              ? { opacity: 1 }
                              : { height: "auto", opacity: 1 }
                          }
                          exit={
                            shouldReduceMotion
                              ? { opacity: 0 }
                              : { height: 0, opacity: 0 }
                          }
                          transition={{
                            duration: shouldReduceMotion ? 0.01 : 0.25,
                            ease: MP_EASE,
                          }}
                          className="overflow-hidden"
                        >
                          <p
                            className="mob-wf-desc text-slate-600 font-normal"
                            style={{ fontSize: 15, lineHeight: 1.5 }}
                          >
                            {phase.description}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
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
