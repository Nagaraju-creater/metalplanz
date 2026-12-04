"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ChevronDown, ArrowRight } from "lucide-react";
import type { NavSolutionItem, NavFooterAction } from "./navConfig";

const OPEN_INTENT_DELAY_MS = 80;
const CLOSE_DELAY_MS = 150;
const OPEN_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];
const CLOSE_EASE: [number, number, number, number] = [0.4, 0, 1, 1];

interface NavDropdownProps {
  label: string;
  href: string;
  items: readonly NavSolutionItem[];
  footerActions: readonly NavFooterAction[];
  isLightHeader: boolean;
}

export function NavDropdown({
  label,
  href,
  items,
  footerActions,
  isLightHeader,
}: NavDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [hoveredItemId, setHoveredItemId] = useState<string | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const pathname = usePathname();
  const router = useRouter();
  const menuId = `desktop-${label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-menu`;

  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const itemRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const openTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const prefetchedRef = useRef(false);

  const isRouteActive = pathname === href || pathname?.startsWith(`${href}/`);
  const totalMenuItems = items.length + footerActions.length;

  const clearTimers = useCallback(() => {
    if (openTimerRef.current) {
      clearTimeout(openTimerRef.current);
      openTimerRef.current = null;
    }
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  const prefetchDestinations = useCallback(() => {
    if (prefetchedRef.current) return;
    prefetchedRef.current = true;
    router.prefetch("/solutions");
    router.prefetch("/contact");
  }, [router]);

  // Close cleanly on route change
  useEffect(() => {
    setIsOpen(false);
    setHoveredItemId(null);
  }, [pathname]);

  // Clean up timers on unmount
  useEffect(() => () => clearTimers(), [clearTimers]);

  // Outside click dismiss
  useEffect(() => {
    if (!isOpen) return;
    const handlePointerDown = (e: PointerEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        clearTimers();
        setIsOpen(false);
        setHoveredItemId(null);
      }
    };
    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [isOpen, clearTimers]);

  const handleMouseEnter = () => {
    prefetchDestinations();
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    if (isOpen) return;
    openTimerRef.current = setTimeout(() => {
      setIsOpen(true);
    }, OPEN_INTENT_DELAY_MS);
  };

  const handleMouseLeave = () => {
    if (openTimerRef.current) {
      clearTimeout(openTimerRef.current);
      openTimerRef.current = null;
    }
    closeTimerRef.current = setTimeout(() => {
      setIsOpen(false);
      setHoveredItemId(null);
    }, CLOSE_DELAY_MS);
  };

  const focusMenuItem = (index: number) => {
    const clamped = Math.max(0, Math.min(index, totalMenuItems - 1));
    const el = itemRefs.current[clamped];
    if (el) {
      el.focus();
      setHoveredItemId(clamped < items.length ? items[clamped].id : null);
    }
  };

  const handleTriggerClick = () => {
    clearTimers();
    prefetchDestinations();
    setIsOpen((prev) => !prev);
  };

  const handleTriggerKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    switch (e.key) {
      case "Enter":
      case " ": {
        e.preventDefault();
        clearTimers();
        prefetchDestinations();
        if (isOpen) {
          setIsOpen(false);
          setHoveredItemId(null);
        } else {
          setIsOpen(true);
          requestAnimationFrame(() => focusMenuItem(0));
        }
        break;
      }
      case "ArrowDown": {
        e.preventDefault();
        clearTimers();
        prefetchDestinations();
        setIsOpen(true);
        requestAnimationFrame(() => focusMenuItem(0));
        break;
      }
      case "ArrowUp": {
        e.preventDefault();
        clearTimers();
        prefetchDestinations();
        setIsOpen(true);
        requestAnimationFrame(() => focusMenuItem(totalMenuItems - 1));
        break;
      }
      case "Escape": {
        if (isOpen) {
          e.preventDefault();
          clearTimers();
          setIsOpen(false);
          setHoveredItemId(null);
        }
        break;
      }
    }
  };

  const handleMenuKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const activeEl = document.activeElement as HTMLAnchorElement | null;
    const currentIndex = itemRefs.current.findIndex((el) => el === activeEl);

    if (e.key === "Escape") {
      e.preventDefault();
      clearTimers();
      setIsOpen(false);
      setHoveredItemId(null);
      triggerRef.current?.focus();
      return;
    }

    if (e.key === "Tab") {
      clearTimers();
      setIsOpen(false);
      setHoveredItemId(null);
      return;
    }

    const idx = currentIndex >= 0 ? currentIndex : 0;
    const gridCount = items.length;

    switch (e.key) {
      case "ArrowRight": {
        e.preventDefault();
        focusMenuItem((idx + 1) % totalMenuItems);
        break;
      }
      case "ArrowLeft": {
        e.preventDefault();
        focusMenuItem((idx - 1 + totalMenuItems) % totalMenuItems);
        break;
      }
      case "ArrowDown": {
        e.preventDefault();
        if (idx < gridCount - 2) {
          focusMenuItem(idx + 2);
        } else if (idx < gridCount) {
          focusMenuItem(gridCount);
        } else {
          focusMenuItem((idx + 1) % totalMenuItems);
        }
        break;
      }
      case "ArrowUp": {
        e.preventDefault();
        if (idx >= 2 && idx < gridCount) {
          focusMenuItem(idx - 2);
        } else if (idx >= gridCount) {
          focusMenuItem(gridCount - 1);
        } else {
          focusMenuItem(totalMenuItems - 1);
        }
        break;
      }
      case "Home": {
        e.preventDefault();
        focusMenuItem(0);
        break;
      }
      case "End": {
        e.preventDefault();
        focusMenuItem(totalMenuItems - 1);
        break;
      }
    }
  };

  const handleContainerBlur = (e: React.FocusEvent<HTMLDivElement>) => {
    const nextTarget = e.relatedTarget as Node | null;
    if (nextTarget && containerRef.current?.contains(nextTarget)) return;
    clearTimers();
    setIsOpen(false);
    setHoveredItemId(null);
  };

  const triggerColors = isOpen
    ? isLightHeader
      ? "bg-accent/10 text-slate-900"
      : "bg-accent/20 text-white"
    : isLightHeader
      ? "text-slate-600 hover:text-accent hover:bg-accent/[0.06]"
      : "text-white/90 hover:text-white hover:bg-white/10";

  return (
    <div
      ref={containerRef}
      className="relative h-full flex items-center"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onBlur={handleContainerBlur}
    >
      <button
        ref={triggerRef}
        type="button"
        onClick={handleTriggerClick}
        onKeyDown={handleTriggerKeyDown}
        aria-haspopup="menu"
        aria-expanded={isOpen}
        aria-controls={menuId}
        style={{ padding: "8px 14px" }}
        className={`relative flex items-center gap-1.5 text-[15px] font-bold transition-colors duration-200 rounded-lg cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${triggerColors}`}
      >
        <span className="relative z-10 whitespace-nowrap">{label}</span>
        <ChevronDown
          size={14}
          aria-hidden="true"
          className={`relative z-10 ${
            shouldReduceMotion ? "" : "transition-transform duration-[180ms] ease-out"
          } ${isOpen ? "rotate-180 text-accent" : ""}`}
        />
        {isRouteActive && (
          <span
            aria-hidden="true"
            className="absolute bottom-1 left-4 right-4 h-[2px] rounded-full bg-accent"
          />
        )}
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            id={menuId}
            role="menu"
            aria-label={`${label} submenu`}
            onKeyDown={handleMenuKeyDown}
            initial={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 6, scale: 0.98 }
            }
            animate={
              shouldReduceMotion
                ? { opacity: 1 }
                : { opacity: 1, y: 0, scale: 1 }
            }
            exit={
              shouldReduceMotion
                ? { opacity: 0, transition: { duration: 0.12, ease: CLOSE_EASE } }
                : {
                    opacity: 0,
                    y: 4,
                    scale: 0.98,
                    transition: { duration: 0.12, ease: CLOSE_EASE },
                  }
            }
            transition={{ duration: 0.18, ease: OPEN_EASE }}
            style={{
              transformOrigin: "top center",
              boxShadow:
                "0 4px 12px -2px rgba(15, 23, 42, 0.06), 0 24px 48px -12px rgba(15, 23, 42, 0.14)",
            }}
            className="absolute top-[calc(100%+8px)] left-1/2 -translate-x-1/2 w-[640px] rounded-2xl bg-white border border-slate-200 z-50"
          >
            {/* Pointer-events bridge so the cursor never loses hover across the 8px gap */}
            <div
              aria-hidden="true"
              className="absolute -top-4 left-0 right-0 h-4 bg-transparent"
            />

            {/* Small top caret notch aligned directly beneath trigger */}
            <div
              aria-hidden="true"
              className="absolute -top-[5px] left-1/2 -translate-x-1/2 w-2.5 h-2.5 rotate-45 bg-white border-l border-t border-slate-200"
            />

            {/* 2-column capability grid */}
            <div
              className="relative grid grid-cols-2"
              style={{ gap: 6, padding: 12 }}
              onMouseLeave={() => setHoveredItemId(null)}
            >
              {items.map((item, idx) => {
                const Icon = item.icon;
                const isItemHovered = hoveredItemId === item.id;
                return (
                  <motion.div
                    key={item.id}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={
                      shouldReduceMotion
                        ? { duration: 0 }
                        : { duration: 0.14, delay: idx * 0.02, ease: OPEN_EASE }
                    }
                    className="relative"
                  >
                    <Link
                      ref={(el) => {
                        itemRefs.current[idx] = el;
                      }}
                      href={item.href}
                      role="menuitem"
                      tabIndex={-1}
                      prefetch
                      onMouseEnter={() => setHoveredItemId(item.id)}
                      onFocus={() => setHoveredItemId(item.id)}
                      onClick={() => {
                        clearTimers();
                        setIsOpen(false);
                        setHoveredItemId(null);
                      }}
                      style={{ padding: 10, gap: 12 }}
                      className="group relative flex items-center rounded-xl text-left transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                    >
                      {isItemHovered && (
                        <motion.span
                          layoutId="nav-dropdown-hover"
                          aria-hidden="true"
                          transition={
                            shouldReduceMotion
                              ? { duration: 0 }
                              : { type: "spring", stiffness: 500, damping: 40 }
                          }
                          className="absolute inset-0 rounded-xl bg-slate-100"
                        />
                      )}

                      <span
                        className={`relative z-10 w-9 h-9 rounded-lg flex items-center justify-center shrink-0 transition-colors duration-150 ${
                          isItemHovered ? "bg-accent/20" : "bg-accent/10"
                        }`}
                      >
                        <Icon
                          size={18}
                          className="text-accent"
                          aria-hidden="true"
                        />
                      </span>

                      <span className="relative z-10 min-w-0 flex-1">
                        <span className="block text-[14px] font-semibold leading-snug text-slate-900">
                          {item.label}
                        </span>
                        <span
                          className="block text-[13px] leading-snug text-slate-500 truncate"
                          style={{ marginTop: 2 }}
                        >
                          {item.description}
                        </span>
                      </span>

                      <ArrowRight
                        size={14}
                        aria-hidden="true"
                        className={`relative z-10 shrink-0 text-accent ${
                          shouldReduceMotion
                            ? "transition-opacity duration-100"
                            : "transition-all duration-150"
                        } ${
                          isItemHovered
                            ? "opacity-100 translate-x-0"
                            : "opacity-0 -translate-x-1"
                        }`}
                      />
                    </Link>
                  </motion.div>
                );
              })}
            </div>

            {/* Footer action strip */}
            <div
              className="flex items-center justify-between bg-slate-50 border-t border-slate-200 rounded-b-2xl"
              style={{ padding: "12px 18px" }}
            >
              {footerActions.map((action, fIdx) => {
                const refIdx = items.length + fIdx;
                if (action.variant === "primary") {
                  return (
                    <Link
                      key={action.href}
                      ref={(el) => {
                        itemRefs.current[refIdx] = el;
                      }}
                      href={action.href}
                      role="menuitem"
                      tabIndex={-1}
                      prefetch
                      onMouseEnter={() => setHoveredItemId(null)}
                      onClick={() => {
                        clearTimers();
                        setIsOpen(false);
                      }}
                      style={{ padding: "4px 6px", gap: 6 }}
                      className="group inline-flex items-center text-[13px] font-semibold text-slate-900 hover:text-accent transition-colors rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                    >
                      <span>{action.label}</span>
                      <ArrowRight
                        size={14}
                        aria-hidden="true"
                        className={`text-accent ${
                          shouldReduceMotion
                            ? ""
                            : "transition-transform duration-150 group-hover:translate-x-0.5"
                        }`}
                      />
                    </Link>
                  );
                }
                return (
                  <Link
                    key={action.href}
                    ref={(el) => {
                      itemRefs.current[refIdx] = el;
                    }}
                    href={action.href}
                    role="menuitem"
                    tabIndex={-1}
                    prefetch
                    onMouseEnter={() => setHoveredItemId(null)}
                    onClick={() => {
                      clearTimers();
                      setIsOpen(false);
                    }}
                    style={{ padding: "4px 6px" }}
                    className="text-[13px] font-medium text-slate-600 hover:text-slate-900 transition-colors rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    {action.label}
                  </Link>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

interface MobileNavAccordionProps {
  label: string;
  href: string;
  items: readonly NavSolutionItem[];
  footerActions: readonly NavFooterAction[];
  onNavigate: () => void;
}

export function MobileNavAccordion({
  label,
  href,
  items,
  footerActions,
  onNavigate,
}: MobileNavAccordionProps) {
  const [expanded, setExpanded] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const pathname = usePathname();
  const panelId = `mobile-${label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-accordion`;
  const isRouteActive = pathname === href || pathname?.startsWith(`${href}/`);

  return (
    <div className="flex flex-col">
      <button
        type="button"
        onClick={() => setExpanded((v) => !v)}
        aria-expanded={expanded}
        aria-controls={panelId}
        style={{ padding: "8px 0" }}
        className={`flex items-center justify-between w-full min-h-[44px] text-left text-xl font-black transition-colors rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
          expanded || isRouteActive ? "text-accent" : "text-slate-900"
        }`}
      >
        <span className="flex items-center gap-2">
          {label}
          {isRouteActive && (
            <span
              aria-hidden="true"
              className="w-1.5 h-1.5 rounded-full bg-accent inline-block"
            />
          )}
        </span>
        <ChevronDown
          size={18}
          aria-hidden="true"
          className={`${
            shouldReduceMotion ? "" : "transition-transform duration-200"
          } ${expanded ? "rotate-180 text-accent" : "text-slate-500"}`}
        />
      </button>

      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            id={panelId}
            initial={
              shouldReduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }
            }
            animate={
              shouldReduceMotion ? { opacity: 1 } : { height: "auto", opacity: 1 }
            }
            exit={
              shouldReduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }
            }
            transition={{ duration: 0.2, ease: OPEN_EASE }}
            className="overflow-hidden"
          >
            <div className="flex flex-col" style={{ gap: 4, paddingTop: 4, paddingBottom: 8 }}>
              {items.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    onClick={onNavigate}
                    style={{ padding: "8px 8px", gap: 12 }}
                    className="flex items-center min-h-[44px] rounded-xl hover:bg-slate-50 active:bg-slate-100 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    <span className="w-9 h-9 rounded-lg bg-accent/10 flex items-center justify-center shrink-0">
                      <Icon size={17} className="text-accent" aria-hidden="true" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[14px] font-semibold text-slate-900 leading-tight">
                        {item.label}
                      </span>
                      <span
                        className="block text-[13px] text-slate-500 truncate"
                        style={{ marginTop: 2 }}
                      >
                        {item.description}
                      </span>
                    </span>
                  </Link>
                );
              })}

              <div
                className="border-t border-slate-200 flex items-center justify-between bg-slate-50 rounded-xl"
                style={{ marginTop: 8, padding: "4px 10px", gap: 8 }}
              >
                {footerActions.map((action) => (
                  <Link
                    key={action.href}
                    href={action.href}
                    onClick={onNavigate}
                    style={{ padding: "0 2px", gap: 4 }}
                    className={`min-h-[44px] inline-flex items-center whitespace-nowrap text-[12.5px] rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                      action.variant === "primary"
                        ? "font-semibold text-slate-900 hover:text-accent"
                        : "font-medium text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    <span>{action.label}</span>
                    {action.variant === "primary" && (
                      <ArrowRight
                        size={13}
                        className="text-accent shrink-0"
                        aria-hidden="true"
                      />
                    )}
                  </Link>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
