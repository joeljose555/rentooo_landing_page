import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const steps = [
  {
    number: "01",
    title: "List your things",
    body: "Post what you're not using right now. Set your price, pickup or dropoff preference, and your availability window.",
  },
  {
    number: "02",
    title: "Renters find you nearby",
    body: "People browsing in your area see your item. They request it, you approve it — that's it.",
  },
  {
    number: "03",
    title: "Both sides earn",
    body: "Renters save money. Lenders earn passive income from things sitting in storage. Everyone wins.",
  },
];

const easing = [0.22, 1, 0.36, 1];

export default function HowItWorks() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-24 md:py-32 bg-surface-deep">
      <div className="max-w-6xl mx-auto px-6">
        <motion.h2
          initial={{ y: 40, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 0.7, ease: easing }}
          className="font-display font-bold text-text-white text-4xl md:text-5xl text-center mb-16"
        >
          How rentooo works
        </motion.h2>

        <div className="flex flex-col md:flex-row gap-6">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ y: 40, opacity: 0 }}
              animate={isInView ? { y: 0, opacity: 1 } : {}}
              transition={{
                duration: 0.7,
                ease: easing,
                delay: index * 0.15,
              }}
              className="bg-surface-muted rounded-2xl p-8 flex-1"
            >
              <span className="font-display font-extrabold text-7xl text-brand-orange/30">
                {step.number}
              </span>
              <h3 className="font-display font-bold text-text-white text-xl mt-4 mb-3">
                {step.title}
              </h3>
              <p className="font-body text-text-dim text-base leading-relaxed">
                {step.body}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
