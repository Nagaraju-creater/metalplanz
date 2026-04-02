"use client";
import { motion } from "framer-motion";
import { Compass, PencilRuler, Flame, Cog, ShieldCheck, Truck } from "lucide-react";

const steps = [
  {
    icon: Compass,
    title: "Engineering Design",
    description: "Collaborative design process using advanced CAD/CAM software to optimize component performance and manufacturability.",
    duration: "Week 1-2",
  },
  {
    icon: PencilRuler,
    title: "Precision Tooling",
    description: "In-house manufacturing of high-accuracy molds and dies using high-grade materials for long-lasting performance.",
    duration: "Week 3-5",
  },
  {
    icon: Flame,
    title: "Advanced Casting",
    description: "Utilizing state-of-the-art investment and sand casting technology to produce complex geometries with superior surface finish.",
    duration: "Week 6-8",
  },
  {
    icon: Cog,
    title: "High-Speed Machining",
    description: "CNC machining to achieve tight tolerances and ensure all dimensional specifications are met with extreme precision.",
    duration: "Week 8-10",
  },
  {
    icon: ShieldCheck,
    title: "Quality Assurance",
    description: "Compromise-free testing and inspection including NDT, chemical analysis, and dimensional verification.",
    duration: "Continuous",
  },
  {
    icon: Truck,
    title: "Global Delivery",
    description: "Secure packaging and efficient logistics management to ensure on-time delivery to your facility, anywhere in the world.",
    duration: "Week 12+",
  },
];

