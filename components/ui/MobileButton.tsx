"use client";

import Link from "next/link";
import { ArrowRight, Loader2 } from "lucide-react";
import type { ReactNode } from "react";

export interface MobileButtonProps {
  variant?: "primary" | "secondary";
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  loading?: boolean;
  disabled?: boolean;
  fullWidth?: boolean;
  icon?: ReactNode;
  showArrow?: boolean;
  ariaLabel?: string;
  children: ReactNode;
  className?: string;
  external?: boolean;
}

const BASE_CLASSES =
  "group relative inline-flex items-center justify-center min-h-12 rounded-full font-bold text-base select-none transition-transform duration-200 active:scale-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:opacity-50 disabled:pointer-events-none";

const PRIMARY_CLASSES =
  "text-white shadow-[0_10px_28px_-6px_rgba(232,114,10,0.45)] [@media(hover:hover)]:hover:brightness-110";

const SECONDARY_LIGHT_CLASSES =
  "bg-white text-slate-900 border border-slate-300 [@media(hover:hover)]:hover:border-accent [@media(hover:hover)]:hover:text-accent";

export function MobileButton({
  variant = "primary",
  href,
  onClick,
  type = "button",
  loading = false,
  disabled = false,
  fullWidth = true,
  icon,
  showArrow = true,
  ariaLabel,
  children,
  className = "",
  external = false,
}: MobileButtonProps) {
  const isDisabled = disabled || loading;
  const widthClass = fullWidth ? "w-full" : "";
  const style: React.CSSProperties = {
    paddingLeft: 24,
    paddingRight: 24,
    paddingTop: 12,
    paddingBottom: 12,
    gap: 10,
    ...(variant === "primary"
      ? { background: "linear-gradient(135deg, #e8720a 0%, #ff8c2a 100%)" }
      : {}),
  };

  const classes = `${BASE_CLASSES} ${
    variant === "primary" ? PRIMARY_CLASSES : SECONDARY_LIGHT_CLASSES
  } ${widthClass} ${className}`;

  const inner = (
    <>
      {loading ? (
        <Loader2 size={18} className="animate-spin shrink-0" aria-hidden="true" />
      ) : (
        icon && <span className="shrink-0 inline-flex">{icon}</span>
      )}
      <span>{children}</span>
      {showArrow && !loading && (
        <ArrowRight
          size={18}
          aria-hidden="true"
          className="shrink-0 transition-transform duration-200 group-active:translate-x-1 [@media(hover:hover)]:group-hover:translate-x-1"
        />
      )}
    </>
  );

  if (href && !isDisabled) {
    if (external || href.startsWith("tel:") || href.startsWith("https://")) {
      return (
        <a
          href={href}
          aria-label={ariaLabel}
          style={style}
          className={classes}
          {...(href.startsWith("https://")
            ? { target: "_blank", rel: "noopener noreferrer" }
            : {})}
        >
          {inner}
        </a>
      );
    }
    return (
      <Link href={href} aria-label={ariaLabel} style={style} className={classes}>
        {inner}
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
      style={style}
      className={classes}
    >
      {inner}
    </button>
  );
}
