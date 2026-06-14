import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToWaitlist = () => {
    const waitlistSection = document.getElementById("waitlist-banner");
    if (waitlistSection) {
      waitlistSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "backdrop-blur-md bg-black/40 border-b border-white/5"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="relative font-display font-bold text-text-white text-xl">
          <span>rent</span>
          <span className="relative">
            ooo
            <svg
              className="absolute -bottom-1 left-0 w-full"
              viewBox="0 0 40 8"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M2 6C10 2 30 2 38 6"
                stroke="#F5520C"
                strokeWidth="2"
                strokeLinecap="round"
                fill="none"
              />
            </svg>
          </span>
        </div>

        <button
          onClick={scrollToWaitlist}
          className="border border-brand-orange text-brand-orange rounded-full px-5 py-2 font-body font-medium text-sm hover:bg-brand-orange hover:text-white transition-colors duration-300"
          data-cursor="hover"
        >
          Join Waitlist
        </button>
      </div>
    </motion.nav>
  );
}
