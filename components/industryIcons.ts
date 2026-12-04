import type { LucideIcon } from "lucide-react";
import {
  Construction,
  Factory,
  Car,
  Plane,
  Zap,
  Shield,
  Settings,
  Briefcase,
} from "lucide-react";
import type { IndustryIconKey } from "@/data/industries";

export const INDUSTRY_ICONS: Record<IndustryIconKey, LucideIcon> = {
  construction: Construction,
  factory: Factory,
  car: Car,
  plane: Plane,
  zap: Zap,
  shield: Shield,
  settings: Settings,
  briefcase: Briefcase,
};
