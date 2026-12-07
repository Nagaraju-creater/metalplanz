export type IndustrySlug =
  | "construction"
  | "heavy-engineering"
  | "automotive"
  | "aerospace"
  | "energy-power"
  | "defense"
  | "general-engineering"
  | "industrial-hardware";

export type IndustryIconKey =
  | "construction"
  | "factory"
  | "car"
  | "plane"
  | "zap"
  | "shield"
  | "settings"
  | "briefcase";

export type IndustryAccentKey =
  | "blue"
  | "violet"
  | "red"
  | "cyan"
  | "orange"
  | "navyBlue"
  | "indigo"
  | "emerald";

export interface IndustryItem {
  slug: IndustrySlug;
  title: string;
  subtitle: string;
  shortDescription: string;
  mobileShortDescription: string;
  compactMobileDescription: string;
  solutionDescription: string;
  icon: IndustryIconKey;
  accentKey: IndustryAccentKey;
  accentHex: string;
  projects: string;
  highlights: readonly string[];
}

/**
 * Single source of truth for industries across Home ("Industries Served")
 * and /solutions deep-linked sector cards.
 * Note: "industrial-hardware" is intentionally distinct from capability id="hardware"
 * on /solutions so DOM element IDs never collide.
 */
export const INDUSTRIES: readonly IndustryItem[] = [
  {
    slug: "construction",
    title: "Construction",
    subtitle: "Structural Excellence",
    shortDescription:
      "High-strength structural components for modern architecture and infrastructure.",
    mobileShortDescription: "Structural steel for buildings & bridges.",
    compactMobileDescription: "Steel for buildings & bridges.",
    solutionDescription:
      "Comprehensive structural steel and cast metal assemblies for commercial towers, bridges, and civil infrastructure projects.",
    icon: "construction",
    accentKey: "blue",
    accentHex: "#3b82f6",
    projects: "1,200+",
    highlights: [
      "High-rise structural steel",
      "Bridge bearing assemblies",
      "Stadium truss castings",
      "Custom retaining hardware",
    ],
  },
  {
    slug: "heavy-engineering",
    title: "Heavy Engineering",
    subtitle: "Industrial Scale",
    shortDescription:
      "Robust precision parts for industrial machinery and large-scale manufacturing.",
    mobileShortDescription: "Precision parts for plant machinery.",
    compactMobileDescription: "Precision parts for machinery.",
    solutionDescription:
      "Production-scale castings, forgings, and CNC-finished housings engineered for heavy industrial equipment and plant machinery.",
    icon: "factory",
    accentKey: "violet",
    accentHex: "#8b5cf6",
    projects: "950+",
    highlights: [
      "Heavy machine bases",
      "Hydraulic press tooling",
      "Gearbox & pump housings",
      "JIT production supply",
    ],
  },
  {
    slug: "automotive",
    title: "Automotive",
    subtitle: "Precision Mobility",
    shortDescription:
      "Certified casting and forged components for high-performance vehicles.",
    mobileShortDescription: "Certified cast & forged auto parts.",
    compactMobileDescription: "Cast & forged auto parts.",
    solutionDescription:
      "High-pressure aluminum die castings and forged drivetrain parts supporting OEM and Tier-1 automotive programs.",
    icon: "car",
    accentKey: "red",
    accentHex: "#ef4444",
    projects: "500+",
    highlights: [
      "Chassis & suspension parts",
      "Powertrain brackets",
      "EV battery enclosures",
      "IATF-aligned repeatability",
    ],
  },
  {
    slug: "aerospace",
    title: "Aerospace",
    subtitle: "Micron-Level Precision",
    shortDescription:
      "Ultra-lightweight and durable components meeting aerospace standards.",
    mobileShortDescription: "Lightweight alloys at tight tolerances.",
    compactMobileDescription: "Lightweight alloy parts.",
    solutionDescription:
      "High-integrity alloy castings and 5-axis machined structural brackets built under strict material traceability.",
    icon: "plane",
    accentKey: "cyan",
    accentHex: "#06b6d4",
    projects: "200+",
    highlights: [
      "Aerospace-grade alloys",
      "Full heat-lot traceability",
      "Tight GD&T tolerances",
      "Non-destructive inspection",
    ],
  },
  {
    slug: "energy-power",
    title: "Energy & Power",
    subtitle: "Powering the Future",
    shortDescription:
      "Critical parts for renewable energy systems and traditional power plants.",
    mobileShortDescription: "Components for wind, solar & power plants.",
    compactMobileDescription: "Wind, solar & power parts.",
    solutionDescription:
      "Specialized metal components for wind turbine hubs, solar tracking hardware, substations, and thermal generation plants.",
    icon: "zap",
    accentKey: "orange",
    accentHex: "#e8720a",
    projects: "800+",
    highlights: [
      "Wind turbine components",
      "Solar mounting frames",
      "Substation hardware",
      "Pressure & flow castings",
    ],
  },
  {
    slug: "defense",
    title: "Defense",
    subtitle: "Mission-Critical Strength",
    shortDescription:
      "Rugged and reliable metal components for military and defense equipment.",
    mobileShortDescription: "High-tensile parts for defense gear.",
    compactMobileDescription: "High-tensile gear parts.",
    solutionDescription:
      "Hot-forged and CNC-machined structural assemblies engineered for extreme load resistance and zero-failure field reliability.",
    icon: "shield",
    accentKey: "navyBlue",
    accentHex: "#1d4ed8",
    projects: "180+",
    highlights: [
      "High-tensile forgings",
      "Ground support assemblies",
      "Wear-resistant alloys",
      "100% dimensional QC",
    ],
  },
  {
    slug: "general-engineering",
    title: "General Engineering",
    subtitle: "Custom Versatility",
    shortDescription:
      "Custom solutions for versatile engineering needs across various sectors.",
    mobileShortDescription: "Custom alloys & multi-axis CNC parts.",
    compactMobileDescription: "Custom alloy & CNC parts.",
    solutionDescription:
      "Flexible custom fabrication combining NX 3D design, simulation verification, casting, forging, and finish machining.",
    icon: "settings",
    accentKey: "indigo",
    accentHex: "#6366f1",
    projects: "650+",
    highlights: [
      "Custom DFM engineering",
      "Multi-alloy casting",
      "Turnkey surface finishes",
      "Low-to-high volume runs",
    ],
  },
  {
    slug: "industrial-hardware",
    title: "Hardware",
    subtitle: "Global Supply Precision",
    shortDescription:
      "Mass-produced precision hardware for commercial and residential use.",
    mobileShortDescription: "ISO valves, fittings & threaded bolts.",
    compactMobileDescription: "Valves, fittings & fasteners.",
    solutionDescription:
      "High-volume ISO-grade valves, pipe fittings, architectural fasteners, and precision-threaded metal hardware.",
    icon: "briefcase",
    accentKey: "emerald",
    accentHex: "#10b981",
    projects: "1,000+",
    highlights: [
      "Pipes & valve fittings",
      "Corrosion-proof finishes",
      "Custom precision threads",
      "Export packaging & QC",
    ],
  },
];

