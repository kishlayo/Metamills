import { motion } from "framer-motion";
import Spline from "@splinetool/react-spline";
import { Button } from "./UI";
import { Link } from "react-router-dom";

const SCENE = "https://prod.spline.design/6Wq1Q7YGyM-iab9i/scene.splinecode";

export default function SplineHero({ title, subtitle, showPricing = true, compact = false }) {
  return (
    <section className={`relative overflow-hidden rounded-3xl border border-slate-700/50 ${compact ? "h-[440px]" : "h-[560px]"}`}>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }} className="absolute inset-0">
        <Spline scene={SCENE} className="h-full w-full" />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/70 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/25 to-transparent" />
      <div className="relative z-10 flex h-full items-center px-7 md:px-12">
        <div className="max-w-2xl space-y-5">
          <p className="inline-flex rounded-full border border-brand-400/40 bg-brand-400/10 px-4 py-1 text-xs font-semibold uppercase tracking-wide text-brand-100">
            AI Sustainability Copilot
          </p>
          <h1 className="font-heading text-3xl font-bold leading-tight text-white md:text-5xl">{title}</h1>
          <p className="text-base text-slate-200 md:text-lg">{subtitle}</p>
          <div className="flex flex-wrap gap-3">
            <Link to="/signup">
              <Button variant="primary">Start Free Trial</Button>
            </Link>
            {showPricing && (
              <Link to="/pricing">
                <Button variant="ghost">View Pricing</Button>
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
