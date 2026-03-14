import { motion, AnimatePresence } from "framer-motion";
import { Button } from "../UI";

export default function FeatureGateModal({ open, onUpgrade, onClose }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 grid place-items-center bg-slate-950/75 p-4">
          <motion.div initial={{ y: 16 }} animate={{ y: 0 }} exit={{ y: 12 }} className="glass-card w-full max-w-xl p-6">
            <h3 className="text-xl font-semibold text-slate-100">Enterprise Plan Required</h3>
            <p className="mt-2 text-slate-300">This feature is available in Enterprise Plan. Upgrade to unlock multi-factory intelligence.</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Button variant="accent" onClick={onUpgrade}>
                Upgrade to Enterprise
              </Button>
              <Button variant="secondary" onClick={onClose}>
                Not Now
              </Button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
