import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  ArrowUpRight,
  Send,
  Wrench,
  ShieldCheck,
  Zap,
  Globe,
  ChevronDown,
  FileDown,
  PhoneCall,
  Navigation,
  CheckCircle2,
} from "lucide-react";

const FONT_IMPORT_URL =
  "https://fonts.googleapis.com/css2?family=Oswald:wght@400;500;600;700&family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap";

// Animation Variants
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
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.1 },
  },
};

export default function Contact() {
  const [activeFaq, setActiveFaq] = useState(null);
  const [selectedOffice, setSelectedOffice] = useState("ahmedabad");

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

  const toggleFaq = (index) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  const offices = [
    {
      id: "ahmedabad",
      city: "Ahmedabad",
      title: "Ahmedabad Head Office",
      address:
        "Showroom: 311 Spinel, Sarkhej - Gandhinagar Hwy, opp. Kargil Petrol Pump, Sola, Ahmedabad, Gujarat 380060",
      phone: "+91 93754 87819 ",
      email: "info@veeraum.com",
      hours: "Monday - Saturday: 9:00 AM - 6:30 PM",
      mapEmbed:
        "https://www.google.com/maps/@23.076357,72.5259193,3a,75y,19.21h,107.93t/data=!3m7!1e1!3m5!1sPpT-LHvdWOCDIO3xCNKBpQ!2e0!6shttps:%2F%2Fstreetviewpixels-pa.googleapis.com%2Fv1%2Fthumbnail%3Fcb_client%3Dmaps_sv.tactile%26w%3D900%26h%3D600%26pitch%3D-17.93117290191661%26panoid%3DPpT-LHvdWOCDIO3xCNKBpQ%26yaw%3D19.213520673697957!7i16384!8i8192?entry=ttu&g_ep=EgoyMDI2MDcyMi4wIKXMDSoASAFQAw%3D%3D",
      googleMapUrl: "https://maps.app.goo.gl/HU4Mj4bWK57fKF837",
    },
    {
      id: "surat",
      city: "Surat",
      title: "Surat Regional Office",
      address:
        "Showroom: 402, Anupam Square, near Althan Chowkdi, VIP Road, Althan, Surat,Gujarat 395017",
      phone: "+91 93754 87819",
      email: "info@veeraum.com",
      hours: "Monday - Saturday: 9:00 AM - 6:30 PM",
      mapEmbed:
        "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3720.623123411!2d72.82229611500001!3d21.1702401!2m3!1f0!2f0!3f0!2m3!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be04e59411d1563%3A0xfe4558290938b043!2sBhatar%2C%20Surat%2C%20Gujarat!5e0!2m3!11en!2sin!4v1710000000000!5m2!1sen!2sin",
      googleMapUrl: "https://maps.app.goo.gl/xcauju8WKYNzxPQ56",
    },
  ];

  const currentOfficeData =
    offices.find((item) => item.id === selectedOffice) || offices[0];

  const whyContactCards = [
    {
      icon: Wrench,
      title: "Engineering Support",
      description:
        "Direct consultation with specialized automation and mechanical engineers for structural sizing and load calculations.",
    },
    {
      icon: ShieldCheck,
      title: "Custom Solutions",
      description:
        "Tailored manufacturing specs built precisely to architectural drawings, site constraints, and thermal isolation needs.",
    },
    {
      icon: Zap,
      title: "Fast Response",
      description:
        "Guaranteed 24-hour turnaround for preliminary proposals, CAD specifications, and site survey scheduling.",
    },
    {
      icon: Globe,
      title: "Nationwide Service",
      description:
        "Pan-India network of certified technical engineers providing installation, maintenance, and emergency service.",
    },
  ];

  const faqs = [
    {
      question: "How quickly do you respond to inquiries?",
      answer:
        "Our team reviews every submission within 4 to 8 business hours. You will receive a direct response or follow-up call within 24 hours guaranteed.",
    },
    {
      question: "Do you provide complete installation and commissioning?",
      answer:
        "Yes, we deliver turnkey solutions. Our factory-trained field installation crews manage civil coordination, structural anchoring, motor integration, and final safety commissioning across India.",
    },
    {
      question: "Do you support custom projects?",
      answer:
        "A vast majority of our enterprise projects involve tailored spans, specialized wind-load reinforcement, custom powder-coating finishes, and specific building management system (BMS) integrations.",
    },
    {
      question: "Do you work across India?",
      answer:
        "Yes. We serve major industrial hubs, logistics corridors, cleanroom zones, and commercial developments across all regions in India with localized service engineering teams.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#F7F6F3] text-[#12161C] font-sans selection:bg-brand selection:text-white">
      <style>{`
        @import url('${FONT_IMPORT_URL}');
        .font-display { font-family: 'Oswald', sans-serif; letter-spacing: 0.01em; }
         ::selection { background: #F6C553; color: #ffffff; }
        .font-mono { font-family: 'JetBrains Mono', monospace; }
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
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=2000"
            alt="Veeraum Corporate Headquarters"
            className="w-full h-full object-cover object-center filter contrast-[1.1] brightness-[0.8]"
          />
          <div className="absolute inset-0 bg-linear-to-t from-[#12161C] via-[#12161C]/85 to-[#12161C]/60" />
        </div>

        <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-24 pb-24 relative z-10">

          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            className="max-w-3xl"
          >
            <div className="flex items-center gap-3 mb-5">
              <span className="h-px w-8 bg-brand" />
              <span className="text-xs font-mono uppercase tracking-[0.25em] text-brand">
                Contact Us
              </span>
            </div>
            <h1 className="font-display font-semibold text-4xl sm:text-5xl lg:text-[2.7 rem] leading-[1.05] tracking-tight text-white mb-6 uppercase">
              START YOUR PROJECT WITH VEERAUM
            </h1>
            <p className="text-slate-300 text-base lg:text-lg leading-relaxed font-normal mb-6 max-w-2xl">
              We help architects, builders and industries with premium
              industrial doors, façade systems, gates, automation and access
              control solutions.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#contact-form-section"
                className="bg-brand hover:bg-[#c24817] text-white font-semibold px-8 py-4 text-xs font-mono uppercase tracking-wider transition-colors inline-flex items-center justify-center gap-2"
              >
                <span>Request Quote</span>
                <ArrowUpRight size={16} />
              </a>
              <a
                href="tel:+919737003153"
                className="bg-transparent hover:bg-white/5 text-white border border-white/20 font-semibold px-8 py-4 text-xs font-mono uppercase tracking-wider transition-colors inline-flex items-center justify-center gap-2"
              >
                <PhoneCall size={16} className="text-brand" />
                <span>Call Now</span>
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <section
        id="contact-form-section"
        className="py-10 lg:py-12 max-w-7xl mx-auto px-6 lg:px-10"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInLeft}
            className="lg:col-span-5 space-y-8"
          >
            <div>
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-brand block mb-3">
                Get In Touch
              </span>
              <h2 className="font-display font-semibold text-3xl sm:text-4xl text-[#12161C] tracking-tight mb-4 uppercase">
                Contact Information
              </h2>
              <p className="text-[#3D4A5C] text-sm leading-relaxed">
                Reach out to our team directly for product inquiries, technical
                support, or to schedule a site consultation.
              </p>
            </div>

            <div className="space-y-px bg-[#D8DBDE] border border-[#D8DBDE]">
              <div className="bg-white p-6 flex items-start gap-5 hover:bg-[#F7F6F3] transition-colors">
                <div className="w-12 h-12 bg-[#12161C] text-brand flex items-center justify-center shrink-0">
                  <MapPin size={22} />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-[#12161C] mb-1">
                    Head Office
                  </h3>
                  <p className="text-[#3D4A5C] text-xs leading-relaxed">
                    Showroom: 311 Spinel, Sarkhej - Gandhinagar Hwy, opp. Kargil
                    Petrol Pump, Sola, Ahmedabad, Gujarat 380060
                  </p>
                </div>
              </div>

              <div className="bg-white p-6 flex items-start gap-5 hover:bg-[#F7F6F3] transition-colors">
                <div className="w-12 h-12 bg-[#12161C] text-brand flex items-center justify-center shrink-0">
                  <Phone size={22} />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-[#12161C] mb-1">
                    Phone Number
                  </h3>
                  <p className="text-[#3D4A5C] text-xs leading-relaxed">
                    +91 93754 87819
                  </p>
                </div>
              </div>

              <div className="bg-white p-6 flex items-start gap-5 hover:bg-[#F7F6F3] transition-colors">
                <div className="w-12 h-12 bg-[#12161C] text-brand flex items-center justify-center shrink-0">
                  <Mail size={22} />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-[#12161C] mb-1">
                    Email Address
                  </h3>
                  <p className="text-[#3D4A5C] text-xs leading-relaxed">
                    info@veeraum.com
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={() => {
                  const el = document.getElementById("our-locations");
                  el?.scrollIntoView({ behavior: "smooth" });
                }}
                className="bg-[#12161C] hover:bg-[#1c222b] text-white font-semibold px-6 py-3.5 text-xs font-mono uppercase tracking-wider transition-colors inline-flex items-center gap-2 cursor-pointer"
              >
                <Navigation size={14} className="text-brand" />
                <span>View Locations</span>
              </button>
            </div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInRight}
            className="lg:col-span-7"
          >
            <div className="border border-[#D8DBDE] bg-white p-8 sm:p-10 shadow-sm relative flex flex-col justify-between">
              <div>
                <div className="w-14 h-14 bg-[#12161C] text-brand flex items-center justify-center mb-6">
                  <Mail size={28} />
                </div>

                <h3 className="font-display font-semibold text-2xl sm:text-3xl text-[#12161C] uppercase mb-4">
                  Send Us an Email
                </h3>

                <p className="text-[#3D4A5C] text-sm leading-relaxed mb-8">
                  Have a product inquiry, project requirement, quotation
                  request, or technical question? Our team is ready to assist
                  you. Click below to contact us directly via email.
                </p>

                <div className="bg-[#F7F6F3] border border-[#D8DBDE] p-5 mb-8 flex items-center justify-between">
                  <span className="text-xs font-mono uppercase tracking-wider text-[#3D4A5C]">
                    Contact Email
                  </span>
                  <span className="font-mono text-sm sm:text-base font-semibold text-[#12161C]">
                    info@veeraum.com
                  </span>
                </div>
              </div>

              <div>
                <a
                  href="mailto:info@veeraum.com?subject=Website%20Inquiry%20-%20Veeraum"
                  className="w-full bg-[#12161C] hover:bg-brand text-white font-semibold py-4 text-xs font-mono uppercase tracking-wider flex items-center justify-center gap-3 transition-colors rounded-none shadow-sm cursor-pointer text-center"
                >
                  <span>Send Email</span>
                  <Send size={14} />
                </a>

                <p className="text-xs text-[#3D4A5C] font-mono text-center mt-4">
                  We typically respond within one business day.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-10 lg:py-12  bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="flex items-end justify-between flex-wrap gap-6 mb-14 border-l-4 pl-4 border-amber-300 pb-4">
            <div>
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-brand block mb-3">
                Why Choose Us
              </span>
              <h2 className="font-display font-semibold text-3xl sm:text-4xl text-[#12161C] tracking-tight uppercase">
                Why Contact Veeraum
              </h2>
            </div>
          </div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-[#D8DBDE] border border-[#D8DBDE]"
          >
            {whyContactCards.map((card, idx) => {
              const IconComponent = card.icon;
              return (
                <motion.div
                  key={idx}
                  variants={fadeInUp}
                  className="bg-white p-8 group hover:bg-[#F7F6F3] transition-colors flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center gap-3.5 mb-4">
                      <div className="w-11 h-11 shrink-0 border border-[#D9541E]/40 flex items-center justify-center text-brand bg-[#F7F6F3] group-hover:bg-[#12161C] group-hover:text-white transition-colors duration-300">
                        <IconComponent size={20} />
                      </div>
                      <h3 className="font-display font-semibold text-lg sm:text-xl text-[#12161C] uppercase leading-tight tracking-tight m-0">
                        {card.title}
                      </h3>
                    </div>

                    <p className="text-[#3D4A5C] text-xs leading-relaxed font-normal">
                      {card.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      <section
        id="our-locations"
        className="py-8 lg:py-12 max-w-7xl mx-auto px-6 lg:px-10"
      >
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="mb-12"
        >
          <span className="text-xs font-mono uppercase tracking-[0.2em] text-brand block mb-3">
            OUR LOCATIONS
          </span>
          <h2 className="font-display font-semibold text-3xl sm:text-4xl text-[#12161C] tracking-tight uppercase mb-3">
            Visit Our Offices
          </h2>
          <p className="text-[#3D4A5C] text-sm leading-relaxed max-w-xl">
            Locate our regional corporate engineering offices in Gujarat for
            technical consultations, product demonstrations, and site survey
            scheduling.
          </p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 mb-10"
        >
          {offices.map((office) => {
            return (
              <motion.div
                key={office.id}
                variants={fadeInUp}
                onClick={() => setSelectedOffice(office.id)}
                className="p-6 sm:p-8 cursor-pointer transition-all duration-300 relative flex flex-col justify-between border border-[#D8DBDE] bg-white hover:border-[#12161C] shadow-xs"
              >
                <div>
                  <div className="flex items-center justify-between mb-5 pb-4 border-b border-[#D8DBDE]/60">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 flex items-center justify-center shrink-0 transition-colors bg-[#12161C] text-brand">
                        <MapPin size={18} />
                      </div>
                      <h3 className="font-display font-semibold text-xl text-[#12161C] uppercase">
                        {office.city} Office
                      </h3>
                    </div>
                  </div>

                  <div className="space-y-3.5 mb-8">
                    <div className="flex items-start gap-3">
                      <MapPin
                        size={16}
                        className="text-brand mt-0.5 shrink-0"
                      />
                      <p className="text-[#3D4A5C] text-xs leading-relaxed">
                        {office.address}
                      </p>
                    </div>

                    <div className="flex items-center gap-3">
                      <Phone size={16} className="text-brand shrink-0" />
                      <p className="text-[#3D4A5C] text-xs font-mono">
                        {office.phone}
                      </p>
                    </div>

                    <div className="flex items-center gap-3">
                      <Mail size={16} className="text-brand shrink-0" />
                      <p className="text-[#3D4A5C] text-xs font-mono">
                        {office.email}
                      </p>
                    </div>

                    <div className="flex items-center gap-3">
                      <Clock size={16} className="text-brand shrink-0" />
                      <p className="text-[#3D4A5C] text-xs">{office.hours}</p>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#D8DBDE]/60">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedOffice(office.id);
                      window.open(office.googleMapUrl, "_blank");
                    }}
                    className="w-full py-3.5 px-5 font-mono text-xs uppercase tracking-wider font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer bg-[#12161C] text-white hover:bg-brand"
                  >
                    <span>Open in Google Maps</span>
                    <ArrowUpRight size={14} />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* <div className="border border-[#D8DBDE] bg-[#E5E3DF] p-2 shadow-sm">
          <div className="relative aspect-21/9 min-h-[380px] w-full bg-[#e5e3df] overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.iframe
                key={currentOfficeData.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
                title={`${currentOfficeData.city} Office Map`}
                src={currentOfficeData.mapEmbed}
                width="100%"
                height="100%"
                style={{ border: 0, filter: "contrast(1.05) grayscale(0.15)" }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 w-full h-full"
              />
            </AnimatePresence>
          </div>
        </div> */}
      </section>
    </div>
  );
}
