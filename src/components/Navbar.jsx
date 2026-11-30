import { useState, useEffect, useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Menu, X, ArrowRight, ChevronDown, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

/*
  Design language matches Home.jsx / ProductDetail.jsx — precision-engineering datasheet.
  Palette:
    graphite  #12161C   steel  #3D4A5C   paper  #F7F6F3
    hazard    #D9541E (single accent)    line   #D8DBDE
  Type: Oswald (display) / Inter (body) / JetBrains Mono (labels, counters)
*/

const FONT_IMPORT_URL =
  "https://fonts.googleapis.com/css2?family=Oswald:wght@400;500;600;700&family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [activeCategory, setActiveCategory] = useState(null);
  const [submenuTop, setSubmenuTop] = useState(0);
  const [hoveredChildIndex, setHoveredChildIndex] = useState(null);
  const [activeMobileSubmenu, setActiveMobileSubmenu] = useState(null);

  const categoryRefs = useRef({});
  const submenuRef = useRef(null);

  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { label: "Home", path: "/" },
    { label: "About", path: "/about" },
    { label: "Products", path: "/products" },
    { label: "Projects", path: "/projects" },
    { label: "Contact", path: "/contact" },
  ];

  const productCategories = [
     { label: "Facade", path: "/products/facade", children: [] },
    {
      label: "Doors",
      path: "/products/doors",
      children: [
        {
          label: "High Speed Performance Doors",
          path: "/products/doors/high-speed-performance-doors",
        },
        {
          label: "Overhead Sectional Doors",
          path: "/products/doors/sectional-overhead-doors",
        },
        {
          label: "Fire Rated Shutters & Doors",
          path: "/products/doors/Fire Rated Shutter doors",
        },
        { label: "Garage Doors", path: "/products/doors/garage-doors" },
      ],
    },
    {
      label: "High Speed Doors",
      path: "/products/high-speed-doors",
      children: [
        {
          label: "Clean Room Doors",
          path: "/products/high-speed-doors/clean-room-doors",
        },
        {
          label: "Emergency Exit Doors",
          path: "/products/high-speed-doors/emergency-exit-doors",
        },
        {
          label: "Self Repairing Doors",
          path: "/products/high-speed-doors/self-repairing-doors",
        },
        {
          label: "Roll Up Doors",
          path: "/products/high-speed-doors/roll-up-doors",
        },
      ],
    },
   
    {
      label: "entrance Automation",
      path: "/products/entrance-automation",
      children: [
        {
          label: "Sliding Gates",
          path: "/products/entrance-automation/sliding-gates",
        },
        {
          label: "Telescopic Sliding Gates",
          path: "/products/entrance-automation/telescopic-sliding-gates",
        },

        {
          label: "Retractable Sliding Gates",
          path: "/products/entrance-automation/retractable-sliding-gates",
        },
        {
          label: "Swing Gates",
          path: "/products/entrance-automation/swing-gates",
        },
        {
          label: "Tripod Turnstiles",
          path: "/products/entrance-automation/tripod-turnstiles",
        },
        {
          label: "Flap Barriers",
          path: "/products/entrance-automation/flap-barriers",
        },
        {
          label: "Speed Gates",
          path: "/products/entrance-automation/speed-gates",
        },
        {
          label: "Automatic Bollards",
          path: "/products/entrance-automation/automatic-bollards",
        },
        {
          label: "Road Blockers",
          path: "/products/entrance-automation/road-blockers",
        },
        {
          label: "Boom Barriers",
          path: "/products/entrance-automation/boom-barriers",
        },
      ],
    },
    {
      label: "Mass Transit System",
      path: "/products/mass-transit-system",
      children: [
        {
          label: "Platform Screen Doors",
          path: "/products/mass-transit-system/platform-screen-doors",
        },
      ],
    },
    {
      label: "Smartroof",
      path: "/products/smartroof",
      children: [
        {
          label: "Automated Louvered Roof",
          path: "/products/smartroof/automated-louvered-roof",
        },
        {
          label: "Automated Retractable Fabric Roof",
          path: "/products/smartroof/automated-retractable-fabric-roof",
        },
        {
          label: "Automated Retractable Aluminum Roof",
          path: "/products/smartroof/automated-retractable-aluminum-roof",
        },
        {
          label: "Automated Retractable Awnings",
          path: "/products/smartroof/automated-retractable-awnings",
        },
      ],
    },
    {
      label: "Home Automation",
      path: "/products/home-automation",
      children: [],
    },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "unset";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [open]);

  const handleNavClick = (path) => {
    setOpen(false);
    setProductsOpen(false);
    setHoveredIndex(null);
    setActiveCategory(null);
    setHoveredChildIndex(null);
    setActiveMobileSubmenu(null);
    setMobileProductsOpen(false);
    navigate(path);
  };

  const mobileMenuVariants = {
    closed: {
      x: "100%",
      transition: { type: "tween", duration: 0.3, ease: [0.22, 1, 0.36, 1] },
    },
    open: {
      x: "0%",
      transition: {
        type: "tween",
        duration: 0.4,
        ease: [0.22, 1, 0.36, 1],
        staggerChildren: 0.05,
        delayChildren: 0.1,
      },
    },
  };

  const mobileItemVariants = {
    closed: { x: 30, opacity: 0 },
    open: { x: 0, opacity: 1, transition: { duration: 0.3, ease: "easeOut" } },
  };

  return (
    <>
      <style>{`
        @import url('${FONT_IMPORT_URL}');
        .font-display { font-family: 'Oswald', sans-serif; letter-spacing: 0.01em; }
        .font-mono { font-family: 'JetBrains Mono', monospace; }
      `}</style>

      <nav
        style={{ fontFamily: "'Inter', sans-serif" }}
        className={`fixed top-0 left-0 w-full z-50 bg-[#F7F6F3]/95 backdrop-blur-md transition-all duration-300 border-b ${
          scrolled
            ? "h-[68px] border-[#D8DBDE] shadow-sm"
            : "h-20 border-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-10 flex items-center justify-between">
          {/* Logo */}
          <div
            className="flex items-center cursor-pointer py-2 shrink-0"
            onClick={() => handleNavClick("/")}
          >
            <img
              src="/logo.png"
              alt="Veeraum Logo"
              className="h-8 sm:h-9 md:h-10 w-auto object-contain transition-all duration-300"
            />
          </div>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center justify-center flex-1 px-6 xl:px-10">
            <ul className="flex items-center gap-7 xl:gap-9">
              {navItems.map((item, index) => {
                const isActive =
                  location.pathname === item.path ||
                  (item.path === "/products" &&
                    location.pathname.startsWith("/products"));
                const isProducts = item.label === "Products";

                return (
                  <li
                    key={index}
                    onMouseEnter={() => {
                      if (isProducts) setProductsOpen(true);
                    }}
                    onMouseLeave={() => {
                      if (isProducts) {
                        setProductsOpen(false);
                        setHoveredIndex(null);
                        setActiveCategory(null);
                        setHoveredChildIndex(null);
                      }
                    }}
                    className="relative  py-2 text-[11px] font-semibold uppercase tracking-[0.18em] group"
                  >
                    <div
                      onClick={() => !isProducts && handleNavClick(item.path)}
                      className="flex items-center cursor-pointer gap-1.5"
                    >
                      <span
                        className={`transition-colors duration-200 ${
                          isActive
                            ? "text-brand"
                            : "text-[#12161C] group-hover:text-brand"
                        }`}
                      >
                        {item.label}
                      </span>
                      {isProducts && (
                        <ChevronDown
                          size={13}
                          className={`transition-transform duration-300 ${
                            productsOpen
                              ? "rotate-180 text-brand"
                              : "text-[#12161C] group-hover:text-brand"
                          }`}
                        />
                      )}
                    </div>

                    <span
                      className={`absolute -bottom-1 left-0 h-0.5 bg-brand transition-all duration-300 ease-out ${
                        isActive ? "w-full" : "w-0 group-hover:w-full"
                      }`}
                    />

                    {isProducts && (
                      <AnimatePresence>
                        {productsOpen && (
                          <motion.div
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 8 }}
                            transition={{ duration: 0.18, ease: "easeOut" }}
                            className="absolute top-full left-1/2 -translate-x-1/2 pt-3 w-[340px] z-50 pointer-events-auto"
                          >
                            <div className="bg-white border border-[#D8DBDE] shadow-xl p-1.5 relative overflow-visible">
                              {productCategories.map((cat, catIndex) => {
                                const isItemHovered = hoveredIndex === catIndex;
                                const hasChildren =
                                  cat.children && cat.children.length > 0;

                                return (
                                  <div
                                    key={catIndex}
                                    ref={(el) =>
                                      (categoryRefs.current[catIndex] = el)
                                    }
                                    onMouseEnter={() => {
                                      setHoveredIndex(catIndex);
                                      if (hasChildren) {
                                        setActiveCategory(cat);
                                        const el =
                                          categoryRefs.current[catIndex];
                                        if (el) {
                                          const parentDropdown =
                                            el.closest(".absolute");
                                          const parentRect = parentDropdown
                                            ? parentDropdown.getBoundingClientRect()
                                            : {
                                                top: 0,
                                                height: window.innerHeight,
                                              };

                                          let calculatedTop = el.offsetTop;

                                          if (submenuRef.current) {
                                            const submenuHeight =
                                              submenuRef.current.offsetHeight;
                                            const viewportHeight =
                                              window.innerHeight;
                                            const absoluteSubmenuTop =
                                              parentRect.top + calculatedTop;

                                            if (
                                              absoluteSubmenuTop +
                                                submenuHeight >
                                              viewportHeight
                                            ) {
                                              const overflow =
                                                absoluteSubmenuTop +
                                                submenuHeight -
                                                viewportHeight;
                                              calculatedTop = Math.max(
                                                0,
                                                calculatedTop - overflow,
                                              );
                                            }

                                            const maxAllowedTop =
                                              parentRect.height - submenuHeight;
                                            if (
                                              calculatedTop > maxAllowedTop &&
                                              maxAllowedTop >= 0
                                            ) {
                                              calculatedTop = maxAllowedTop;
                                            }
                                          }

                                          setSubmenuTop(calculatedTop);
                                        }
                                      } else {
                                        setActiveCategory(null);
                                      }
                                    }}
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      handleNavClick(cat.path);
                                    }}
                                    className="relative flex items-center justify-between px-4 py-3 bg-white cursor-pointer overflow-hidden transition-all duration-200 hover:pl-5"
                                  >
                                    <span
                                      className={`absolute left-0 top-0 bottom-0 w-[3px] bg-brand transition-all duration-300 ease-out ${
                                        isItemHovered ? "h-full" : "h-0"
                                      }`}
                                    />
                                    <span
                                      className={`text-[11px] font-semibold uppercase tracking-wider transition-colors duration-200 ${
                                        isItemHovered
                                          ? "text-brand"
                                          : "text-[#12161C]"
                                      }`}
                                    >
                                      {cat.label}
                                    </span>
                                    {hasChildren && (
                                      <ChevronRight
                                        size={14}
                                        className={`transition-colors duration-200 ${
                                          isItemHovered
                                            ? "text-brand"
                                            : "text-[#3D4A5C]"
                                        }`}
                                      />
                                    )}
                                  </div>
                                );
                              })}

                              <AnimatePresence>
                                {activeCategory &&
                                  activeCategory.children &&
                                  activeCategory.children.length > 0 && (
                                    <motion.div
                                      ref={submenuRef}
                                      initial={{ opacity: 0, x: 8 }}
                                      animate={{ opacity: 1, x: 0 }}
                                      exit={{ opacity: 0, x: 8 }}
                                      transition={{
                                        duration: 0.18,
                                        ease: "easeOut",
                                      }}
                                      onMouseLeave={() => {
                                        setActiveCategory(null);
                                        setHoveredIndex(null);
                                        setHoveredChildIndex(null);
                                      }}
                                      style={{
                                        left: "100%",
                                        top: `${submenuTop}px`,
                                      }}
                                      className="absolute w-[300px] bg-white border border-[#D8DBDE] shadow-xl p-1.5 z-9999 pointer-events-auto overflow-hidden ml-1"
                                    >
                                      {activeCategory.children.map(
                                        (child, childIndex) => {
                                          const isChildHovered =
                                            hoveredChildIndex === childIndex;
                                          return (
                                            <div
                                              key={childIndex}
                                              onMouseEnter={() =>
                                                setHoveredChildIndex(childIndex)
                                              }
                                              onMouseLeave={() =>
                                                setHoveredChildIndex(null)
                                              }
                                              onClick={(e) => {
                                                e.stopPropagation();
                                                handleNavClick(child.path);
                                              }}
                                              className="relative flex items-center px-4 py-3 bg-white cursor-pointer overflow-hidden transition-all duration-200 hover:pl-5"
                                            >
                                              <span
                                                className={`absolute left-0 top-0 bottom-0 w-[3px] bg-brand transition-all duration-300 ease-out ${
                                                  isChildHovered
                                                    ? "h-full"
                                                    : "h-0"
                                                }`}
                                              />
                                              <span
                                                className={`text-[11px] font-semibold uppercase tracking-wider transition-colors duration-200 ${
                                                  isChildHovered
                                                    ? "text-brand"
                                                    : "text-[#12161C]"
                                                }`}
                                              >
                                                {child.label}
                                              </span>
                                            </div>
                                          );
                                        },
                                      )}
                                    </motion.div>
                                  )}
                              </AnimatePresence>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center shrink-0">
            <button
              onClick={() => {
                window.location.href =
                  "mailto:info@veeraum.com?subject=Project Inquiry";
              }}
              className="group relative px-6 py-3 overflow-hidden bg-[#12161C] text-white transition-all duration-300 active:scale-95"
            >
              <div className="absolute inset-0 bg-brand translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
              <div className="relative z-10 flex items-center gap-2">
                <span className="text-[11px] font-semibold uppercase tracking-widest text-white">
                  Start Project
                </span>
                <ArrowRight
                  size={14}
                  className="text-white group-hover:translate-x-1 transition-transform duration-300"
                />
              </div>
            </button>
          </div>

          {/* Mobile Toggle */}
          <button
            className="lg:hidden p-2 -mr-2 text-[#12161C] hover:text-brand transition-colors"
            onClick={() => setOpen(!open)}
            aria-label="Toggle Navigation Menu"
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial="closed"
            animate="open"
            exit="closed"
            variants={mobileMenuVariants}
            style={{ fontFamily: "'Inter', sans-serif" }}
            className="lg:hidden fixed inset-0 z-40 bg-[#F7F6F3] flex flex-col overflow-y-auto pt-20 sm:pt-24"
          >
            <div className="flex flex-col flex-1 px-5 sm:px-8">
              <div className="flex flex-col">
                {navItems.map((item, index) => {
                  const isActive =
                    location.pathname === item.path ||
                    (item.path === "/products" &&
                      location.pathname.startsWith("/products"));
                  const isProducts = item.label === "Products";

                  return (
                    <div key={index} className="flex flex-col">
                      <motion.div
                        variants={mobileItemVariants}
                        onClick={() => {
                          if (isProducts) {
                            setMobileProductsOpen(!mobileProductsOpen);
                          } else {
                            handleNavClick(item.path);
                          }
                        }}
                        className="flex items-center justify-between py-4 sm:py-5 border-b border-[#D8DBDE] cursor-pointer group"
                      >
                        <span className="flex items-center gap-3">
                          <span className="font-mono text-[10px] text-[#3D4A5C]">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          <span
                            className={`font-display text-xl sm:text-2xl font-semibold uppercase tracking-wide transition-colors ${
                              isActive ? "text-brand" : "text-[#12161C]"
                            }`}
                          >
                            {item.label}
                          </span>
                        </span>

                        {isProducts ? (
                          <ChevronDown
                            size={20}
                            className={`transition-transform duration-300 ${
                              mobileProductsOpen
                                ? "rotate-180 text-brand"
                                : "text-[#3D4A5C]"
                            }`}
                          />
                        ) : (
                          <ArrowRight
                            size={18}
                            className={
                              isActive ? "text-brand" : "text-[#3D4A5C]"
                            }
                          />
                        )}
                      </motion.div>

                      {isProducts && (
                        <AnimatePresence>
                          {mobileProductsOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.3, ease: "easeInOut" }}
                              className="overflow-hidden flex flex-col bg-white border border-[#D8DBDE] my-2"
                            >
                              {productCategories.map((cat, catIndex) => {
                                const isCatActive =
                                  location.pathname === cat.path;
                                const hasChildren =
                                  cat.children && cat.children.length > 0;
                                const isMobileSubOpen =
                                  activeMobileSubmenu === catIndex;

                                return (
                                  <div
                                    key={catIndex}
                                    className="flex flex-col border-b border-[#D8DBDE] last:border-none"
                                  >
                                    <div
                                      onClick={() => {
                                        if (hasChildren) {
                                          setActiveMobileSubmenu(
                                            isMobileSubOpen ? null : catIndex,
                                          );
                                        } else {
                                          handleNavClick(cat.path);
                                        }
                                      }}
                                      className="flex items-center justify-between px-4 py-3.5 cursor-pointer"
                                    >
                                      <span
                                        className={`text-xs font-semibold uppercase tracking-wider ${
                                          isCatActive
                                            ? "text-brand"
                                            : "text-[#12161C]"
                                        }`}
                                      >
                                        {cat.label}
                                      </span>
                                      {hasChildren ? (
                                        <ChevronDown
                                          size={14}
                                          className={`transition-transform ${
                                            isMobileSubOpen
                                              ? "rotate-180 text-brand"
                                              : "text-[#3D4A5C]"
                                          }`}
                                        />
                                      ) : (
                                        <ArrowRight
                                          size={14}
                                          className={
                                            isCatActive
                                              ? "text-brand"
                                              : "text-[#3D4A5C]"
                                          }
                                        />
                                      )}
                                    </div>

                                    {hasChildren && isMobileSubOpen && (
                                      <div className="flex flex-col pl-4 pb-2 bg-[#F7F6F3]">
                                        {cat.children.map((child, childIdx) => {
                                          const isChildActive =
                                            location.pathname === child.path;
                                          return (
                                            <div
                                              key={childIdx}
                                              onClick={() =>
                                                handleNavClick(child.path)
                                              }
                                              className="flex items-center justify-between py-2.5 pr-4 text-xs font-medium text-[#3D4A5C] hover:text-brand cursor-pointer"
                                            >
                                              <span
                                                className={
                                                  isChildActive
                                                    ? "text-brand font-semibold"
                                                    : ""
                                                }
                                              >
                                                {child.label}
                                              </span>
                                              <ArrowRight
                                                size={12}
                                                className={
                                                  isChildActive
                                                    ? "text-brand"
                                                    : "text-[#3D4A5C]"
                                                }
                                              />
                                            </div>
                                          );
                                        })}
                                      </div>
                                    )}
                                  </div>
                                );
                              })}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      )}
                    </div>
                  );
                })}
              </div>

              <motion.div
                variants={mobileItemVariants}
                className="mt-auto pt-8 pb-8"
              >
                <button
                  onClick={() => handleNavClick("/contact")}
                  className="w-full flex items-center justify-center gap-3 bg-[#12161C] text-white font-semibold uppercase tracking-widest py-4 text-xs transition-colors hover:bg-[#1c222b]"
                >
                  <span>Start Project</span>
                  <ArrowRight size={16} className="text-brand" />
                </button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
