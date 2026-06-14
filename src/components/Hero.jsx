import { motion } from "framer-motion";
import WaitlistForm from "./WaitlistForm";

const easing = [0.22, 1, 0.36, 1];

const fadeUp = {
  hidden: { y: 30, opacity: 0 },
  visible: (delay) => ({
    y: 0,
    opacity: 1,
    transition: { duration: 0.7, ease: easing, delay },
  }),
};

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 overflow-hidden grain">
      {/* Background base */}
      <div className="absolute inset-0 bg-surface-black z-0" />

      {/* Orange radial halo */}
      <div
        className="absolute z-0 pointer-events-none"
        style={{
          top: "-10%",
          left: "50%",
          transform: "translateX(-50%)",
          width: "800px",
          height: "600px",
          background:
            "radial-gradient(ellipse at center, rgba(245,82,12,0.28) 0%, transparent 65%)",
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto">
        {/* Eyebrow */}
        <motion.p
          custom={0}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="font-body text-text-dim tracking-[0.25em] uppercase text-xs mb-8"
        >
          YOUR STUFF. THEIR NEED.
        </motion.p>

        {/* Main headline */}
        <motion.h1
          custom={0.15}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="font-display font-extrabold text-text-white text-5xl md:text-8xl leading-[1.05] mb-6"
        >
          <span>Rent </span>
          <span className="relative inline-block">
            anything.
            <svg
              className="absolute -bottom-2 left-0 w-full h-3"
              viewBox="0 0 200 12"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              preserveAspectRatio="none"
            >
              <path
                d="M2 10C50 2 150 2 198 10"
                stroke="#F5520C"
                strokeWidth="3"
                strokeLinecap="round"
                fill="none"
                strokeDasharray="300"
                strokeDashoffset="300"
                className="animate-draw"
              />
            </svg>
          </span>
          <br />
          <span>From anyone nearby.</span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          custom={0.3}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="font-body text-text-dim text-lg max-w-[520px] mx-auto mb-10"
        >
          rentooo connects neighbors to share the things they own but rarely
          use. Less waste. More value. Coming soon.
        </motion.p>

        {/* Waitlist form */}
        <motion.div
          custom={0.45}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="mb-6"
        >
          <WaitlistForm />
        </motion.div>

        {/* Social proof */}
        <motion.p
          custom={0.55}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="font-body text-text-dim text-sm italic"
        >
          — 1,200+ people already on the list
        </motion.p>
      </div>
    </section>
  );
}
