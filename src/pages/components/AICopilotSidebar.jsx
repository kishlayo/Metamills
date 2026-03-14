import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button, Card } from "./UI";

export default function AICopilotSidebar() {
  const [open, setOpen] = useState(true);

  return (
    <div className="fixed bottom-4 right-4 z-40 w-[92vw] max-w-sm md:bottom-6 md:right-6">
      <AnimatePresence mode="wait">
        {open ? (
          <motion.div
            key="expanded"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="glass-card p-4"
          >
            <div className="mb-3 flex items-center justify-between">
              <h3 className="font-semibold text-slate-100">AI Copilot</h3>
              <button className="text-slate-400 hover:text-white" onClick={() => setOpen(false)}>
                Collapse
              </button>
            </div>
            <div className="space-y-3 text-sm">
              <Card className="bg-slate-900/70 p-3">
                <p className="text-slate-300">How can I reduce dyeing energy intensity this week?</p>
              </Card>
              <div className="rounded-xl border border-slate-700/70 bg-slate-950/60 p-3">
                <p className="text-xs uppercase tracking-wide text-slate-400">Suggested Questions</p>
                <div className="mt-2 space-y-1 text-slate-200">
                  <p>Which machine contributes highest emissions?</p>
                  <p>Generate a compliance summary for Q2.</p>
                  <p>Show water optimization opportunities.</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <Card className="p-3">
                  <p className="text-xs text-slate-400">Token Credits</p>
                  <p className="mt-1 text-xl font-semibold text-ai-400">2,480</p>
                </Card>
                <Card className="p-3">
                  <p className="text-xs text-slate-400">Tips</p>
                  <p className="mt-1 text-xs text-slate-200">Run boilers off-peak to reduce carbon load.</p>
                </Card>
              </div>
              <Button className="w-full" variant="accent">
                Ask Copilot
              </Button>
            </div>
          </motion.div>
        ) : (
          <motion.button
            key="collapsed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="ml-auto rounded-full border border-ai-500/50 bg-slate-900 px-4 py-2 text-sm font-semibold text-ai-300 shadow-soft"
            onClick={() => setOpen(true)}
          >
            Open AI Copilot
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
