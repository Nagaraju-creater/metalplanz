import type { LucideIcon } from "lucide-react";
import { Layers, Box, Hammer, Crosshair, Cpu, Wrench } from "lucide-react";

export interface NavSolutionItem {
  id: string;
  label: string;
  description: string;
  href: string;
  icon: LucideIcon;
}

export interface NavFooterAction {
  label: string;
  href: string;
  variant: "primary" | "secondary";
}

export interface NavLinkConfig {
  label: string;
  href: string;
  hasSolutionsMenu?: boolean;
}

/**
 * Capability items mapped to real section anchor IDs on /solutions:
 * #investment-casting, #sand-casting, #forgings, #precision-machined, #aluminum-die, #hardware
 * (with HPDC & Pipe Fittings surfaced inside the matching capability labels).
 */
export const WHAT_WE_SERVE_ITEMS: readonly NavSolutionItem[] = [
  {
    id: "investment-casting",
    label: "Investment Casting",
    description: "Complex alloys, fine finish",
    href: "/solutions#investment-casting",
    icon: Layers,
  },
  {
    id: "sand-casting",
    label: "Sand Casting",
    description: "Heavy industrial castings",
    href: "/solutions#sand-casting",
    icon: Box,
  },
  {
    id: "forgings",
    label: "Forgings",
    description: "High-strength structural parts",
    href: "/solutions#forgings",
    icon: Hammer,
  },
  {
    id: "precision-machined",
    label: "Precision Machining",
    description: "Tight-tolerance CNC parts",
    href: "/solutions#precision-machined",
    icon: Crosshair,
  },
  {
    id: "aluminum-die",
    label: "Aluminum Die Casting (HPDC)",
    description: "High-pressure automotive dies",
    href: "/solutions#aluminum-die",
    icon: Cpu,
  },
  {
    id: "hardware",
    label: "Hardware & Pipe Fittings",
    description: "ISO valves, fittings & bolts",
    href: "/solutions#hardware",
    icon: Wrench,
  },
];

export const WHAT_WE_SERVE_FOOTER: readonly NavFooterAction[] = [
  {
    label: "View all solutions",
    href: "/solutions",
    variant: "primary",
  },
  {
    label: "Talk to engineering",
    href: "/contact",
    variant: "secondary",
  },
];

export const MAIN_NAV_LINKS: readonly NavLinkConfig[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "What We Serve", href: "/solutions", hasSolutionsMenu: true },
  { label: "Our Process", href: "/process" },
  { label: "R&D", href: "/rd" },
  { label: "Product Gallery", href: "/product-gallery" },
  { label: "Contact Us", href: "/contact" },
];
