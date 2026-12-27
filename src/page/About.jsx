import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  Linkedin,
  Award,
  ShieldCheck,
  Zap,
  ArrowUpRight,
  Cpu,
  CheckCircle2,
  Wrench,
  Headset,
  Lightbulb,
  HeartHandshake,
  Users,
  Compass,
  Globe2,
  User,
  Globe,
  Download,
} from "lucide-react";

const FONT_IMPORT_URL =
  "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap";

const fadeInUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
  },
};

const fadeInLeft = {
  hidden: { opacity: 0, x: -28 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
  },
};

const fadeInRight = {
  hidden: { opacity: 0, x: 28 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
  },
};

const staggerContainer = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
    },
  },
};

export default function About() {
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

  const stats = [
    { icon: ShieldCheck, label: "Structural Integrity" },
    { icon: Zap, label: "Rapid Deployment" },
  ];

  const whyChooseFeatures = [
    {
      icon: Cpu,
      title: "Engineering Excellence",
      description:
        "Precision-driven designs utilizing advanced European component standards, structural analysis, and continuous performance testing.",
    },
    {
      icon: CheckCircle2,
      title: "Certified Quality",
      description:
        "ISO-compliant manufacturing and installation procedures ensuring wind load resistance, thermal isolation, and fire safety.",
    },
    {
      icon: Wrench,
      title: "End-to-End Customer service",
      description:
        "Seamless turnkey management from initial CAD blueprints and custom fabrication to final on-site commissioning.",
    },
    {
      icon: Headset,
      title: "After Sales Support",
      description:
        "Dedicated preventative maintenance contracts, annual audits, and rapid 24/7 technical response for uninterrupted operations.",
    },
  ];
          
  const brandPartners = [
    {
      name: "CAIS",
      country: "Czech Republic",
      flag: "/Czech-Republic-flag.webp",
      category: "Sliding Gate Hardware & Gate Automation",
      description:
        "Premium European manufacturer of cantilever gate hardware, sliding gate systems, and industrial gate automation solutions.",
      logo: "/CAISimages.png",
      website: "https://cais.eu/",
      catalog: "/KATALOG_CAIS_2026.pdf",
      authorized: true,
    },
    {
      name: "GI:BI:DI",
      country: "Italy",
      flag: "/Italy-flage_img.webp",
      category: "Gate Motors",
      description:
        "Official Gujarat Distributor of GIBIDI, providing genuine Italian gate motors, automation solutions, expert technical support, and reliable after-sales service.",
      logo: "/GIBIDI_img.png",
      website: "https://www.gibidi.com/",
      catalog: "/GiBiDi_Flyer_Fiera_2025_ENG_STAMPA.pdf",
      authorized: true,
    },
    {
      name: "ELKO EP",
      country: "Czech Republic",
      flag: "/Czech-Republic-flag.webp",
      category: "Smart Home & Building Automation",
      description:
        "Leading European manufacturer of smart home and building automation systems.",
      logo: "/elkoep-india.png",
      website: "https://www.elkoep.com/",
      catalog: "/Product overview 2026 india R1.pdf",
      authorized: true,
    },
    {
      name: "OMERAS",
      country: "Germany",
      flag: "/Germany_Logo.png",
      category: "Architectural Facades & Enamel Cladding",
      description:
        "German manufacturer specializing in architectural facades, vitreous enamel panels, metal cladding, tunnel linings, and high-performance building envelope solutions.",
      logo: "/omeras_logo-2.jpeg",
      website: "https://www.omeras.de/en/",
      catalog: "/OMERAS.pdf",
      authorized: true,
    },
    {
      name: "Aelius Turbina",
      country: "India",
      flag: "/India_logo.png",
      category: "Building Integrated Photovoltaics (BIPV) & Solar Solutions",
      description:
        "India's leading manufacturer of Building Integrated Photovoltaic (BIPV) systems, designer solar façades, solar cladding, louvers, railings, and high-performance renewable energy solutions for modern architecture.",
      logo: "/Aelius_logo.jpeg",
      website: "https://aeliusturbina.com/",
      catalog: "/Aelius Company and BIPV profile.pdf",
      authorized: true,
    },
    {
      name: "KBB",
      country: "China",
      flag: "/china_img.svg",
      logo: "/KBB_img.png",

      category: "Automatic Entrance Systems",

      description:
        "Global manufacturer of premium automatic entrance systems, delivering revolving, sliding, swing, and security doors for commercial and public buildings..",

      website: "https://www.kbbdoor.com",

      catalog: "/DOC-20260701-WA0011..pdf",
      authorized: true,
    },
    {
      name: "FLIC",
      country: "Sweden",
      flag: "/Sweden-flag.png",
      category: "Smart Home, IoT & Wireless Automation Solutions",
      description:
        "Swedish technology brand specializing in innovative wireless smart buttons, smart controllers, and IoT automation solutions. Flic enables seamless control of smart home devices, lighting, music, and business operations through intuitive physical controllers and advanced automation integrations.",
      logo: "/FLIC_logo.png",
      website: "https://flic.io/",
      catalog: "/Flic Brochure.pdf",
      authorized: true,
    },
    {
      name: "Home Assistant",
      category: "Open-Source Smart Home & Building Automation",
      flag: "/USA_LOGO.png",
      country: "USA",
      description:
        "An open-source smart home automation platform focused on local control, privacy, and seamless device integration. It connects and automates thousands of smart devices, including lighting, security, sensors, climate control, and IoT systems through one centralized platform.",
      logo: "/home-assistant-logo.png",
      website: "https://www.home-assistant.io/",
      catalog: "https://www.home-assistant.io/docs/",
    },
    {
      name: "Arylic",
      country: "China",
      flag: "/china_img.svg",
      category: "Wireless Audio Streaming & Multiroom Audio Systems",
      description:
        "Arylic specializes in wireless audio streaming solutions, smart amplifiers, music streamers, and multiroom audio systems. Its innovative products support Wi-Fi, Bluetooth, AirPlay, Google Cast, and seamless smart home audio integration, delivering high-quality sound and flexible audio control for modern residential and commercial spaces.",
      logo: "/Arylic_logo.avif",
      website: "https://www.arylic.com/",
      catalog: "",
      authorized: true,
    },
  ];

  const coreValues = [
    {
      icon: Lightbulb,
      title: "Innovation",
      desc: "Pioneering smart automation, energy-efficient curtains, and advanced architectural glazing.",
    },
    {
      icon: ShieldCheck,
      title: "Integrity",
      desc: "Uncompromising transparency in technical data, material specifications, and project timelines.",
    },
    {
      icon: Award,
      title: "Quality",
      desc: "Deploying high-grade components tested for millions of continuous duty cycles.",
    },
    {
      icon: Compass,
      title: "Safety",
      desc: "Integrating light curtains, fail-safe brakes, and emergency override systems in every entrance.",
    },
    {
      icon: Users,
      title: "Customer First",
      desc: "Customizing every solution to match client operational workflows and structural constraints.",
    },
    {
      icon: HeartHandshake,
      title: "Long-Term Partnership",
      desc: "Building enduring trust through post-installation support, spare parts availability, and audits.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#F7F6F3] text-[#12161C] font-sans antialiased selection:bg-brand selection:text-white">
      <style>{`
        @import url('${FONT_IMPORT_URL}');

        .font-display {
          font-family: 'Fraunces', serif;
          font-optical-sizing: auto;
          letter-spacing: -0.01em;
        }
        .font-mono { font-family: 'JetBrains Mono', monospace; }
         ::selection { background: #F6C553; color: #ffffff; }

        .h-display  { font-size: clamp(2.5rem, 4.2vw, 3.75rem); line-height: 1.04; font-weight: 600; }
        .h-section  { font-size: clamp(1.9rem, 2.8vw, 2.5rem);  line-height: 1.1;  font-weight: 600; }
        .eyebrow    { font-size: 0.6875rem; letter-spacing: 0.22em; font-weight: 500; }
        .body-lg    { font-size: 1.0625rem; line-height: 1.65; }
        .body-md    { font-size: 0.9375rem; line-height: 1.65; }
        .body-sm    { font-size: 0.8125rem; line-height: 1.6; }

        a:focus-visible, button:focus-visible {
          outline: 2px solid #F6C553;
          outline-offset: 2px;
        }

        @media (prefers-reduced-motion: reduce) {
          * { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; }
        }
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

        <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-16 mt-12 pb-20 relative z-10">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            className="max-w-3xl"
          >
            <div className="flex items-center gap-3 mb-5">
              <span className="h-px w-8 bg-brand" aria-hidden="true" />
              <span className="eyebrow font-mono uppercase text-brand">
                About Veeraum
              </span>
            </div>
            <h1 className="font-display h-display text-white mb-6 uppercase">
              Engineering Structural Aesthetics
            </h1>
            <p className="text-slate-300 body-lg max-w-2xl">
              A closer look at the people and principles behind our industrial
              doors, façade systems, and access control solutions.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 lg:py-24 bg-white border-t border-[#D8DBDE]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="mb-16 text-center max-w-3xl mx-auto"
          >
            <div className="flex items-center justify-center gap-3 mb-4">
              <span className="h-px w-8 bg-brand" aria-hidden="true" />
              <span className="eyebrow font-mono uppercase text-brand">
                ADVANTAGE
              </span>
              <span className="h-px w-8 bg-brand" aria-hidden="true" />
            </div>
            <h2 className="font-display h-section text-[#12161C] uppercase">
              Why Choose Veeraum
            </h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {whyChooseFeatures.map((feat, index) => {
              const IconComp = feat.icon;
              return (
                <motion.div
                  key={index}
                  variants={fadeInUp}
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.3 }}
                  className="bg-[#F7F6F3] border border-[#D8DBDE] p-8 hover:border-[#12161C] transition-colors duration-300 group flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center gap-3.5 mb-4">
                      <div className="w-12 h-12 shrink-0 bg-[#12161C] text-brand flex items-center justify-center group-hover:bg-brand group-hover:text-white transition-colors duration-300">
                        <IconComp size={22} />
                      </div>
                      <h3 className="font-display font-semibold text-lg sm:text-xl text-[#12161C] uppercase leading-tight tracking-tight m-0">
                        {feat.title}
                      </h3>
                    </div>

                    <p className="text-[#3D4A5C] body-sm leading-relaxed">
                      {feat.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      <section className=" md:py-20 lg:py-2 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="mb-16 text-center max-w-3xl mx-auto"
          >
            <div className="flex items-center justify-center gap-3 mb-4">
              <span className="h-px w-8 bg-brand" />
              <span className="eyebrow font-mono uppercase text-brand">
                GLOBAL PARTNERS
              </span>
              <span className="h-px w-8 bg-brand" />
            </div>

            <h2 className="font-display h-section text-[#12161C] uppercase mb-4">
              Authorized International Brand Partners
            </h2>

            <p className="text-[#3D4A5C] body-md">
              Veeraum collaborates with globally recognized manufacturers to
              deliver premium industrial doors, automation systems, façade
              solutions, loading bay equipment, and access control technologies
              across India.
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
          >
            {brandPartners.map((partner, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.3 }}
                className="relative group p-0.5 rounded-sm overflow-hidden transition-all duration-300 shadow-sm hover:shadow-2xl"
              >
                {/* Animated Border */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 overflow-hidden rounded-sm pointer-events-none">
                  <div className="absolute -inset-[150%] animate-border-rotate flex items-center justify-center">
                    <div className="w-full h-full bg-[conic-gradient(from_0deg,transparent_0_300deg,#D4AF37_340deg,#FFF3B0_360deg)]" />
                  </div>
                </div>

                <div className="absolute inset-0 border border-[#D8DBDE] group-hover:opacity-0 transition-opacity duration-300 pointer-events-none rounded-sm" />

                <div className="relative w-full h-full bg-white p-6 flex flex-col justify-between rounded-sm overflow-hidden z-10">
                  <div>
                    {/* Country, Flag & Authorized */}
                    <div className="flex items-center justify-between gap-2 mb-6 pb-4 border-b border-[#D8DBDE]/60">
                      {/* Country & Flag */}
                      {partner.country ? (
                        <div className="flex items-center gap-2">
                          {partner.flag && (
                            <img
                              src={partner.flag}
                              alt={partner.country}
                              className="w-5 h-3.5 object-cover rounded-sm border border-[#D8DBDE]"
                              onError={(e) => {
                                e.currentTarget.style.display = "none";
                              }}
                            />
                          )}

                          <span className="font-mono text-xs uppercase tracking-wider text-[#3D4A5C] font-medium">
                            {partner.country}
                          </span>
                        </div>
                      ) : (
                        <div />
                      )}

                      {/* Authorized Badge */}
                      {partner.authorized === true && (
                        <span className="font-mono text-[9px] uppercase tracking-wider text-brand bg-[#F7F6F3] border border-[#D8DBDE] px-2 py-1 font-semibold">
                          Authorized
                        </span>
                      )}
                    </div>

                    {/* Logo - Only show if available */}
                    <div className="w-full h-24 flex items-center justify-center mb-6">
                      {partner.logo && (
                        <img
                          src={partner.logo}
                          alt={partner.name}
                          className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
                          onError={(e) => {
                            e.currentTarget.style.display = "none";
                          }}
                        />
                      )}
                    </div>

                    {/* Brand Name */}
                    <h3 className="font-display text-xl font-semibold uppercase text-[#12161C] mb-2">
                      {partner.name}
                    </h3>

                    {/* Category */}
                    <p className="font-mono text-xs uppercase tracking-wider text-brand font-semibold mb-3">
                      {partner.category}
                    </p>

                    {/* Description */}
                    <p className="text-[#3D4A5C] text-sm leading-relaxed">
                      {partner.description}
                    </p>
                  </div>

                  {/* Hover Overlay */}
                  <div
                    className="
            absolute inset-0
            bg-black/35
            backdrop-blur-[1px]
            flex flex-col items-center justify-center gap-4
            opacity-0
            group-hover:opacity-100
            transition-all duration-300 ease-in-out
            z-20
          "
                  >
                    {/* Visit Website - Only if available */}
                    {partner.website && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          window.open(
                            partner.website,
                            "_blank",
                            "noopener,noreferrer",
                          );
                        }}
                        className="w-[210px] flex items-center justify-center gap-2 bg-brand text-[#12161C] font-semibold py-3 rounded-md hover:scale-105 transition duration-300 shadow-md"
                      >
                        <Globe size={18} />
                        Visit Website
                      </button>
                    )}

                    {/* Download Catalog - Only if available */}
                    {partner.catalog && (
                      <a
                        href={partner.catalog}
                        download
                        onClick={(e) => e.stopPropagation()}
                        className="w-[210px] flex items-center justify-center gap-2 border border-white text-white py-3 rounded-md hover:bg-white hover:text-[#12161C] transition duration-300 shadow-md"
                      >
                        <Download size={18} />
                        Download Catalog
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="py-3 md:py-20 lg:py-10  text-white border-t border-[#D8DBDE]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="mb-16 text-center max-w-3xl mx-auto"
          >
            <div className="flex items-center justify-center gap-3 mb-3">
              <span className="h-px w-8 bg-brand" aria-hidden="true" />
              <span className="eyebrow font-mono uppercase text-brand">
                FOUNDATIONAL PILLARS
              </span>
              <span className="h-px w-8 bg-brand" aria-hidden="true" />
            </div>
            <h2 className="font-display h-section text-black uppercase">
              Our Values
            </h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px border border-white/10"
          >
            {coreValues.map((val, idx) => {
              const IconComponent = val.icon;
              return (
                <motion.div
                  key={idx}
                  variants={fadeInUp}
                  className=" p-6  transition-colors duration-300"
                >
                  <div className="flex items-center gap-3.5 mb-4">
                    <div className="w-10 h-10 shrink-0 border border-[#D9541E]/40 flex items-center justify-center text-brand">
                      <IconComponent size={18} />
                    </div>
                    <h3 className="font-display text-lg sm:text-xl font-semibold text-gray-600 uppercase leading-tight tracking-tight m-0">
                      {val.title}
                    </h3>
                  </div>

                  <p className="text-gray-500 body-sm leading-relaxed">
                    {val.desc}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      <section className="relative bg-[#12161C] text-white py-20 lg:py-24 overflow-hidden border-t border-[#D8DBDE]">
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
          <span className="eyebrow font-mono uppercase text-brand block mb-5">
            Work With Us
          </span>
          <h2 className="font-display h-section mb-6 uppercase">
            Ready to Start Your Project?
          </h2>
          <p className="text-slate-300 body-lg mb-9">
            Get in touch with our team for a technical consultation on your next
            facade or access control system.
          </p>
          <Link
            to="/contact"
            className="bg-brand hover:bg-[#c24817] text-white font-semibold px-8 py-4 font-mono uppercase tracking-wider body-sm transition-colors inline-flex items-center justify-center gap-2"
          >
            <span>Contact Us</span>
            <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  );
}
