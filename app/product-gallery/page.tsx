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
  { "id": "pump-component-09-B3mOXooo.jpg", "image": "/product-gallery/pump-component-09-B3mOXooo.jpg" }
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
    <main style={{ minHeight: '100vh', backgroundColor: '#ffffff', paddingTop: '80px' }}>
      {/* Header Section */}
      <section style={{ 
        position: 'relative', 
        padding: '60px 24px 80px', 
        backgroundColor: '#ffffff', 
        overflow: 'hidden',
        borderBottom: '1px solid #f1f5f9'
      }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(#e8720a08 1.5px, transparent 1.5px)', backgroundSize: '32px 32px', opacity: 0.7 }} />
        <div style={{ position: 'absolute', top: '-10%', right: '-5%', width: '600px', height: '600px', backgroundColor: 'rgba(232, 114, 10, 0.03)', borderRadius: '50%', filter: 'blur(120px)' }} />

        <div style={{ maxWidth: '1280px', margin: '0 auto', position: 'relative', zIndex: 10 }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            style={{ maxWidth: '800px' }}
          >
            <div style={{ 
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '8px 20px',
              backgroundColor: 'rgba(232, 114, 10, 0.08)',
              border: '1.5px solid rgba(232, 114, 10, 0.35)',
              borderRadius: '100px',
              fontSize: '11px',
              fontWeight: 700,
              color: '#e8720a',
              textTransform: 'uppercase',
              letterSpacing: '0.15em',
              fontFamily: 'JetBrains Mono, monospace',
              marginBottom: '32px',
              paddingRight: 'calc(20px - 0.15em)'
            }}>Product Gallery</div>
            <h1 style={{ 
              fontSize: 'clamp(42px, 7vw, 72px)', 
              lineHeight: 1.05, 
              fontWeight: 800, 
              color: '#0f172a', 
              marginBottom: '32px',
              letterSpacing: '-0.03em'
            }}>
              Precision <span style={{ color: '#e8720a' }}>Components</span>
            </h1>
            <p style={{ 
              fontSize: '20px', 
              lineHeight: 1.6, 
              color: '#64748b', 
              maxWidth: '640px' 
            }}>
              Explore our extensive gallery of precision-engineered parts.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Gallery Section */}
      <section style={{ 
        padding: '100px 24px',
        backgroundColor: '#f8fafc'
      }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          
          {/* Category Filters */}
          <div style={{ 
            display: 'flex', 
            flexWrap: 'wrap', 
            justifyContent: 'center', 
            gap: '12px', 
            marginBottom: '64px' 
          }}>
            {categories.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  style={{
                    padding: '12px 28px',
                    fontSize: '11px',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.1em',
                    borderRadius: '100px',
                    transition: 'all 0.3s ease',
                    border: isActive ? '1.5px solid #e8720a' : '1.5px solid #e2e8f0',
                    cursor: 'pointer',
                    backgroundColor: isActive ? '#ffffff' : '#f1f5f9',
                    color: isActive ? '#e8720a' : '#64748b',
                    fontFamily: 'JetBrains Mono, monospace'
                  }}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Image Grid */}
          <motion.div layout style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', 
            gap: '32px' 
          }}>
            <AnimatePresence>
              {filteredItems.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  style={{
                    position: 'relative',
                    backgroundColor: '#ffffff',
                    borderRadius: '24px',
                    padding: '24px',
                    border: '1px solid #e2e8f0',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                  }}
                >
                  {/* Product Image Container With Zoom on Hover */}
                  <motion.div 
                    whileHover={{ scale: 1.15 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                    style={{ 
                      position: 'relative', 
                      width: '100%', 
                      aspectRatio: '1', 
                      borderRadius: '16px', 
                      overflow: 'hidden',
                      backgroundColor: '#f8fafc',
                      cursor: 'zoom-in',
                      marginBottom: '16px'
                    }}
                  >
                    <Image
                      src={item.image}
                      alt={item.category}
                      fill
                      style={{ objectFit: 'contain', padding: '16px' }}
                    />
                  </motion.div>

                  <div style={{ width: '100%', textAlign: 'center' }}>
                    <div style={{ 
                      fontFamily: 'JetBrains Mono, monospace', 
                      fontSize: '12px', 
                      color: '#64748b', 
                      textTransform: 'uppercase', 
                      letterSpacing: '0.15em',
                      fontWeight: 700
                    }}>
                      {item.category}
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
