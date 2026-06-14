import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const easing = [0.22, 1, 0.36, 1];

const features = [
  "Adjust your search radius",
  "See listings on a live map",
  "Meet locally or arrange doorstep pickup",
];

const pins = [
  { top: "20%", left: "25%", distance: "0.3 km", delay: 0 },
  { top: "45%", left: "70%", distance: "1.1 km", delay: 0.6 },
  { top: "70%", left: "45%", distance: "0.7 km", delay: 1.2 },
];

export default function LocationFeature() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      ref={ref}
      className="py-24 md:py-32 bg-surface-black relative overflow-hidden"
      style={{
        background:
          "radial-gradient(ellipse at 100% 120%, rgba(245,82,12,0.2) 0%, transparent 60%), #0A0A0A",
      }}
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          {/* Left - Text block */}
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            animate={isInView ? { y: 0, opacity: 1 } : {}}
            transition={{ duration: 0.7, ease: easing }}
          >
            <p className="font-body text-brand-orange tracking-[0.2em] uppercase text-xs mb-4">
              HYPERLOCAL BY DESIGN
            </p>
            <h2 className="font-display font-bold text-text-white text-4xl md:text-5xl mb-6">
              Everything you see is within reach.
            </h2>
            <p className="font-body text-text-dim text-lg mb-8">
              rentooo only shows listings in your area. No shipping, no
              strangers across the country. Just your neighbors sharing what
              they've got.
            </p>
            <ul className="space-y-3">
              {features.map((feature, index) => (
                <li key={index} className="flex items-center gap-3">
                  <span className="text-brand-orange">■</span>
                  <span className="font-body text-text-dim">{feature}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Right - Abstract Map Visual */}
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            animate={isInView ? { y: 0, opacity: 1 } : {}}
            transition={{ duration: 0.7, ease: easing, delay: 0.2 }}
            className="order-first md:order-last"
          >
            <div className="bg-surface-deep rounded-2xl border border-white/10 p-6 relative aspect-square overflow-hidden">
              {/* Dot grid background */}
              <svg
                className="absolute inset-0 w-full h-full"
                xmlns="http://www.w3.org/2000/svg"
              >
                <pattern
                  id="dotGrid"
                  x="0"
                  y="0"
                  width="30"
                  height="30"
                  patternUnits="userSpaceOnUse"
                >
                  <circle cx="15" cy="15" r="1.5" fill="#2a2a2a" />
                </pattern>
                <rect width="100%" height="100%" fill="url(#dotGrid)" />
              </svg>

              {/* Coverage radius blur */}
              <div
                className="absolute rounded-full"
                style={{
                  top: "50%",
                  left: "50%",
                  transform: "translate(-50%, -50%)",
                  width: "70%",
                  height: "70%",
                  background: "rgba(245, 82, 12, 0.1)",
                  border: "2px solid rgba(245, 82, 12, 0.2)",
                  filter: "blur(40px)",
                }}
              />

              {/* Map pins */}
              {pins.map((pin, index) => (
                <div
                  key={index}
                  className="absolute"
                  style={{ top: pin.top, left: pin.left }}
                >
                  <div
                    className="relative animate-pin-pulse"
                    style={{ animationDelay: `${pin.delay}s` }}
                  >
                    <svg
                      width="24"
                      height="32"
                      viewBox="0 0 24 32"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      className="drop-shadow-[0_0_8px_rgba(245,82,12,0.6)]"
                    >
                      <path
                        d="M12 0C5.373 0 0 5.373 0 12c0 9 12 20 12 20s12-11 12-20c0-6.627-5.373-12-12-12z"
                        fill="#F5520C"
                      />
                      <circle cx="12" cy="12" r="4" fill="#0A0A0A" />
                    </svg>
                  </div>
                  <div className="absolute top-8 left-1/2 -translate-x-1/2 font-body text-xs text-text-white bg-surface-muted px-2 py-0.5 rounded-full whitespace-nowrap">
                    {pin.distance}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
