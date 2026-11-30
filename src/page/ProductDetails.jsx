import React, { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

import {
  ChevronRight,
  Download,
  CheckCircle2,
  ArrowUpRight,
  ShieldCheck,
  Zap,
  Cpu,
  Layers,
  Settings,
  Lock,
  Warehouse,
  Factory,
  Plane,
  Snowflake,
  Building,
  Building2,
  X,
  Maximize2,
} from "lucide-react";

import productDetails from "../data/productDetails.json";

/*
  Design language: precision-engineering datasheet.
  Palette:
    graphite   #12161C  (near-black structural background)
    steel      #3D4A5C  (secondary surfaces / dividers)
    paper      #F7F6F3  (light section background — off-white, not stark white)
    hazard     #D9541E  (single accent — industrial safety orange, used sparingly)
    line       #D8DBDE  (hairline borders on paper sections)
  Type:
    Display  -> "Oswald"-style condensed industrial face (nameplate feel)
    Body     -> Inter (clean, high-legibility)
    Data     -> "JetBrains Mono" (spec sheet / datasheet numerals)
*/

const FONT_IMPORT_URL =
  "https://fonts.googleapis.com/css2?family=Oswald:wght@400;500;600;700&family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap";

const iconMap = {
  Zap,
  ShieldCheck,
  Cpu,
  Layers,
  Settings,
  Lock,
  Warehouse,
  Factory,
  Plane,
  Snowflake,
  Building,
  Building2,
};

export default function ProductDetail() {
  const { category, product } = useParams();
  const [activeImage, setActiveImage] = useState(null);

  const productData = productDetails.find((item) => item.slug === product);

  if (!productData) {
    return (
      <div className="min-h-[70vh] bg-[#F7F6F3] text-[#12161C] font-sans flex flex-col items-center justify-center px-6 py-24 border-b border-[#D8DBDE] selection:bg-brand selection:text-white">
        <style>{`
          @import url('${FONT_IMPORT_URL}');
          .font-display { font-family: 'Oswald', sans-serif; letter-spacing: 0.01em; }
          .font-mono { font-family: 'JetBrains Mono', monospace; }
          ::selection { background: #D9541E; color: #ffffff; }
          ::-moz-selection { background: #D9541E; color: #ffffff; }
        `}</style>
        <span className="text-xs font-mono uppercase tracking-[0.25em] text-brand mb-3">
          Error 404
        </span>
        <h1 className="font-display font-semibold text-4xl sm:text-5xl text-[#12161C] uppercase tracking-tight mb-4 text-center">
          Product Not Found
        </h1>
        <p className="text-[#3D4A5C] text-sm sm:text-base max-w-md text-center leading-relaxed mb-8">
          The requested product "{product}" does not exist or has been moved.
        </p>
        <Link
          to="/products"
          className="bg-[#12161C] hover:bg-brand text-white font-semibold px-8 py-4 text-xs font-mono uppercase tracking-wider transition-colors flex items-center gap-2"
        >
          <span>Return To All Products</span>
          <ArrowUpRight size={16} />
        </Link>
      </div>
    );
  }

  const benefits = [
    "Drastically reduces thermal loss and maintains strict indoor climate control.",
    "Minimizes noise pollution across high-traffic industrial assembly lines.",
    "Accelerates automated material handling and forklift throughput.",
    "Lowers long-term facility energy consumption and utility bills.",
    "Enhances workplace safety with intelligent obstruction detection.",
  ];

  const relatedProducts = [
    {
      id: 7,
      category: "high-speed-doors",
      name: "Self Repairing Doors",
      slug: "self-repairing-doors",
      image: "/Self_Repairing_Doors.png",
      description:
        "Veeraum Self Repairing Doors feature an innovative self-resetting curtain system that automatically returns to its guide after accidental impact, minimizing downtime and maintenance costs.",
    },
    {
      id: 12,
      category: "facade",
      name: "Architectural Glazing",
      slug: "architectural-glazing",
      image: "/omeras img 3.png",
      description:
        "Veeraum Architectural Glazing Systems feature structural and spider glazing solutions that create seamless glass façades with exceptional transparency, strength, and contemporary design.",
    },
    {
      id: 13,
      category: "home-automation",
      name: "Wired Home Automation",
      slug: "wired-home-automation",
      image: "/image.png",
      description:
        "Veeraum offers ELKO EP Wired Home Automation systems, providing reliable and centralized control of lighting, climate, curtains, security, and other smart devices for luxury residences, villas, and commercial spaces.",
    },
    {
      id: 16,
      category: "entrance-automation",
      name: "Sliding Gates",
      slug: "sliding-gates",
      image: "/Sliding_Gates.png",
      description:
        "Veeraum provides GIBIDI Sliding Gate solutions offering smooth, secure, and reliable automation for residential, commercial, and industrial entrances.",
    },
  ];

  return (
    <div
      className="min-h-screen bg-[#F7F6F3] text-[#12161C] font-sans selection:bg-brand selection:text-white"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      <style>{`
        @import url('${FONT_IMPORT_URL}');
        .font-display { font-family: 'Oswald', sans-serif; letter-spacing: 0.01em; }
        .font-mono { font-family: 'JetBrains Mono', monospace; }
      ::selection { background: #F6C553; color: #ffffff; }
        ::-moz-selection { background: #D9541E; color: #ffffff; }
      `}</style>

      <section className="relative bg-[#12161C] text-white overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.07] pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(#7C8798 1px, transparent 1px), linear-gradient(90deg, #7C8798 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
        <div className="absolute top-0 right-0 w-[560px] h-[560px] bg-brand/10 rounded-full blur-[160px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-14 pb-24 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-8"
            >
              <div className="flex items-center gap-3 mb-5">
                <span className="h-px w-8 bg-brand" />
                <span className="text-xs font-mono uppercase tracking-[0.25em] text-brand">
                  {productData.hero?.tag}
                </span>
              </div>
              <h1 className="font-display font-semibold text-4xl sm:text-5xl lg:text-[3.4rem] leading-[1.05] tracking-tight text-white mb-6 whitespace-pre-line">
                {productData.hero?.title}
              </h1>
              <p className="text-slate-300 text-base lg:text-lg leading-relaxed max-w-xl">
                {productData.hero?.description}
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-10 max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6 relative"
          >
            <div className="relative border border-[#D8DBDE] bg-white p-2 shadow-sm">
              <div className="relative overflow-hidden aspect-4/3">
                <img
                  src={productData.overview?.image}
                  alt={productData.overview?.title || "Product Overview"}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6 space-y-7"
          >
            <div>
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-brand block mb-3">
                Product Overview
              </span>
              <h2 className="font-display font-semibold text-3xl sm:text-4xl text-[#12161C] tracking-tight mb-5">
                {productData.overview?.title}
              </h2>
              <p className="text-[#3D4A5C] leading-relaxed">
                {productData.overview?.description}
              </p>
            </div>

            <div className="border-t border-[#D8DBDE] pt-6 space-y-4">
              {productData.overview?.highlights?.map((point, index) => (
                <div key={index} className="flex items-start gap-3.5">
                  <CheckCircle2
                    size={18}
                    className="text-brand mt-0.5 shrink-0"
                  />
                  <span className="text-sm font-medium text-[#22282f]">
                    {point}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <Link
                to="/contact"
                className="bg-[#12161C] hover:bg-[#1c222b] text-white font-semibold px-7 py-3.5 text-sm transition-colors flex items-center justify-center gap-2"
              >
                <span>Request a Quote</span>
                <ArrowUpRight size={16} />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <section className=" lg:py-6 bg-[#F7F6F3] text-[#12161C] ">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
        
          <div className="mb-8">
            <div className="border-l-4 border-brand pl-4">
              <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-brand block mb-1">
                Advanced Capabilities
              </span>

              <h2 className="font-display font-semibold text-2xl sm:text-3xl md:text-4xl tracking-tight text-[#12161C] uppercase leading-none">
                {productData?.features?.title || "Key Features"}
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 bg-[#D8DBDE] gap-px border border-[#D8DBDE]">
            {productData?.features?.items?.map((feat, index) => {
              const Icon = iconMap[feat.icon] || Zap;

              return (
                <div
                  key={index}
                  className="bg-white px-5 py-4 hover:bg-[#FAFAF8] transition-all duration-300"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3 flex-1">
                      <div className="w-10 h-10 rounded-md border border-brand/30 bg-[#F7F6F3] flex items-center justify-center text-brand shrink-0 transition-all duration-300">
                        <Icon size={18} />
                      </div>

                      <h3 className="text-lg font-semibold uppercase tracking-tight text-[#12161C] leading-tight">
                        {feat.title}
                      </h3>
                    </div>
                  </div>

                  <p className="text-sm leading-6 text-[#556274] pl-[52px]">
                    {feat.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-8 lg:py-2 max-w-7xl mx-auto px-6 lg:px-10">
        <div className="mb-14 border-l-4 pl-4 border-amber-300">
          <span className="text-xs font-mono uppercase tracking-[0.2em] text-brand block mb-3">
            Versatile Deployment
          </span>
          <h2 className="font-display font-semibold text-3xl sm:text-4xl text-[#12161C] tracking-tight">
            {productData.applications?.title}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[#D8DBDE] border border-[#D8DBDE]">
          {productData.applications?.items?.map((app, index) => {
            const Icon = iconMap[app.icon] || Building;
            return (
              <div
                key={index}
                className="bg-white p-3 flex items-center gap-5 hover:bg-[#F7F6F3] transition-colors"
              >
                {app.image ? (
                  <img
                    src={app.image}
                    alt={app.title}
                    className="w-16 h-16 object-cover shrink-0"
                  />
                ) : (
                  <div className="w-12 h-12 bg-[#12161C] text-brand flex items-center justify-center shrink-0">
                    <Icon size={22} />
                  </div>
                )}
                <div>
                  <h3 className="text-base font-semibold text-[#12161C] mb-1">
                    {app.title}
                  </h3>
                  <p className="text-[#3D4A5C] text-xs leading-relaxed">
                    {app.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="py-8 lg:py-10 bg-[#F7F6F3] text-[#12161C] ">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="mb-14 border-l-4 pl-4 border-amber-300">
            <span className="text-xs font-mono uppercase tracking-[0.25em] text-brand block mb-3">
              Visual Reference
            </span>
            <h2 className="font-display font-semibold text-3xl sm:text-4xl tracking-tight text-[#12161C] uppercase">
              Product Gallery
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {productData.gallery?.map((img, index) => {
              return (
                <button
                  key={index}
                  onClick={() => setActiveImage({ ...img })}
                  className="relative overflow-hidden aspect-4/3 bg-white border border-[#D8DBDE] text-left shadow-xs cursor-pointer transform-gpu"
                >
                  <img
                    src={img.image}
                    alt={img.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-[#12161C]/90 via-[#12161C]/20 to-transparent flex flex-col justify-end p-4">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-xs font-semibold text-white leading-snug line-clamp-1">
                        {img.title}
                      </p>
                      <div className="w-7 h-7 bg-brand text-white flex items-center justify-center shrink-0">
                        <Maximize2 size={12} />
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <AnimatePresence>
        {activeImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#090b0f]/92 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setActiveImage(null)}
          >
            <div
              className="relative max-w-4xl w-full bg-[#12161C] border border-white/10 overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setActiveImage(null)}
                className="absolute top-4 right-4 z-10 w-10 h-10 bg-[#171c25] hover:bg-brand text-white flex items-center justify-center transition-colors"
              >
                <X size={20} />
              </button>
              <img
                src={activeImage.image}
                alt={activeImage.title}
                className="w-full max-h-[75vh] object-contain"
              />
              <div className="p-5 flex items-center justify-between border-t border-white/10">
                <p className="text-white font-semibold">{activeImage.title}</p>
                <span className="font-mono text-xs text-slate-500">
                  {activeImage.tag}
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <section className=" lg:py-4 max-w-7xl mx-auto px-6 lg:px-10">
        <div className="mb-14">
          <span className="text-xs font-mono uppercase tracking-[0.2em] text-brand block mb-3">
            Explore More
          </span>
          <h2 className="font-display font-semibold text-3xl sm:text-4xl text-[#12161C] tracking-tight">
            Related Solutions
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {relatedProducts.map((prod, index) => (
            <div
              key={index}
              className="bg-white border border-[#D8DBDE] hover:border-[#12161C] transition-colors flex flex-col group"
            >
              <div className="aspect-4/3 overflow-hidden bg-[#F0EFEB] relative">
                <img
                  src={prod.image}
                  alt={prod.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute top-3 left-3 font-mono text-[10px] tracking-wider bg-white/90 px-2 py-1 text-[#3D4A5C]">
                  {prod.code}
                </span>
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <h3 className="text-base font-semibold text-[#12161C] mb-2">
                  {prod.name}
                </h3>
                <p className="text-[#3D4A5C] text-xs leading-relaxed mb-4 flex-1">
                  {prod.description}
                </p>
                <Link
                  to={`/products/${prod.category}/${prod.slug}`}
                  className="w-full py-2.5 px-4 bg-[#12161C] group-hover:bg-brand text-white font-semibold text-xs uppercase tracking-wider flex items-center justify-between transition-colors"
                >
                  <span>View Details</span>
                  <ChevronRight size={14} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="relative bg-[#12161C] text-white py-24 lg:py-28 overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.06] pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(#7C8798 1px, transparent 1px), linear-gradient(90deg, #7C8798 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
        <div className="absolute -bottom-32 left-1/4 w-[480px] h-[480px] bg-brand/10 rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-3xl mx-auto px-6 lg:px-10 text-center relative z-10">
          <span className="text-xs font-mono uppercase tracking-[0.25em] text-brand block mb-5">
            Start Your Project Today
          </span>
          <h2 className="font-display font-semibold text-3xl sm:text-5xl tracking-tight mb-6">
            Ready to Upgrade Your Industrial Infrastructure?
          </h2>
          <p className="text-slate-300 text-base sm:text-lg leading-relaxed mb-9">
            Contact our engineering team to discuss custom dimensions,
            automation integrations, and architectural specifications tailored
            to your facility.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-3">
            <Link
              to="/contact"
              className="bg-brand hover:bg-[#c24817] text-white font-semibold px-8 py-4 text-sm transition-colors flex items-center justify-center gap-2"
            >
              <span>Contact Us</span>
              <ArrowUpRight size={16} />
            </Link>
            <Link
              to="/contact"
              className="bg-transparent hover:bg-white/5 text-white border border-white/20 font-semibold px-8 py-4 text-sm transition-colors flex items-center justify-center gap-2"
            >
              <span>Request a Quote</span>
              <ChevronRight size={16} className="text-brand" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
