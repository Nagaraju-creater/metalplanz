"use client";
import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { CheckCircle2, ArrowRight } from "lucide-react";
import Image from "next/image";
import {
  Button,
  Card,
  Chip,
  MP_EASE,
  SectionHeader,
} from "@/components/ui/MobileSystem";

type MediaMode = "process" | "sample";

interface WorkItem {
  id: string;
  title: string;
  category: string;
  specTag: string;
  processImage: string;
  processAlt: string;
  sampleImage: string;
  sampleAlt: string;
  desc: string;
  mobileDesc: string;
  features: string[];
}

const BLUR_DATA_URL =
  "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjI1MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZjFmNWY5Ii8+PC9zdmc+";

const categories = ["All Works", "Casting", "Machining", "Forging", "Hardware"];

const works: WorkItem[] = [
  {
    id: "cast-1",
    title: "Investment Casting",
    category: "Casting",
    specTag: "ISO 8062 · ±0.1mm",
    processImage: "/portfolio/process-investment-casting.jpg",
    processAlt: "Molten metal poured into heated ceramic shell trees during investment casting",
    sampleImage: "/product-gallery/gear-box-03-DItJdoAF.jpg",
    sampleAlt: "Precision aluminum investment-cast gearbox housing component",
    desc: "High-precision lost-wax investment castings for aerospace, valve, and industrial fluid systems where thin walls and tight dimensional repeatability matter.",
    mobileDesc: "Lost-wax ceramic shell castings built to ±0.1mm tolerances.",
    features: [
      "Tight tolerances (±0.1mm)",
      "Superior surface finish",
      "Complex geometries",
      "Material versatility",
    ],
  },
  {
    id: "cast-2",
    title: "Sand Casting",
    category: "Casting",
    specTag: "Heavy Iron & Steel",
    processImage: "/portfolio/process-sand-casting.jpg",
    processAlt: "Foundry pouring molten cast iron into green sand molds with in-stream inoculation",
    sampleImage: "/product-gallery/engineering-component-01-DFJtKEcz.jpg",
    sampleAlt: "Heavy structural sand-cast iron engineering bracket",
    desc: "Heavy-duty green sand and resin-bonded castings engineered for structural housings, manifolds, and high-load industrial machinery.",
    mobileDesc: "Heavy-duty industrial castings built for high load strength.",
    features: [
      "Large component capacity",
      "Rapid prototyping",
      "High strength-to-weight",
      "Cost-effective production",
    ],
  },
  {
    id: "cast-3",
    title: "Aluminum Die Casting",
    category: "Casting",
    specTag: "HPDC Thin-Wall",
    processImage: "/portfolio/process-die-casting.jpg",
    processAlt: "High-pressure cold-chamber die casting press and hydraulic platen assembly",
    sampleImage: "/product-gallery/electric-motor-05-DFrctmTq.jpg",
    sampleAlt: "Die-cast ribbed aluminum electric motor end shield housing",
    desc: "High-pressure aluminum die castings engineered for ribbed motor housings, automotive brackets, and thermally conductive enclosures.",
    mobileDesc: "Thin-wall aluminum housings for rapid thermal dissipation.",
    features: [
      "High production speed",
      "Excellent repeatability",
      "Thin-wall capabilities",
      "Integral features",
    ],
  },
  {
    id: "mach-1",
    title: "Precision CNC Machining",
    category: "Machining",
    specTag: "5-Axis · Sub-Micron",
    processImage: "/portfolio/process-cnc-machining.jpg",
    processAlt: "5-axis CNC milling centers on a precision production shop floor",
    sampleImage: "/product-gallery/gear-box-06-B2Ebi5nT.jpg",
    sampleAlt: "Multi-face CNC machined aluminum gearbox casing",
    desc: "Multi-axis 5-axis milling and precision boring for mission-critical castings and solid billets requiring tight GD&T alignment.",
    mobileDesc: "5-axis simultaneous milling to micron-level tolerances.",
    features: [
      "5-axis simultaneous milling",
      "Sub-micron accuracy",
      "Hard metal expertise",
      "Automated inspection",
    ],
  },
  {
    id: "mach-2",
    title: "Machined Components",
    category: "Machining",
    specTag: "Turnkey DFM Supply",
    processImage: "/portfolio/process-machined-components.jpg",
    processAlt: "CNC machined stainless steel flanged collar inspected beside technical engineering drawings and calipers",
    sampleImage: "/product-gallery/automobile-08-DlaTbnn-.jpg",
    sampleAlt: "Finished CNC-machined structural link bracket assembly",
    desc: "Custom turned and milled assemblies supplied finish-machined from raw stock or near-net castings with full dimensional inspection reports.",
    mobileDesc: "Turnkey sub-assemblies with surface finish and DFM support.",
    features: [
      "Complete assembly supply",
      "Surface treatment options",
      "Just-in-time delivery",
      "DFM engineering support",
    ],
  },
  {
    id: "forge-1",
    title: "Hot Forged Components",
    category: "Forging",
    specTag: "Closed & Open Die",
    processImage: "/portfolio/process-hot-forging.jpg",
    processAlt: "Heavy hydraulic forging press and manipulator operating inside a steel forging plant",
    sampleImage: "/product-gallery/automobile-11-NYxBzKAs.jpg",
    sampleAlt: "Precision forged steel hub component with dense grain flow",
    desc: "Closed- and open-die hot forgings delivering continuous grain flow, high impact toughness, and fatigue resistance in safety-critical assemblies.",
    mobileDesc: "Refined grain-flow forgings engineered for high-stress duty.",
    features: [
      "Refined grain structure",
      "Fatigue resistance",
      "Material density control",
      "Safety-critical pedigree",
    ],
  },
  {
    id: "hard-1",
    title: "Precision Hardware",
    category: "Hardware",
    specTag: "High-Tensile Alloys",
    processImage: "/portfolio/process-precision-hardware.jpg",
    processAlt: "Precision broached internal-spline alloy coupling flange with tapped bolt circle",
    sampleImage: "/product-gallery/pump-component-02-CGdvFyz7.jpg",
    sampleAlt: "Machined industrial coupling sleeve and slotted collar hardware",
    desc: "Custom-threaded couplings, flanges, and high-tensile structural hardware manufactured for energy, pump, and heavy infrastructure installations.",
    mobileDesc: "Custom-threaded hardware and couplings for energy systems.",
    features: [
      "Corrosion resistance",
      "High tensile strength",
      "Global certification",
      "Custom threading",
    ],
  },
];

