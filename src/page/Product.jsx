import React, { useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ChevronRight,
  ArrowUpRight,
  FileDown,
  PhoneCall,
  CheckCircle2,
} from "lucide-react";

import productCategories from "../data/productCategories.json";
import productsData from "../data/products.json";

const FONT_IMPORT_URL = 
  "https://fonts.googleapis.com/css2?family=Oswald:wght@400;500;600;700&family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
  },
};

export default function Product() {
  const { category } = useParams();
  const navigate = useNavigate();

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
    window.scrollTo(0, 0);
  }, [category]);

  const categoryInfo = productCategories.find((item) => item.slug === category);

  const categoryProducts = productsData.filter(
    (item) => item.category === category,
  );

  if (!categoryInfo) {
    return (
      <div className="min-h-[70vh] bg-[#F7F6F3] text-[#12161C] font-sans flex flex-col items-center justify-center px-6 py-24 border-b border-[#D8DBDE]">
        <style>{`
          @import url('${FONT_IMPORT_URL}');
          .font-display { font-family: 'Oswald', sans-serif; letter-spacing: 0.01em; }
          .font-mono { font-family: 'JetBrains Mono', monospace; }
        `}</style>
        <span className="text-xs font-mono uppercase tracking-[0.25em] text-brand mb-3">
          Error 404
        </span>
        <h1 className="font-display font-semibold text-4xl sm:text-5xl text-[#12161C] uppercase tracking-tight mb-4 text-center">
          Category Not Found
        </h1>
        <p className="text-[#3D4A5C] text-sm sm:text-base max-w-md text-center leading-relaxed mb-8">
          The requested product category "{category}" does not exist or has been
          moved.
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

  return (
    <div className="md:mt-18 min-h-screen bg-[#F7F6F3] text-[#12161C] font-sans selection:bg-brand selection:text-white">
      <style>{`
        @import url('${FONT_IMPORT_URL}');
        .font-display { font-family: 'Oswald', sans-serif; letter-spacing: 0.01em; }
        .font-mono { font-family: 'JetBrains Mono', monospace; }
         ::selection { background: #F6C553; color: #ffffff; }
      `}</style>

      <section className="relative bg-[#12161C] text-white overflow-hidden border-b border-[#D8DBDE]">
        <div
          className="absolute inset-0 opacity-[0.07] pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(#7C8798 1px, transparent 1px), linear-gradient(90deg, #7C8798 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
        <div className="absolute top-0 right-0 w-[560px] h-[560px] bg-brand/10 rounded-full blur-[160px] pointer-events-none" />

        <div className="absolute inset-0 z-0">
          <img
            src={categoryInfo.heroImage}
            alt={categoryInfo.title}
            className="w-full h-full object-cover object-center filter contrast-[1.05]"
          />
          <div className="absolute inset-0 bg-linear-to-t from-[#12161C] via-[#12161C]/85 to-[#12161C]/60" />
        </div>

        <div className="max-w-7xl mx-auto md:mt-10 px-6 lg:px-10 pt-14 pb-24 relative z-10">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeIn}
            className="max-w-3xl"
          >
            <div className="flex items-center gap-3 mb-5">
              <span className="h-px w-8 bg-brand" />
              <span className="text-xs font-mono uppercase tracking-[0.25em] text-brand">
                {categoryInfo.title} Series
              </span>
            </div>
            <h1 className="font-display font-semibold text-4xl sm:text-5xl lg:text-[3.4rem] leading-[1.05] tracking-tight text-white mb-6">
              {categoryInfo.title}
            </h1>
            <p className="text-slate-300 text-base lg:text-lg leading-relaxed font-normal">
              {categoryInfo.description}
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-5 lg:py-12 max-w-7xl mx-auto px-6 lg:px-10">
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
                  src={categoryInfo.overviewImage}
                  alt={categoryInfo.title}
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
                Category Engineering
              </span>
              <h2 className="font-display font-semibold text-3xl sm:text-4xl text-[#12161C] tracking-tight mb-5">
                {categoryInfo.title}
              </h2>
              <p className="text-[#3D4A5C] text-base leading-relaxed">
                {categoryInfo.description}
              </p>
            </div>

            <div className="pt-2">
              <a
                href="#cta-section"
                className="bg-[#12161C] hover:bg-[#1c222b] text-white font-semibold px-7 py-3.5 text-sm transition-colors inline-flex items-center gap-2 shadow-sm"
              >
                <span>Request Quote</span>
                <ArrowUpRight size={16} />
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-6 lg:py-10 bg-white border-y border-[#D8DBDE]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 pb-6 border-l-4 pl-3 border-amber-300">
            <div>
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-brand block mb-3">
                System Catalog
              </span>
              <h2 className="font-display font-semibold text-3xl sm:text-4xl text-[#12161C] tracking-tight">
                Available Product Specifications
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {categoryProducts.map((product) => (
              <motion.div
                key={product.slug || product.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5 }}
                className="bg-white border border-[#D8DBDE] transition-colors p-2 group flex flex-col justify-between"
              >
                <div className="flex flex-col space-y-6 p-4">
                  <div>
                    <div className="relative aspect-4/3 overflow-hidden bg-[#F0EFEB] border border-[#D8DBDE] mb-6">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <span className="absolute top-3 left-3 font-mono text-[10px] tracking-wider bg-white/90 px-2.5 py-1 text-[#12161C]">
                        {product.slug?.toUpperCase()}
                      </span>
                    </div>

                    <h3 className="font-display font-semibold text-2xl sm:text-3xl text-[#12161C] mb-3 group-hover:text-brand transition-colors">
                      {product.name}
                    </h3>
                    <p className="text-[#3D4A5C] text-sm leading-relaxed mb-6 font-normal">
                      {product.description}
                    </p>

                    {product.highlights && product.highlights.length > 0 && (
                      <div className="space-y-3 border-t border-[#D8DBDE] pt-5">
                        {product.highlights.map((point, idx) => (
                          <div key={idx} className="flex items-start gap-3">
                            <CheckCircle2
                              size={16}
                              className="text-brand mt-0.5 shrink-0"
                            />
                            <span className="text-xs sm:text-sm text-[#12161C] font-medium leading-snug">
                              {point}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                <div className="p-4 pt-0">
                  <button
                    onClick={() =>
                      navigate(`/products/${categoryInfo.slug}/${product.slug}`)
                    }
                    className="w-full bg-[#12161C] group-hover:bg-brand text-white font-semibold px-6 py-3.5 text-xs font-mono uppercase tracking-wider flex items-center justify-center gap-3 transition-colors rounded-none cursor-pointer"
                  >
                    <span>View Details</span>
                    <ChevronRight size={14} />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-5 lg:py-10 max-w-7xl mx-auto px-6 lg:px-10">
        <div className="mb-14 border-l-4 pl-4 border-amber-300">
          <span className="text-xs font-mono uppercase tracking-[0.2em] text-brand block mb-3">
            Versatile Deployment
          </span>
          <h2 className="font-display font-semibold text-3xl sm:text-4xl text-[#12161C] tracking-tight">
            Where This Product Is Used
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categoryInfo.applications?.map((app, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="group relative overflow-hidden bg-white border border-[#D8DBDE] shadow-xs hover:border-[#12161C] transition-colors"
            >
              <div className="relative aspect-4/3 overflow-hidden bg-[#171c25]">
                <img
                  src={app.image}
                  alt={app.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-linear-to-t from-[#12161C]/90 via-[#12161C]/20 to-transparent opacity-90" />

                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <h3 className="font-display font-semibold text-lg text-white mb-1">
                    {app.title}
                  </h3>
                  <p className="text-slate-300 text-xs font-normal leading-relaxed">
                    {app.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section
        id="cta-section"
        className="relative bg-[#12161C] text-white py-24 lg:py-10 overflow-hidden"
      >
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
            Engineering Support
          </span>
          <h2 className="font-display font-semibold text-3xl sm:text-5xl tracking-tight mb-6">
            Need Help Choosing The Right Solution?
          </h2>
          <p className="text-slate-300 text-base sm:text-lg leading-relaxed mb-9">
            Contact our engineering team for technical CAD drawings, BIM models,
            and site-specific performance evaluations tailored to your facility.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-3">
            <button className="bg-brand hover:bg-[#c24817] text-white font-semibold px-8 py-4 text-sm font-mono uppercase tracking-wider transition-colors flex items-center justify-center gap-2">
              <PhoneCall size={16} />
              <span>Request Quote</span>
            </button>
            <button className="bg-transparent hover:bg-white/5 text-white border border-white/20 font-semibold px-8 py-4 text-sm font-mono uppercase tracking-wider transition-colors flex items-center justify-center gap-2">
              <FileDown size={16} className="text-brand" />
              <span>Download Brochure</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
