"use client";
import { motion } from "framer-motion";
import Timeline from "@/components/Timeline";
import WorkflowCard from "@/components/WorkflowCard";
import { SectionHeader } from "@/components/ui/MobileSystem";

const steps = [
  {
    iconSrc: "/workflow/engineering-design.svg",
    title: "Engineering Design",
    description:
      "Collaborative design process using advanced CAD/CAM software to optimize component performance and manufacturability.",
    duration: "Week 1-2",
    mobileBg: "bg-blue-50",
    desktopBg: "bg-blue-50",
  },
  {
    iconSrc: "/workflow/precision-tooling.svg",
    title: "Precision Tooling",
    description:
      "In-house manufacturing of high-accuracy molds and dies using high-grade materials for long-lasting performance.",
    duration: "Week 3-5",
    mobileBg: "bg-emerald-50",
    desktopBg: "bg-emerald-50",
  },
  {
    iconSrc: "/workflow/advanced-casting.svg",
    title: "Advanced Casting",
    description:
      "Utilizing state-of-the-art investment and sand casting technology to produce complex geometries with superior surface finish.",
    duration: "Week 6-8",
    mobileBg: "bg-amber-50",
    desktopBg: "bg-amber-50",
  },
  {
    iconSrc: "/workflow/high-speed-machining.svg",
    title: "High-Speed Machining",
    description:
      "CNC machining to achieve tight tolerances and ensure all dimensional specifications are met with extreme precision.",
    duration: "Week 8-10",
    mobileBg: "bg-purple-50",
    desktopBg: "bg-purple-50",
  },
  {
    iconSrc: "/workflow/quality-assurance.svg",
    title: "Quality Assurance",
    description:
      "Compromise-free testing and inspection including NDT, chemical analysis, and dimensional verification.",
    duration: "Continuous",
    mobileBg: "bg-rose-50",
    desktopBg: "bg-rose-50",
  },
  {
    iconSrc: "/workflow/global-delivery.svg",
    title: "Global Delivery",
    description:
      "Secure packaging and efficient logistics management to ensure on-time delivery to your facility, anywhere in the world.",
    duration: "Week 12+",
    mobileBg: "bg-slate-50",
    desktopBg: "bg-slate-50",
  },
];