function WorkMediaStage({
  work,
  mode,
  onChangeMode,
  sizes,
  compact = false,
  shouldReduceMotion,
}: {
  work: WorkItem;
  mode: MediaMode;
  onChangeMode: (next: MediaMode) => void;
  sizes: string;
  compact?: boolean;
  shouldReduceMotion: boolean | null;
}) {
  const isSample = mode === "sample";

  return (
    <div className="flex flex-col shrink-0">
      <div
        className={`relative w-full overflow-hidden transition-colors duration-200 ${
          isSample ? "bg-white border-b border-slate-100" : "bg-[#0a0e1a]"
        }`}
        style={{ aspectRatio: "16 / 10" }}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={`${work.id}-${mode}`}
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              duration: shouldReduceMotion ? 0.01 : 0.18,
              ease: MP_EASE,
            }}
            className="absolute inset-0"
          >
            <Image
              src={isSample ? work.sampleImage : work.processImage}
              alt={isSample ? work.sampleAlt : work.processAlt}
              fill
              placeholder="blur"
              blurDataURL={BLUR_DATA_URL}
              sizes={sizes}
              className="works-card-img-zoom"
              style={{
                objectFit: isSample ? "contain" : "cover",
                padding: isSample ? (compact ? 12 : 18) : 0,
              }}
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Unobtrusive bar below image so photo remains 100% unobstructed */}
      <div className="works-media-bar flex items-center justify-between gap-2">
        <span className="text-[12px] font-medium text-slate-600 whitespace-nowrap">
          {isSample ? "Company part" : "Process photo"}
        </span>

        <div
          role="group"
          aria-label={`Switch visual view for ${work.title}`}
          className="works-media-toggle shrink-0"
        >
          <button
            type="button"
            aria-pressed={!isSample}
            onClick={() => onChangeMode("process")}
            className={`works-media-toggle-btn focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-accent ${
              !isSample
                ? "bg-white text-slate-900 shadow-xs"
                : "bg-transparent text-slate-600 hover:text-slate-900"
            }`}
          >
            Process
          </button>
          <button
            type="button"
            aria-pressed={isSample}
            onClick={() => onChangeMode("sample")}
            className={`works-media-toggle-btn focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-accent ${
              isSample
                ? "bg-white text-slate-900 shadow-xs"
                : "bg-transparent text-slate-600 hover:text-slate-900"
            }`}
          >
            Part sample
          </button>
        </div>
      </div>
    </div>
  );
}

