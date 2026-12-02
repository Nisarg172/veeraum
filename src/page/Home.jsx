import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { ArrowRight, Eye, Flag, ShieldCheck, Star, Quote } from "lucide-react";

/*
  Design language matches ProductDetail.jsx — precision-engineering datasheet.
  Palette:
    graphite   #12161C  (structural background)
    steel      #3D4A5C  (secondary text / dividers)
    paper      #F7F6F3  (light section background)
    hazard     #D9541E  (single accent — industrial safety orange)
    line       #D8DBDE  (hairline borders on paper sections)
  Type:
    Display -> Oswald (condensed, nameplate feel)
    Body    -> Inter
    Data    -> JetBrains Mono (labels, counters, indices)
*/

const FONT_IMPORT_URL =
  "https://fonts.googleapis.com/css2?family=Oswald:wght@400;500;600;700&family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap";

export default function Home() {
  const navigate = useNavigate();

  const slides = [
    {
      id: 1,
      label: "PREMIUM ENTRANCE SOLUTIONS",
      heading: "Industrial Doors & Automation",
      description:
        "High-performance industrial doors, gates, shutters and smart automation systems engineered for modern commercial and industrial infrastructure.",
      primaryBtn: "Explore Products",
      primaryPath: "/products/high-speed-doors",
      secondaryBtn: "Contact Us",
      secondaryPath: "/contact",
      image: "/Industrial_High_Speed_Roller_Doors.png",
    },
    {
      id: 2,
      label: "ARCHITECTURAL FACADE SYSTEMS",
      heading: "Modern Facades Built for Performance",
      description:
        "Innovative facade engineering solutions that combine aesthetics, structural strength and long-term durability.",
      primaryBtn: "View Projects",
      primaryPath: "/projects",
      secondaryBtn: "Learn More",
      secondaryPath: "/about",
      image: "/Slide-2_img_omerace.png",
    },
    {
      id: 3,
      label: "SMART BUILDING SOLUTIONS",
      heading: "ELKO EP Smart Home Automation",
      description:
        "Veeraum delivers ELKO EP wired & wireless smart home automation solutions, enabling intelligent control of lighting, climate, security, curtains, audio, and energy management for modern residential, commercial, and hospitality projects.",
      primaryBtn: "Discover Solutions",
      primaryPath: "/products/smartroof",
      secondaryBtn: "Get Quote",
      secondaryPath: "/contact",
      image: "/SMART_BUILDING_SOLUTIONS.png",
    },
    {
      id: 4,
      label: "ENTRANCE AUTOMATION",
      heading: "Advanced Gate Automation & Access Control",
      description:
        "Complete entrance automation solutions including sliding gates, swing gates, telescopic gates, cantilever systems, boom barriers, bollards and intelligent access control for commercial and industrial facilities.",
      primaryBtn: "Explore Products",
      primaryPath: "/products/entrance-automation",
      secondaryBtn: "Contact Us",
      secondaryPath: "/contact",
      image: "/ENTRANCE_AUTOMATION_Slide_img.png",
    },
    {
      id: 5,
      label: "CAIS GATE AUTOMATION",
      heading: "European Sliding Gate Hardware & Automation",
      description:
        "Premium European gate hardware, cantilever systems, telescopic gates and automation components engineered for smooth, reliable and long-lasting entrance solutions.",
      primaryBtn: "Explore Products",
      primaryPath: "/products",
      secondaryBtn: "Contact Us",
      secondaryPath: "/contact",
      image: "/CAIS_slide_img.png",
    },
  ];

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const philosophyCards = [
    {
      code: "01",
      title: "Vision",
      sanskrit: '"सर्वेषां सह विकास निर्माण"',
      subtext: "Together we grow, together we build.",
      icon: Eye,
      content:
        "Our vision is to become the most trusted partner in industrial entrance automation, façade engineering, and smart infrastructure by delivering innovative, sustainable, and future-ready solutions that create long-term value for our customers, employees, and business partners.",
    },
    {
      code: "02",
      title: "Mission",
      sanskrit: null,
      subtext: null,
      icon: Flag,
      content:
        "To deliver world-class industrial doors, gates, façades, smart roofs, rolling shutters, access control, and automation systems through engineering excellence, uncompromising quality, continuous innovation, transparency, and customer-focused service.",
    },
    {
      code: "03",
      title: "Core Belief",
      sanskrit: null,
      subtext: null,
      icon: ShieldCheck,
      content:
        "We believe exceptional engineering begins with integrity, innovation, teamwork, and precision. Every solution we create should combine safety, performance, aesthetics, reliability, and long-term value for every project.",
    },
  ];

  const clientLogos = [
    "/Veeraum_Clinte_img_1.png",
    "/Veeraum_Clinte_img_2.jpeg",
    "/Veeraum_Clinte_img_3.png",
    "/Veeraum_Clinte_img_4.jpeg",
    "/Veeraum_Clinte_img_5.webp",
    "/Veeraum_Clinte_img_6.png",
    "/Veeraum_Clinte_img_7.png",
    "/Veeraum_Clinte_img_8.png",
    "/Veeraum_Clinte_img_9.svg",
    "/Veeraum_Clinte_img_10.png",
    "/Veeraum_Clinte_img_11.png",
    "/Veeraum_Clinte_img_12.png",
    "/Veeraum_Clinte_img_13.png",
    "/Veeraum_Clinte_img_14.png",
    "/Veeraum_Clinte_img_15.png",
    "/Veeraum_Clinte_img_16.png",
    "/Veeraum_Clinte_img_17.png",
    "/Veeraum_Clinte_img_18.png",
    "/Veeraum_Clinte_img_19.png",
    "/Veeraum_Clinte_img_20.png",
  ];
  // const logoSet = clientLogos.slice(0, 10);

  const testimonials = [
    {
      id: "REV-01",
      name: "Rajesh Malhotra",
      position: "VP of Infrastructure",
      company: "Apex Logistics Hubs",
      logo: clientLogos[0],
      rating: 5,
      review:
        "Veeraum's Pro-Speed High-Speed Doors transformed our cold storage distribution facility. The cycle response time and self-repairing curtain system dramatically cut down heat transfer and downtime.",
      badge: "Cold Storage & Logistics",
    },
    {
      id: "REV-02",
      name: "Sunita Deshmukh",
      position: "Lead Facade Architect",
      company: "Horizon Urban Tech",
      logo: clientLogos[1],
      rating: 5,
      review:
        "The unitized structural glazing system supplied by Veeraum for our 24-story commercial tower met every acoustic and thermal spec under wind-tunnel conditions. Outstanding engineering collaboration.",
      badge: "Commercial Tower Facade",
    },
    {
      id: "REV-03",
      name: "Vikramjit Singh",
      position: "Head of Operations",
      company: "Precision Heavy Auto Ltd.",
      logo: clientLogos[2],
      rating: 5,
      review:
        "Integrating CAIS cantilever gate systems and automated boom barriers across our assembly plants gave us seamless perimeter access control with zero maintenance bottlenecks in over two years.",
      badge: "Heavy Manufacturing",
    },
  ];

  return (
    <div
      className="w-full overflow-x-hidden bg-[#F7F6F3] text-[#12161C] selection:bg-brand selection:text-white"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      <style>{`
        @import url('${FONT_IMPORT_URL}');
        .font-display { font-family: 'Oswald', sans-serif; letter-spacing: 0.01em; }
        .font-mono { font-family: 'JetBrains Mono', monospace; }
       ::selection { background: #F6C553; color: #ffffff; }
        ::-moz-selection { background: #D9541E; color: #ffffff; }
      `}</style>

      <section className="relative h-[80vh] md:h-[90vh] lg:h-screen overflow-hidden bg-[#12161C]">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="absolute inset-0"
          >
            <div
              className="absolute inset-0 bg-cover bg-center w-full h-full"
              style={{ backgroundImage: `url(${slides[current].image})` }}
            />
            <div className="absolute inset-0 bg-linear-to-r from-[#0d1015]/92 via-[#0d1015]/65 to-transparent" />
            <div
              className="absolute inset-0 opacity-[0.05] pointer-events-none"
              style={{
                backgroundImage:
                  "linear-gradient(#7C8798 1px, transparent 1px), linear-gradient(90deg, #7C8798 1px, transparent 1px)",
                backgroundSize: "48px 48px",
              }}
            />

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 h-full flex items-center">
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.15 }}
                className="max-w-2xl text-left py-12 md:py-16"
              >
                <div className="flex items-center gap-3 mb-5">
                  <span className="h-px w-8 bg-brand" />
                  <span className="text-[10px] md:text-xs font-mono uppercase tracking-[0.25em] text-brand">
                    {slides[current].label}
                  </span>
                  <span className="text-[10px] font-mono text-slate-500 ml-1">
                    {slides[current].code}
                  </span>
                </div>

                <h1 className="font-display font-semibold text-3xl sm:text-4xl md:text-5xl lg:text-[3.3rem] text-white tracking-tight leading-[1.1] mb-5 md:mb-6">
                  {slides[current].heading}
                </h1>

                <p className="text-sm sm:text-base md:text-lg text-slate-300 leading-[1.6] md:leading-[1.7] mb-8 md:mb-10 max-w-xl">
                  {slides[current].description}
                </p>

                <div className="flex flex-col sm:flex-row gap-3.5 sm:gap-4 items-stretch sm:items-center">
                  <button
                    onClick={() => navigate(slides[current].primaryPath)}
                    className="group px-6 md:px-7 py-3 md:py-3.5 min-h-11 bg-brand hover:bg-[#c24817] text-white transition-colors duration-300 active:scale-95 flex items-center justify-center gap-2 font-semibold text-xs md:text-sm uppercase tracking-widest"
                  >
                    <span>{slides[current].primaryBtn}</span>
                    <ArrowRight
                      size={16}
                      className="group-hover:translate-x-1 transition-transform duration-300"
                    />
                  </button>

                  <button
                    onClick={() => navigate(slides[current].secondaryPath)}
                    className="px-6 md:px-7 py-3 md:py-3.5 min-h-11 border border-white/25 text-white font-semibold text-xs md:text-sm uppercase tracking-widest hover:bg-white hover:text-[#12161C] transition-all duration-300 active:scale-95 text-center flex items-center justify-center"
                  >
                    {slides[current].secondaryBtn}
                  </button>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="hidden md:flex absolute top-8 right-8 lg:right-10 z-20 items-center gap-3 font-mono text-xs text-slate-400">
          <span className="text-white">
            {String(current + 1).padStart(2, "0")}
          </span>
          <span className="w-6 h-px bg-slate-600" />
          <span>{String(slides.length).padStart(2, "0")}</span>
        </div>

        <div className="absolute bottom-6 md:bottom-10 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 sm:gap-3">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrent(index)}
              aria-label={`Go to slide ${index + 1}`}
              className="transition-all duration-300 min-h-11 min-w-11 flex items-center justify-center p-2 group"
            >
              <span
                className={`block transition-all duration-300 ${
                  current === index
                    ? "w-6 h-1.5 bg-brand"
                    : "w-2.5 h-1.5 bg-white/30 group-hover:bg-white/60"
                }`}
              />
            </button>
          ))}
        </div>
      </section>

      <section className="relative py-5 md:py-12 lg:py-16 w-full bg-[#F7F6F3] overflow-hidden border-t border-[#D8DBDE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-3xl mx-auto mb-14 md:mb-16"
          >
            <div className="flex items-center justify-center gap-3 mb-4">
              <span className="h-px w-8 bg-brand" />
              <span className="text-xs font-mono uppercase tracking-[0.25em] text-brand font-semibold">
                Who We Are
              </span>
              <span className="h-px w-8 bg-brand" />
            </div>
            <h2 className="font-display font-semibold text-3xl sm:text-4xl md:text-5xl text-[#12161C] tracking-tight leading-[1.15] mb-5 uppercase">
              Engineering Excellence with Innovation &amp; Trust
            </h2>
            <p className="text-[#3D4A5C] text-sm sm:text-base leading-relaxed font-normal max-w-2xl mx-auto">
              For over two decades, Veeraum has been delivering innovative
              industrial entrance automation, façade engineering, smart roofing,
              and security infrastructure solutions.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {philosophyCards.map((card, index) => {
              const IconComponent = card.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.08 }}
                  className="bg-white border border-[#D8DBDE] p-6 hover:border-[#12161C] transition-all duration-300 group flex flex-col justify-between shadow-xs hover:shadow-md"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-[#12161C] text-brand group-hover:bg-brand group-hover:text-white flex items-center justify-center transition-colors duration-300 shrink-0">
                          <IconComponent size={18} />
                        </div>
                        <div>
                          <h3 className="font-display font-semibold text-xl text-[#12161C] uppercase tracking-tight leading-none">
                            {card.title}
                          </h3>
                          {card.sanskrit && (
                            <span className="text-brand font-medium italic text-xs block mt-1">
                              {card.sanskrit}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                    {card.subtext && (
                      <span className="block text-[#3D4A5C] font-mono text-[11px] uppercase tracking-wider mb-2.5 font-semibold border-t border-[#D8DBDE]/60 pt-3">
                        {card.subtext}
                      </span>
                    )}
                    <p className="text-[#3D4A5C] text-xs sm:text-sm leading-relaxed font-normal">
                      {card.content}
                    </p>
                  </div>

                  <div className="w-8 h-0.5 bg-[#D8DBDE] group-hover:w-full group-hover:bg-brand transition-all duration-300 mt-5" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="relative sm:pt-16 pb-20 md:pt-5 md:pb-24 w-full bg-[#F7F6F3] overflow-hidden">
       
        <div className="absolute inset-0 opacity-[0.05] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 flex flex-col items-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-3xl mb-14"
          >
            <div className="flex items-center justify-center gap-3 mb-4">
              <span className="h-px w-8 bg-brand" />
              <span className="text-xs font-mono uppercase tracking-[0.25em] text-yellow-300">
                Our Clients
              </span>
              <span className="h-px w-8 bg-brand" />
            </div>
            <h2 className="font-display font-semibold text-3xl sm:text-4xl md:text-5xl text-[#12161C] tracking-tight leading-[1.15] mb-4 uppercase">
              Trusted by Industry Leaders
            </h2>
            <p className="text-[#3D4A5C] text-sm sm:text-base md:text-lg leading-relaxed font-normal">
              Partnering with manufacturers, developers, and facility operators
              across industrial and commercial sectors.
            </p>
          </motion.div>
        </div>

        <div className="w-full overflow-hidden relative flex flex-col gap-4 py-2">
          <div className="w-full overflow-hidden relative flex">
            <motion.div
              className="flex items-center shrink-0"
              style={{ gap: "16px" }}
              animate={{ x: ["0%", "-100%"] }}
              transition={{ repeat: Infinity, ease: "linear", duration: 38 }}
            >
              {clientLogos.slice(0, 10).map((logo, index) => (
                <div
                  key={`row1-a-${index}`}
                  className="w-[170px] h-24 bg-white border border-[#D8DBDE] flex items-center justify-center p-4 shrink-0 transition-all duration-300 hover:border-[#D9541E] hover:shadow-sm"
                >
                  <img
                    src={logo}
                    alt={`Client Logo ${index + 1}`}
                    className="max-h-[38px] max-w-[120px] w-auto h-auto object-contain opacity-90 contrast-[1.02]"
                  />
                </div>
              ))}
            </motion.div>
            <motion.div
              className="flex items-center shrink-0 pl-4"
              style={{ gap: "16px" }}
              animate={{ x: ["0%", "-100%"] }}
              transition={{ repeat: Infinity, ease: "linear", duration: 38 }}
            >
              {clientLogos.slice(0, 10).map((logo, index) => (
                <div
                  key={`row1-b-${index}`}
                  className="w-[170px] h-24 bg-white border border-[#D8DBDE] flex items-center justify-center p-4 shrink-0 transition-all duration-300 hover:border-[#D9541E] hover:shadow-sm"
                >
                  <img
                    src={logo}
                    alt={`Client Logo Duplicate ${index + 1}`}
                    className="max-h-[38px] max-w-[120px] w-auto h-auto object-contain opacity-90 contrast-[1.02]"
                  />
                </div>
              ))}
            </motion.div>
          </div>

          <div className="w-full overflow-hidden relative flex">
            <motion.div
              className="flex items-center shrink-0"
              style={{ gap: "16px" }}
              animate={{ x: ["-100%", "0%"] }}
              transition={{ repeat: Infinity, ease: "linear", duration: 38 }}
            >
              {clientLogos.slice(11, 21).map((logo, index) => (
                <div
                  key={`row2-a-${index}`}
                  className="w-[170px] h-24 bg-white border border-[#D8DBDE] flex items-center justify-center p-4 shrink-0 transition-all duration-300 hover:border-[#D9541E] hover:shadow-sm"
                >
                  <img
                    src={logo}
                    alt={`Client Logo Right ${index + 12}`}
                    className="max-h-[38px] max-w-[120px] w-auto h-auto object-contain opacity-90 contrast-[1.02]"
                  />
                </div>
              ))}
            </motion.div>

            <motion.div
              className="flex items-center shrink-0 pl-4"
              style={{ gap: "16px" }}
              animate={{ x: ["-100%", "0%"] }}
              transition={{ repeat: Infinity, ease: "linear", duration: 38 }}
            >
              {clientLogos.slice(11, 21).map((logo, index) => (
                <div
                  key={`row2-b-${index}`}
                  className="w-[170px] h-24 bg-white border border-[#D8DBDE] flex items-center justify-center p-4 shrink-0 transition-all duration-300 hover:border-[#D9541E] hover:shadow-sm"
                >
                  <img
                    src={logo}
                    alt={`Client Logo Right Duplicate ${index + 12}`}
                    className="max-h-[38px] max-w-[120px] w-auto h-auto object-contain opacity-90 contrast-[1.02]"
                  />
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
