import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Eye, Building2 } from "lucide-react";

const FONT_IMPORT_URL =
  "https://fonts.googleapis.com/css2?family=Oswald:wght@400;500;600;700&family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap";

const projectImages = [
  "/Veeraum_Project_img_1.jpeg",
  "/Veeraum_Project_img_2.jpeg",
  "/Veeraum_Project_img_3.jpeg",
  "/Veeraum_Project_img_4.jpeg",
  "/Veeraum_Project_img_5.jpeg",
  "/Veeraum_Project_img_6.jpeg",
  "/Veeraum_Project_img_7.jpeg",
  "/Veeraum_Project_img_8.jpeg",
  "/Veeraum_Project_img_9.jpeg",
  "/Veeraum_Project_img_10.jpeg",
  "/Veeraum_Project_img_11.jpeg",
  "/Veeraum_Project_img_12.jpeg",
  "/Veeraum_Project_img_13.jpeg",
  "/Veeraum_Project_img_14.jpeg",
  "/Veeraum_Project_img_15.jpeg",
  "/Veeraum_Project_img_16.jpeg",
  "/Veeraum_Project_img_18.jpeg",
  "/Veeraum_Project_img_19.jpeg",
  "/Veeraum_Project_img_20.jpeg",
  "/Veeraum_Project_img_21.jpeg",
  "/Veeraum_Project_img_22.jpeg",
  "/Veeraum_Project_img_23.jpeg",
  "/Veeraum_Project_img_24.jpeg",
  "/Veeraum_Project_img_26.jpeg",
];

const EASE_PREMIUM = [0.22, 1, 0.36, 1];

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: EASE_PREMIUM },
  },
};

