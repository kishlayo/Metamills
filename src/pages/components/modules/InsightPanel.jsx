import { motion } from "framer-motion";

export default function InsightPanel({ message }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      className="fixed bottom-5 left-5 z-30 max-w-md rounded-2xl border border-ai-400/40 bg-slate-900/95 p-4 shadow-soft"
    >
      <p className="text-xs uppercase tracking-widest text-ai-300">AI + Digital Thread Insight</p>
      <p className="mt-2 text-sm text-slate-100">{message}</p>
    </motion.div>
  );
}