export default function ProcessTimeline() {
  return (
    <section id="process" className="bg-white overflow-hidden scroll-mt-24">
      <div
        className="lg:hidden"
        style={{ paddingTop: "56px", paddingBottom: "56px" }}
      >
        <div
          style={{
            maxWidth: "640px",
            margin: "0 auto",
            paddingLeft: "20px",
            paddingRight: "20px",
          }}
        >
          <SectionHeader
            eyebrow="Our Workflow"
            hideEyebrowMobile
            title="The Precision Engineering Journey"
            lead="From initial concept to final delivery, we follow a rigorous 6-step engineering process to ensure uncompromising quality."
          />
        </div>

        {/* Mobile Vertical Scroll-Progress Timeline (<1024px) */}
        <Timeline phases={steps} />
      </div>

      <div
        className="hidden lg:block"
        style={{ paddingTop: "100px", paddingBottom: "100px" }}
      >
        <div
          style={{
            maxWidth: "1280px",
            margin: "0 auto",
            padding: "0 24px",
            textAlign: "center",
            marginBottom: "64px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            style={{
              width: "100%",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <span className="section-tag mb-4">Our Workflow</span>
            <h2 className="section-heading text-slate-900 mb-6" style={{ width: "100%" }}>
              The Precision Engineering Journey
            </h2>
            <p className="body-text mx-auto mb-10" style={{ maxWidth: "800px" }}>
              From initial concept to final delivery, we follow a rigorous 6-step engineering
              process to ensure uncompromising quality.
            </p>
          </motion.div>
        </div>

        {/* Desktop Alternating Timeline with Curved SVG Connectors */}
        <div
          style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 24px" }}
        >
        <div className="relative space-y-24">
          {steps.map((step, i) => {
            const isLeft = i % 2 === 0;
            return (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-20%" }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="relative w-full flex flex-col lg:flex-row items-start lg:items-center justify-between"
              >
                {/* Animated Center Dot */}
                <motion.div
                  initial={{ backgroundColor: "#0f172a", scale: 0.8 }}
                  whileInView={{ backgroundColor: "#e8720a", scale: 1 }}
                  viewport={{ once: true, margin: "-20%" }}
                  transition={{ duration: 0.4, delay: 0.4 }}
                  className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 w-5 h-5 rounded-full border-[4px] border-white shadow-[0_0_0_4px_rgba(232,114,10,0.15)] z-20 outline outline-1 outline-slate-100 transition-all duration-300 hover:scale-125"
                />

                {/* Curved SVG Connector from Previous Step */}
                {i > 0 && isLeft && (
                  <svg
                    className="absolute bottom-1/2 left-[50%] w-[250px] xl:w-[350px] h-[200px] z-0"
                    viewBox="0 0 350 200"
                    fill="none"
                    preserveAspectRatio="none"
                  >
                    <path
                      d="M 350,0 L 350,180 Q 350,200 330,200 L 0,200"
                      stroke="#e2e8f0"
                      strokeWidth="4"
                      vectorEffect="non-scaling-stroke"
                    />
                    <motion.path
                      d="M 350,0 L 350,180 Q 350,200 330,200 L 0,200"
                      stroke="#e8720a"
                      strokeWidth="4"
                      vectorEffect="non-scaling-stroke"
                      initial={{ pathLength: 0 }}
                      whileInView={{ pathLength: 1 }}
                      viewport={{ once: true, margin: "-20%" }}
                      transition={{ duration: 0.8, ease: "easeInOut" }}
                      style={{ filter: "drop-shadow(0 0 8px rgba(232,114,10,0.8))" }}
                    />
                  </svg>
                )}

                {i > 0 && !isLeft && (
                  <svg
                    className="absolute bottom-1/2 right-[50%] w-[250px] xl:w-[350px] h-[200px] z-0"
                    viewBox="0 0 350 200"
                    fill="none"
                    preserveAspectRatio="none"
                  >
                    <path
                      d="M 0,0 L 0,180 Q 0,200 20,200 L 350,200"
                      stroke="#e2e8f0"
                      strokeWidth="4"
                      vectorEffect="non-scaling-stroke"
                    />
                    <motion.path
                      d="M 0,0 L 0,180 Q 0,200 20,200 L 350,200"
                      stroke="#e8720a"
                      strokeWidth="4"
                      vectorEffect="non-scaling-stroke"
                      initial={{ pathLength: 0 }}
                      whileInView={{ pathLength: 1 }}
                      viewport={{ once: true, margin: "-20%" }}
                      transition={{ duration: 0.8, ease: "easeInOut" }}
                      style={{ filter: "drop-shadow(0 0 8px rgba(232,114,10,0.8))" }}
                    />
                  </svg>
                )}

                {!isLeft && (
                  <div className="w-full lg:w-[calc(50%-48px)] xl:w-[calc(50%-60px)]" />
                )}

                <div
                  className={`w-full lg:w-[calc(50%-48px)] xl:w-[calc(50%-60px)] flex relative z-10 ${
                    isLeft ? "lg:justify-end" : "lg:justify-start"
                  }`}
                >
                  <WorkflowCard
                    index={i}
                    title={step.title}
                    description={step.description}
                    duration={step.duration}
                    iconSrc={step.iconSrc}
                    bgClassName={step.desktopBg}
                    className="w-full max-w-[480px]"
                  />
                </div>

                {isLeft && (
                  <div className="w-full lg:w-[calc(50%-48px)] xl:w-[calc(50%-60px)]" />
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
      </div>
    </section>
  );
}
