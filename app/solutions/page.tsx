import type { Metadata } from "next";
import SolutionsClient, { type CapabilityItem } from "./SolutionsClient";

export const metadata: Metadata = {
  title: "Solutions",
  description:
    "Metalplanz provides end-to-end engineering solutions for construction, heavy engineering, automotive, aerospace, energy & power, defense, and hardware.",
};

const capabilities: readonly CapabilityItem[] = [
  {
    id: "investment-casting",
    aliasId: "investment",
    icon: "🌐",
    title: "Investment Casting",
    desc: "Precision casting for complex geometries with exceptional surface finish.",
  },
  {
    id: "sand-casting",
    aliasId: "sand",
    icon: "🏜️",
    title: "Sand Casting",
    desc: "Robust and cost-effective casting for large-scale industrial components.",
  },
  {
    id: "forgings",
    aliasId: "forging",
    icon: "⚒️",
    title: "Forgings",
    desc: "High-strength forged parts for critical structural applications.",
  },
  {
    id: "precision-machined",
    aliasId: "machining",
    icon: "🎯",
    title: "Precision Machined",
    desc: "Tight-tolerance CNC machining for high-accuracy engineering parts.",
  },
  {
    id: "aluminum-die",
    aliasId: "hpdc",
    icon: "🌬️",
    title: "Aluminum Die Castings",
    desc: "Lightweight and durable die-cast solutions for automotive and electronics.",
  },
  {
    id: "hardware",
    aliasId: "pipes",
    icon: "🔩",
    title: "Hardware Components",
    desc: "Mass-produced high-quality metal hardware for global markets.",
  },
];

export default function SolutionsPage() {
  return <SolutionsClient capabilities={capabilities} />;
}
