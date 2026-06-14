import { useState } from "react";
import { motion } from "framer-motion";

export default function WaitlistForm() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col md:flex-row gap-3 md:gap-0 w-full md:w-auto justify-center"
    >
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="your@email.com"
        disabled={submitted}
        className="bg-surface-muted border border-white/10 text-text-white placeholder:text-text-dim rounded-full md:rounded-l-full md:rounded-r-none px-6 py-4 focus:outline-none focus:border-brand-orange transition-colors w-full md:w-80 font-body disabled:opacity-50"
        data-cursor="hover"
      />
      <motion.button
        type="submit"
        disabled={submitted}
        className="bg-brand-orange text-white rounded-full md:rounded-l-none md:rounded-r-full px-8 py-4 font-body font-medium hover:bg-brand-orange-glow transition-colors disabled:cursor-default"
        whileTap={{ scale: 0.98 }}
        animate={submitted ? { scale: [1, 1.1, 1] } : {}}
        transition={{ duration: 0.3 }}
        data-cursor="hover"
      >
        {submitted ? "✓" : "Notify Me"}
      </motion.button>
    </form>
  );
}