function EditorialMediaStage({
  work,
  mode,
  onChangeMode,
  sizes,
  featured = false,
  shouldReduceMotion,
}: {
  work: WorkItem;
  mode: MediaMode;
  onChangeMode: (next: MediaMode) => void;
  sizes: string;
  featured?: boolean;
  shouldReduceMotion: boolean | null;
}) {
  const isSample = mode === "sample";

  return (
    <div className={featured ? "hx-works-media-group flex flex-col" : "flex flex-col"}>
      <div className={`hx-works-media-frame ${isSample ? "is-sample" : ""}`}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={`xl-media-${work.id}-${mode}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              duration: shouldReduceMotion ? 0.01 : 0.18,
              ease: MP_EASE,
            }}
            className="absolute inset-0"
          >
            <Image
              src={isSample ? work.sampleImage : work.processImage}
              alt={isSample ? work.sampleAlt : work.processAlt}
              fill
              placeholder="blur"
              blurDataURL={BLUR_DATA_URL}
              sizes={sizes}
              className="hx-works-media-img"
              style={{
                objectFit: isSample ? "contain" : "cover",
                padding: isSample ? (featured ? 28 : 20) : 0,
                mixBlendMode: isSample ? "multiply" : undefined,
              }}
            />
          </motion.div>
        </AnimatePresence>
      </div>

      <div
        className="flex items-center justify-between gap-3"
        style={{ paddingTop: 12, paddingBottom: featured ? 0 : 14 }}
      >
        <span className="font-mono text-[12px] text-slate-500">
          {featured
            ? isSample
              ? "Finished production sample"
              : "Production process view"
            : `${work.category} · ${work.specTag}`}
        </span>

        <div
          role="group"
          aria-label={`Switch visual view for ${work.title}`}
          className="inline-flex items-center"
          style={{ gap: 14 }}
        >
          <button
            type="button"
            aria-pressed={!isSample}
            onClick={() => onChangeMode("process")}
            className="hx-works-switch-btn focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            {featured ? "Process Operation" : "Process"}
          </button>
          <button
            type="button"
            aria-pressed={isSample}
            onClick={() => onChangeMode("sample")}
            className="hx-works-switch-btn focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            {featured ? "Finished Part" : "Sample"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function ProductGallery() {
  const [activeCategory, setActiveCategory] = useState("All Works");
  const [activeSlideIdx, setActiveSlideIdx] = useState(0);
  const [mediaModes, setMediaModes] = useState<Record<string, MediaMode>>({});
  const shouldReduceMotion = useReducedMotion();
  const chipRowRef = useRef<HTMLDivElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);
  const didMountChipRef = useRef(false);

  const filteredWorks = works.filter(
    (w) => activeCategory === "All Works" || w.category === activeCategory
  );

  const getMode = (id: string): MediaMode => mediaModes[id] ?? "process";
  const setMode = (id: string, next: MediaMode) =>
    setMediaModes((prev) => ({ ...prev, [id]: next }));

  useEffect(() => {
    if (!didMountChipRef.current) {
      didMountChipRef.current = true;
      return;
    }
    const row = chipRowRef.current;
    if (!row) return;
    const activeEl = row.querySelector<HTMLElement>('[aria-selected="true"]');
    if (!activeEl) return;

    const rowRect = row.getBoundingClientRect();
    const elRect = activeEl.getBoundingClientRect();
    const targetLeft =
      row.scrollLeft +
      (elRect.left - rowRect.left) -
      (rowRect.width - elRect.width) / 2;

    row.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: shouldReduceMotion ? "auto" : "smooth",
    });
  }, [activeCategory, shouldReduceMotion]);

  const handleCarouselScroll = () => {
    const track = carouselRef.current;
    if (!track) return;
    const cards = Array.from(track.querySelectorAll<HTMLElement>("article"));
    if (cards.length === 0) return;
    const trackLeft = track.scrollLeft + 20;
    let closest = 0;
    let bestDist = Infinity;
    cards.forEach((card, i) => {
      const dist = Math.abs(card.offsetLeft - trackLeft);
      if (dist < bestDist) {
        bestDist = dist;
        closest = i;
      }
    });
    setActiveSlideIdx(closest);
  };

  const scrollToSlide = (idx: number) => {
    const track = carouselRef.current;
    if (!track) return;
    const cards = Array.from(track.querySelectorAll<HTMLElement>("article"));
    const target = cards[idx];
    if (!target) return;
    track.scrollTo({
      left: Math.max(0, target.offsetLeft - 20),
      behavior: shouldReduceMotion ? "auto" : "smooth",
    });
    setActiveSlideIdx(idx);
  };

  const featuredDesktop = filteredWorks[0];
  const restDesktop = filteredWorks.slice(1);

  return (
    <section id="works" className="bg-white relative">
      {/* 1. MOBILE VIEW (<768px): Sticky Snap Filter Bar + 86%-Width Peeking Carousel */}
      <div className="md:hidden works-mobile-wrap relative">
        <div
          style={{
            maxWidth: 640,
            margin: "0 auto",
            paddingLeft: 20,
            paddingRight: 20,
          }}
        >
          <SectionHeader
            eyebrow="Our Works"
            title="Manufacturing Excellence"
            lead="Explore our casting, machining, forging, and structural hardware capabilities backed by genuine production parts."
          />
        </div>

        {/* Sticky Filter Chips Row with Right-Edge Fade Mask */}
        <div
          className="sticky top-14 z-30 bg-white/90 backdrop-blur-xl border-y border-slate-200/80"
          style={{ paddingTop: 10, paddingBottom: 10, marginBottom: 20 }}
        >
          <div className="relative">
            <div
              ref={chipRowRef}
              className="flex overflow-x-auto snap-x snap-mandatory no-scrollbar"
              style={{
                paddingLeft: 20,
                paddingRight: 44,
                gap: 8,
                scrollPaddingLeft: 20,
              }}
              role="tablist"
              aria-label="Filter portfolio by category"
            >
              {categories.map((cat) => {
                const isActive = activeCategory === cat;
                return (
                  <Chip
                    key={`mob-${cat}`}
                    role="tab"
                    ariaSelected={isActive}
                    active={isActive}
                    layoutId="mob-works-filter"
                    className="snap-start"
                    onClick={() => {
                      setActiveCategory(cat);
                      setActiveSlideIdx(0);
                    }}
                  >
                    {cat}
                  </Chip>
                );
              })}
            </div>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-white via-white/85 to-transparent z-20"
            />
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            ref={carouselRef}
            key={`mob-carousel-${activeCategory}`}
            onScroll={handleCarouselScroll}
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: MP_EASE }}
            className="flex overflow-x-auto snap-x snap-mandatory no-scrollbar"
            style={{
              paddingLeft: 20,
              paddingRight: 20,
              scrollPaddingLeft: 20,
              gap: 12,
            }}
          >
            {filteredWorks.map((work) => (
              <article
                key={`mob-${work.id}`}
                className="w-[86%] max-w-[336px] shrink-0 snap-start flex flex-col"
              >
                <Card className="h-full overflow-hidden flex flex-col">
                  <WorkMediaStage
                    work={work}
                    mode={getMode(work.id)}
                    onChangeMode={(next) => setMode(work.id, next)}
                    sizes="86vw"
                    compact
                    shouldReduceMotion={shouldReduceMotion}
                  />

                  <div
                    className="flex-1 flex flex-col"
                    style={{ padding: 16, gap: 10 }}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className="text-slate-600 font-semibold"
                        style={{ fontSize: 12.5 }}
                      >
                        {work.category}
                      </span>
                      <span
                        className="font-mono text-slate-500"
                        style={{ fontSize: 11.5 }}
                      >
                        {work.specTag}
                      </span>
                    </div>

                    <h3
                      className="text-slate-900 font-bold"
                      style={{
                        fontSize: 18,
                        lineHeight: 1.25,
                        letterSpacing: "-0.015em",
                        margin: 0,
                      }}
                    >
                      {work.title}
                    </h3>

                    <p
                      className="text-slate-600 font-normal"
                      style={{
                        fontSize: 15,
                        lineHeight: 1.5,
                        margin: 0,
                        minHeight: 45,
                      }}
                    >
                      {work.mobileDesc}
                    </p>

                    <div className="mob-work-features border-t border-slate-200/80 flex flex-col gap-1.5">
                      <span className="text-[12.5px] font-semibold text-slate-500">
                        Key specifications
                      </span>
                      <ul className="list-none m-0 p-0 flex flex-col gap-1.5">
                        {work.features.map((feat) => (
                          <li
                            key={feat}
                            className="flex items-start gap-2 text-[14px] leading-snug text-slate-700"
                          >
                            <CheckCircle2
                              size={15}
                              strokeWidth={1.6}
                              className="text-accent shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-auto" style={{ paddingTop: 4 }}>
                      <Button
                        variant="ghost"
                        href={`/contact?work=${work.id}`}
                        fullWidth
                        className="border border-slate-200 bg-slate-50/70 justify-center text-slate-900"
                      >
                        Request a quote
                      </Button>
                    </div>
                  </div>
                </Card>
              </article>
            ))}
            <div aria-hidden="true" className="shrink-0 w-2" />
          </motion.div>
        </AnimatePresence>

        {filteredWorks.length > 1 && (
          <div
            className="mob-carousel-dots flex items-center justify-center"
            role="tablist"
            aria-label="Carousel slide indicators"
          >
            {filteredWorks.map((work, i) => {
              const isCurrent = i === activeSlideIdx;
              return (
                <button
                  key={`dot-${work.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isCurrent}
                  aria-label={`View ${work.title} (${i + 1} of ${filteredWorks.length})`}
                  onClick={() => scrollToSlide(i)}
                  className="mob-dot-btn min-h-11 inline-flex items-center justify-center bg-transparent border-0 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-accent"
                >
                  <span
                    className={`block h-1.5 rounded-full transition-all duration-200 ${
                      isCurrent ? "w-5 bg-accent" : "w-1.5 bg-slate-300"
                    }`}
                  />
                </button>
              );
            })}
          </div>
        )}

        <div className="works-mob-cta-footer">
          <Button href="/product-gallery" variant="secondary" fullWidth>
            Browse Component Gallery
          </Button>
        </div>
      </div>

      {/* 2. TABLET VIEW (768px..1023px): Balanced 2-Column Engineering Grid */}
      <div className="hidden md:block lg:hidden works-tablet-wrap">
        <div style={{ maxWidth: 960, margin: "0 auto" }}>
          <div
            className="flex items-end justify-between gap-6"
            style={{ marginBottom: 24 }}
          >
            <div>
              <p
                className="font-mono uppercase text-slate-500 font-semibold"
                style={{ fontSize: 12, letterSpacing: "0.1em", marginBottom: 8 }}
              >
                Our Works
              </p>
              <h2
                className="text-slate-900 font-extrabold"
                style={{
                  fontSize: 32,
                  lineHeight: 1.15,
                  letterSpacing: "-0.025em",
                  marginBottom: 8,
                }}
              >
                Manufacturing Excellence
              </h2>
              <p
                className="text-slate-600"
                style={{ fontSize: 15.5, lineHeight: 1.55, maxWidth: "48ch" }}
              >
                Explore industrial process operations paired directly with verified Metalplanz
                production parts.
              </p>
            </div>

            <Link
              href="/product-gallery"
              className="shrink-0 inline-flex items-center min-h-11 rounded-xl border border-slate-200 bg-white text-slate-900 font-semibold text-[14px] hover:border-slate-300 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              style={{ padding: "10px 16px", gap: 8, textDecoration: "none" }}
            >
              <span>Part Gallery</span>
              <ArrowRight size={15} className="text-accent" aria-hidden="true" />
            </Link>
          </div>

          <div
            role="tablist"
            aria-label="Filter tablet portfolio by category"
            className="flex flex-wrap items-center"
            style={{ gap: 8, marginBottom: 24 }}
          >
            {categories.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <Chip
                  key={`tab-${cat}`}
                  role="tab"
                  ariaSelected={isActive}
                  active={isActive}
                  layoutId="tab-works-filter"
                  onClick={() => setActiveCategory(cat)}
                >
                  {cat}
                </Chip>
              );
            })}
          </div>

          <div className="grid grid-cols-2" style={{ gap: 20 }}>
            {filteredWorks.map((work, idx) => {
              const isLeadTablet = idx === 0 && filteredWorks.length % 2 === 1;
              return (
              <article
                key={`tab-${work.id}`}
                className={`works-card-surface flex flex-col ${
                  isLeadTablet ? "col-span-2" : ""
                }`}
              >
                <div
                  className={
                    isLeadTablet
                      ? "grid grid-cols-[1.08fr_1fr] items-stretch"
                      : "flex flex-col flex-1"
                  }
                >
                <WorkMediaStage
                  work={work}
                  mode={getMode(work.id)}
                  onChangeMode={(next) => setMode(work.id, next)}
                  sizes={
                    isLeadTablet
                      ? "(max-width: 1023px) 52vw, 480px"
                      : "(max-width: 1023px) 46vw, 400px"
                  }
                  shouldReduceMotion={shouldReduceMotion}
                />

                <div
                  className="works-card-body flex-1 flex flex-col"
                  style={{ gap: 12 }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="text-slate-600 font-semibold"
                      style={{ fontSize: 12.5 }}
                    >
                      {work.category}
                    </span>
                    <span
                      className="font-mono text-slate-500"
                      style={{ fontSize: 12 }}
                    >
                      {work.specTag}
                    </span>
                  </div>

                  <h3
                    className="text-slate-900 font-bold"
                    style={{
                      fontSize: isLeadTablet ? 22 : 19,
                      lineHeight: 1.25,
                      letterSpacing: "-0.015em",
                      margin: 0,
                    }}
                  >
                    {work.title}
                  </h3>

                  <p
                    className="text-slate-600"
                    style={{ fontSize: 14.5, lineHeight: 1.55, margin: 0 }}
                  >
                    {work.desc}
                  </p>

                  <div className="works-specs-box" style={{ marginTop: "auto" }}>
                    <ul
                      className={`list-none m-0 p-0 grid ${
                        isLeadTablet ? "grid-cols-2" : "grid-cols-1"
                      }`}
                      style={{ gap: 6, columnGap: 12 }}
                    >
                      {work.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-center gap-2 text-[13.5px] text-slate-700"
                        >
                          <CheckCircle2
                            size={14}
                            strokeWidth={1.75}
                            className="text-accent shrink-0"
                            aria-hidden="true"
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div
                    className="border-t border-slate-100"
                    style={{ paddingTop: 12 }}
                  >
                    <Link
                      href={`/contact?work=${work.id}`}
                      className="min-h-11 w-full inline-flex items-center justify-between rounded-xl bg-slate-50 border border-slate-200 text-slate-900 font-semibold text-[14px] hover:border-slate-300 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                      style={{ padding: "8px 14px", textDecoration: "none" }}
                    >
                      <span>Request a quote</span>
                      <ArrowRight size={15} className="text-accent" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
                </div>
              </article>
              );
            })}
          </div>
        </div>
      </div>

      {/* 3. SMALL-DESKTOP VIEW (1024px..1279px preserved): Editorial Featured Lead + 2-Column Technical Grid */}
      <div className="hidden lg:block xl:hidden works-desktop-wrap">
        <div style={{ maxWidth: 1280, margin: "0 auto", position: "relative" }}>
          {/* Editorial Header */}
          <div
            className="flex items-end justify-between gap-8"
            style={{ marginBottom: 32 }}
          >
            <div>
              <p
                className="font-mono uppercase text-slate-500 font-semibold"
                style={{
                  fontSize: 12,
                  letterSpacing: "0.14em",
                  marginBottom: 10,
                }}
              >
                Our Works · Manufacturing Capabilities
              </p>
              <h2
                className="text-slate-900 font-extrabold"
                style={{
                  fontSize: "clamp(32px, 3.6vw, 42px)",
                  lineHeight: 1.12,
                  letterSpacing: "-0.025em",
                  marginBottom: 12,
                }}
              >
                Manufacturing Excellence
              </h2>
              <p
                className="text-slate-600"
                style={{ fontSize: 16, lineHeight: 1.6, maxWidth: "56ch" }}
              >
                Authentic foundry, forging, and multi-axis machining operations backed by
                precision-engineered production components.
              </p>
            </div>

            <Link
              href="/product-gallery"
              className="group shrink-0 inline-flex items-center min-h-11 rounded-xl border border-slate-200 bg-white text-slate-900 font-semibold text-[14.5px] hover:border-slate-300 hover:bg-slate-50 transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              style={{ padding: "10px 18px", gap: 10, textDecoration: "none" }}
            >
              <span>Explore Full Part Gallery</span>
              <ArrowRight
                size={16}
                className="text-accent group-hover:translate-x-0.5 transition-transform"
                aria-hidden="true"
              />
            </Link>
          </div>

          {/* Filter & Capability Count Bar */}
          <div
            className="flex items-center justify-between gap-4 border-y border-slate-200/80"
            style={{ paddingTop: 14, paddingBottom: 14, marginBottom: 32 }}
          >
            <div
              role="tablist"
              aria-label="Filter desktop portfolio by category"
              className="flex flex-wrap items-center"
              style={{ gap: 8 }}
            >
              {categories.map((cat) => {
                const isActive = activeCategory === cat;
                return (
                  <button
                    key={`desk-${cat}`}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(cat)}
                    className={`relative min-h-10 rounded-full text-[13.5px] font-semibold transition-colors cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                      isActive
                        ? "bg-slate-900 text-white"
                        : "bg-slate-100 text-slate-600 hover:text-slate-900 hover:bg-slate-200/70"
                    }`}
                    style={{ padding: "8px 18px" }}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            <span
              className="font-mono text-slate-500"
              style={{ fontSize: 12.5 }}
            >
              Showing {filteredWorks.length} of {works.length} capabilities
            </span>
          </div>

          {/* Featured Lead Card */}
          {featuredDesktop && (
            <div
              key={`featured-${featuredDesktop.id}`}
              className="works-card-surface grid grid-cols-[1.15fr_1fr]"
              style={{ marginBottom: restDesktop.length > 0 ? 24 : 0 }}
            >
              <WorkMediaStage
                work={featuredDesktop}
                mode={getMode(featuredDesktop.id)}
                onChangeMode={(next) => setMode(featuredDesktop.id, next)}
                sizes="(min-width: 1024px) 680px, 100vw"
                shouldReduceMotion={shouldReduceMotion}
              />

              <div
                className="works-featured-body flex flex-col justify-between"
                style={{ gap: 20 }}
              >
                <div>
                  <div
                    className="flex items-center justify-between gap-3"
                    style={{ marginBottom: 12 }}
                  >
                    <span
                      className="inline-flex items-center font-mono text-[11.5px] font-bold uppercase tracking-wider text-slate-700 bg-slate-100 border border-slate-200 rounded-full"
                      style={{ padding: "4px 12px" }}
                    >
                      {featuredDesktop.category}
                    </span>
                    <span
                      className="font-mono text-slate-500"
                      style={{ fontSize: 12.5 }}
                    >
                      {featuredDesktop.specTag}
                    </span>
                  </div>

                  <h3
                    className="text-slate-900 font-extrabold"
                    style={{
                      fontSize: 26,
                      lineHeight: 1.2,
                      letterSpacing: "-0.02em",
                      marginBottom: 12,
                    }}
                  >
                    {featuredDesktop.title}
                  </h3>

                  <p
                    className="text-slate-600"
                    style={{ fontSize: 15.5, lineHeight: 1.6, marginBottom: 20 }}
                  >
                    {featuredDesktop.desc}
                  </p>

                  <div className="works-specs-box">
                    <div
                      className="grid grid-cols-2"
                      style={{ columnGap: 16, rowGap: 10 }}
                    >
                      {featuredDesktop.features.map((feat) => (
                        <div
                          key={feat}
                          className="flex items-center gap-2 text-[13.5px] font-medium text-slate-700"
                        >
                          <CheckCircle2
                            size={15}
                            strokeWidth={1.75}
                            className="text-accent shrink-0"
                            aria-hidden="true"
                          />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div
                  className="flex items-center justify-between gap-4 border-t border-slate-100"
                  style={{ paddingTop: 16 }}
                >
                  <Link
                    href={`/contact?work=${featuredDesktop.id}`}
                    className="group inline-flex items-center min-h-11 rounded-xl bg-slate-900 text-white font-semibold text-[14.5px] hover:bg-slate-800 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                    style={{ padding: "10px 20px", gap: 10, textDecoration: "none" }}
                  >
                    <span>Request Technical Quote</span>
                    <ArrowRight
                      size={16}
                      className="text-accent group-hover:translate-x-0.5 transition-transform"
                      aria-hidden="true"
                    />
                  </Link>

                  <button
                    type="button"
                    onClick={() =>
                      setMode(
                        featuredDesktop.id,
                        getMode(featuredDesktop.id) === "process"
                          ? "sample"
                          : "process"
                      )
                    }
                    className="text-[13.5px] font-semibold text-slate-600 hover:text-slate-900 underline underline-offset-4 cursor-pointer"
                  >
                    {getMode(featuredDesktop.id) === "process"
                      ? "Inspect production part"
                      : "View process operation"}
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Balanced Grid for Remaining Capabilities (2-col at 1024px) */}
          {restDesktop.length > 0 && (
            <div className="grid grid-cols-2" style={{ gap: 24 }}>
              {restDesktop.map((work) => (
                <article
                  key={`desk-card-${work.id}`}
                  className="works-card-surface flex flex-col"
                >
                  <WorkMediaStage
                    work={work}
                    mode={getMode(work.id)}
                    onChangeMode={(next) => setMode(work.id, next)}
                    sizes="(min-width: 1024px) 600px, 100vw"
                    shouldReduceMotion={shouldReduceMotion}
                  />

                  <div
                    className="flex-1 flex flex-col justify-between"
                    style={{ padding: 24, gap: 16 }}
                  >
                    <div>
                      <div
                        className="flex items-center justify-between gap-2"
                        style={{ marginBottom: 10 }}
                      >
                        <span
                          className="font-mono text-[11.5px] font-bold uppercase tracking-wider text-slate-600"
                        >
                          {work.category}
                        </span>
                        <span
                          className="font-mono text-slate-500"
                          style={{ fontSize: 12 }}
                        >
                          {work.specTag}
                        </span>
                      </div>

                      <h3
                        className="text-slate-900 font-bold"
                        style={{
                          fontSize: 21,
                          lineHeight: 1.25,
                          letterSpacing: "-0.015em",
                          marginBottom: 10,
                        }}
                      >
                        {work.title}
                      </h3>

                      <p
                        className="text-slate-600"
                        style={{
                          fontSize: 15,
                          lineHeight: 1.55,
                          marginBottom: 16,
                        }}
                      >
                        {work.desc}
                      </p>

                      <div className="works-specs-box">
                        <div
                          className="grid grid-cols-2"
                          style={{ columnGap: 12, rowGap: 8 }}
                        >
                          {work.features.map((feat) => (
                            <div
                              key={feat}
                              className="flex items-center gap-2 text-[13.5px] text-slate-700"
                            >
                              <CheckCircle2
                                size={14}
                                strokeWidth={1.75}
                                className="text-accent shrink-0"
                                aria-hidden="true"
                              />
                              <span>{feat}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div
                      className="flex items-center justify-between border-t border-slate-100"
                      style={{ paddingTop: 14 }}
                    >
                      <Link
                        href={`/contact?work=${work.id}`}
                        className="group inline-flex items-center text-[14px] font-semibold text-slate-900 hover:text-accent transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                        style={{ gap: 8, textDecoration: "none" }}
                      >
                        <span>Request a quote</span>
                        <ArrowRight
                          size={15}
                          className="text-accent group-hover:translate-x-0.5 transition-transform"
                          aria-hidden="true"
                        />
                      </Link>

                      <span className="font-mono text-[11.5px] text-slate-400">
                        Verified specs
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* 4. DESKTOP EDITORIAL VIEW (>=1280px ONLY): Clean Editorial Featured + Consistent 3-Col Gallery */}
      <div className="hidden xl:block hx-works-section">
        <div className="hx-wrap">
          {/* Editorial Asymmetric Header */}
          <div
            className="flex items-end justify-between gap-12"
            style={{ marginBottom: 36 }}
          >
            <div style={{ maxWidth: 660 }}>
              <p className="hx-eyebrow">Our Works · Manufacturing Capabilities</p>
              <h2
                className="text-slate-900 font-extrabold"
                style={{
                  fontSize: "clamp(34px, 3vw, 42px)",
                  lineHeight: 1.08,
                  letterSpacing: "-0.03em",
                  margin: "0 0 12px 0",
                }}
              >
                Manufacturing Excellence
              </h2>
              <p
                className="text-slate-600"
                style={{ fontSize: 16, lineHeight: 1.6, maxWidth: "54ch", margin: 0 }}
              >
                Authentic foundry, forging, and multi-axis machining operations paired with
                finished precision-engineered production parts.
              </p>
            </div>

            <Link
              href="/product-gallery"
              className="group shrink-0 inline-flex items-center text-[14.5px] font-semibold text-slate-900 border-b border-slate-300 hover:border-slate-900 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
              style={{ gap: 8, paddingBottom: 6, textDecoration: "none" }}
            >
              <span>Explore Full Part Gallery</span>
              <ArrowRight
                size={15}
                className="text-accent group-hover:translate-x-1 transition-transform"
                aria-hidden="true"
              />
            </Link>
          </div>

          {/* Editorial Underline Filter Bar */}
          <div className="hx-works-filter-bar">
            <div
              role="tablist"
              aria-label="Filter portfolio by manufacturing discipline"
              className="flex items-center"
              style={{ gap: 28 }}
            >
              {categories.map((cat) => {
                const isActive = activeCategory === cat;
                return (
                  <button
                    key={`xl-tab-${cat}`}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(cat)}
                    className="hx-works-tab focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            <span
              className="font-mono text-slate-500"
              style={{ fontSize: 12.5, paddingBottom: 2 }}
            >
              {filteredWorks.length}{" "}
              {filteredWorks.length === 1 ? "capability" : "capabilities"}
            </span>
          </div>

          {/* Featured Lead Showcase */}
          {featuredDesktop && (
            <div
              key={`xl-featured-${featuredDesktop.id}`}
              className={`hx-works-featured ${
                restDesktop.length === 0 ? "is-solo" : ""
              }`}
            >
              <EditorialMediaStage
                work={featuredDesktop}
                mode={getMode(featuredDesktop.id)}
                onChangeMode={(next) => setMode(featuredDesktop.id, next)}
                sizes="(min-width: 1280px) 660px, 100vw"
                featured
                shouldReduceMotion={shouldReduceMotion}
              />

              <div>
                <div
                  className="flex items-center justify-between gap-4"
                  style={{ marginBottom: 14 }}
                >
                  <span className="font-mono text-[12px] font-semibold uppercase tracking-[0.12em] text-accent">
                    Featured · {featuredDesktop.category}
                  </span>
                  <span className="font-mono text-[12px] text-slate-500">
                    {featuredDesktop.specTag}
                  </span>
                </div>

                <h3
                  className="text-slate-900 font-extrabold"
                  style={{
                    fontSize: 32,
                    lineHeight: 1.14,
                    letterSpacing: "-0.025em",
                    margin: "0 0 14px 0",
                  }}
                >
                  {featuredDesktop.title}
                </h3>

                <p
                  className="text-slate-600"
                  style={{
                    fontSize: 15.5,
                    lineHeight: 1.65,
                    margin: "0 0 24px 0",
                    maxWidth: "46ch",
                  }}
                >
                  {featuredDesktop.desc}
                </p>

                <ul
                  className="list-none m-0 p-0 grid grid-cols-2 border-t border-slate-200"
                  style={{
                    paddingTop: 20,
                    marginBottom: 28,
                    columnGap: 20,
                    rowGap: 10,
                  }}
                >
                  {featuredDesktop.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-center text-[13.5px] font-medium text-slate-800"
                      style={{ gap: 10 }}
                    >
                      <span
                        aria-hidden="true"
                        className="w-2.5 h-[1.5px] bg-accent shrink-0"
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex items-center" style={{ gap: 22 }}>
                  <Link
                    href={`/contact?work=${featuredDesktop.id}`}
                    className="group inline-flex items-center rounded-full bg-slate-900 text-white font-semibold text-[14.5px] hover:bg-slate-800 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                    style={{
                      minHeight: 46,
                      padding: "11px 24px",
                      gap: 10,
                      textDecoration: "none",
                    }}
                  >
                    <span>Request Technical Quote</span>
                    <ArrowRight
                      size={15}
                      className="text-accent group-hover:translate-x-0.5 transition-transform"
                      aria-hidden="true"
                    />
                  </Link>

                  <button
                    type="button"
                    onClick={() =>
                      setMode(
                        featuredDesktop.id,
                        getMode(featuredDesktop.id) === "process"
                          ? "sample"
                          : "process"
                      )
                    }
                    className="text-[13.5px] font-semibold text-slate-600 hover:text-slate-900 underline underline-offset-4 cursor-pointer bg-transparent border-0"
                  >
                    {getMode(featuredDesktop.id) === "process"
                      ? "Inspect finished part"
                      : "View process operation"}
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Consistent 3-Column Editorial Gallery */}
          {restDesktop.length > 0 && (
            <div className="hx-works-grid-3">
              {restDesktop.map((work) => (
                <article
                  key={`xl-card-${work.id}`}
                  className="hx-works-item hx-works-media-group"
                >
                  <EditorialMediaStage
                    work={work}
                    mode={getMode(work.id)}
                    onChangeMode={(next) => setMode(work.id, next)}
                    sizes="(min-width: 1280px) 400px, 100vw"
                    shouldReduceMotion={shouldReduceMotion}
                  />

                  <h3
                    className="text-slate-900 font-bold"
                    style={{
                      fontSize: 21,
                      lineHeight: 1.24,
                      letterSpacing: "-0.02em",
                      margin: "0 0 8px 0",
                    }}
                  >
                    {work.title}
                  </h3>

                  <p
                    className="text-slate-600"
                    style={{
                      fontSize: 14.5,
                      lineHeight: 1.6,
                      margin: "0 0 20px 0",
                    }}
                  >
                    {work.desc}
                  </p>

                  <ul
                    className="list-none m-0 p-0 grid grid-cols-2 border-t border-slate-200/80 mt-auto"
                    style={{
                      paddingTop: 14,
                      paddingBottom: 16,
                      columnGap: 14,
                      rowGap: 8,
                    }}
                  >
                    {work.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start text-[13px] font-medium text-slate-700 leading-snug"
                        style={{ gap: 8 }}
                      >
                        <span
                          aria-hidden="true"
                          className="w-2 h-[1.5px] bg-accent/80 shrink-0"
                          style={{ marginTop: 8 }}
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    href={`/contact?work=${work.id}`}
                    className="group hx-works-enquiry-link focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    <span>Request a quote</span>
                    <ArrowRight
                      size={15}
                      className="text-slate-400 group-hover:text-accent group-hover:translate-x-1 transition-all"
                      aria-hidden="true"
                    />
                  </Link>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
