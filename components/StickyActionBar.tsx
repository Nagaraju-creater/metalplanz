"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Phone, MessageCircle } from "lucide-react";
import { useMobileNavState } from "./MobileNavContext";
import { Button, MP_EASE } from "./ui/MobileSystem";

const PHONE_HREF = "tel:+917448982275";
const WHATSAPP_HREF =
  "https://wa.me/917448982275?text=Hello%20Metalplanz%2C%20I%20would%20like%20to%20request%20a%20quote.";

export default function StickyActionBar() {
  const pathname = usePathname();
  const isPolishedRoute =
    pathname === "/about" ||
    pathname === "/solutions" ||
    pathname === "/process" ||
    pathname === "/rd" ||
    pathname === "/contact";
  const { isDrawerOpen } = useMobileNavState();
  const shouldReduceMotion = useReducedMotion();
  const [pastHero, setPastHero] = useState(false);
  const [nearFooter, setNearFooter] = useState(false);
  const [nearInlineCta, setNearInlineCta] = useState(false);
  const [scrollingDown, setScrollingDown] = useState(false);
  const lastScrollYRef = useRef(0);

  useEffect(() => {
    const heroEl = document.getElementById("home");
    const footerEl = document.querySelector("footer");
    const ctaEls = Array.from(
      document.querySelectorAll<HTMLElement>(
        "[data-cta-section], #cta-banner, #final-cta"
      )
    );
    const observers: IntersectionObserver[] = [];

    if (heroEl) {
      const heroObs = new IntersectionObserver(
        ([entry]) => {
          setPastHero(!entry.isIntersecting && entry.boundingClientRect.top < 0);
        },
        { threshold: 0.05 }
      );
      heroObs.observe(heroEl);
      observers.push(heroObs);
    } else {
      const onScroll = () => setPastHero(window.scrollY > 280);
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
      observers.push({
        disconnect: () => window.removeEventListener("scroll", onScroll),
      } as unknown as IntersectionObserver);
    }

    if (footerEl) {
      const footerObs = new IntersectionObserver(
        ([entry]) => {
          setNearFooter(entry.isIntersecting);
        },
        { threshold: 0.01 }
      );
      footerObs.observe(footerEl);
      observers.push(footerObs);
    }

    if (ctaEls.length > 0) {
      const activeCtas = new Set<Element>();
      const ctaObs = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              activeCtas.add(entry.target);
            } else {
              activeCtas.delete(entry.target);
            }
          }
          setNearInlineCta(activeCtas.size > 0);
        },
        { threshold: 0.35 }
      );
      ctaEls.forEach((el) => ctaObs.observe(el));
      observers.push(ctaObs);
    }

    lastScrollYRef.current = window.scrollY;
    const onScrollDirection = () => {
      if (window.innerWidth >= 768) {
        setScrollingDown(false);
        return;
      }
      const currentY = window.scrollY;
      const delta = currentY - lastScrollYRef.current;
      if (delta > 14) {
        setScrollingDown(true);
        lastScrollYRef.current = currentY;
      } else if (delta < -8 || currentY < 120) {
        setScrollingDown(false);
        lastScrollYRef.current = currentY;
      }
    };
    window.addEventListener("scroll", onScrollDirection, { passive: true });
    observers.push({
      disconnect: () => window.removeEventListener("scroll", onScrollDirection),
    } as unknown as IntersectionObserver);

    return () => {
      observers.forEach((obs) => obs.disconnect());
    };
  }, [pathname]);

  const visible =
    pastHero && !nearFooter && !nearInlineCta && !isDrawerOpen && !scrollingDown;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-label="Quick contact actions"
          initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 20 }}
          animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
          exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.22, ease: MP_EASE }}
          className="lg:hidden fixed left-4 right-4 z-40 mx-auto max-w-md h-14 bg-white/95 md:bg-white/90 backdrop-blur-xl border border-slate-200 rounded-2xl flex items-center"
          style={{
            bottom: "max(12px, env(safe-area-inset-bottom))",
            paddingLeft: 8,
            paddingRight: 8,
            gap: 8,
            boxShadow:
              "0 8px 28px -6px rgba(15, 23, 42, 0.12), 0 1px 2px rgba(15, 23, 42, 0.06)",
          }}
        >
          <a
            href={PHONE_HREF}
            aria-label="Call Metalplanz Engineering at +91 74489 82275"
            style={{ borderRadius: 12 }}
            className="mob-sticky-call md:hidden h-11 bg-slate-50 border border-slate-200 text-slate-900 font-semibold text-[14px] inline-flex items-center justify-center gap-1.5 shrink-0 active:scale-[0.98] active:bg-slate-100 transition-[transform,background-color] duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <Phone size={15} strokeWidth={1.75} className={isPolishedRoute ? "text-slate-600 shrink-0" : "text-blue-700 shrink-0"} aria-hidden="true" />
            <span>Call</span>
          </a>

          <div className="flex-1 min-w-0">
            <Button
              variant="primary"
              href="/contact"
              fullWidth
              className="!h-11 md:!h-10 !rounded-[12px] !text-[15px]"
            >
              Get a Quote
            </Button>
          </div>

          <a
            href={PHONE_HREF}
            aria-label="Call Metalplanz Engineering at +91 74489 82275"
            style={{ borderRadius: 12 }}
            className="hidden md:flex w-11 h-11 bg-slate-50 border border-slate-200 text-slate-800 items-center justify-center shrink-0 active:scale-[0.96] transition-transform focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent [@media(hover:hover)]:hover:border-slate-300"
          >
            <Phone size={18} strokeWidth={1.5} aria-hidden="true" />
          </a>

          <a
            href={WHATSAPP_HREF}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat with Metalplanz on WhatsApp"
            style={{ borderRadius: 12 }}
            className="hidden md:flex w-11 h-11 bg-slate-50 border border-slate-200 text-slate-800 items-center justify-center shrink-0 active:scale-[0.96] transition-transform focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent [@media(hover:hover)]:hover:border-slate-300"
          >
            <MessageCircle size={18} strokeWidth={1.5} aria-hidden="true" />
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
