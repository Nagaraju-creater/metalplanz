"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Menu, X, ChevronDown, ArrowRight, Phone } from "lucide-react";
import { MAIN_NAV_LINKS, WHAT_WE_SERVE_ITEMS } from "./navConfig";
import { useMobileNavState } from "./MobileNavContext";
import { Button, IconTile, MP_EASE } from "./ui/MobileSystem";

const PHONE_HREF = "tel:+917448982275";

export default function MobileNav() {
  const pathname = usePathname();
  const shouldReduceMotion = useReducedMotion();
  const { isDrawerOpen, setIsDrawerOpen } = useMobileNavState();

  const [scrolled, setScrolled] = useState(false);
  const [solutionsExpanded, setSolutionsExpanded] = useState(false);

  const hamburgerRef = useRef<HTMLButtonElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  const isLightHeader = scrolled || pathname !== "/";

  const closeDrawer = useCallback(
    (restoreFocus = false) => {
      setIsDrawerOpen(false);
      if (restoreFocus) {
        requestAnimationFrame(() =>
          hamburgerRef.current?.focus({ preventScroll: true })
        );
      }
    },
    [setIsDrawerOpen]
  );

  // Sticky blur + hairline border fading in smoothly on scroll
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close drawer automatically on route change
  useEffect(() => {
    setIsDrawerOpen(false);
  }, [pathname, setIsDrawerOpen]);

  // Body scroll lock + focus trap + Esc close
  useEffect(() => {
    if (!isDrawerOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    requestAnimationFrame(() => {
      closeBtnRef.current?.focus({ preventScroll: true });
    });

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeDrawer(true);
        return;
      }

      if (e.key === "Tab" && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        ).filter((el) => el.offsetParent !== null);
        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus({ preventScroll: true });
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus({ preventScroll: true });
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isDrawerOpen, closeDrawer]);

  const isRouteActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname?.startsWith(href);

  return (
    <>
      <header
        aria-label="Mobile header"
        className={`lg:hidden fixed top-0 left-0 right-0 z-50 h-14 border-b transition-[background-color,border-color,box-shadow,transform,backdrop-filter] duration-250 ease-out ${
          isLightHeader
            ? "bg-white/85 backdrop-blur-xl border-slate-200/80 shadow-[0_1px_2px_rgba(15,23,42,0.04)]"
            : "bg-slate-950/35 backdrop-blur-md border-transparent"
        }`}
        style={{
          paddingLeft: 16,
          paddingRight: 16,
        }}
      >
        <nav className="w-full h-full flex items-center justify-between gap-2">
          {/* Clean Brand Mark + Single-Line Wordmark */}
          <Link
            href="/"
            className="flex items-center gap-2.5 min-h-11 rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent active:scale-[0.98] transition-transform"
          >
            <div
              className="relative w-8 h-8 shrink-0 rounded-full overflow-hidden border transition-colors duration-200"
              style={{
                borderColor: isLightHeader
                  ? "#e2e8f0"
                  : "rgba(255, 255, 255, 0.25)",
              }}
            >
              <Image
                src="/logo-v2.png"
                alt="Metalplanz Logo"
                fill
                sizes="32px"
                className="object-cover"
                priority
              />
            </div>
            <span
              className={`font-semibold text-[16px] tracking-[-0.02em] whitespace-nowrap transition-colors duration-200 ${
                isLightHeader ? "text-slate-900" : "text-white"
              }`}
            >
              Metalplanz
            </span>
          </Link>

          {/* Compact Quote Pill + Hamburger Right */}
          <div className="flex items-center gap-2">
            <Button
              variant="primary"
              size="compact"
              href="/contact"
              showArrow={false}
            >
              Get a Quote
            </Button>
            <button
              ref={hamburgerRef}
              type="button"
              onClick={() => setIsDrawerOpen(true)}
              aria-expanded={isDrawerOpen}
              aria-controls="mobile-nav-drawer"
              aria-label="Open navigation menu"
              style={{ borderRadius: 12 }}
              className={`w-11 h-11 flex items-center justify-center border transition-[transform,background-color,border-color,color] duration-200 active:scale-[0.96] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                isLightHeader
                  ? "text-slate-800 bg-slate-50 border-slate-200"
                  : "text-white bg-white/10 border-white/15"
              }`}
            >
              <Menu size={20} strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>
        </nav>
      </header>

      {/* Slide-in Navigation Sheet */}
      <AnimatePresence>
        {isDrawerOpen && (
          <motion.div
            id="mobile-nav-drawer"
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation menu"
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 1 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[70] lg:hidden"
          >
            {/* Backdrop Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => closeDrawer(true)}
              className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm"
            />

            {/* Full-Height Sheet */}
            <motion.div
              initial={shouldReduceMotion ? { opacity: 0 } : { x: "100%" }}
              animate={shouldReduceMotion ? { opacity: 1 } : { x: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { x: "100%" }}
              transition={{ duration: 0.26, ease: MP_EASE }}
              className="absolute right-0 top-0 bottom-0 w-full max-w-[340px] bg-white border-l border-slate-200 shadow-2xl flex flex-col"
            >
              {/* Top Header Row */}
              <div
                className="flex items-center justify-between border-b border-slate-200/80"
                style={{ padding: "10px 20px", height: 56 }}
              >
                <Link
                  href="/"
                  onClick={() => closeDrawer(false)}
                  className="flex items-center gap-2.5 min-h-11"
                >
                  <div className="relative w-8 h-8 rounded-full overflow-hidden border border-slate-200 shrink-0">
                    <Image
                      src="/logo-v2.png"
                      alt="Metalplanz"
                      fill
                      sizes="32px"
                      className="object-cover"
                    />
                  </div>
                  <span className="font-semibold text-[16px] tracking-[-0.02em] text-slate-900">
                    Metalplanz
                  </span>
                </Link>

                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={() => closeDrawer(true)}
                  aria-label="Close navigation menu"
                  style={{ borderRadius: 12 }}
                  className="w-11 h-11 bg-slate-50 border border-slate-200 text-slate-700 flex items-center justify-center active:scale-[0.96] transition-transform focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  <X size={20} strokeWidth={1.5} aria-hidden="true" />
                </button>
              </div>

              {/* Scrollable Navigation Rows */}
              <div
                className="flex-1 overflow-y-auto"
                style={{ padding: "16px 20px" }}
              >
                <div className="flex flex-col" style={{ gap: 6 }}>
                  {MAIN_NAV_LINKS.map((link, idx) => {
                    const active = isRouteActive(link.href);

                    if (link.hasSolutionsMenu) {
                      return (
                        <motion.div
                          key={link.label}
                          initial={
                            shouldReduceMotion
                              ? { opacity: 0 }
                              : { opacity: 0, x: 12 }
                          }
                          animate={{ opacity: 1, x: 0 }}
                          transition={{
                            duration: 0.2,
                            delay: shouldReduceMotion ? 0 : 0.03 * idx,
                            ease: MP_EASE,
                          }}
                        >
                          <button
                            type="button"
                            onClick={() => setSolutionsExpanded((v) => !v)}
                            aria-expanded={solutionsExpanded}
                            aria-controls="mobile-solutions-accordion"
                            style={{ padding: "10px 12px", borderRadius: 12 }}
                            className={`w-full min-h-12 flex items-center justify-between text-left text-[16px] font-semibold transition-colors active:scale-[0.99] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                              active || solutionsExpanded
                                ? "bg-slate-50 text-slate-900 border border-slate-200"
                                : "text-slate-800 border border-transparent [@media(hover:hover)]:hover:bg-slate-50"
                            }`}
                          >
                            <span className="flex items-center gap-2.5">
                              {active && (
                                <span
                                  aria-hidden="true"
                                  className="w-1.5 h-1.5 rounded-full bg-accent shrink-0"
                                />
                              )}
                              <span>{link.label}</span>
                            </span>
                            <ChevronDown
                              size={18}
                              strokeWidth={1.5}
                              aria-hidden="true"
                              className={`text-slate-500 ${
                                shouldReduceMotion
                                  ? ""
                                  : "transition-transform duration-200"
                              } ${solutionsExpanded ? "rotate-180 text-accent" : ""}`}
                            />
                          </button>

                          <AnimatePresence initial={false}>
                            {solutionsExpanded && (
                              <motion.div
                                id="mobile-solutions-accordion"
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
                                transition={{ duration: 0.22, ease: MP_EASE }}
                                className="overflow-hidden"
                              >
                                <div
                                  className="flex flex-col border-l border-slate-200"
                                  style={{
                                    marginLeft: 14,
                                    paddingLeft: 10,
                                    paddingTop: 6,
                                    paddingBottom: 6,
                                    gap: 4,
                                  }}
                                >
                                  {WHAT_WE_SERVE_ITEMS.map((item) => (
                                    <Link
                                      key={item.id}
                                      href={item.href}
                                      onClick={() => closeDrawer(false)}
                                      style={{ padding: "8px 10px", gap: 10, borderRadius: 12 }}
                                      className="min-h-12 flex items-center text-slate-800 active:scale-[0.98] transition-transform focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent [@media(hover:hover)]:hover:bg-slate-50"
                                    >
                                      <IconTile icon={item.icon} active={pathname === item.href} />
                                      <span className="min-w-0 flex-1">
                                        <span className="block text-[15px] font-semibold text-slate-900 leading-snug">
                                          {item.label}
                                        </span>
                                        <span className="block text-[14px] text-slate-500 truncate">
                                          {item.description}
                                        </span>
                                      </span>
                                    </Link>
                                  ))}
                                  <Link
                                    href="/solutions"
                                    onClick={() => closeDrawer(false)}
                                    style={{ padding: "10px 12px", borderRadius: 12 }}
                                    className="min-h-12 flex items-center justify-between text-[15px] font-semibold text-slate-900 bg-slate-50 border border-slate-200 active:scale-[0.98] transition-transform"
                                  >
                                    <span>View all solutions</span>
                                    <ArrowRight
                                      size={16}
                                      strokeWidth={1.5}
                                      className="text-slate-600"
                                      aria-hidden="true"
                                    />
                                  </Link>
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </motion.div>
                      );
                    }

                    return (
                      <motion.div
                        key={link.label}
                        initial={
                          shouldReduceMotion
                            ? { opacity: 0 }
                            : { opacity: 0, x: 12 }
                        }
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                          duration: 0.2,
                          delay: shouldReduceMotion ? 0 : 0.03 * idx,
                          ease: MP_EASE,
                        }}
                      >
                        <Link
                          href={link.href}
                          onClick={() => closeDrawer(false)}
                          style={{ padding: "10px 12px", borderRadius: 12 }}
                          className={`min-h-12 flex items-center justify-between text-[16px] font-semibold transition-colors active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                            active
                              ? "bg-slate-50 text-slate-900 border border-slate-200"
                              : "text-slate-800 border border-transparent [@media(hover:hover)]:hover:bg-slate-50"
                          }`}
                        >
                          <span className="flex items-center gap-2.5">
                            {active && (
                              <span
                                aria-hidden="true"
                                className="w-1.5 h-1.5 rounded-full bg-accent shrink-0"
                              />
                            )}
                            <span>{link.label}</span>
                          </span>
                          <ArrowRight
                            size={16}
                            strokeWidth={1.5}
                            className="text-slate-400"
                            aria-hidden="true"
                          />
                        </Link>
                      </motion.div>
                    );
                  })}
                </div>
              </div>

              {/* Pinned Bottom Actions */}
              <div
                className="border-t border-slate-200 bg-slate-50 flex flex-col"
                style={{
                  padding: "16px 20px max(16px, env(safe-area-inset-bottom))",
                  gap: 10,
                }}
              >
                <Button
                  variant="primary"
                  href="/contact"
                  fullWidth
                  onClick={() => closeDrawer(false)}
                >
                  Get a Quote
                </Button>
                <Button
                  variant="secondary"
                  href={PHONE_HREF}
                  external
                  fullWidth
                  showArrow={false}
                  icon={<Phone size={16} strokeWidth={1.5} className="text-slate-700" aria-hidden="true" />}
                >
                  Call +91 74489 82275
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
