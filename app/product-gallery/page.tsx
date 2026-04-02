"use client";
import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

const rawItems = [
  { "id": "automobile-01-CFz4ijL3.jpg", "image": "/product-gallery/automobile-01-CFz4ijL3.jpg" },
  { "id": "automobile-04-f7K98HVL.jpg", "image": "/product-gallery/automobile-04-f7K98HVL.jpg" },
  { "id": "automobile-06-DAyQC7Ki.jpg", "image": "/product-gallery/automobile-06-DAyQC7Ki.jpg" },
  { "id": "automobile-08-DlaTbnn-.jpg", "image": "/product-gallery/automobile-08-DlaTbnn-.jpg" },
  { "id": "automobile-11-NYxBzKAs.jpg", "image": "/product-gallery/automobile-11-NYxBzKAs.jpg" },
  { "id": "automobile-12-DDnCyXvQ.jpg", "image": "/product-gallery/automobile-12-DDnCyXvQ.jpg" },
  { "id": "automobile-14-DJvPkaiE.jpg", "image": "/product-gallery/automobile-14-DJvPkaiE.jpg" },
  { "id": "automobile-15-CIzlrfse.jpg", "image": "/product-gallery/automobile-15-CIzlrfse.jpg" },
  { "id": "electric-motor-01-Bo5BKuar.jpg", "image": "/product-gallery/electric-motor-01-Bo5BKuar.jpg" },
  { "id": "electric-motor-02-DAMG04fr.jpg", "image": "/product-gallery/electric-motor-02-DAMG04fr.jpg" },
  { "id": "electric-motor-03-bIx2L9tB.jpg", "image": "/product-gallery/electric-motor-03-bIx2L9tB.jpg" },
  { "id": "electric-motor-05-DFrctmTq.jpg", "image": "/product-gallery/electric-motor-05-DFrctmTq.jpg" },
  { "id": "electric-motor-06-BwYYvRTL.jpg", "image": "/product-gallery/electric-motor-06-BwYYvRTL.jpg" },
  { "id": "electric-motor-08-asyl3eB2.jpg", "image": "/product-gallery/electric-motor-08-asyl3eB2.jpg" },
  { "id": "electric-motor-09-Df2y3IYr.jpg", "image": "/product-gallery/electric-motor-09-Df2y3IYr.jpg" },
  { "id": "electric-motor-10-BJx1HjDH.jpg", "image": "/product-gallery/electric-motor-10-BJx1HjDH.jpg" },
  { "id": "gear-box-01-BtUHKlKx.jpg", "image": "/product-gallery/gear-box-01-BtUHKlKx.jpg" },
  { "id": "gear-box-03-DItJdoAF.jpg", "image": "/product-gallery/gear-box-03-DItJdoAF.jpg" },
  { "id": "gear-box-05-SMe02w1e.jpg", "image": "/product-gallery/gear-box-05-SMe02w1e.jpg" },
  { "id": "gear-box-06-B2Ebi5nT.jpg", "image": "/product-gallery/gear-box-06-B2Ebi5nT.jpg" },
  { "id": "gear-box-07-BlCSCpE_.jpg", "image": "/product-gallery/gear-box-07-BlCSCpE_.jpg" },
  { "id": "gear-box-08-CwN0VAsy.jpg", "image": "/product-gallery/gear-box-08-CwN0VAsy.jpg" },
  { "id": "engineering-component-01-DFJtKEcz.jpg", "image": "/product-gallery/engineering-component-01-DFJtKEcz.jpg" },
  { "id": "engineering-component-02-glzXPf9L.jpg", "image": "/product-gallery/engineering-component-02-glzXPf9L.jpg" },
  { "id": "engineering-component-03-1oupB7F4.jpg", "image": "/product-gallery/engineering-component-03-1oupB7F4.jpg" },
  { "id": "engineering-component-04-CLnrYNXw.jpg", "image": "/product-gallery/engineering-component-04-CLnrYNXw.jpg" },
  { "id": "engineering-component-05-B3DO2leo.jpg", "image": "/product-gallery/engineering-component-05-B3DO2leo.jpg" },
  { "id": "engineering-component-06-1U0uJa1P.jpg", "image": "/product-gallery/engineering-component-06-1U0uJa1P.jpg" },
  { "id": "engineering-component-08-BOYFKkh5.jpg", "image": "/product-gallery/engineering-component-08-BOYFKkh5.jpg" },
  { "id": "engineering-component-10-DwuiWXNL.jpg", "image": "/product-gallery/engineering-component-10-DwuiWXNL.jpg" },
  { "id": "pump-component-01-4-GZxc_s.jpg", "image": "/product-gallery/pump-component-01-4-GZxc_s.jpg" },
  { "id": "pump-component-02-CGdvFyz7.jpg", "image": "/product-gallery/pump-component-02-CGdvFyz7.jpg" },
  { "id": "pump-component-03-7ubZGCwX.jpg", "image": "/product-gallery/pump-component-03-7ubZGCwX.jpg" },
  { "id": "pump-component-05-D4xzQagd.jpg", "image": "/product-gallery/pump-component-05-D4xzQagd.jpg" },
  { "id": "pump-component-06-DwMIJAwz.jpg", "image": "/product-gallery/pump-component-06-DwMIJAwz.jpg" },
  { "id": "pump-component-07-DoNKdzZn.jpg", "image": "/product-gallery/pump-component-07-DoNKdzZn.jpg" },
  { "id": "pump-component-08-B2sfVU7n.jpg", "image": "/product-gallery/pump-component-08-B2sfVU7n.jpg" },
  { "id": "pump-component-09-B3mOXooo.jpg", "image": "/product-gallery/pump-component-09-B3mOXooo.jpg" },
];

