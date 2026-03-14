import { AnimatePresence, motion } from "framer-motion";
import { Card } from "../UI";

export default function TimelineStep({ step, active, onToggle }) {
  return (
    <div className="relative">
      <button className="w-full text-left" onClick={onToggle}>
        <Card className="p-4">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs uppercase tracking-widest text-brand-300">Stage {step.index}</p>
              <h3 className="mt-1 text-base font-semibold md:text-lg">{step.title}</h3>
            </div>
            <span
              className={`rounded-full px-3 py-1 text-xs font-semibold ${
                step.status === "Completed" ? "bg-emerald-500/20 text-emerald-300" : "bg-amber-500/20 text-amber-300"
              }`}
            >
              {step.status}
            </span>
          </div>
          <AnimatePresence>
            {active && (
              <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                <p className="mt-3 border-t border-slate-700 pt-3 text-sm text-slate-300">{step.details}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </Card>
      </button>
    </div>
  );
}
