import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const FONT_IMPORT_URL =
  "https://fonts.googleapis.com/css2?family=Oswald:wght@400;500;600;700&family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap";

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: (i = 0) => ({ 
    opacity: 1,
    y: 0, 
    transition: { duration: 0.5, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] },
  }),
};

function LinkRow({ to, children, index }) {
  const [hovered, setHovered] = useState(false);
  return (
    <motion.li
      custom={index}
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
    >
      <Link
        to={to}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className="text-[#3D4A5C] text-sm hover:text-[#12161C] transition-colors duration-200 flex items-center gap-2 group"
      >
        <motion.span
          animate={{
            width: hovered ? 16 : 10,
            backgroundColor: hovered ? "var(--brand)" : "#B7BEC7",
          }}
          transition={{ duration: 0.2 }}
          className="h-px block"
        />
        <span>{children}</span>
      </Link>
    </motion.li>
  );
}

export default function Footer() {
  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Products", path: "/products" },
    { name: "Projects", path: "/projects" },
    { name: "Contact", path: "/contact" },
  ];

  const solutionLinks = [
    { name: "Industrial Doors", path: "/products/doors" },
    { name: "Automated Gates", path: "/products/gates" },
    { name: "Façade Engineering", path: "/products/facade" },
    { name: "Smart Roof Systems", path: "/products/smartroof" },
    { name: "Home Automation", path: "/products/home-automation" },
  ];

  const contactRows = [
    {
      icon: MapPin,
      content: (
        <div className="space-y-1 pt-1.5">
          <p className="leading-snug text-[#12161C] font-medium">
            Ahmedabad, Gujarat, India
          </p>
          <p className="leading-snug text-[#12161C] font-medium">
            Surat, Gujarat, India
          </p>
        </div>
      ),
    },
    {
      icon: Phone,
      content: (
        <p className="text-[#12161C] font-mono text-[13px]">+91 93754 87819</p>
      ),
    },
    {
      icon: Mail,
      content: (
        <p className="text-[#12161C] font-mono text-[13px]">info@veeraum.com</p>
      ),
    },
  ];

  return (
    <footer
      className="relative bg-[#F7F6F3] text-[#3D4A5C] overflow-hidden border-t border-[#D8DBDE]"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      <style>{`
        @import url('${FONT_IMPORT_URL}');
        .font-display { font-family: 'Oswald', sans-serif; letter-spacing: 0.01em; }
        .font-mono { font-family: 'JetBrains Mono', monospace; }
      `}</style>

      <div
        className="absolute inset-0 opacity-[0.035] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(#12161C 1px, transparent 1px), linear-gradient(90deg, #12161C 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="absolute -top-24 right-0 w-[420px] h-[420px] bg-brand/[0.05] rounded-full blur-[130px] pointer-events-none"
      />

      {/* Main footer grid */}
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 lg:px-10 py-14 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 sm:gap-12 lg:gap-8">
          {/* Brand */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="sm:col-span-2 lg:col-span-4 space-y-6"
          >
            <div className="w-[260px] h-[75px] border-l-4 border-amber-300 ">
              <img
                src="/logo.png"
                alt="VEERAUM"
                className="w-full h-full object-contain  "
              />
            </div>

            <p className="text-[#3D4A5C] text-sm leading-relaxed max-w-sm">
              VEERAUM delivers world-class industrial gates, automated entrance
              systems, advanced architectural façades, and integrated smart
              infrastructure solutions engineered for durability and precision.
            </p>

            <motion.div
              whileHover={{ x: 3 }}
              transition={{ duration: 0.2 }}
              className="inline-block"
            >
              <Link
                to="/contact"
                className="group inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#12161C] border border-[#12161C] px-5 py-3 hover:bg-[#12161C] hover:text-white transition-colors duration-200"
              >
                <span>Start a Project</span>
                <ArrowRight
                  size={14}
                  className="group-hover:translate-x-1 transition-transform duration-200"
                />
              </Link>
            </motion.div>
          </motion.div>

          {/* Navigation */}
          <div className="lg:col-span-2 space-y-5">
            <motion.h4
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-brand"
            >
              Navigation
            </motion.h4>
            <ul className="space-y-3">
              {navLinks.map((link, idx) => (
                <LinkRow key={idx} to={link.path} index={idx}>
                  {link.name}
                </LinkRow>
              ))}
            </ul>
          </div>

          {/* Core Solutions */}
          <div className="lg:col-span-3 space-y-5">
            <motion.h4
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-brand"
            >
              Our Solutions
            </motion.h4>
            <ul className="space-y-3">
              {solutionLinks.map((item, idx) => (
                <LinkRow key={idx} to={item.path} index={idx}>
                  {item.name}
                </LinkRow>
              ))}
            </ul>
          </div>

          <div className="sm:col-span-2 lg:col-span-3 space-y-5">
            <motion.h4
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-brand"
            >
              Get In Touch
            </motion.h4>
            <div className="space-y-4 text-sm">
              {contactRows.map((row, idx) => {
                const Icon = row.icon;
                return (
                  <motion.div
                    key={idx}
                    custom={idx}
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true }}
                    className="flex items-start gap-3 group"
                  >
                    <motion.div
                      whileHover={{ scale: 1.08, borderColor: "var(--brand)" }}
                      transition={{ duration: 0.2 }}
                      className="w-9 h-9 flex items-center justify-center bg-white border border-[#D8DBDE] text-brand shrink-0"
                    >
                      <Icon size={15} />
                    </motion.div>
                    {row.content}
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
