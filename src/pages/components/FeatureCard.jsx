import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export default function FeatureCard({ title, description }) {
  const [active, setActive] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const showDescription = active || mobileOpen;

  return (
    <motion.button
      type="button"
      onMouseEnter={() => setActive(true)}
      onMouseLeave={() => setActive(false)}
      onFocus={() => setActive(true)}
      onBlur={() => setActive(false)}
      onClick={() => setMobileOpen((value) => !value)}
      transition={{ duration: 0.2 }}
      whileHover={{ scale: 1.03 }}
      className={`w-full rounded-2xl border bg-slate-900/80 p-5 text-left shadow-soft transition duration-200 ${
        showDescription
          ? "border-emerald-400/60 ring-2 ring-emerald-400/20"
          : "border-slate-700/70"
      }`}
      aria-expanded={mobileOpen}
    >
      <AnimatePresence mode="wait" initial={false}>
        {showDescription ? (
          <motion.div
            key="description"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
          >
            <p className="text-sm font-semibold text-slate-100">{title}</p>
            <p className="mt-2 text-sm text-slate-300">{description}</p>
          </motion.div>
        ) : (
          <motion.div
            key="default"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
          >
            <p className="text-sm uppercase tracking-wide text-ai-300">Module</p>
            <h3 className="mt-2 text-lg font-semibold text-slate-100">{title}</h3>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.button>
  );
}