const referenceCategories = ["Forgings", "Investment Castings", "Sand Castings", "Machining Parts"];

const galleryItems = rawItems.map((item, i) => ({
  ...item,
  category: referenceCategories[i % referenceCategories.length],
}));

const categories = ["All Works", "Forgings", "Investment Castings", "Sand Castings", "Machining Parts"];

export default function ProductGalleryPage() {
  const [activeCategory, setActiveCategory] = useState("All Works");

  const filteredItems = galleryItems.filter(
    (item) => activeCategory === "All Works" || item.category === activeCategory
  );

  return (
    <main style={{ minHeight: "100vh", backgroundColor: "#ffffff", paddingTop: "80px" }}>

      {/* ── Header ── */}
      <section style={{
        position: "relative",
        padding: "clamp(36px, 7vw, 80px) clamp(20px, 5vw, 64px) clamp(40px, 6vw, 80px)",
        backgroundColor: "#ffffff",
        overflow: "hidden",
        borderBottom: "1px solid #f1f5f9",
      }}>
        <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(#e8720a08 1.5px, transparent 1.5px)", backgroundSize: "32px 32px", opacity: 0.7 }} />
        <div style={{ position: "absolute", top: "-10%", right: "-5%", width: "clamp(260px, 50vw, 600px)", height: "clamp(260px, 50vw, 600px)", backgroundColor: "rgba(232, 114, 10, 0.03)", borderRadius: "50%", filter: "blur(120px)" }} />

        <div style={{ maxWidth: "1280px", margin: "0 auto", position: "relative", zIndex: 10 }}>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              padding: "7px 18px",
              backgroundColor: "rgba(232, 114, 10, 0.08)",
              border: "1.5px solid rgba(232, 114, 10, 0.35)",
              borderRadius: "100px",
              fontSize: "10px",
              fontWeight: 700,
              color: "#e8720a",
              textTransform: "uppercase",
              letterSpacing: "0.15em",
              fontFamily: "JetBrains Mono, monospace",
              marginBottom: "20px",
            }}>Product Gallery</div>

            <h1 style={{
              fontSize: "clamp(30px, 7vw, 72px)",
              lineHeight: 1.08,
              fontWeight: 800,
              color: "#0f172a",
              marginBottom: "16px",
              letterSpacing: "-0.03em",
            }}>
              Precision <span style={{ color: "#e8720a" }}>Components</span>
            </h1>
            <p style={{
              fontSize: "clamp(14px, 3vw, 20px)",
              lineHeight: 1.6,
              color: "#64748b",
              maxWidth: "540px",
            }}>
              Explore our extensive gallery of precision-engineered parts.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── Gallery ── */}
      <section style={{
        padding: "clamp(40px, 8vw, 100px) clamp(16px, 4vw, 48px)",
        backgroundColor: "#f8fafc",
      }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>

          {/* ── Category Filters: horizontally scrollable on mobile ── */}
          <div style={{
            overflowX: "auto",
            WebkitOverflowScrolling: "touch",
            marginBottom: "clamp(28px, 5vw, 64px)",
            paddingBottom: "4px",
            scrollbarWidth: "none",
            msOverflowStyle: "none",
          }}>
            <div style={{ display: "flex", gap: "10px", width: "max-content", padding: "0 2px" }}>
              {categories.map((cat) => {
                const isActive = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    style={{
                      padding: "clamp(8px,2vw,12px) clamp(14px,3vw,28px)",
                      fontSize: "clamp(9px, 2vw, 11px)",
                      fontWeight: 700,
                      textTransform: "uppercase",
                      letterSpacing: "0.1em",
                      borderRadius: "100px",
                      whiteSpace: "nowrap",
                      transition: "all 0.25s ease",
                      border: isActive ? "1.5px solid #e8720a" : "1.5px solid #e2e8f0",
                      cursor: "pointer",
                      backgroundColor: isActive ? "#ffffff" : "#f1f5f9",
                      color: isActive ? "#e8720a" : "#64748b",
                      fontFamily: "JetBrains Mono, monospace",
                      boxShadow: isActive ? "0 2px 12px rgba(232,114,10,0.12)" : "none",
                    }}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          {/* ── Image Grid: 2 cols on mobile, 3 on sm, 4 on xl ── */}
          <motion.div
            layout
            className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4"
            style={{ gap: "clamp(10px, 2.5vw, 24px)" }}
          >
            <AnimatePresence>
              {filteredItems.map((item, i) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.88 }}
                  transition={{ duration: 0.3, delay: i < 16 ? i * 0.025 : 0 }}
                  style={{
                    backgroundColor: "#ffffff",
                    borderRadius: "clamp(12px, 3vw, 20px)",
                    padding: "clamp(10px, 2.5vw, 20px)",
                    border: "1px solid #e2e8f0",
                    boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    overflow: "hidden",
                  }}
                  whileHover={{
                    y: -4,
                    boxShadow: "0 16px 40px rgba(0,0,0,0.1)",
                    borderColor: "rgba(232,114,10,0.35)",
                  }}
                >
                  {/* Square image area */}
                  <div style={{
                    position: "relative",
                    width: "100%",
                    aspectRatio: "1",
                    borderRadius: "clamp(8px, 2vw, 12px)",
                    overflow: "hidden",
                    backgroundColor: "#f8fafc",
                    cursor: "zoom-in",
                  }}>
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      transition={{ type: "spring", stiffness: 280, damping: 22 }}
                      style={{ position: "relative", width: "100%", height: "100%" }}
                    >
                      <Image
                        src={item.image}
                        alt={item.category}
                        fill
                        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                        style={{ objectFit: "contain", padding: "clamp(8px, 2vw, 14px)" }}
                      />
                    </motion.div>
                  </div>

                  {/* Category label */}
                  <p style={{
                    marginTop: "clamp(6px, 1.5vw, 10px)",
                    fontSize: "clamp(7px, 1.8vw, 10px)",
                    fontWeight: 700,
                    textTransform: "uppercase",
                    letterSpacing: "0.07em",
                    color: "#94a3b8",
                    fontFamily: "JetBrains Mono, monospace",
                    textAlign: "center",
                    lineHeight: 1.3,
                  }}>
                    {item.category}
                  </p>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {/* Item count */}
          <p style={{
            textAlign: "center",
            marginTop: "clamp(24px, 4vw, 48px)",
            fontSize: "12px",
            color: "#94a3b8",
            fontFamily: "JetBrains Mono, monospace",
            letterSpacing: "0.05em",
          }}>
            {filteredItems.length} item{filteredItems.length !== 1 ? "s" : ""} — {activeCategory}
          </p>
        </div>
      </section>
    </main>
  );
}
