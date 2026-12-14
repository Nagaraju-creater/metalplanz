import type { Metadata } from "next";
import ProcessClient, { type ProcessStepItem } from "./ProcessClient";

export const metadata: Metadata = {
  title: "Our Process",
  description:
    "Discover Metalplanz's rigorous 6-step engineering process: from consultation and design through manufacturing, quality assurance, and global delivery.",
};

const steps: readonly ProcessStepItem[] = [
  {
    num: "01",
    phase: "Discover",
    title: "Initial Consultation",
    icon: "💬",
    desc: "We start by deeply understanding your project requirements, timeline, and technical specifications. Our engineers work directly with your team to define the optimal approach.",
    details: [
      "Technical requirements review",
      "Material selection advisory",
      "Feasibility and cost analysis",
      "Timeline and milestone planning",
      "NDA and project agreement",
    ],
    duration: "1–3 Days",
  },
  {
    num: "02",
    phase: "Design",
    title: "Engineering Design",
    icon: "📐",
    desc: "Our CAD/CAM design team develops detailed technical drawings, 3D models, and engineering calculations to validate the design before a single cut is made.",
    details: [
      "3D CAD model development",
      "FEA structural analysis",
      "Tolerance and fit analysis",
      "Design for Manufacture review",
      "Client approval sign-off",
    ],
    duration: "2–7 Days",
  },
  {
    num: "03",
    phase: "Prototype",
    title: "Prototype & Validation",
    icon: "🔬",
    desc: "For critical and complex components, we produce prototype samples for physical testing and client review before committing to full production runs.",
    details: [
      "First Article Inspection (FAI)",
      "Dimensional verification",
      "Material certificate review",
      "Client sample approval",
      "Process freeze documentation",
    ],
    duration: "3–10 Days",
  },
  {
    num: "04",
    phase: "Manufacture",
    title: "Precision Manufacturing",
    icon: "⚙️",
    desc: "Full-scale production using our advanced CNC machining centres, fabrication bays, and specialist equipment — all under continuous quality monitoring.",
    details: [
      "5-axis CNC machining",
      "Robotic welding systems",
      "In-process dimensional checks",
      "Surface treatment application",
      "Sub-assembly and integration",
    ],
    duration: "Varies by Order",
  },
  {
    num: "05",
    phase: "QA",
    title: "Quality Assurance",
    icon: "✅",
    desc: "Every product undergoes rigorous multi-stage quality inspection including dimensional checks, material verification, and NDT testing before release.",
    details: [
      "CMM dimensional inspection",
      "NDT testing (UT, MT, PT)",
      "Hydrostatic pressure testing",
      "Surface finish inspection",
      "Full traceability documentation",
    ],
    duration: "1–5 Days",
  },
  {
    num: "06",
    phase: "Deliver",
    title: "Global Delivery",
    icon: "🚀",
    desc: "Secure, efficient logistics managed by our experienced shipping team, with real-time tracking from our facility to your site anywhere in the world.",
    details: [
      "Custom packaging & protection",
      "Export documentation",
      "Real-time shipment tracking",
      "Duty & customs support",
      "On-site delivery confirmation",
    ],
    duration: "3–21 Days",
  },
];

export default function ProcessPage() {
  return <ProcessClient steps={steps} />;
}