export default function Project() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [activeMedia, setActiveMedia] = useState(null); // Lightbox state

  useEffect(() => {
    const existingLink = document.querySelector(
      `link[href="${FONT_IMPORT_URL}"]`,
    );
    if (!existingLink) {
      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = FONT_IMPORT_URL;
      document.head.appendChild(link);
    }
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setActiveMedia(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const categories = [
    { id: "all", label: "All Projects" },
    { id: "industrial-doors", label: "Industrial Doors" },
    { id: "facade", label: "Façade Engineering" },
    { id: "automation", label: "Gate Automation" },
    { id: "smart-roof", label: "Smart Roof" },
  ];

  return (
    <div className="min-h-screen bg-white text-[#12161C] font-sans selection:bg-[#D4AF37] selection:text-white">
      <style>{`
        @import url('${FONT_IMPORT_URL}');
        .font-display { font-family: 'Oswald', sans-serif; letter-spacing: 0.01em; }
        .font-mono { font-family: 'JetBrains Mono', monospace; }
        .bg-brand { background-color: #D4AF37; }
        .text-brand { color: #D4AF37; }
        .border-brand { border-color: #D4AF37; }
      `}</style>
      <section className="relative bg-[#12161C] text-white overflow-hidden border-b border-[#282E38]">
        {/* Architectural Grid Backdrop */}
        <div
          className="absolute inset-0 opacity-[0.05] pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(#FFFFFF 1px, transparent 1px), linear-gradient(90deg, #FFFFFF 1px, transparent 1px)",
            backgroundSize: "64px 64px",
          }}
        />
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#D4AF37]/10 rounded-full blur-[180px] pointer-events-none" />
        <div className="absolute inset-0 z-0 overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=2000"
            alt="Veeraum Completed Engineering Projects"
            className="w-full h-full object-cover object-center filter contrast-[1.1] brightness-[0.25]"
          />
          <div className="absolute inset-0 bg-linear-to-t from-[#12161C] via-[#12161C]/80 to-transparent" />
        </div>

        <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-20 pb-14 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeInUp}
              className="lg:col-span-8"
            >
              <div className="flex items-center gap-3 mb-6">
                <span className="h-px w-10 mt-10 bg-brand" />
                <span className="text-xs mt-10 font-mono uppercase tracking-[0.3em] text-brand font-semibold">
                  Industrial Architecture & Automation
                </span>
              </div>
              <h1 className="font-display font-semibold text-4xl sm:text-5xl lg:text-[3.75rem] leading-[1.05] tracking-tight text-white mb-6 uppercase">
                Turnkey Engineering <br />
                <span className="text-brand">&amp; Site Deployments</span>
              </h1>
              <p className="text-slate-300 text-base lg:text-lg leading-relaxed max-w-xl font-light">
                A showcase of engineered entrance systems, automated access
                solutions, high-speed doors, and custom architectural facades
                delivered across India.
              </p>
            </motion.div>

            {/* Counter Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:col-span-4 bg-white/5 border border-white/10 p-8 backdrop-blur-md"
            >
              <div className="flex items-center gap-3 mb-3">
                <Building2 size={20} className="text-brand" />
                <span className="font-mono text-xs uppercase tracking-wider text-slate-300">
                  Infrastructure Record
                </span>
              </div>
              <div className="font-display text-5xl font-bold text-white mb-2">
                250+
              </div>
              <p className="text-slate-400 text-xs leading-relaxed font-mono">
                Precision installations built for durability, security, and
                seamless facility integration.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-10 max-w-7xl mx-auto px-6 lg:px-10">
        {/* Category Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-8 pb-8 border-b border-[#E5E7EB]">
          <div>
            <span className="text-xs font-mono uppercase tracking-[0.25em] text-brand block mb-2 font-semibold">
              Project Archive
            </span>
            <h2 className="font-display font-semibold text-3xl sm:text-4xl text-[#12161C] tracking-tight uppercase">
              Selected Works
            </h2>
          </div>

          {/* Category Filter Bar */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-5 py-3 text-xs font-mono uppercase tracking-wider transition-all duration-300 border cursor-pointer ${
                  activeCategory === cat.id
                    ? "bg-[#12161C] text-white border-[#12161C] shadow-md"
                    : "bg-white text-[#3D4A5C] border-[#D8DBDE] hover:border-[#12161C] hover:text-[#12161C]"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence>
            {projectImages.map((imageSrc, index) => (
              <motion.div
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.4, ease: EASE_PREMIUM }}
                key={index}
                onClick={() => setActiveMedia(imageSrc)}
                className="relative group p-0.5 overflow-hidden rounded-sm cursor-pointer aspect-4/3 bg-[#12161C]"
              >
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 overflow-hidden rounded-sm pointer-events-none z-10">
                  <div className="absolute -inset-[150%] animate-border-rotate flex items-center justify-center">
                    <div className="w-full h-full bg-[conic-gradient(from_0deg,transparent_0_300deg,#D4AF37_340deg,#FFF3B0_360deg)]" />
                  </div>
                </div>
                <div className="absolute inset-0 border border-[#E2E8F0] group-hover:opacity-0 transition-opacity duration-300 pointer-events-none rounded-sm z-10" />
                <div className="relative w-full h-full overflow-hidden bg-[#12161C] z-20">
                  <img
                    src={imageSrc}
                    alt={`Project ${index + 1}`}
                    className="w-full h-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/50 backdrop-blur-[1px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="px-6 py-3 rounded-md bg-brand text-[#12161C] font-mono text-xs uppercase tracking-wider font-semibold flex items-center gap-2 transform transition-transform duration-300 scale-90 group-hover:scale-100 shadow-2xl">
                      <Eye size={16} />
                      <span>View</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>
      <AnimatePresence>
        {activeMedia && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#090B0F]/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 lg:p-10 cursor-pointer"
            onClick={() => setActiveMedia(null)}
          >
            {/* Close Button */}
            <button
              onClick={() => setActiveMedia(null)}
              className="absolute top-6 right-6 z-50 w-12 h-12 bg-white/10 hover:bg-brand text-white hover:text-[#12161C] flex items-center justify-center transition-colors cursor-pointer rounded-full backdrop-blur-md border border-white/20"
              aria-label="Close modal"
            >
              <X size={22} />
            </button>

            <motion.div
              initial={{ scale: 0.95, y: 10 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 10 }}
              transition={{ duration: 0.3, ease: EASE_PREMIUM }}
              className="relative max-w-6xl max-h-[85vh] w-full flex items-center justify-center overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={activeMedia}
                alt="Full View Project"
                className="max-w-full max-h-[85vh] object-contain rounded-sm shadow-2xl"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