export default function ProcessTimeline() {
  return (
    <section id="process" className="bg-white overflow-hidden scroll-mt-24" style={{ paddingTop: '100px', paddingBottom: '100px' }}>
      
      {/* Explicitly Centered Header Container */}
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px', textAlign: 'center', marginBottom: '64px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}
        >
          <span className="section-tag mb-4">Our Workflow</span>
          <h2 className="section-heading text-slate-900 mb-6" style={{ width: '100%' }}>
            The Precision Engineering Journey
          </h2>
          <p className="body-text mx-auto mb-10" style={{ maxWidth: '800px' }}>
            From initial concept to final delivery, we follow a rigorous 6-step engineering process to ensure uncompromising quality.
          </p>
        </motion.div>
      </div>

      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px' }}>
        <div className="relative space-y-16 md:space-y-24">
          
          {steps.map((step, i) => {
            const isLeft = i % 2 === 0;
            // Array of subtle, elegant pastel background tints without transparency
            const bgColors = [
              "!bg-blue-50",
              "!bg-emerald-50",
              "!bg-amber-50",
              "!bg-purple-50",
              "!bg-rose-50",
              "!bg-slate-50"
            ];
            
            return (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-20%" }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="relative w-full flex flex-col lg:flex-row items-start lg:items-center justify-between"
              >
                {/* Node on the timeline */}
                <motion.div 
                  initial={{ backgroundColor: "#0f172a", scale: 0.8 }}
                  whileInView={{ backgroundColor: "#e8720a", scale: 1 }}
                  viewport={{ once: true, margin: "-20%" }}
                  transition={{ duration: 0.4, delay: 0.4 }}
                  className="absolute left-[36px] lg:left-1/2 top-[46px] lg:top-1/2 transform -translate-x-1/2 -translate-y-1/2 w-4 h-4 md:w-5 md:h-5 rounded-full border-[3px] md:border-[4px] border-white shadow-[0_0_0_4px_rgba(232,114,10,0.15)] z-20 outline outline-1 outline-slate-100 transition-all duration-300 hover:scale-125" 
                />

                {/* S-Connectors (Rendering for everything EXCEPT the very first node) */}
                {i > 0 && (
                  <>
                    {/* Desktop Left Card (Receives from previous Right Card) */}
                    {isLeft && (
                      <svg className="hidden lg:block absolute bottom-1/2 left-[50%] w-[250px] xl:w-[350px] h-[200px] z-0" viewBox="0 0 350 200" fill="none" preserveAspectRatio="none">
                        <path d="M 350,0 L 350,180 Q 350,200 330,200 L 0,200" stroke="#e2e8f0" strokeWidth="4" vectorEffect="non-scaling-stroke" />
                        <motion.path 
                          d="M 350,0 L 350,180 Q 350,200 330,200 L 0,200" 
                          stroke="#e8720a" 
                          strokeWidth="4" 
                          vectorEffect="non-scaling-stroke"
                          initial={{ pathLength: 0 }} 
                          whileInView={{ pathLength: 1 }} 
                          viewport={{ once: true, margin: "-20%" }} 
                          transition={{ duration: 0.8, ease: "easeInOut" }} 
                          style={{ filter: 'drop-shadow(0 0 8px rgba(232,114,10,0.8))' }} 
                        />
                      </svg>
                    )}

                    {/* Desktop Right Card (Receives from previous Left Card) */}
                    {!isLeft && (
                      <svg className="hidden lg:block absolute bottom-1/2 right-[50%] w-[250px] xl:w-[350px] h-[200px] z-0" viewBox="0 0 350 200" fill="none" preserveAspectRatio="none">
                        <path d="M 0,0 L 0,180 Q 0,200 20,200 L 350,200" stroke="#e2e8f0" strokeWidth="4" vectorEffect="non-scaling-stroke" />
                        <motion.path 
                          d="M 0,0 L 0,180 Q 0,200 20,200 L 350,200" 
                          stroke="#e8720a" 
                          strokeWidth="4" 
                          vectorEffect="non-scaling-stroke"
                          initial={{ pathLength: 0 }} 
                          whileInView={{ pathLength: 1 }} 
                          viewport={{ once: true, margin: "-20%" }} 
                          transition={{ duration: 0.8, ease: "easeInOut" }} 
                          style={{ filter: 'drop-shadow(0 0 8px rgba(232,114,10,0.8))' }} 
                        />
                      </svg>
                    )}

                    {/* Mobile All Cards (Receives from previous card above it on the right) */}
                    <svg className="block lg:hidden absolute bottom-[calc(100%-46px)] left-[36px] w-[80px] md:w-[120px] h-[150px] md:h-[200px] z-0" viewBox="0 0 120 200" fill="none" preserveAspectRatio="none">
                      <path d="M 120,0 L 120,180 Q 120,200 100,200 L 0,200" stroke="#e2e8f0" strokeWidth="3" vectorEffect="non-scaling-stroke" />
                      <motion.path 
                        d="M 120,0 L 120,180 Q 120,200 100,200 L 0,200" 
                        stroke="#e8720a" 
                        strokeWidth="3" 
                        vectorEffect="non-scaling-stroke"
                        initial={{ pathLength: 0 }} 
                        whileInView={{ pathLength: 1 }} 
                        viewport={{ once: true, margin: "-20%" }} 
                        transition={{ duration: 0.6, ease: "easeInOut" }} 
                        style={{ filter: 'drop-shadow(0 0 8px rgba(232,114,10,0.8))' }} 
                      />
                    </svg>
                  </>
                )}

                {/* Left empty spacer for right-aligned items */}
                {!isLeft && (
                  <div className="hidden lg:block w-full lg:w-[calc(50%-48px)] xl:w-[calc(50%-60px)]" />
                )}

                <div 
                  className={`w-full pl-[72px] lg:pl-0 lg:w-[calc(50%-48px)] xl:w-[calc(50%-60px)] flex relative z-10 ${
                    isLeft ? 'lg:justify-end' : 'lg:justify-start'
                  }`}
                >
                  <div className={`card-base card-hover w-full max-w-[480px] text-left group !pl-8 md:!pl-10 !pr-6 md:!pr-8 !py-8 flex flex-col ${bgColors[i]}`}>
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center text-accent shadow-sm transition-transform duration-300 group-hover:scale-110">
                        <step.icon size={24} />
                      </div>
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest bg-white px-3 py-1 rounded-full shadow-sm border border-slate-200">
                        Phase 0{i + 1}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-slate-900 leading-tight mb-4 group-hover:text-accent transition-colors duration-300">
                      {step.title}
                    </h3>
                    
                    <p className="text-slate-500 text-sm md:text-base leading-relaxed mb-10">
                      {step.description}
                    </p>

                    <div className="flex items-center gap-3 text-accent font-bold text-[10px] uppercase tracking-[0.2em] justify-start mt-auto">
                      <span className="bg-white px-4 py-2 rounded-full border border-slate-200 shadow-sm">Timeline: {step.duration}</span>
                    </div>
                  </div>
                </div>

                {/* Right empty spacer for left-aligned items */}
                {isLeft && (
                  <div className="hidden lg:block w-full lg:w-[calc(50%-48px)] xl:w-[calc(50%-60px)]" />
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
