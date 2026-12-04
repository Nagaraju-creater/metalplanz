"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import {
  MAIN_NAV_LINKS,
  WHAT_WE_SERVE_ITEMS,
  WHAT_WE_SERVE_FOOTER,
} from "./navConfig";
import { NavDropdown } from "./NavDropdown";
import MobileNav from "./MobileNav";

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isLightHeader = scrolled || pathname !== "/";

  return (
    <>
      <header
        className={`hidden lg:block fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isLightHeader
            ? "bg-white border-b border-slate-200/50 h-[80px] shadow-sm"
            : "bg-transparent h-[100px]"
        }`}
      >
        <nav
          className="max-w-7xl mx-auto h-full flex items-center justify-between"
          style={{ paddingLeft: "64px", paddingRight: "64px" }}
        >
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group relative z-10 py-2">
            <div
              style={{
                position: "relative",
                width: 56,
                height: 56,
                flexShrink: 0,
                transition: "transform 0.3s",
                borderRadius: "50%",
                overflow: "hidden",
                border: isLightHeader
                  ? "2px solid #e2e8f0"
                  : "2px solid rgba(255,255,255,0.2)",
              }}
              className="group-hover:scale-105"
            >
              <Image
                src="/logo-v2.png"
                alt="Company Logo"
                fill
                sizes="(max-width: 768px) 56px, 56px"
                className="object-cover"
                priority
              />
            </div>
            <div className="flex flex-col justify-center">
              <span
                className={`font-display font-black text-[22px] leading-none tracking-tight transition-colors duration-300 ${
                  isLightHeader ? "text-slate-900" : "text-white"
                }`}
              >
                Metalplanz
              </span>
              <span
                className={`text-[10px] font-bold tracking-[0.2em] uppercase mt-1 transition-colors duration-300 ${
                  isLightHeader ? "text-slate-500" : "text-slate-300"
                }`}
              >
                Engineering
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center h-full" style={{ gap: "6px" }}>
            {MAIN_NAV_LINKS.map((link) =>
              link.hasSolutionsMenu ? (
                <NavDropdown
                  key={link.label}
                  label={link.label}
                  href={link.href}
                  items={WHAT_WE_SERVE_ITEMS}
                  footerActions={WHAT_WE_SERVE_FOOTER}
                  isLightHeader={isLightHeader}
                />
              ) : (
                <div
                  key={link.label}
                  className="relative group h-full flex items-center"
                >
                  <Link
                    href={link.href}
                    style={{ padding: "8px 14px" }}
                    className={`flex items-center gap-1.5 text-[15px] font-bold transition-all duration-200 rounded-lg relative group/link whitespace-nowrap ${
                      isLightHeader
                        ? "text-slate-600 hover:text-accent hover:bg-accent/[0.06]"
                        : "text-white/90 hover:text-white hover:bg-white/10"
                    }`}
                  >
                    <span className="relative z-10">{link.label}</span>
                  </Link>
                </div>
              )
            )}
          </div>

          {/* CTA */}
          <div className="flex items-center gap-6 relative z-10">
            <Link
              href="/contact"
              className="hidden sm:inline-flex btn-primary !py-2.5 !px-6 !text-sm !rounded-full shadow-md shadow-accent/20 hover:scale-105 hover:shadow-lg hover:shadow-accent/40 transition-all duration-300"
            >
              Get a Quote
            </Link>
          </div>
        </nav>
      </header>

      {/* Mobile Compact Sticky Header + Slide-in Sheet (<1024px) */}
      <MobileNav />
    </>
  );
}
