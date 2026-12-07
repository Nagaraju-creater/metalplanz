"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { motion, useInView, animate, useReducedMotion } from "framer-motion";
import { ArrowRight, Loader2, type LucideIcon } from "lucide-react";

export const MP_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
export const MP_SPRING = { type: "spring" as const, stiffness: 500, damping: 40 };

/* -------------------------------------------------------------------------- */
/* Button (primary orange | secondary outline | ghost link; h-12 | h-9)       */
/* -------------------------------------------------------------------------- */
export interface SystemButtonProps {
  variant?: "primary" | "secondary" | "ghost";
  size?: "md" | "compact";
  tone?: "light" | "dark";
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  loading?: boolean;
  disabled?: boolean;
  fullWidth?: boolean;
  icon?: ReactNode;
  showArrow?: boolean;
  ariaLabel?: string;
  external?: boolean;
  className?: string;
  children: ReactNode;
}

export function Button({
  variant = "primary",
  size = "md",
  tone = "light",
  href,
  onClick,
  type = "button",
  loading = false,
  disabled = false,
  fullWidth = false,
  icon,
  showArrow = true,
  ariaLabel,
  external = false,
  className = "",
  children,
}: SystemButtonProps) {
  const isDisabled = disabled || loading;
  const isCompact = size === "compact";

  const heightClass = isCompact ? "h-9" : "h-12";
  const widthClass = fullWidth ? "w-full" : "";
  const radiusStyle: React.CSSProperties = {
    borderRadius: variant === "primary" && isCompact ? 999 : 12,
    paddingLeft: isCompact ? 14 : 20,
    paddingRight: isCompact ? 14 : 20,
    gap: 8,
    fontSize: isCompact ? 14 : 16,
    fontWeight: 600,
    ...(variant === "primary"
      ? { backgroundColor: "#e8720a", color: "#ffffff" }
      : {}),
  };

  let variantClasses = "";
  if (variant === "primary") {
    variantClasses =
      "text-white shadow-[0_1px_2px_rgba(15,23,42,0.04)] max-md:active:brightness-95 [@media(hover:hover)]:hover:bg-[#d46506]";
  } else if (variant === "secondary") {
    variantClasses =
      tone === "dark"
        ? "bg-white/5 text-white border border-white/15 max-md:active:bg-white/10 [@media(hover:hover)]:hover:border-white/30 [@media(hover:hover)]:hover:bg-white/10"
        : "bg-white text-slate-900 border border-slate-200 shadow-[0_1px_2px_rgba(15,23,42,0.04)] max-md:active:bg-slate-50 [@media(hover:hover)]:hover:border-slate-300";
  } else {
    variantClasses =
      tone === "dark"
        ? "bg-transparent text-slate-200 max-md:active:bg-white/[0.08] [@media(hover:hover)]:hover:text-white"
        : "bg-transparent text-slate-700 max-md:active:bg-slate-100/80 [@media(hover:hover)]:hover:text-slate-900";
  }

  const classes = `group inline-flex items-center justify-center ${heightClass} ${widthClass} ${variantClasses} select-none transition-[transform,color,background-color,border-color,box-shadow,filter] duration-150 ease-out active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:opacity-50 disabled:pointer-events-none ${className}`;
  const arrowDisplayClass = variant !== "primary" ? "hidden md:inline-block" : "";

  const content = (
    <>
      {loading ? (
        <Loader2 size={16} className="animate-spin shrink-0" aria-hidden="true" />
      ) : (
        icon && <span className="shrink-0 inline-flex">{icon}</span>
      )}
      <span className="whitespace-nowrap">{children}</span>
      {showArrow && !loading && (
        <ArrowRight
          size={16}
          strokeWidth={1.5}
          aria-hidden="true"
          className={`shrink-0 transition-transform duration-150 group-active:translate-x-1 [@media(hover:hover)]:group-hover:translate-x-1 ${arrowDisplayClass}`}
        />
      )}
    </>
  );

  if (href && !isDisabled) {
    if (external || href.startsWith("tel:") || href.startsWith("https://")) {
      return (
        <a
          href={href}
          onClick={onClick}
          aria-label={ariaLabel}
          style={radiusStyle}
          className={classes}
          {...(href.startsWith("https://")
            ? { target: "_blank", rel: "noopener noreferrer" }
            : {})}
        >
          {content}
        </a>
      );
    }
    return (
      <Link
        href={href}
        onClick={onClick}
        aria-label={ariaLabel}
        style={radiusStyle}
        className={classes}
      >
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={isDisabled}
      aria-label={ariaLabel}
      aria-busy={loading}
      style={radiusStyle}
      className={classes}
    >
      {content}
    </button>
  );
}

/* -------------------------------------------------------------------------- */
/* Card (16px radius, 1px hairline border, resting micro-shadow, press lift)  */
/* -------------------------------------------------------------------------- */
export function Card({
  children,
  tone = "light",
  interactive = false,
  className = "",
  style,
}: {
  children: ReactNode;
  tone?: "light" | "dark";
  interactive?: boolean;
  className?: string;
  style?: React.CSSProperties;
}) {
  const toneClasses =
    tone === "dark"
      ? "max-md:bg-[#0a0e1a] md:bg-slate-900 border border-white/10"
      : "bg-white border border-slate-200";

  const interactiveClasses = interactive
    ? `mob-card-interactive transition-[transform,box-shadow,border-color,background-color] duration-150 ease-out active:scale-[0.98] ${
        tone === "dark"
          ? "max-md:active:bg-[#111729]"
          : "max-md:active:bg-slate-50/90"
      } active:shadow-[0_4px_12px_rgba(15,23,42,0.08)] [@media(hover:hover)]:hover:border-slate-300`
    : "mob-card-flat";

  return (
    <div
      className={`${toneClasses} ${interactiveClasses} ${className}`}
      style={{
        borderRadius: 16,
        boxShadow: "0 1px 2px rgba(15, 23, 42, 0.04)",
        ...style,
      }}
    >
      {children}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Chip (999px radius, sliding active pill or neutral metadata tag)           */
/* -------------------------------------------------------------------------- */
export function Chip({
  children,
  active = false,
  layoutId,
  onClick,
  ariaSelected,
  role,
  className = "",
}: {
  children: ReactNode;
  active?: boolean;
  layoutId?: string;
  onClick?: () => void;
  ariaSelected?: boolean;
  role?: string;
  className?: string;
}) {
  const shouldReduceMotion = useReducedMotion();

  if (onClick) {
    return (
      <button
        type="button"
        role={role}
        aria-selected={ariaSelected}
        onClick={onClick}
        style={{
          borderRadius: 999,
          paddingLeft: 14,
          paddingRight: 14,
        }}
        className={`relative shrink-0 min-h-11 inline-flex items-center justify-center text-[14px] font-medium transition-colors duration-200 active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
          active
            ? layoutId
              ? "text-white"
              : "text-white bg-slate-900"
            : "text-slate-700 bg-white border border-slate-200 [@media(hover:hover)]:hover:border-slate-300"
        } ${className}`}
      >
        {active && layoutId && (
          <motion.span
            layoutId={layoutId}
            aria-hidden="true"
            transition={shouldReduceMotion ? { duration: 0.01 } : MP_SPRING}
            className="absolute inset-0 bg-slate-900"
            style={{ borderRadius: 999 }}
          />
        )}
        <span className="relative z-10 whitespace-nowrap">{children}</span>
      </button>
    );
  }

  return (
    <span
      style={{ borderRadius: 999, padding: "2px 10px" }}
      className={`inline-flex items-center font-mono text-[12px] font-medium text-slate-600 bg-slate-100 border border-slate-200 whitespace-nowrap ${className}`}
    >
      {children}
    </span>
  );
}

/* -------------------------------------------------------------------------- */
/* SectionHeader (eyebrow 12px uppercase 1-line + H2 28/1.15 600 + lead 16px) */
/* -------------------------------------------------------------------------- */
export function SectionHeader({
  eyebrow,
  title,
  accentWord,
  lead,
  align = "left",
  tone = "light",
  hideEyebrowMobile = false,
}: {
  eyebrow?: string;
  title: string;
  accentWord?: string;
  lead?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
  hideEyebrowMobile?: boolean;
}) {
  const alignClass = align === "center" ? "text-center items-center" : "text-left items-start";

  const renderTitle = () => {
    if (!accentWord || !title.includes(accentWord)) return title;
    const idx = title.indexOf(accentWord);
    const before = title.slice(0, idx);
    const after = title.slice(idx + accentWord.length);
    return (
      <>
        {before}
        <span style={{ color: "#e8720a" }}>{accentWord}</span>
        {after}
      </>
    );
  };

  return (
    <div
      className={`flex flex-col ${alignClass}`}
      style={{ marginBottom: 24 }}
    >
      {eyebrow && (
        <span
          className={`${hideEyebrowMobile ? "hidden md:block" : ""} md:uppercase font-semibold whitespace-nowrap max-md:normal-case max-md:text-[13px] max-md:tracking-normal max-md:leading-[1.25] md:text-[12px] md:tracking-[0.08em] md:leading-[1.2] ${
            tone === "dark"
              ? "text-slate-400 max-md:text-slate-300"
              : "text-slate-500 max-md:text-slate-600"
          }`}
          style={{
            marginBottom: 8,
          }}
        >
          {eyebrow}
        </span>
      )}

      <h2
        className={tone === "dark" ? "text-white" : "text-slate-900"}
        style={{
          fontSize: 28,
          lineHeight: 1.15,
          fontWeight: 600,
          letterSpacing: "-0.02em",
          margin: 0,
        }}
      >
        {renderTitle()}
      </h2>

      {lead && (
        <p
          className={`max-md:leading-[1.5] md:leading-[1.6] ${
            tone === "dark" ? "text-slate-300" : "text-slate-600"
          }`}
          style={{
            fontSize: 16,
            fontWeight: 400,
            marginTop: 10,
            marginBottom: 0,
            maxWidth: "46ch",
          }}
        >
          {lead}
        </p>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* IconTile (Single neutral bordered tile, 12px mobile radius, strokeWidth=1.5)*/
/* -------------------------------------------------------------------------- */
export function IconTile({
  icon: Icon,
  active = false,
  mobileTone = "neutral",
  size = "md",
  className = "",
}: {
  icon: LucideIcon;
  active?: boolean;
  mobileTone?: "neutral" | "info" | "accent";
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const sizeClass =
    size === "sm"
      ? "w-8 h-8 max-md:w-9 max-md:h-9"
      : size === "lg"
        ? "w-10 h-10"
        : "w-9 h-9 max-md:w-10 max-md:h-10";
  const iconPx = size === "sm" ? 16 : 18;
  const mobileToneClasses = active
    ? ""
    : mobileTone === "info"
      ? "max-md:bg-blue-50/80 max-md:border-blue-200/80 max-md:text-blue-700"
      : mobileTone === "accent"
        ? "max-md:bg-accent/[0.08] max-md:border-accent/40 max-md:text-accent"
        : "";
  return (
    <span
      className={`${sizeClass} inline-flex items-center justify-center shrink-0 transition-colors duration-150 max-md:!rounded-[12px] ${
        active
          ? "bg-accent/[0.08] border border-accent/40 text-accent"
          : "bg-slate-50 border border-slate-200 text-slate-700"
      } ${mobileToneClasses} ${className}`}
      style={{ borderRadius: size === "sm" ? 10 : 12 }}
      aria-hidden="true"
    >
      <Icon size={iconPx} strokeWidth={1.5} />
    </span>
  );
}

/* -------------------------------------------------------------------------- */
/* Stat (Count-up once on view, tabular numerals, 14px secondary label)       */
/* -------------------------------------------------------------------------- */
export function Stat({
  value,
  prefix = "",
  suffix = "",
  label,
  highlight = false,
}: {
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
  highlight?: boolean;
}) {
  const shouldReduceMotion = useReducedMotion();
  const [display, setDisplay] = useState(value);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    if (!inView || hasAnimatedRef.current) return;
    hasAnimatedRef.current = true;
    if (shouldReduceMotion) {
      setDisplay(value);
      return;
    }
    setDisplay(0);
    const controls = animate(0, value, {
      duration: 1.1,
      ease: MP_EASE,
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, value, shouldReduceMotion]);

  return (
    <div
      ref={ref}
      className={`mob-stat-cell flex flex-col items-start min-w-0 ${
        highlight ? "max-md:bg-accent/[0.05]" : ""
      }`}
      style={{ padding: "12px 12px" }}
    >
      <span
        className={`font-semibold leading-none whitespace-nowrap max-md:text-[19px] md:text-[22px] ${
          highlight ? "text-slate-900 max-md:text-[#c25e08] max-md:font-bold" : "text-slate-900"
        }`}
        style={{
          fontVariantNumeric: "tabular-nums",
          letterSpacing: "-0.02em",
        }}
      >
        {prefix}
        {display.toLocaleString("en-US")}
        {suffix}
      </span>
      <span
        className={`font-normal ${
          highlight ? "text-slate-500 max-md:text-slate-700 max-md:font-medium" : "text-slate-500"
        }`}
        style={{ fontSize: 14, lineHeight: 1.35, marginTop: 6 }}
      >
        {label}
      </span>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* TimelineItem (Unified phase row: numbered node + Card + mono week tag)     */
/* -------------------------------------------------------------------------- */
export function TimelineItem({
  index,
  title,
  description,
  duration,
}: {
  index: number;
  title: string;
  description: string;
  duration: string;
}) {
  const shouldReduceMotion = useReducedMotion();
  const num = String(index + 1).padStart(2, "0");

  return (
    <motion.div
      initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{
        duration: shouldReduceMotion ? 0.18 : 0.3,
        delay: shouldReduceMotion ? 0 : Math.min(index * 0.04, 0.2),
        ease: MP_EASE,
      }}
      className="relative"
    >
      <motion.div
        aria-hidden="true"
        initial={
          shouldReduceMotion
            ? { backgroundColor: "#e8720a", borderColor: "#e8720a", color: "#ffffff" }
            : { backgroundColor: "#ffffff", borderColor: "#cbd5e1", color: "#64748b" }
        }
        whileInView={{
          backgroundColor: "#e8720a",
          borderColor: "#e8720a",
          color: "#ffffff",
        }}
        viewport={{ once: true, margin: "-10% 0px" }}
        transition={{ duration: 0.25, ease: MP_EASE }}
        className="absolute rounded-full border flex items-center justify-center font-mono text-[12px] font-semibold z-10"
        style={{
          left: -40,
          top: 16,
          width: 32,
          height: 32,
        }}
      >
        {num}
      </motion.div>

      <Card style={{ padding: 16 }}>
        <div
          className="flex flex-col items-start min-[400px]:flex-row min-[400px]:items-center min-[400px]:justify-between"
          style={{ gap: 6, marginBottom: 8 }}
        >
          <h3
            className="text-slate-900 font-semibold"
            style={{ fontSize: 18, lineHeight: 1.3, margin: 0 }}
          >
            {title}
          </h3>
          <Chip>{duration}</Chip>
        </div>
        <p
          className="text-slate-600 font-normal"
          style={{ fontSize: 16, lineHeight: 1.6, margin: 0 }}
        >
          {description}
        </p>
      </Card>
    </motion.div>
  );
}
