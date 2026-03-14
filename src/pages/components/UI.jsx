import { motion } from "framer-motion";

export function Button({ children, className = "", variant = "primary", ...props }) {
  const variants = {
    primary: "bg-brand-500 text-white hover:bg-brand-400",
    secondary: "bg-slate-800 text-slate-100 hover:bg-slate-700 border border-slate-600/60",
    accent: "bg-ai-500 text-white hover:bg-ai-400",
    ghost: "bg-white/10 text-slate-100 hover:bg-white/20 border border-white/20",
  };

  return (
    <motion.button
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.98 }}
      className={`rounded-xl px-5 py-2.5 text-sm font-semibold transition ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  );
}

export function Card({ className = "", children }) {
  return <div className={`glass-card p-5 ${className}`}>{children}</div>;
}

export function MetricCard({ title, value, change }) {
  const tone = change.startsWith("+") ? "text-emerald-400" : "text-amber-300";
  return (
    <Card>
      <p className="text-sm text-slate-400">{title}</p>
      <p className="mt-3 text-3xl font-bold text-slate-100">{value}</p>
      <p className={`mt-2 text-sm ${tone}`}>{change}</p>
    </Card>
  );
}
