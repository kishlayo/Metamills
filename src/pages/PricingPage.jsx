import { motion } from "framer-motion";
import { Button, Card } from "./components/UI";

const plans = [
  {
    name: "BASIC",
    price: "₹1599/month",
    features: ["1 Factory", "Up to 2 Machines", "Manual Data Entry", "ESG Reports", "Limited AI Credits", "15 Day Free Trial"],
  },
  {
    name: "GROWTH",
    price: "₹4999/month",
    highlighted: true,
    features: ["1 Factory", "Up to 8 Machines", "CSV / Semi Automated Data", "Machine Analytics", "AI Credits ₹3000", "Trend Insights"],
  },
  {
    name: "ENTERPRISE",
    price: "Starting ₹12,000/month",
    features: ["Multi-Factory Dashboard", "Up to 25 Machines", "Predictive Analytics", "Custom Reports", "AI Credits ₹10,000+", "SLA Uptime up to 99%"],
  },
];

export default function PricingPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 md:px-6">
      <h1 className="font-heading text-4xl font-bold">Flexible Pricing for Growing Textile MSMEs</h1>
      <p className="mt-3 text-slate-300">Choose the right intelligence stack for your sustainability journey.</p>
      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        {plans.map((plan) => (
          <motion.div key={plan.name} whileHover={{ y: -7 }}>
            <Card className={`h-full p-6 ${plan.highlighted ? "border-brand-400/60 bg-brand-500/10" : ""}`}>
              <p className="text-sm font-semibold tracking-widest text-brand-300">{plan.name}</p>
              <p className="mt-2 text-3xl font-bold">{plan.price}</p>
              <ul className="mt-5 space-y-2 text-sm text-slate-300">
                {plan.features.map((feature) => (
                  <li key={feature}>• {feature}</li>
                ))}
              </ul>
              <Button variant={plan.highlighted ? "accent" : "secondary"} className="mt-6 w-full">
                Choose Plan
              </Button>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
