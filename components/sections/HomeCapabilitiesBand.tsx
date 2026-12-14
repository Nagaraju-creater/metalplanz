import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface ManufacturingPillar {
  eyebrow: string;
  title: string;
  description: string;
  href: string;
  ctaLabel: string;
}

const MANUFACTURING_PILLARS: readonly ManufacturingPillar[] = [
  {
    eyebrow: "Integrated Foundry",
    title: "End-to-End Manufacturing",
    description:
      "Casting, forging and CNC machining under one roof, delivering components built to exact specification.",
    href: "/solutions",
    ctaLabel: "Explore solutions",
  },
  {
    eyebrow: "Closed & Open Die",
    title: "Forging",
    description:
      "Controlled heat and hydraulic force produce dense, durable components for demanding applications.",
    href: "/solutions",
    ctaLabel: "View forging scope",
  },
  {
    eyebrow: "Multi-Axis Production",
    title: "CNC Machining & Automation",
    description:
      "High-precision CNC machining with robotic handling for consistent quality, batch after batch.",
    href: "/process",
    ctaLabel: "See workflow",
  },
  {
    eyebrow: "Simulation & QA",
    title: "Engineering & Analysis",
    description:
      "From CAD and stress simulation to inspection, every design is validated before and after it is made.",
    href: "/rd",
    ctaLabel: "Inspect R&D lab",
  },
];

export default function HomeCapabilitiesBand() {
  return (
    <section
      aria-label="Core manufacturing disciplines"
      className="hidden xl:block hx-pillars-band"
    >
      <div className="hx-wrap">
        <div className="hx-header-row" style={{ marginBottom: 40 }}>
          <div>
            <p className="hx-eyebrow">Core Capabilities</p>
            <h2 className="hx-h2">Unified Manufacturing Architecture</h2>
            <p className="hx-lead">
              Four integrated engineering disciplines operating under a single traceable
              production standard.
            </p>
          </div>
          <Link href="/solutions" className="hx-outline-link">
            <span>All Engineering Capabilities</span>
            <ArrowRight size={15} className="text-accent" aria-hidden="true" />
          </Link>
        </div>

        <div className="hx-pillars-grid">
          {MANUFACTURING_PILLARS.map((pillar) => (
            <Link
              key={pillar.title}
              href={pillar.href}
              className="group hx-pillar-cell focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-accent"
            >
              <div>
                <div className="hx-pillar-rule" style={{ marginBottom: 20 }} />
                <p
                  className="font-mono text-[11.5px] uppercase tracking-[0.12em] text-slate-500 font-medium"
                  style={{ marginBottom: 8 }}
                >
                  {pillar.eyebrow}
                </p>
                <h3
                  className="text-slate-900 font-bold group-hover:text-slate-950"
                  style={{
                    fontSize: 19,
                    lineHeight: 1.25,
                    letterSpacing: "-0.02em",
                    marginBottom: 10,
                  }}
                >
                  {pillar.title}
                </h3>
                <p
                  className="text-slate-600"
                  style={{ fontSize: 14.5, lineHeight: 1.6, margin: 0 }}
                >
                  {pillar.description}
                </p>
              </div>

              <span
                className="inline-flex items-center text-[13.5px] font-semibold text-slate-900 group-hover:text-accent transition-colors"
                style={{ gap: 8 }}
              >
                <span>{pillar.ctaLabel}</span>
                <ArrowRight
                  size={14}
                  className="group-hover:translate-x-1 transition-transform"
                  aria-hidden="true"
                />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