export interface IndustryAccentStyle {
  textClass: string;
  bgTintClass: string;
  borderTintClass: string;
}

/**
 * Static lookup map replacing dynamic Tailwind class strings (no purged utilities).
 */
export const INDUSTRY_ACCENT_STYLES: Record<
  IndustryAccentKey,
  IndustryAccentStyle
> = {
  blue: {
    textClass: "text-blue-600",
    bgTintClass: "bg-blue-50",
    borderTintClass: "border-blue-200",
  },
  violet: {
    textClass: "text-violet-600",
    bgTintClass: "bg-violet-50",
    borderTintClass: "border-violet-200",
  },
  red: {
    textClass: "text-red-600",
    bgTintClass: "bg-red-50",
    borderTintClass: "border-red-200",
  },
  cyan: {
    textClass: "text-cyan-600",
    bgTintClass: "bg-cyan-50",
    borderTintClass: "border-cyan-200",
  },
  orange: {
    textClass: "text-accent",
    bgTintClass: "bg-orange-50",
    borderTintClass: "border-orange-200",
  },
  navyBlue: {
    textClass: "text-blue-700",
    bgTintClass: "bg-blue-50",
    borderTintClass: "border-blue-200",
  },
  indigo: {
    textClass: "text-indigo-600",
    bgTintClass: "bg-indigo-50",
    borderTintClass: "border-indigo-200",
  },
  emerald: {
    textClass: "text-emerald-600",
    bgTintClass: "bg-emerald-50",
    borderTintClass: "border-emerald-200",
  },
};
