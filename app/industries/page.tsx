import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, TrendingUp } from "lucide-react";

export const metadata: Metadata = {
  title: "Industries",
  description:
    "Metalplanz serves 8+ major industries including construction, energy, marine, aerospace, mining, automotive, infrastructure, and manufacturing.",
};

const industries = [
  {
    icon: "🏗️",
    name: "Construction & Civil",
    projects: "1,200+",
    desc: "Structural steel for commercial towers, bridges, stadiums, and civil infrastructure.",
    items: ["High-rise structural steel", "Bridge components", "Stadium roofing", "Retaining walls"],
    color: "from-blue-600/15 to-transparent",
    border: "border-blue-500/20",
    accent: "text-blue-400",
  },
  {
    icon: "⚡",
    name: "Energy & Power",
    projects: "800+",
    desc: "Precision components for renewable and conventional power generation infrastructure.",
    items: ["Wind tower sections", "Solar mounting frames", "Substation structures", "Transmission towers"],
    color: "from-yellow-500/15 to-transparent",
    border: "border-yellow-500/20",
    accent: "text-yellow-400",
  },
  {
    icon: "🚢",
    name: "Marine & Offshore",
    projects: "350+",
    desc: "Marine-grade fabrications for ship hulls, offshore rigs, and port infrastructure.",
    items: ["Ship hull sections", "Offshore platforms", "Port crane structures", "Subsea equipment"],
    color: "from-cyan-600/15 to-transparent",
    border: "border-cyan-500/20",
    accent: "text-cyan-400",
  },
  {
    icon: "✈️",
    name: "Aerospace & Defense",
    projects: "200+",
    desc: "Mission-critical precision parts for aerospace structures and defense systems.",
    items: ["Airframe components", "Defense structures", "Ground support equipment", "Launcher structures"],
    color: "from-indigo-600/15 to-transparent",
    border: "border-indigo-500/20",
    accent: "text-indigo-400",
  },
  {
    icon: "🏭",
    name: "Heavy Manufacturing",
    projects: "950+",
    desc: "Production-scale components for machinery, automotive, and consumer goods manufacturers.",
    items: ["Machine bases", "Press tooling", "Automotive stampings", "Assembly fixtures"],
    color: "from-[#e8720a]/15 to-transparent",
    border: "border-[#e8720a]/20",
    accent: "text-[#e8720a]",
  },
  {
    icon: "⛏️",
    name: "Mining & Resources",
    projects: "400+",
    desc: "Hardwearing solutions for the world's toughest mining environments.",
    items: ["Crusher wear plates", "Conveyor structures", "Screening equipment", "Mill liners"],
    color: "from-emerald-600/15 to-transparent",
    border: "border-emerald-500/20",
    accent: "text-emerald-400",
  },
  {
    icon: "🛤️",
    name: "Rail & Infrastructure",
    projects: "300+",
    desc: "Safety-critical components for rail networks, highways, and public infrastructure.",
    items: ["Rail bridge beams", "Station canopies", "Signaling structures", "Barrier systems"],
    color: "from-orange-600/15 to-transparent",
    border: "border-orange-500/20",
    accent: "text-orange-400",
  },
  {
    icon: "🚗",
    name: "Automotive",
    projects: "500+",
    desc: "Precision-stamped and machined parts for OEM and Tier-1 automotive supply chains.",
    items: ["Chassis components", "Suspension parts", "Structural brackets", "EV battery frames"],
    color: "from-rose-600/15 to-transparent",
    border: "border-rose-500/20",
    accent: "text-rose-400",
  },
];

