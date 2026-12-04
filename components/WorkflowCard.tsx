"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";
import { Clock } from "lucide-react";

const EASE_CURVE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export interface WorkflowCardProps {
  index: number;
  title: string;
  description: string;
  duration: string;
  iconSrc: string;
  bgClassName: string;
  isActive?: boolean;
  className?: string;
}

export default function WorkflowCard({
  index,
  title,
  description,
  duration,
  iconSrc,
  bgClassName,
  isActive = false,
  className = "",
}: WorkflowCardProps) {
  const shouldReduceMotion = useReducedMotion();
  const [canHover, setCanHover] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef<HTMLElement>(null);

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rotateX = useSpring(rawRotateX, { stiffness: 260, damping: 22 });
  const rotateY = useSpring(rawRotateY, { stiffness: 260, damping: 22 });

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setCanHover(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (!canHover || shouldReduceMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / Math.max(1, rect.width) - 0.5;
    const ny = (e.clientY - rect.top) / Math.max(1, rect.height) - 0.5;
    rawRotateY.set(nx * 16); // -8deg .. +8deg
    rawRotateX.set(-ny * 16); // +8deg .. -8deg
  };

  const handlePointerEnter = () => {
    if (canHover) setIsHovered(true);
  };

  const handlePointerLeave = () => {
    setIsHovered(false);
    rawRotateX.set(0);
    rawRotateY.set(0);
  };

  const stepNum = String(index + 1).padStart(2, "0");

  return (
    <article
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      className={`wf-card group text-left overflow-visible ${bgClassName} ${className}`}
    >
      {/* Decorative Numeral Watermark (no layout impact) */}
      <span aria-hidden="true" className="wf-watermark">
        {stepNum}
      </span>

      <div className="relative z-10 flex flex-col">
        {/* Card Header: 3D Icon + Title + Step Number Pill */}
        <div
          className="flex items-center justify-between"
          style={{ gap: "8px" }}
        >
          <div
            className="flex items-center min-w-0 flex-1"
            style={{ gap: "10px" }}
          >
            {/* 3D Icon: 56px mobile / 64px desktop; overhangs top-left edge on desktop */}
            <div
              className="shrink-0 lg:!-mt-3 lg:!-ml-2"
              style={{ perspective: "1000px" }}
            >
              <motion.div
                initial={
                  shouldReduceMotion || canHover
                    ? false
                    : { opacity: 0, y: 12, scale: 0.9 }
                }
                whileInView={
                  shouldReduceMotion || canHover
                    ? undefined
                    : { opacity: 1, y: 0, scale: 1 }
                }
                viewport={{ once: true, margin: "-10% 0px" }}
                animate={
                  shouldReduceMotion
                    ? undefined
                    : canHover
                      ? { y: isHovered ? -4 : 0 }
                      : undefined
                }
                transition={{
                  duration: 0.5,
                  ease: EASE_CURVE,
                }}
                style={{
                  rotateX: shouldReduceMotion || !canHover ? 0 : rotateX,
                  rotateY: shouldReduceMotion || !canHover ? 0 : rotateY,
                  transformStyle: "preserve-3d",
                  filter: "drop-shadow(0 8px 12px rgba(15, 23, 42, 0.18))",
                }}
              >
                <Image
                  src={iconSrc}
                  alt=""
                  aria-hidden="true"
                  width={128}
                  height={128}
                  loading="lazy"
                  unoptimized={iconSrc.endsWith(".svg")}
                  sizes="(max-width: 1023px) 56px, 64px"
                  className="w-14 h-14 lg:w-16 lg:h-16 object-contain select-none pointer-events-none block"
                />
              </motion.div>
            </div>

            <h3
              className="wf-card-title min-w-0 flex-1"
              style={isActive ? { color: "#d95806" } : undefined}
            >
              {title}
            </h3>
          </div>

          <span className="wf-step-pill">{stepNum}</span>
        </div>

        {/* Description: 15px/1.6 mobile, 16px/1.65 desktop (max 3 lines), text-wrap pretty */}
        <p className="wf-card-desc">{description}</p>

        {/* 1px Hairline Divider + Readable Timeline Chip */}
        <div className="wf-divider flex items-center justify-start">
          <span className="wf-timeline-chip">
            <Clock size={14} strokeWidth={1.75} aria-hidden="true" />
            <span>{duration}</span>
          </span>
        </div>
      </div>
    </article>
  );
}
