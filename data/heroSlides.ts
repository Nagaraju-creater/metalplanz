export interface HeroSlideCta {
  label: string;
  href: string;
}

export interface HeroSlide {
  id: string;
  video: string;
  webmSrc?: string;
  poster: string;
  eyebrow: string;
  headline: string;
  headlineLines: readonly string[];
  accentPhrase?: string;
  support: string;
  primaryCta: HeroSlideCta;
  secondaryCta: HeroSlideCta;
  objectPosition: string;
  mobileObjectPosition: string;
}

export const heroSlides: readonly HeroSlide[] = [
  {
    id: "process",
    video: "/hero/hero-1-process.mp4",
    poster: "/videos/hero-1-process-poster.webp",
    eyebrow: "End-to-End Manufacturing",
    headline: "From Molten Metal to Finished Precision.",
    headlineLines: ["From Molten Metal to", "Finished Precision."],
    accentPhrase: "Finished Precision.",
    support:
      "Casting, forging and CNC machining under one roof, delivering components built to exact specification.",
    primaryCta: { label: "Explore Our Solutions", href: "/solutions" },
    secondaryCta: { label: "Watch the process", href: "/process" },
    objectPosition: "center center",
    mobileObjectPosition: "84% 40%",
  },
  {
    id: "forging",
    video: "/hero/hero-2-forging.mp4",
    poster: "/videos/hero-2-forging-poster.webp",
    eyebrow: "Forging",
    headline: "Strength Forged Into Every Part.",
    headlineLines: ["Strength Forged Into", "Every Part."],
    accentPhrase: "Every Part.",
    support:
      "Controlled heat and hydraulic force produce dense, durable components for demanding applications.",
    primaryCta: { label: "Explore Our Solutions", href: "/solutions" },
    secondaryCta: { label: "Watch the process", href: "/process" },
    objectPosition: "center center",
    mobileObjectPosition: "84% 44%",
  },
  {
    id: "machining",
    video: "/hero/hero-3-machining.mp4",
    poster: "/videos/hero-3-machining-poster.webp",
    eyebrow: "CNC Machining & Automation",
    headline: "Tolerances You Can Trust.",
    headlineLines: ["Tolerances You", "Can Trust."],
    accentPhrase: "Can Trust.",
    support:
      "High-precision CNC machining with robotic handling for consistent quality, batch after batch.",
    primaryCta: { label: "Explore Our Solutions", href: "/solutions" },
    secondaryCta: { label: "Watch the process", href: "/process" },
    objectPosition: "center center",
    mobileObjectPosition: "84% 46%",
  },
  {
    id: "analysis",
    video: "/hero/hero-4-analysis.mp4",
    poster: "/videos/hero-4-analysis-poster.webp",
    eyebrow: "Engineering & Analysis",
    headline: "Engineered. Analyzed. Verified.",
    headlineLines: ["Engineered.", "Analyzed. Verified."],
    accentPhrase: "Verified.",
    support:
      "From CAD and stress simulation to inspection, every design is validated before and after it is made.",
    primaryCta: { label: "Explore Our Solutions", href: "/solutions" },
    secondaryCta: { label: "Watch the process", href: "/process" },
    objectPosition: "center center",
    mobileObjectPosition: "82% 45%",
  },
];