export default function IndustriesPage() {
  return (
<<<<<<< HEAD
    <div className="pt-24">
      {/* Hero */}
      <section className="relative py-24 bg-[#0a0a0b] overflow-hidden">
        <div className="absolute inset-0 grid-pattern opacity-40" />
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#e8720a]/7 rounded-full blur-[120px]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
=======
    <main className="min-h-screen bg-[#0a0a0b] pt-[140px]">
      <div className="h-20" /> {/* Navbar Spacer */}
      {/* Hero */}
      <section className="relative py-28 overflow-hidden border-b border-white/5">
        <div className="absolute inset-0 grid-pattern opacity-40" />
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#e8720a]/7 rounded-full blur-[120px]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pt-12 lg:pt-16">
>>>>>>> 55b88f9cefbd3ed98e149e20217300e6b30bd0a3
          <div className="max-w-3xl">
            <div className="section-tag mb-6">Industries We Serve</div>
            <h1 className="font-display text-5xl lg:text-7xl font-bold text-white mb-8 leading-tight">
              Trusted Across{" "}
              <span className="gradient-text">Every Sector</span>
            </h1>
            <p className="text-[#8892a4] text-xl leading-relaxed">
              From megastructures to micro-precision components — Metalplanz has the expertise and capacity to serve the world's most demanding industries.
            </p>
          </div>
          {/* Quick stats */}
          <div className="flex flex-wrap gap-6 mt-12">
            {[
              { value: "8+", label: "Industries" },
              { value: "5,000+", label: "Projects Delivered" },
              { value: "40+", label: "Countries" },
              { value: "25 Yrs", label: "Experience" },
            ].map((s) => (
              <div key={s.label} className="glass px-6 py-4 rounded-xl border border-white/10">
                <p className="font-display text-2xl font-bold text-[#e8720a]">{s.value}</p>
                <p className="text-xs text-[#8892a4] mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries Grid */}
      <section className="py-20 bg-[#111114]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-6">
            {industries.map((ind) => (
              <div
                key={ind.name}
<<<<<<< HEAD
                className={`rounded-2xl bg-gradient-to-br ${ind.color} border ${ind.border} p-8 card-hover group`}
=======
                id={ind.name.split(" ")[0].toLowerCase()}
                className={`rounded-2xl bg-gradient-to-br ${ind.color} border ${ind.border} p-8 card-hover group scroll-mt-24`}
>>>>>>> 55b88f9cefbd3ed98e149e20217300e6b30bd0a3
              >
                <div className="flex items-start justify-between mb-6">
                  <span className="text-5xl group-hover:scale-110 transition-transform block">{ind.icon}</span>
                  <div className="flex items-center gap-2 glass px-3 py-1.5 rounded-lg border border-white/10">
                    <TrendingUp size={12} className={ind.accent} />
                    <span className={`font-mono text-xs font-bold ${ind.accent}`}>{ind.projects} projects</span>
                  </div>
                </div>
                <h3 className="font-display font-bold text-2xl text-white mb-3">{ind.name}</h3>
                <p className="text-[#8892a4] text-sm leading-relaxed mb-6">{ind.desc}</p>
                <div className="grid grid-cols-2 gap-2">
                  {ind.items.map((item) => (
                    <div key={item} className="flex items-center gap-2 text-xs text-[#8892a4]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#e8720a]/60 flex-shrink-0" />
                      {item}
                    </div>
                  ))}
                </div>
                <div className="mt-6 pt-5 border-t border-white/5">
                  <Link href="/contact" className={`flex items-center gap-2 text-sm font-semibold ${ind.accent} hover:gap-3 transition-all`}>
                    Learn More <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#0a0a0b] border-t border-white/5">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="font-display text-4xl font-bold text-white mb-6">
            Your Industry. <span className="text-[#e8720a]">Our Expertise.</span>
          </h2>
          <p className="text-[#8892a4] mb-8">
            Don't see your sector listed? We work with clients across all industries. Contact our engineering team to discuss your specific requirements.
          </p>
          <Link href="/contact" className="btn-primary">
            Talk to an Engineer <ArrowRight size={18} />
          </Link>
        </div>
      </section>
<<<<<<< HEAD
    </div>
=======
    </main>
>>>>>>> 55b88f9cefbd3ed98e149e20217300e6b30bd0a3
  );
}
