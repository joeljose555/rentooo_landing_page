import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import WaitlistForm from "./WaitlistForm";

const easing = [0.22, 1, 0.36, 1];

export default function WaitlistBanner() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="waitlist-banner"
      ref={ref}
      className="py-24 md:py-32 relative overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #1a0800 0%, #2d0f00 50%, #0A0A0A 100%)",
      }}
    >
      {/* Diagonal line texture */}
      <div
        className="absolute inset-0 opacity-5 pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 40L40 0' stroke='white' stroke-width='1' fill='none'/%3E%3C/svg%3E")`,
          backgroundRepeat: "repeat",
        }}
      />

      <div className="max-w-xl mx-auto px-6 text-center relative z-10">
        <motion.h2
          initial={{ y: 40, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 0.7, ease: easing }}
          className="font-display font-extrabold text-text-white text-4xl md:text-5xl mb-6"
        >
          Be first in your neighborhood.
        </motion.h2>

        <motion.p
          initial={{ y: 40, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 0.7, ease: easing, delay: 0.1 }}
          className="font-body text-text-dim text-lg mb-10"
        >
          Early members get priority access, founder badges, and zero platform
          fees for 6 months.
        </motion.p>

        <motion.div
          initial={{ y: 40, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 0.7, ease: easing, delay: 0.2 }}
        >
          <WaitlistForm />
        </motion.div>
      </div>
    </section>
  );
}
